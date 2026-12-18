import "server-only";
import type { Cabin, FlightQuery, SearchResult } from "../types";
import { sampleCalendar, searchSample } from "./sample";
import { amadeusEnabled, searchAmadeus } from "./amadeus";
import { searchTravelpayouts, travelpayoutsCalendar, travelpayoutsEnabled } from "./travelpayouts";

/** Which provider serves this deployment, in priority order. */
export function activeProvider(): "travelpayouts" | "amadeus" | "sample" {
  if (travelpayoutsEnabled()) return "travelpayouts";
  if (amadeusEnabled()) return "amadeus";
  return "sample";
}

export async function searchFlights(q: FlightQuery): Promise<SearchResult> {
  const base = { query: q, currency: "USD" as const, generatedAt: new Date().toISOString() };
  const provider = activeProvider();
  try {
    if (provider === "travelpayouts") {
      const { offers, fallbackUrl } = await searchTravelpayouts(q);
      return { ...base, offers, live: true, provider: "Aviasales via Travelpayouts", notice: "cached", fallbackUrl };
    }
    if (provider === "amadeus") {
      return { ...base, offers: await searchAmadeus(q), live: true, provider: "Amadeus" };
    }
  } catch (err) {
    console.error(`[flights] ${provider} failed`, err);
    // A live deployment must never silently show synthetic fares as real.
    return { ...base, offers: [], live: true, provider, notice: provider === "travelpayouts" ? "cached" : undefined };
  }
  return { ...base, offers: await searchSample(q), live: false, provider: "Sample data", notice: "sample" };
}

export async function fareCalendar(from: string, to: string, start: string, days: number, cabin: Cabin, oneWay = true) {
  if (activeProvider() === "travelpayouts") {
    return { source: "travelpayouts" as const, days: await travelpayoutsCalendar(from, to, start, days, oneWay) };
  }
  return { source: "sample" as const, days: sampleCalendar(from, to, start, days, cabin) };
}
