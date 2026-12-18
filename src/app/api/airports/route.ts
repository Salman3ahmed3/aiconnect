import { NextResponse } from "next/server";
import { searchAirports } from "@/data/airports";

export async function GET(req: Request) {
  const q = new URL(req.url).searchParams.get("q") ?? "";
  return NextResponse.json(searchAirports(q.slice(0, 40), 8), {
    headers: { "Cache-Control": "public, s-maxage=86400" },
  });
}
