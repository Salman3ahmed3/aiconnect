import { NextResponse } from "next/server";

/**
 * Outbound redirect. Map clicks to partner/affiliate URLs with templates:
 *   AFFILIATE_FLIGHT_URL="https://partner.example/flights?o={from}&d={to}&dd={depart}&rd={return}&a={adults}&c={cabin}"
 *   AFFILIATE_HOTEL_URL="https://partner.example/hotels?city={city}&in={checkin}&out={checkout}&g={guests}&r={rooms}"
 *   AFFILIATE_CAR_URL="https://partner.example/cars?loc={location}&from={pickup}&to={dropoff}"
 * Without a template, users land on /partner-redirect which explains the demo setup.
 */
const TEMPLATES: Record<string, string | undefined> = {
  flight: process.env.AFFILIATE_FLIGHT_URL,
  hotel: process.env.AFFILIATE_HOTEL_URL,
  car: process.env.AFFILIATE_CAR_URL,
};

export async function GET(req: Request) {
  const url = new URL(req.url);
  const type = url.searchParams.get("type") ?? "flight";
  const tpl = TEMPLATES[type];
  console.info("[outbound]", type, url.searchParams.toString());
  if (tpl) {
    const target = tpl.replace(/\{(\w+)\}/g, (_, k: string) => encodeURIComponent(url.searchParams.get(k) ?? ""));
    if (/^https:\/\//.test(target)) return NextResponse.redirect(target, 302);
  }
  return NextResponse.redirect(new URL(`/partner-redirect?${url.searchParams}`, url.origin), 302);
}
