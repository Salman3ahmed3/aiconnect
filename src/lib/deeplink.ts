import type { FlightQuery } from "./types";

type DeepLinkInput =
  | { type: "flight"; query: FlightQuery; carrier?: string; price?: number }
  | { type: "hotel"; city: string; checkin: string; checkout: string; guests: number; rooms: number }
  | { type: "car"; location: string; pickup: string; dropoff: string };

/**
 * All outbound clicks go through /go so they can be tracked (GA4 event + server log)
 * and mapped to affiliate partners via env templates without touching the UI.
 */
export function buildDeepLink(input: DeepLinkInput) {
  const p = new URLSearchParams({ type: input.type });
  if (input.type === "flight") {
    const q = input.query;
    p.set("from", q.from);
    p.set("to", q.to);
    p.set("depart", q.depart);
    if (q.return) p.set("return", q.return);
    p.set("adults", String(q.adults));
    p.set("cabin", q.cabin);
    if (input.carrier) p.set("carrier", input.carrier);
    if (input.price) p.set("price", String(input.price));
  } else if (input.type === "hotel") {
    p.set("city", input.city);
    p.set("checkin", input.checkin);
    p.set("checkout", input.checkout);
    p.set("guests", String(input.guests));
    p.set("rooms", String(input.rooms));
  } else {
    p.set("location", input.location);
    p.set("pickup", input.pickup);
    p.set("dropoff", input.dropoff);
  }
  return `/go?${p.toString()}`;
}
