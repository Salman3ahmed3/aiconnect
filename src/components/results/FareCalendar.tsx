"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useCurrency } from "../ui/CurrencyProvider";
import { addDays, cn, formatDate, isoDate } from "@/lib/utils";

type Day = { date: string; priceUsd: number };

/** Indicative cheapest fares for the next 60 days, bucketed by week, with links into search. */
export function FareCalendar({ from, to }: { from: string; to: string }) {
  const [days, setDays] = useState<Day[] | null>(null);
  const [source, setSource] = useState("sample");
  const { format } = useCurrency();
  useEffect(() => {
    const start = isoDate(addDays(new Date(), 7));
    fetch(`/api/flights/calendar?from=${from}&to=${to}&start=${start}&days=56`)
      .then((r) => r.json())
      .then((j) => {
        setDays(j.days ?? []);
        setSource(j.source ?? "sample");
      })
      .catch(() => setDays([]));
  }, [from, to]);

  const [min, max] = useMemo(() => (days?.length ? [Math.min(...days.map((d) => d.priceUsd)), Math.max(...days.map((d) => d.priceUsd))] : [0, 1]), [days]);

  if (!days) return <div className="skeleton h-56 rounded-2xl" />;
  if (!days.length)
    return (
      <div className="card p-6 text-sm text-slate-600">
        No recent fares recorded for this route yet. <Link className="font-semibold text-brand-700" href={`/flights/search?from=${from}&to=${to}`}>Search your dates</Link> to see current prices.
      </div>
    );

  return (
    <div className="card p-5">
      <div className="flex h-44 items-end gap-[3px]" role="list" aria-label="Indicative fares by departure date">
        {days.map((d) => {
          const h = 20 + ((d.priceUsd - min) / Math.max(1, max - min)) * 80;
          const cheap = d.priceUsd <= min + (max - min) * 0.15;
          return (
            <Link
              key={d.date}
              role="listitem"
              href={`/flights/search?from=${from}&to=${to}&depart=${d.date}`}
              title={`${formatDate(d.date)} · from ~${format(d.priceUsd)}`}
              aria-label={`${formatDate(d.date)}, from about ${format(d.priceUsd)}`}
              className={cn("flex-1 rounded-t transition hover:opacity-80", cheap ? "bg-emerald-500" : "bg-brand-300")}
              style={{ height: `${h}%` }}
            />
          );
        })}
      </div>
      <div className="mt-2 flex justify-between text-xs text-slate-500">
        <span>{formatDate(days[0].date)}</span>
        <span>{formatDate(days[days.length - 1].date)}</span>
      </div>
      <p className="mt-3 flex items-center gap-2 text-xs text-slate-500">
        <span className="inline-block size-2.5 rounded-sm bg-emerald-500" /> Cheapest days ·{" "}
        {source === "sample" ? "Indicative one-way economy estimates" : "Lowest one-way fares travellers found recently"}; tap a bar to search that date.
      </p>
    </div>
  );
}
