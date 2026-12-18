import { NextResponse } from "next/server";
import { getAirport } from "@/data/airports";
import { searchSample } from "@/lib/providers/sample";
import { activeProvider, fareCalendar } from "@/lib/providers";
import { parseFlightQuery } from "@/lib/query";
import { addDays, isoDate } from "@/lib/utils";
import type { Cabin } from "@/lib/types";

const CACHE = { "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=86400" };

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

  // exact=1 in sample mode: cheapest result of the full sample search per date, so the
  // date strip matches the results list. Live providers use their own calendar data.
  if (sp.get("exact") === "1" && activeProvider() === "sample") {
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
    return NextResponse.json({ source: "sample", days: out.filter((d) => d.priceUsd > 0) }, { headers: CACHE });
  }

  try {
    const oneWay = !(sp.get("return") && sp.get("exact") === "1");
    const result = await fareCalendar(from, to, start, days, cabin, oneWay);
    return NextResponse.json(result, { headers: CACHE });
  } catch (e) {
    console.error("[calendar]", e);
    return NextResponse.json({ source: "error", days: [] }, { status: 502 });
  }
}
