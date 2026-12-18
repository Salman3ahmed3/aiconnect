import type { Cabin, FlightQuery } from "./types";
import { getAirport } from "@/data/airports";
import { addDays, isoDate } from "./utils";

const CABINS: Cabin[] = ["economy", "premium", "business", "first"];
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

type Raw = Record<string, string | string[] | undefined> | URLSearchParams;

function get(raw: Raw, key: string) {
  if (raw instanceof URLSearchParams) return raw.get(key) ?? undefined;
  const v = raw[key];
  return Array.isArray(v) ? v[0] : v;
}

function clampInt(v: string | undefined, min: number, max: number, def: number) {
  const n = Number.parseInt(v ?? "", 10);
  if (Number.isNaN(n)) return def;
  return Math.min(max, Math.max(min, n));
}

export type ParseResult = { ok: true; query: FlightQuery } | { ok: false; error: string };

export function parseFlightQuery(raw: Raw, today = new Date()): ParseResult {
  const from = (get(raw, "from") ?? "").toUpperCase();
  const to = (get(raw, "to") ?? "").toUpperCase();
  if (!getAirport(from)) return { ok: false, error: "Choose a valid departure airport." };
  if (!getAirport(to)) return { ok: false, error: "Choose a valid destination airport." };
  if (from === to) return { ok: false, error: "Departure and destination must be different." };

  const todayIso = isoDate(today);
  let depart = get(raw, "depart") ?? "";
  if (!DATE_RE.test(depart) || depart < todayIso) depart = isoDate(addDays(today, 14));
  let ret = get(raw, "return");
  if (ret && (!DATE_RE.test(ret) || ret < depart)) ret = undefined;
  const maxIso = isoDate(addDays(today, 360));
  if (depart > maxIso) return { ok: false, error: "Departure must be within the next 12 months." };

  const adults = clampInt(get(raw, "adults"), 1, 9, 1);
  const children = clampInt(get(raw, "children"), 0, 8, 0);
  const infants = clampInt(get(raw, "infants"), 0, adults, 0);
  if (adults + children > 9) return { ok: false, error: "A maximum of 9 seated passengers per booking." };
  const cabinRaw = (get(raw, "cabin") ?? "economy") as Cabin;
  const cabin = CABINS.includes(cabinRaw) ? cabinRaw : "economy";
  const nonstop = get(raw, "nonstop") === "1";

  return { ok: true, query: { from, to, depart, return: ret || undefined, adults, children, infants, cabin, nonstop } };
}

export function queryToSearchParams(q: FlightQuery) {
  const p = new URLSearchParams({ from: q.from, to: q.to, depart: q.depart, adults: String(q.adults), cabin: q.cabin });
  if (q.return) p.set("return", q.return);
  if (q.children) p.set("children", String(q.children));
  if (q.infants) p.set("infants", String(q.infants));
  if (q.nonstop) p.set("nonstop", "1");
  return p;
}
