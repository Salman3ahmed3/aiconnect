import { NextResponse } from "next/server";
import { isAllowedPartnerUrl, toPartnerLink, travelpayoutsEnabled } from "@/lib/providers/travelpayouts";

/**
 * Outbound redirect for every partner click (tracked server-side + GA4 on the client).
 *
 * 1. `url` param (Travelpayouts/Aviasales offers): host-allowlisted, converted to a tracked partner link.
 * 2. Otherwise env templates, e.g.
 *    AFFILIATE_FLIGHT_URL="https://partner.example/flights?o={from}&d={to}&dd={depart}&rd={return}&a={adults}&c={cabin}"
 *    AFFILIATE_HOTEL_URL="https://partner.example/hotels?city={city}&in={checkin}&out={checkout}&g={guests}&r={rooms}"
 *    AFFILIATE_CAR_URL="https://partner.example/cars?loc={location}&from={pickup}&to={dropoff}"
 * 3. With neither, users land on /partner-redirect, which explains the setup.
 */
const TEMPLATES: Record<string, string | undefined> = {
  flight: process.env.AFFILIATE_FLIGHT_URL,
  hotel: process.env.AFFILIATE_HOTEL_URL,
  car: process.env.AFFILIATE_CAR_URL,
};

export async function GET(req: Request) {
  const url = new URL(req.url);
  const sp = url.searchParams;
  const type = sp.get("type") ?? "flight";
  console.info("[outbound]", type, sp.toString());

  const partnerUrl = sp.get("url");
  if (partnerUrl && travelpayoutsEnabled() && isAllowedPartnerUrl(partnerUrl)) {
    return NextResponse.redirect(await toPartnerLink(partnerUrl), 302);
  }

  const tpl = TEMPLATES[type];
  if (tpl) {
    const target = tpl.replace(/\{(\w+)\}/g, (_, k: string) => encodeURIComponent(sp.get(k) ?? ""));
    if (/^https:\/\//.test(target)) return NextResponse.redirect(target, 302);
  }
  return NextResponse.redirect(new URL(`/partner-redirect?${sp}`, url.origin), 302);
}
