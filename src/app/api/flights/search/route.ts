import { NextResponse } from "next/server";
import { parseFlightQuery } from "@/lib/query";
import { searchFlights } from "@/lib/providers";
import { clientIp, rateLimit } from "@/lib/rate-limit";

export async function GET(req: Request) {
  if (!rateLimit(`search:${clientIp(req)}`, 40).ok) {
    return NextResponse.json({ error: "Too many searches. Please wait a minute." }, { status: 429 });
  }
  const parsed = parseFlightQuery(new URL(req.url).searchParams);
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });
  const result = await searchFlights(parsed.query);
  return NextResponse.json(result, { headers: { "Cache-Control": "private, max-age=120" } });
}
