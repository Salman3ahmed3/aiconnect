import { NextResponse } from "next/server";
import { z } from "zod";
import { captureLead } from "@/lib/leads";
import { clientIp, rateLimit } from "@/lib/rate-limit";

const schema = z.object({ email: z.string().trim().email().max(200), home: z.string().max(3).optional() });

export async function POST(req: Request) {
  if (!rateLimit(`sub:${clientIp(req)}`, 5).ok) return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  try {
    await captureLead("newsletter", parsed.data);
  } catch {
    return NextResponse.json({ error: "Could not subscribe right now." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
