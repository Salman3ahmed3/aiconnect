import "server-only";
import type { Cabin, FlightQuery, Offer, Segment } from "../types";
import { buildDeepLink } from "../deeplink";

/**
 * Amadeus Self-Service Flight Offers Search (v2).
 * Docs: https://developers.amadeus.com/self-service/category/flights/api-doc/flight-offers-search
 * Enabled when AMADEUS_CLIENT_ID and AMADEUS_CLIENT_SECRET are set.
 */
const HOST = process.env.AMADEUS_ENV === "production" ? "https://api.amadeus.com" : "https://test.api.amadeus.com";
const CABIN_MAP: Record<Cabin, string> = { economy: "ECONOMY", premium: "PREMIUM_ECONOMY", business: "BUSINESS", first: "FIRST" };

let token: { value: string; exp: number } | null = null;

export function amadeusEnabled() {
  return Boolean(process.env.AMADEUS_CLIENT_ID && process.env.AMADEUS_CLIENT_SECRET);
}

async function getToken() {
  if (token && token.exp > Date.now() + 30_000) return token.value;
  const res = await fetch(`${HOST}/v1/security/oauth2/token`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "client_credentials",
      client_id: process.env.AMADEUS_CLIENT_ID!,
      client_secret: process.env.AMADEUS_CLIENT_SECRET!,
    }),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Amadeus auth failed: ${res.status}`);
  const json = (await res.json()) as { access_token: string; expires_in: number };
  token = { value: json.access_token, exp: Date.now() + json.expires_in * 1000 };
  return token.value;
}

function isoDurationToMin(d: string) {
  const m = /PT(?:(\d+)H)?(?:(\d+)M)?/.exec(d);
  return m ? Number(m[1] ?? 0) * 60 + Number(m[2] ?? 0) : 0;
}

type AmadeusSegment = {
  departure: { iataCode: string; at: string };
  arrival: { iataCode: string; at: string };
  carrierCode: string;
  number: string;
  duration: string;
  aircraft?: { code: string };
};
type AmadeusOffer = {
  id: string;
  itineraries: { duration: string; segments: AmadeusSegment[] }[];
  price: { grandTotal: string; currency: string };
  validatingAirlineCodes?: string[];
  numberOfBookableSeats?: number;
  travelerPricings?: { fareDetailsBySegment?: { includedCheckedBags?: { quantity?: number } }[] }[];
};

export async function searchAmadeus(q: FlightQuery): Promise<Offer[]> {
  const t = await getToken();
  const params = new URLSearchParams({
    originLocationCode: q.from,
    destinationLocationCode: q.to,
    departureDate: q.depart,
    adults: String(q.adults),
    travelClass: CABIN_MAP[q.cabin],
    currencyCode: "USD",
    max: "60",
  });
  if (q.return) params.set("returnDate", q.return);
  if (q.children) params.set("children", String(q.children));
  if (q.infants) params.set("infants", String(q.infants));
  if (q.nonstop) params.set("nonStop", "true");

  const res = await fetch(`${HOST}/v2/shopping/flight-offers?${params}`, {
    headers: { Authorization: `Bearer ${t}` },
    next: { revalidate: 300 },
  });
  if (!res.ok) throw new Error(`Amadeus search failed: ${res.status}`);
  const json = (await res.json()) as { data: AmadeusOffer[] };

  return json.data.map((o) => {
    const slices = o.itineraries.map((it) => {
      const segments: Segment[] = it.segments.map((s) => ({
        from: s.departure.iataCode,
        to: s.arrival.iataCode,
        departAt: s.departure.at.slice(0, 16),
        arriveAt: s.arrival.at.slice(0, 16),
        carrier: s.carrierCode,
        flightNumber: `${s.carrierCode}${s.number}`,
        durationMin: isoDurationToMin(s.duration),
        aircraft: s.aircraft?.code,
      }));
      return { segments, durationMin: isoDurationToMin(it.duration), stops: segments.length - 1 };
    });
    const carrier = o.validatingAirlineCodes?.[0] ?? slices[0].segments[0].carrier;
    const priceUsd = Math.round(Number(o.price.grandTotal));
    const checked = o.travelerPricings?.[0]?.fareDetailsBySegment?.[0]?.includedCheckedBags?.quantity ?? 0;
    return {
      id: `a-${o.id}`,
      slices,
      priceUsd,
      validatingCarrier: carrier,
      cabin: q.cabin,
      baggage: { cabin: true, checked },
      refundable: false,
      seatsLeft: o.numberOfBookableSeats && o.numberOfBookableSeats < 5 ? o.numberOfBookableSeats : undefined,
      source: "amadeus" as const,
      priceBasis: "total" as const,
      deepLink: buildDeepLink({ type: "flight", query: q, carrier, price: priceUsd }),
    };
  });
}
