import "server-only";
import { getAirport } from "@/data/airports";
import type { FlightQuery, Offer } from "../types";
import { tzOffset } from "./sample";

/**
 * Travelpayouts / Aviasales Data API.
 * Docs: https://support.travelpayouts.com/hc/en-us/articles/203956163
 *
 * Returns the cheapest fares Aviasales users found in the last ~48 hours (cached, not
 * real-time). The real-time Flights Search API needs 50k+ MAU; switch to it once eligible.
 * Enabled when TRAVELPAYOUTS_TOKEN and TRAVELPAYOUTS_MARKER are set.
 */
// Overridable for local testing against a mock server.
const API = process.env.TRAVELPAYOUTS_API_BASE || "https://api.travelpayouts.com";
const AVIASALES = "https://www.aviasales.com";

export function travelpayoutsEnabled() {
  return Boolean(process.env.TRAVELPAYOUTS_TOKEN && process.env.TRAVELPAYOUTS_MARKER);
}

type TpTicket = {
  origin?: string;
  destination?: string;
  origin_airport?: string;
  destination_airport?: string;
  price: number;
  airline?: string;
  flight_number?: string | number;
  departure_at: string; // ISO with offset
  return_at?: string;
  transfers?: number;
  return_transfers?: number;
  duration?: number;
  duration_to?: number;
  duration_back?: number;
  link?: string; // relative path on aviasales.com
};

async function tpFetch(path: string, params: Record<string, string>, revalidate = 1800) {
  const url = `${API}${path}?${new URLSearchParams(params)}`;
  const res = await fetch(url, {
    headers: { "X-Access-Token": process.env.TRAVELPAYOUTS_TOKEN!, "Accept-Encoding": "gzip" },
    next: { revalidate },
  });
  if (!res.ok) throw new Error(`Travelpayouts ${path} failed: ${res.status}`);
  const json = (await res.json()) as { success?: boolean; data?: TpTicket[]; error?: string };
  if (json.success === false) throw new Error(`Travelpayouts ${path}: ${json.error ?? "unknown error"}`);
  return json.data ?? [];
}

/** Local wall-clock "YYYY-MM-DDTHH:mm" for an instant, using the airport's approximate offset. */
function localIso(utcMs: number, code: string) {
  const a = getAirport(code);
  const off = a ? tzOffset(a) : 0;
  return new Date(utcMs + off * 3600000).toISOString().slice(0, 16);
}

function sliceFrom(from: string, to: string, departAt: string, durationMin: number | undefined, stops: number | undefined, carrier: string, flightNo: string) {
  const depMs = Date.parse(departAt);
  const dur = durationMin && durationMin > 0 ? durationMin : 0;
  return {
    segments: [
      {
        from,
        to,
        departAt: departAt.slice(0, 16), // already local time at origin
        arriveAt: dur ? localIso(depMs + dur * 60000, to) : departAt.slice(0, 16),
        carrier,
        flightNumber: flightNo,
        durationMin: dur,
      },
    ],
    durationMin: dur,
    stops: stops ?? 0,
    detailed: false,
  };
}

/** Aviasales search path, e.g. /search/LHE2001DXB03021 (origin, DDMM, destination, [DDMM], adults). */
export function aviasalesSearchUrl(q: Pick<FlightQuery, "from" | "to" | "depart" | "return" | "adults">) {
  const ddmm = (iso: string) => `${iso.slice(8, 10)}${iso.slice(5, 7)}`;
  return `${AVIASALES}/search/${q.from}${ddmm(q.depart)}${q.to}${q.return ? ddmm(q.return) : ""}${q.adults}`;
}

export async function searchTravelpayouts(q: FlightQuery): Promise<{ offers: Offer[]; fallbackUrl: string }> {
  const params: Record<string, string> = {
    origin: q.from,
    destination: q.to,
    departure_at: q.depart,
    currency: "usd",
    sorting: "price",
    direct: q.nonstop ? "true" : "false",
    limit: "30",
    one_way: q.return ? "false" : "true",
    unique: "false",
  };
  if (q.return) params.return_at = q.return;
  const data = await tpFetch("/aviasales/v3/prices_for_dates", params, 900);

  const offers: Offer[] = data
    .filter((t) => t.price > 0 && t.departure_at)
    .map((t, i) => {
      const from = t.origin_airport ?? q.from;
      const to = t.destination_airport ?? q.to;
      const carrier = t.airline ?? "??";
      const flightNo = `${carrier}${t.flight_number ?? ""}`;
      const slices = [sliceFrom(from, to, t.departure_at, t.duration_to ?? t.duration, t.transfers, carrier, flightNo)];
      if (q.return && t.return_at) slices.push(sliceFrom(to, from, t.return_at, t.duration_back, t.return_transfers, carrier, carrier));
      const target = t.link ? `${AVIASALES}${t.link}` : aviasalesSearchUrl(q);
      return {
        id: `tp-${q.from}${q.to}-${i}-${t.departure_at}`,
        slices,
        priceUsd: Math.round(t.price),
        priceBasis: "per-adult" as const,
        validatingCarrier: carrier,
        cabin: q.cabin,
        refundable: false,
        source: "travelpayouts" as const,
        deepLink: `/go?${new URLSearchParams({ type: "flight", url: target, carrier, price: String(Math.round(t.price)) })}`,
      };
    });
  return { offers, fallbackUrl: `/go?${new URLSearchParams({ type: "flight", url: aviasalesSearchUrl(q) })}` };
}

/** Cheapest cached fare per departure day across the months covering [start, start+days). */
export async function travelpayoutsCalendar(from: string, to: string, start: string, days: number, oneWay = true) {
  const startMs = Date.parse(`${start}T00:00:00Z`);
  const endMs = startMs + days * 86400000;
  const months = new Set<string>();
  for (let t = startMs; t < endMs; t += 86400000) months.add(new Date(t).toISOString().slice(0, 7));
  const results = await Promise.all(
    [...months].map((m) =>
      tpFetch("/aviasales/v3/prices_for_dates", {
        origin: from,
        destination: to,
        departure_at: m,
        currency: "usd",
        sorting: "price",
        one_way: oneWay ? "true" : "false",
        unique: "false",
        limit: "1000",
      }, 3600).catch(() => [] as TpTicket[]),
    ),
  );
  const best = new Map<string, number>();
  for (const t of results.flat()) {
    const d = t.departure_at?.slice(0, 10);
    if (!d) continue;
    const ms = Date.parse(`${d}T00:00:00Z`);
    if (ms < startMs || ms >= endMs) continue;
    best.set(d, Math.min(best.get(d) ?? Infinity, t.price));
  }
  return [...best.entries()].sort((a, b) => a[0].localeCompare(b[0])).map(([date, price]) => ({ date, priceUsd: Math.round(price) }));
}

const ALLOWED_HOSTS = ["aviasales.com", "www.aviasales.com", "aviasales.ru", "www.aviasales.ru", "tp.media", "tpo.gl"];

export function isAllowedPartnerUrl(raw: string) {
  try {
    const u = new URL(raw);
    return u.protocol === "https:" && ALLOWED_HOSTS.includes(u.hostname);
  } catch {
    return false;
  }
}

/**
 * Convert a partner URL into a tracked Travelpayouts link.
 * Uses the Partner Links API when TRAVELPAYOUTS_TRS (project ID) is set:
 * https://support.travelpayouts.com/hc/en-us/articles/25289759198226
 * Falls back to appending the marker, which Aviasales uses for attribution.
 */
export async function toPartnerLink(url: string) {
  const marker = process.env.TRAVELPAYOUTS_MARKER!;
  const trs = process.env.TRAVELPAYOUTS_TRS;
  if (trs) {
    try {
      const res = await fetch(`${API}/links/v1/create`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Access-Token": process.env.TRAVELPAYOUTS_TOKEN! },
        body: JSON.stringify({ trs: Number(trs), marker: Number(marker), shorten: false, links: [{ url }] }),
        next: { revalidate: 86400 },
      });
      if (res.ok) {
        const json = (await res.json()) as { result?: { links?: { partner_url?: string; code?: string }[] } };
        const partner = json.result?.links?.[0]?.partner_url;
        if (partner && /^https:\/\//.test(partner)) return partner;
      }
    } catch (e) {
      console.error("[travelpayouts] link API failed, using marker fallback", e);
    }
  }
  const u = new URL(url);
  u.searchParams.set("marker", marker);
  return u.toString();
}
