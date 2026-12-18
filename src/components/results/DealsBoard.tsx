"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, TrendingDown } from "lucide-react";
import { getAirport } from "@/data/airports";
import type { Route } from "@/data/routes";
import { useCurrency } from "../ui/CurrencyProvider";
import { addDays, formatDate, isoDate } from "@/lib/utils";

type Row = Route & { date: string; priceUsd: number; avgUsd: number };

export function DealsBoard({ routes }: { routes: Route[] }) {
  const [rows, setRows] = useState<Row[] | null>(null);
  const { format } = useCurrency();
  useEffect(() => {
    const start = isoDate(addDays(new Date(), 10));
    Promise.all(
      routes.map(async (r) => {
        const j = await fetch(`/api/flights/calendar?from=${r.from}&to=${r.to}&start=${start}&days=60`).then((x) => x.json());
        const days = (j.days ?? []) as { date: string; priceUsd: number }[];
        if (!days.length) return null;
        const best = days.reduce((a, b) => (b.priceUsd < a.priceUsd ? b : a), days[0]);
        const avg = days.reduce((s, d) => s + d.priceUsd, 0) / Math.max(1, days.length);
        return { ...r, date: best.date, priceUsd: best.priceUsd, avgUsd: avg };
      }),
    )
      .then((x) => setRows(x.filter((r): r is Row => r !== null).sort((a, b) => a.priceUsd / a.avgUsd - b.priceUsd / b.avgUsd)))
      .catch(() => setRows([]));
  }, [routes]);

  if (rows && !rows.length) return <p className="card p-6 text-slate-600">No recent fares available right now — check back soon.</p>;
  if (!rows) return <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{routes.map((r) => <div key={r.slug} className="skeleton h-40 rounded-2xl" />)}</div>;

  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {rows.map((r) => {
        const save = Math.round((1 - r.priceUsd / r.avgUsd) * 100);
        return (
          <li key={r.slug} className="card flex flex-col p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-500">{r.from} → {r.to}</span>
              {save > 0 && <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-bold text-emerald-700"><TrendingDown className="size-3.5" /> {save}% below avg</span>}
            </div>
            <h3 className="mt-2 font-sans text-lg font-bold">{getAirport(r.from)!.city} to {getAirport(r.to)!.city}</h3>
            <p className="text-sm text-slate-500">Cheapest day: {formatDate(r.date)}</p>
            <p className="mt-3 font-display text-3xl font-extrabold">~{format(r.priceUsd)}</p>
            <p className="text-xs text-slate-500">one-way, per adult · may change</p>
            <Link href={`/flights/search?from=${r.from}&to=${r.to}&depart=${r.date}`} className="btn-brand mt-4">Check this date <ArrowRight className="size-4" /></Link>
          </li>
        );
      })}
    </ul>
  );
}
