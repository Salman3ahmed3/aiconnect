import { airports, getAirport, type Airport } from "@/data/airports";
import { airlineByCode, airlines } from "@/data/airlines";
import type { Cabin, FlightQuery, Offer, Segment, Slice } from "../types";
import { haversineKm, hash, mulberry32 } from "../utils";
import { buildDeepLink } from "../deeplink";

/**
 * Sample fare engine.
 *
 * Produces realistic-looking but SYNTHETIC itineraries so the product can be
 * demoed and developed without a paid flight API. Results are deterministic for
 * a given route + date, and every offer is flagged `source: "sample"` so the UI
 * labels them clearly. Configure a live provider (see providers/index.ts) for
 * real fares.
 */

// Approximate standard-time UTC offsets (hours) for display of local times.
const TZ: Record<string, number> = {
  PK: 5, AE: 4, QA: 3, SA: 3, OM: 4, BH: 3, KW: 3, TR: 3, EG: 2, GB: 0, IE: 0, FR: 1, NL: 1, DE: 1, ES: 1, PT: 0, IT: 1,
  GR: 2, CH: 1, AT: 1, DK: 1, NO: 1, SE: 1, CZ: 1, HU: 1, CA: -5, MX: -6, BR: -3, AR: -3, IN: 5.5, BD: 6, LK: 5.5,
  MV: 5, NP: 5.75, TH: 7, SG: 8, MY: 8, ID: 7, PH: 8, VN: 7, HK: 8, CN: 8, JP: 9, KR: 9, UZ: 5, AZ: 4, ZA: 2, KE: 3,
  ET: 3, MA: 1, NG: 1, NZ: 12, AU: 10,
};
const US_TZ: Record<string, number> = { LAX: -8, SFO: -8, SEA: -8, LAS: -8, DEN: -7, ORD: -6, DFW: -6, IAH: -6 };
const CA_TZ: Record<string, number> = { YVR: -8, YYC: -7 };
const AU_TZ: Record<string, number> = { PER: 8 };
const ID_TZ: Record<string, number> = { DPS: 8 };

export function tzOffset(a: Airport) {
  return US_TZ[a.code] ?? CA_TZ[a.code] ?? AU_TZ[a.code] ?? ID_TZ[a.code] ?? (a.cc === "US" ? -5 : TZ[a.cc] ?? 0);
}

const HUBS: { code: string; carrier: string }[] = [
  { code: "DXB", carrier: "EK" }, { code: "DOH", carrier: "QR" }, { code: "IST", carrier: "TK" }, { code: "AUH", carrier: "EY" },
  { code: "JED", carrier: "SV" }, { code: "MCT", carrier: "WY" }, { code: "BAH", carrier: "GF" }, { code: "LHR", carrier: "BA" },
  { code: "FRA", carrier: "LH" }, { code: "AMS", carrier: "KL" }, { code: "CDG", carrier: "AF" }, { code: "ZRH", carrier: "LX" },
  { code: "JFK", carrier: "DL" }, { code: "ORD", carrier: "UA" }, { code: "DFW", carrier: "AA" }, { code: "YYZ", carrier: "AC" },
  { code: "SIN", carrier: "SQ" }, { code: "HKG", carrier: "CX" }, { code: "BKK", carrier: "TG" }, { code: "KUL", carrier: "MH" },
  { code: "DEL", carrier: "AI" }, { code: "ADD", carrier: "ET" }, { code: "SYD", carrier: "QF" }, { code: "MAD", carrier: "IB" },
  { code: "SHJ", carrier: "G9" }, { code: "SAW", carrier: "PC" },
];

const CABIN_MULT: Record<Cabin, number> = { economy: 1, premium: 1.75, business: 3.4, first: 5.8 };
const AIRCRAFT = { short: ["A320neo", "737 MAX 8", "A321neo", "737-800"], long: ["787-9", "A350-900", "777-300ER", "A380-800", "A330-300"] };

function blockMinutes(km: number) {
  return Math.round(km / 820 * 60 + 35);
}

function localTime(utcMin: number, a: Airport) {
  return utcMin + tzOffset(a) * 60;
}

function toLocalIso(baseDateIso: string, localMin: number) {
  const base = Date.parse(`${baseDateIso}T00:00:00Z`);
  return new Date(base + localMin * 60000).toISOString().slice(0, 16);
}

function carriersFor(a: Airport) {
  return airlines.filter((al) => al.hubs.includes(a.code) || al.country === a.country).map((al) => al.code);
}

type Path = { via?: Airport; carrier: string; carrier2?: string; direct: boolean };

function candidatePaths(o: Airport, d: Airport, rnd: () => number): Path[] {
  const direct = haversineKm(o.lat, o.lon, d.lat, d.lon);
  const paths: Path[] = [];
  const homeCarriers = [...new Set([...carriersFor(o), ...carriersFor(d)])];

  // Direct flights: likely between hub/home carriers when distance is reasonable.
  const directPossible = direct < 13500 && homeCarriers.length > 0;
  if (directPossible) {
    const n = Math.min(homeCarriers.length, direct < 2500 ? 4 : 2);
    for (let i = 0; i < n; i++) paths.push({ carrier: homeCarriers[Math.floor(rnd() * homeCarriers.length)], direct: true });
  }

  // One-stop via hubs that don't add too much distance.
  for (const h of HUBS) {
    if (h.code === o.code || h.code === d.code) continue;
    const hub = getAirport(h.code)!;
    const via = haversineKm(o.lat, o.lon, hub.lat, hub.lon) + haversineKm(hub.lat, hub.lon, d.lat, d.lon);
    if (via / direct < (direct < 1500 ? 1.25 : 1.4)) {
      paths.push({ via: hub, carrier: h.carrier, direct: false });
    }
  }
  if (!paths.length) {
    const hub = getAirport("IST")!;
    paths.push({ via: hub, carrier: "TK", direct: false });
  }
  // Occasional self-transfer-style mixed carrier combo
  if (paths.length > 2 && homeCarriers.length && rnd() > 0.4) {
    const p = paths[paths.length - 1];
    if (p.via) paths.push({ via: p.via, carrier: homeCarriers[0], carrier2: p.carrier, direct: false });
  }
  return paths;
}

function buildSlice(o: Airport, d: Airport, dateIso: string, path: Path, rnd: () => number): Slice {
  const depLocal = Math.round((5 + rnd() * 18) * 12) * 5; // 05:00–23:00 in 5-min steps
  const segs: Segment[] = [];
  const legs: [Airport, Airport, string][] = path.direct || !path.via
    ? [[o, d, path.carrier]]
    : [[o, path.via, path.carrier], [path.via, d, path.carrier2 ?? path.carrier]];
  let utc = depLocal - tzOffset(o) * 60;
  for (let i = 0; i < legs.length; i++) {
    const [a, b, carrier] = legs[i];
    const km = haversineKm(a.lat, a.lon, b.lat, b.lon);
    const dur = blockMinutes(km) + Math.round(rnd() * 20);
    const dep = utc;
    const arr = dep + dur;
    segs.push({
      from: a.code,
      to: b.code,
      departAt: toLocalIso(dateIso, localTime(dep, a)),
      arriveAt: toLocalIso(dateIso, localTime(arr, b)),
      carrier,
      flightNumber: `${carrier}${100 + Math.floor(rnd() * 899)}`,
      durationMin: dur,
      aircraft: (km > 4000 ? AIRCRAFT.long : AIRCRAFT.short)[Math.floor(rnd() * 4)],
    });
    utc = arr + (i < legs.length - 1 ? 70 + Math.round(rnd() * 330) : 0); // layover 1h10–6h40
  }
  const durationMin = utc - (depLocal - tzOffset(o) * 60);
  return { segments: segs, durationMin, stops: segs.length - 1 };
}

function fareFor(km: number, q: FlightQuery, path: Path, rnd: () => number, today: Date) {
  const base = 45 + km * 0.072 + Math.sqrt(km) * 1.6;
  const days = Math.max(0, (Date.parse(q.depart) - today.getTime()) / 86400000);
  const advance = days < 7 ? 1.55 : days < 21 ? 1.22 : days < 60 ? 1 : days < 150 ? 0.93 : 1.02;
  const dow = new Date(`${q.depart}T00:00:00Z`).getUTCDay();
  const weekday = dow === 5 || dow === 0 ? 1.1 : dow === 2 || dow === 3 ? 0.94 : 1;
  const month = Number(q.depart.slice(5, 7));
  const season = [12, 7, 8].includes(month) ? 1.18 : [1, 2, 11].includes(month) ? 0.94 : 1;
  const airline = airlineByCode.get(path.carrier);
  const lcc = airline?.type === "low-cost" ? 0.72 : airline?.type === "hybrid" ? 0.88 : 1;
  const directPremium = path.direct ? 1.14 : 1;
  const noise = 0.8 + rnd() * 0.45;
  return base * advance * weekday * season * lcc * directPremium * noise * CABIN_MULT[q.cabin];
}

export async function searchSample(q: FlightQuery, today = new Date()): Promise<Offer[]> {
  const o = getAirport(q.from)!;
  const d = getAirport(q.to)!;
  const seed = hash(`${q.from}-${q.to}-${q.depart}-${q.return ?? ""}-${q.cabin}`);
  const rnd = mulberry32(seed);
  const km = haversineKm(o.lat, o.lon, d.lat, d.lon);
  const outPaths = candidatePaths(o, d, rnd);
  const retPaths = q.return ? candidatePaths(d, o, rnd) : [];
  const offers: Offer[] = [];
  const pax = q.adults + q.children * 0.75 + q.infants * 0.1;

  const count = Math.min(48, 14 + outPaths.length * 3);
  for (let i = 0; i < count; i++) {
    const path = outPaths[i % outPaths.length];
    if (q.nonstop && !path.direct) continue;
    const out = buildSlice(o, d, q.depart, path, rnd);
    const slices = [out];
    let fare = fareFor(km, q, path, rnd, today);
    if (q.return) {
      const rp = retPaths.find((p) => p.carrier === path.carrier && p.direct === path.direct) ?? retPaths[i % retPaths.length];
      if (q.nonstop && !rp.direct) continue;
      slices.push(buildSlice(d, o, q.return, rp, rnd));
      fare = fare * 1.72;
    }
    const lowcost = airlineByCode.get(path.carrier)?.type === "low-cost";
    const priceUsd = Math.round(fare * pax);
    offers.push({
      id: `s-${seed.toString(36)}-${i}`,
      slices,
      priceUsd,
      validatingCarrier: path.carrier,
      cabin: q.cabin,
      baggage: { cabin: true, checked: lowcost && q.cabin === "economy" ? 0 : km > 3000 || q.cabin !== "economy" ? 2 : 1 },
      refundable: q.cabin !== "economy" && rnd() > 0.5,
      seatsLeft: rnd() > 0.7 ? 1 + Math.floor(rnd() * 6) : undefined,
      source: "sample",
      priceBasis: "total",
      deepLink: buildDeepLink({ type: "flight", query: q, carrier: path.carrier, price: priceUsd }),
    });
  }
  // Remove near-duplicates (same carrier + same departure time)
  const seen = new Set<string>();
  return offers.filter((of) => {
    const k = of.slices.map((s) => `${s.segments[0].carrier}${s.segments[0].departAt}`).join("|");
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

/** Cheapest indicative one-way fare per day — used for the date strip and route pages. */
export function sampleCalendar(from: string, to: string, startIso: string, days: number, cabin: Cabin = "economy", today = new Date()) {
  const o = getAirport(from);
  const d = getAirport(to);
  if (!o || !d) return [];
  const km = haversineKm(o.lat, o.lon, d.lat, d.lon);
  const out: { date: string; priceUsd: number }[] = [];
  const start = Date.parse(`${startIso}T00:00:00Z`);
  for (let i = 0; i < days; i++) {
    const date = new Date(start + i * 86400000).toISOString().slice(0, 10);
    const rnd = mulberry32(hash(`cal-${from}-${to}-${date}-${cabin}`));
    const q = { from, to, depart: date, adults: 1, children: 0, infants: 0, cabin } as FlightQuery;
    const lcc = [...carriersFor(o), ...carriersFor(d)].some((c) => airlineByCode.get(c)?.type === "low-cost");
    const fare = fareFor(km, q, { carrier: lcc && km < 4000 ? "G9" : "EK", direct: false }, rnd, today) * 0.86;
    out.push({ date, priceUsd: Math.round(fare) });
  }
  return out;
}

export function routeStats(from: string, to: string) {
  const o = getAirport(from);
  const d = getAirport(to);
  if (!o || !d) return undefined;
  const km = haversineKm(o.lat, o.lon, d.lat, d.lon);
  const carriers = [...new Set([...carriersFor(o), ...carriersFor(d)])];
  return { km: Math.round(km), miles: Math.round(km * 0.621371), directMinutes: blockMinutes(km), carriers };
}

export { airports };
