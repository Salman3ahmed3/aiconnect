"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { AlertTriangle, BellRing, Filter, Info, X } from "lucide-react";
import type { FlightQuery, Offer, SearchResult } from "@/lib/types";
import { queryToSearchParams } from "@/lib/query";
import { airlineByCode } from "@/data/airlines";
import { addDays, cn, formatDate, formatDuration, isoDate } from "@/lib/utils";
import { OfferCard } from "./OfferCard";
import { Price, useCurrency } from "../ui/CurrencyProvider";
import { PriceAlertDialog } from "../ui/PriceAlertDialog";

type Sort = "best" | "cheapest" | "fastest";
type TimeBand = "night" | "morning" | "afternoon" | "evening";
const bands: Record<TimeBand, [number, number, string]> = {
  night: [0, 6, "00–06"],
  morning: [6, 12, "06–12"],
  afternoon: [12, 18, "12–18"],
  evening: [18, 24, "18–24"],
};

const totalDuration = (o: Offer) => o.slices.reduce((s, x) => s + x.durationMin, 0);
const maxStops = (o: Offer) => Math.max(...o.slices.map((s) => s.stops));
const depHour = (o: Offer) => Number(o.slices[0].segments[0].departAt.slice(11, 13));

export function Results({ query }: { query: FlightQuery }) {
  const [data, setData] = useState<SearchResult | null>(null);
  const [error, setError] = useState("");
  const [sort, setSort] = useState<Sort>("best");
  const [stops, setStops] = useState<Set<number>>(new Set());
  const [carriers, setCarriers] = useState<Set<string>>(new Set());
  const [times, setTimes] = useState<Set<TimeBand>>(new Set());
  const [maxPrice, setMaxPrice] = useState<number | null>(null);
  const [bagsOnly, setBagsOnly] = useState(false);
  const [limit, setLimit] = useState(12);
  const [showFilters, setShowFilters] = useState(false);
  const [alertOpen, setAlertOpen] = useState(false);
  const key = queryToSearchParams(query).toString();

  useEffect(() => {
    let cancelled = false;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reset state for a new search
    setData(null);
    setError("");
    setLimit(12);
    setStops(new Set());
    setCarriers(new Set());
    setTimes(new Set());
    setMaxPrice(null);
    fetch(`/api/flights/search?${key}`)
      .then(async (r) => {
        const json = await r.json();
        if (!r.ok) throw new Error(json.error ?? "Search failed");
        return json as SearchResult;
      })
      .then((d) => {
        if (cancelled) return;
        setData(d);
        window.gtag?.("event", "view_search_results", { search_term: `${query.from}-${query.to}`, results: d.offers.length });
      })
      .catch((e: Error) => !cancelled && setError(e.message));
    return () => {
      cancelled = true;
    };
  }, [key, query.from, query.to]);

  const offers = useMemo(() => data?.offers ?? [], [data]);
  const priceRange = useMemo(() => {
    if (!offers.length) return [0, 0];
    const p = offers.map((o) => o.priceUsd);
    return [Math.min(...p), Math.max(...p)];
  }, [offers]);

  const allCarriers = useMemo(() => {
    const m = new Map<string, number>();
    for (const o of offers) m.set(o.validatingCarrier, Math.min(m.get(o.validatingCarrier) ?? Infinity, o.priceUsd));
    return [...m.entries()].sort((a, b) => a[1] - b[1]);
  }, [offers]);

  const stopOptions = useMemo(() => {
    const m = new Map<number, number>();
    for (const o of offers) {
      const s = Math.min(maxStops(o), 2);
      m.set(s, Math.min(m.get(s) ?? Infinity, o.priceUsd));
    }
    return [...m.entries()].sort((a, b) => a[0] - b[0]);
  }, [offers]);

  const filtered = useMemo(() => {
    return offers.filter((o) => {
      if (stops.size && !stops.has(Math.min(maxStops(o), 2))) return false;
      if (carriers.size && !carriers.has(o.validatingCarrier)) return false;
      if (times.size && ![...times].some((t) => depHour(o) >= bands[t][0] && depHour(o) < bands[t][1])) return false;
      if (maxPrice !== null && o.priceUsd > maxPrice) return false;
      if (bagsOnly && !o.baggage?.checked) return false;
      return true;
    });
  }, [offers, stops, carriers, times, maxPrice, bagsOnly]);

  const sorted = useMemo(() => {
    if (!filtered.length) return { best: [], cheapest: [], fastest: [] } as Record<Sort, Offer[]>;
    const minP = Math.min(...filtered.map((o) => o.priceUsd));
    const minD = Math.min(...filtered.map(totalDuration));
    const score = (o: Offer) => (o.priceUsd / minP) * 0.65 + (totalDuration(o) / minD) * 0.35 + maxStops(o) * 0.04;
    return {
      best: [...filtered].sort((a, b) => score(a) - score(b)),
      cheapest: [...filtered].sort((a, b) => a.priceUsd - b.priceUsd),
      fastest: [...filtered].sort((a, b) => totalDuration(a) - totalDuration(b)),
    };
  }, [filtered]);

  const list = sorted[sort];
  const activeFilters = stops.size + carriers.size + times.size + (maxPrice !== null ? 1 : 0) + (bagsOnly ? 1 : 0);
  const toggle = <T,>(set: Set<T>, v: T, fn: (s: Set<T>) => void) => {
    const n = new Set(set);
    if (n.has(v)) n.delete(v);
    else n.add(v);
    fn(n);
  };
  const reset = () => {
    setStops(new Set());
    setCarriers(new Set());
    setTimes(new Set());
    setMaxPrice(null);
    setBagsOnly(false);
  };

  const filters = (
    <div className="space-y-6">
      <FilterGroup title="Stops">
        {stopOptions.map(([s, p]) => (
          <Check key={s} checked={stops.has(s)} onChange={() => toggle(stops, s, setStops)} label={s === 0 ? "Direct" : s === 1 ? "1 stop" : "2+ stops"} price={p} />
        ))}
      </FilterGroup>
      <FilterGroup title="Departure time">
        <div className="grid grid-cols-2 gap-2">
          {(Object.keys(bands) as TimeBand[]).map((t) => (
            <button key={t} onClick={() => toggle(times, t, setTimes)} className={cn("chip justify-center capitalize", times.has(t) && "chip-active")} aria-pressed={times.has(t)}>
              <span className="flex flex-col items-center leading-tight">
                <span>{t}</span>
                <span className="text-[11px] font-normal text-slate-500">{bands[t][2]}</span>
              </span>
            </button>
          ))}
        </div>
      </FilterGroup>
      {priceRange[1] > priceRange[0] && (
        <FilterGroup title="Max price">
          <input
            type="range"
            min={priceRange[0]}
            max={priceRange[1]}
            step={1}
            value={maxPrice ?? priceRange[1]}
            onChange={(e) => setMaxPrice(Number(e.target.value) >= priceRange[1] ? null : Number(e.target.value))}
            className="w-full accent-brand-600"
            aria-label="Maximum price"
          />
          <p className="mt-1 text-sm text-slate-600">Up to <Price usd={maxPrice ?? priceRange[1]} className="font-semibold text-ink" /></p>
        </FilterGroup>
      )}
      {offers.some((o) => o.baggage) && (
        <FilterGroup title="Baggage">
          <Check checked={bagsOnly} onChange={() => setBagsOnly((v) => !v)} label="Checked bag included" />
        </FilterGroup>
      )}
      <FilterGroup title="Airlines">
        {allCarriers.map(([c, p]) => (
          <Check key={c} checked={carriers.has(c)} onChange={() => toggle(carriers, c, setCarriers)} label={airlineByCode.get(c)?.name ?? c} price={p} />
        ))}
      </FilterGroup>
      {activeFilters > 0 && <button onClick={reset} className="text-sm font-semibold text-brand-700">Clear all filters</button>}
    </div>
  );

  return (
    <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
      <aside className="hidden lg:block">
        {(!data || offers.length > 0) && (
          <div className="card sticky top-24 max-h-[calc(100dvh-7rem)] overflow-auto p-5">{data ? filters : <SkeletonFilters />}</div>
        )}
      </aside>

      <section aria-label="Flight results" className="min-w-0 space-y-4">
        <DateStrip query={query} />

        {data?.notice === "sample" && (
          <div className="flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
            <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
            <p><b>Demo mode:</b> these are sample fares generated for this route, not live prices. Connect a flight data provider to show bookable fares.</p>
          </div>
        )}
        {data?.notice === "cached" && offers.length > 0 && (
          <div className="flex gap-3 rounded-xl border border-brand-100 bg-brand-50 p-3 text-sm text-brand-900">
            <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
            <p>These are the lowest fares travellers found for these dates in the last 48 hours, per adult. The live price is confirmed when you click through.</p>
          </div>
        )}

        <div className="flex items-center gap-2">
          <div role="tablist" aria-label="Sort results" className="grid flex-1 grid-cols-3 overflow-hidden rounded-xl border border-slate-200 bg-white">
            {(["best", "cheapest", "fastest"] as Sort[]).map((s) => (
              <button key={s} role="tab" aria-selected={sort === s} onClick={() => setSort(s)} className={cn("border-b-[3px] px-3 py-2.5 text-left transition", sort === s ? "border-brand-600 bg-brand-50" : "border-transparent hover:bg-slate-50")}>
                <span className="block text-sm font-bold capitalize">{s}</span>
                <span className="block text-xs text-slate-500">
                  {sorted[s][0] ? (<><Price usd={sorted[s][0].priceUsd} /> · {formatDuration(totalDuration(sorted[s][0]))}</>) : "—"}
                </span>
              </button>
            ))}
          </div>
          <button onClick={() => setShowFilters(true)} className="btn-ghost h-[58px] lg:hidden" aria-label="Filters">
            <Filter className="size-4" /> {activeFilters > 0 && <span className="rounded-full bg-brand-600 px-1.5 text-xs text-white">{activeFilters}</span>}
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-slate-600" aria-live="polite">
            {data ? `${filtered.length} of ${offers.length} results` : "Searching airlines and travel sites…"}
          </p>
          <button onClick={() => setAlertOpen(true)} className="flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800">
            <BellRing className="size-4" /> Track prices
          </button>
        </div>

        {error && (
          <div role="alert" className="card flex items-start gap-3 p-5 text-red-700">
            <AlertTriangle className="size-5 shrink-0" /> <p>{error}</p>
          </div>
        )}

        {!data && !error && Array.from({ length: 5 }).map((_, i) => <div key={i} className="skeleton h-36 rounded-2xl" />)}

        {data && offers.length === 0 && (
          <div className="card p-8 text-center">
            <p className="font-semibold">We don’t have a recent fare for these exact dates.</p>
            <p className="mt-1 text-sm text-slate-600">Try a nearby date above, or run a live search with our partner.</p>
            {data.fallbackUrl && (
              <a href={data.fallbackUrl} target="_blank" rel="nofollow sponsored noopener" className="btn-brand mt-4">Search live prices</a>
            )}
          </div>
        )}
        {data && offers.length > 0 && list.length === 0 && (
          <div className="card p-8 text-center">
            <p className="font-semibold">No flights match your filters.</p>
            <button onClick={reset} className="btn-ghost mt-4">Clear filters</button>
          </div>
        )}

        {list.slice(0, limit).map((o, i) => (
          <OfferCard key={o.id} offer={o} tag={i === 0 && sort === "best" ? "Best value" : o.id === sorted.cheapest[0]?.id ? "Cheapest" : undefined} />
        ))}

        {list.length > limit && (
          <button onClick={() => setLimit((l) => l + 12)} className="btn-ghost w-full">Show more results</button>
        )}

        {data && (
          <p className="pt-2 text-xs text-slate-500">
            {offers[0]?.priceBasis === "per-adult" ? "Prices are per adult and may change." : `Prices are totals for ${query.adults + query.children + query.infants} traveller(s) and may change.`} {data.live ? `Data from ${data.provider}.` : ""} Times are local. Always check the final price, baggage and fare rules on the booking site.
          </p>
        )}
      </section>

      {showFilters && (
        <div className="fixed inset-0 z-[60] lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
          <div className="absolute inset-0 bg-ink/50" onClick={() => setShowFilters(false)} />
          <div className="absolute inset-x-0 bottom-0 max-h-[85dvh] overflow-auto rounded-t-3xl bg-white p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold">Filters</h2>
              <button onClick={() => setShowFilters(false)} aria-label="Close filters"><X className="size-6" /></button>
            </div>
            {filters}
            <button onClick={() => setShowFilters(false)} className="btn-brand sticky bottom-0 mt-6 w-full">Show {filtered.length} results</button>
          </div>
        </div>
      )}
      <PriceAlertDialog open={alertOpen} onClose={() => setAlertOpen(false)} from={query.from} to={query.to} depart={query.depart} />
    </div>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-bold text-ink">{title}</legend>
      <div className="space-y-1.5">{children}</div>
    </fieldset>
  );
}

function Check({ checked, onChange, label, price }: { checked: boolean; onChange: () => void; label: string; price?: number }) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 rounded-lg px-1 py-1 text-sm hover:bg-slate-50">
      <input type="checkbox" checked={checked} onChange={onChange} className="size-4 accent-brand-600" />
      <span className="flex-1 truncate">{label}</span>
      {price !== undefined && <Price usd={price} className="shrink-0 pr-1 text-xs text-slate-500" />}
    </label>
  );
}

function SkeletonFilters() {
  return <div className="space-y-4">{Array.from({ length: 6 }).map((_, i) => <div key={i} className="skeleton h-6 rounded" />)}</div>;
}

function DateStrip({ query }: { query: FlightQuery }) {
  const { format } = useCurrency();
  const [days, setDays] = useState<{ date: string; priceUsd: number }[] | null>(null);
  const [approx, setApprox] = useState(false);
  const today = isoDate(new Date());
  const start = (() => {
    const s = isoDate(addDays(new Date(`${query.depart}T00:00:00Z`), -3));
    return s < today ? today : s;
  })();
  useEffect(() => {
    fetch(`/api/flights/calendar?${queryToSearchParams(query)}&start=${start}&days=7&exact=1`)
      .then((r) => r.json())
      .then((j) => {
        setDays(j.days ?? []);
        setApprox(j.source !== "sample");
      })
      .catch(() => setDays([]));
    // eslint-disable-next-line react-hooks/exhaustive-deps -- query identity changes every render; key on its serialised form
  }, [queryToSearchParams(query).toString(), start]);

  if (!days) return <div className="skeleton h-[72px] rounded-xl" />;
  if (!days.length) return null;
  const min = Math.min(...days.map((d) => d.priceUsd));
  const tripLen = query.return ? (Date.parse(query.return) - Date.parse(query.depart)) / 86400000 : 0;

  return (
    <nav aria-label="Nearby dates" className="grid grid-cols-7 overflow-hidden rounded-xl border border-slate-200 bg-white">
      {days.map((d) => {
        const ret = query.return ? isoDate(addDays(new Date(`${d.date}T00:00:00Z`), tripLen)) : undefined;
        const href = `/flights/search?${queryToSearchParams({ ...query, depart: d.date, return: ret })}`;
        const active = d.date === query.depart;
        return (
          <Link key={d.date} href={href} className={cn("border-r border-slate-100 px-1 py-2.5 text-center last:border-r-0 hover:bg-slate-50", active && "bg-brand-50 shadow-[inset_0_-3px_0_var(--color-brand-600)]")}>
            <span className="block text-[11px] text-slate-500 sm:text-xs">{formatDate(d.date)}</span>
            <span className={cn("block text-xs font-bold sm:text-sm", d.priceUsd === min ? "text-emerald-600" : "text-ink")}>{approx ? "~" : ""}{format(d.priceUsd)}</span>
          </Link>
        );
      })}
    </nav>
  );
}
