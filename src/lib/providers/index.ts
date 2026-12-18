import "server-only";
import type { FlightQuery, SearchResult } from "../types";
import { searchSample } from "./sample";
import { amadeusEnabled, searchAmadeus } from "./amadeus";

export async function searchFlights(q: FlightQuery): Promise<SearchResult> {
  const base = { query: q, currency: "USD" as const, generatedAt: new Date().toISOString() };
  if (amadeusEnabled()) {
    try {
      const offers = await searchAmadeus(q);
      return { ...base, offers, live: true, provider: "Amadeus" };
    } catch (err) {
      console.error("[flights] live provider failed, falling back to sample data", err);
    }
  }
  return { ...base, offers: await searchSample(q), live: false, provider: "Sample data" };
}
