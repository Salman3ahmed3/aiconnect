import { NextResponse } from "next/server";
import { z } from "zod";
import { getAirport } from "@/data/airports";
import { captureLead } from "@/lib/leads";
import { clientIp, rateLimit } from "@/lib/rate-limit";

const schema = z.object({
  email: z.string().trim().email().max(200),
  from: z.string().length(3).refine((c) => !!getAirport(c), "Unknown airport"),
  to: z.string().length(3).refine((c) => !!getAirport(c), "Unknown airport"),
  depart: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  targetPriceUsd: z.number().positive().max(100000).optional(),
  consent: z.literal(true),
});

export async function POST(req: Request) {
  if (!rateLimit(`alert:${clientIp(req)}`, 10).ok) return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid input" }, { status: 400 });
  try {
    await captureLead("price_alert", parsed.data);
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Could not save your alert. Please try again." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
