import { NextResponse } from "next/server";
import { getAirport } from "@/data/airports";
import { sampleCalendar, searchSample } from "@/lib/providers/sample";
import { parseFlightQuery } from "@/lib/query";
import { addDays, isoDate } from "@/lib/utils";
import type { Cabin } from "@/lib/types";

export async function GET(req: Request) {
  const sp = new URL(req.url).searchParams;
  const from = sp.get("from")?.toUpperCase() ?? "";
  const to = sp.get("to")?.toUpperCase() ?? "";
  const start = sp.get("start") ?? new Date().toISOString().slice(0, 10);
  const days = Math.min(62, Math.max(1, Number(sp.get("days") ?? 7)));
  const cabin = (sp.get("cabin") ?? "economy") as Cabin;
  if (!getAirport(from) || !getAirport(to) || !/^\d{4}-\d{2}-\d{2}$/.test(start)) {
    return NextResponse.json({ error: "Invalid route or date" }, { status: 400 });
  }
  // exact=1: cheapest result of the full sample search for each date (matches the results list).
  if (sp.get("exact") === "1") {
    const parsed = parseFlightQuery(sp);
    if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });
    const q = parsed.query;
    const tripLen = q.return ? (Date.parse(q.return) - Date.parse(q.depart)) / 86400000 : 0;
    const out = await Promise.all(
      Array.from({ length: Math.min(days, 14) }, async (_, i) => {
        const date = isoDate(addDays(new Date(`${start}T00:00:00Z`), i));
        const ret = q.return ? isoDate(addDays(new Date(`${date}T00:00:00Z`), tripLen)) : undefined;
        const offers = await searchSample({ ...q, depart: date, return: ret });
        return { date, priceUsd: offers.length ? Math.min(...offers.map((o) => o.priceUsd)) : 0 };
      }),
    );
    return NextResponse.json({ indicative: true, days: out.filter((d) => d.priceUsd > 0) });
  }
  return NextResponse.json(
    { indicative: true, days: sampleCalendar(from, to, start, days, cabin) },
    { headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" } },
  );
}
