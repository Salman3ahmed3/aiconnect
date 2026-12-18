"use client";

import { useState } from "react";
import { ChevronDown, Luggage, Briefcase, Leaf } from "lucide-react";
import type { Offer, Slice } from "@/lib/types";
import { airlineByCode } from "@/data/airlines";
import { getAirport } from "@/data/airports";
import { cn, formatDate, formatDuration } from "@/lib/utils";
import { Price } from "../ui/CurrencyProvider";
import { AirlineBadge } from "../ui/AirlineBadge";

const time = (iso: string) => iso.slice(11, 16);
const dayDiff = (a: string, b: string) => Math.round((Date.parse(`${b.slice(0, 10)}T00:00:00Z`) - Date.parse(`${a.slice(0, 10)}T00:00:00Z`)) / 86400000);

function SliceRow({ s }: { s: Slice }) {
  const first = s.segments[0];
  const last = s.segments[s.segments.length - 1];
  const plus = dayDiff(first.departAt, last.arriveAt);
  const carriers = [...new Set(s.segments.map((x) => x.carrier))];
  return (
    <div className="grid grid-cols-[auto_1fr] items-center gap-4 sm:grid-cols-[160px_1fr]">
      <div className="flex items-center gap-2">
        <AirlineBadge code={carriers[0]} />
        <span className="hidden text-sm text-slate-600 sm:block">
          {carriers.map((c) => airlineByCode.get(c)?.name ?? c).join(" + ")}
        </span>
      </div>
      <div className="flex items-center gap-3">
        <div className="text-right">
          <p className="text-lg font-bold tabular-nums">{time(first.departAt)}</p>
          <p className="text-xs font-semibold text-slate-500">{first.from}</p>
        </div>
        <div className="flex flex-1 flex-col items-center px-1">
          <p className="text-xs text-slate-500">{formatDuration(s.durationMin)}</p>
          <div className="relative my-1 h-px w-full bg-slate-300">
            {s.segments.slice(1).map((seg, i) => (
              <span key={i} className="absolute top-1/2 size-2 -translate-y-1/2 rounded-full border-2 border-white bg-accent-500" style={{ left: `${((i + 1) / s.segments.length) * 100}%` }} />
            ))}
          </div>
          <p className={cn("text-xs font-semibold", s.stops === 0 ? "text-emerald-600" : "text-slate-600")}>
            {s.stops === 0
              ? "Direct"
              : s.detailed === false
                ? `${s.stops} stop${s.stops > 1 ? "s" : ""}`
                : `${s.stops} stop · ${s.segments.slice(0, -1).map((x) => x.to).join(", ")}`}
          </p>
        </div>
        <div>
          <p className="text-lg font-bold tabular-nums">
            {time(last.arriveAt)}
            {plus > 0 && <sup className="ml-0.5 text-xs font-semibold text-red-600">+{plus}</sup>}
          </p>
          <p className="text-xs font-semibold text-slate-500">{last.to}</p>
        </div>
      </div>
    </div>
  );
}

export function OfferCard({ offer, tag }: { offer: Offer; tag?: string }) {
  const [open, setOpen] = useState(false);
  const airline = airlineByCode.get(offer.validatingCarrier);
  return (
    <article className="card overflow-hidden transition hover:border-brand-200">
      <div className="grid gap-4 p-4 sm:p-5 md:grid-cols-[1fr_200px]">
        <div className="space-y-4">
          {tag && <span className="inline-block rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-bold text-emerald-700">{tag}</span>}
          {offer.slices.map((s, i) => <SliceRow key={i} s={s} />)}
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
            {offer.baggage ? (
              <>
                <span className="flex items-center gap-1"><Briefcase className="size-3.5" /> Cabin bag</span>
                <span className={cn("flex items-center gap-1", offer.baggage.checked === 0 && "text-amber-700")}>
                  <Luggage className="size-3.5" /> {offer.baggage.checked ? `${offer.baggage.checked} checked bag${offer.baggage.checked > 1 ? "s" : ""}` : "No checked bag"}
                </span>
              </>
            ) : (
              <span className="flex items-center gap-1"><Luggage className="size-3.5" /> Baggage shown on booking site</span>
            )}
            {offer.refundable && <span className="text-emerald-700">Refundable</span>}
            {offer.slices.every((s) => s.stops === 0) && <span className="flex items-center gap-1 text-emerald-700"><Leaf className="size-3.5" /> Lower CO₂ (direct)</span>}
            <button onClick={() => setOpen((v) => !v)} className="ml-auto flex items-center gap-1 font-semibold text-brand-700" aria-expanded={open}>
              Details <ChevronDown className={cn("size-4 transition", open && "rotate-180")} />
            </button>
          </div>
        </div>
        <div className="flex flex-row items-center justify-between gap-3 border-t border-slate-100 pt-4 md:flex-col md:items-stretch md:justify-center md:border-t-0 md:border-l md:pt-0 md:pl-5">
          <div className="md:text-center">
            {offer.seatsLeft && <p className="text-xs font-semibold text-red-600">{offer.seatsLeft} seat{offer.seatsLeft > 1 ? "s" : ""} left at this price</p>}
            <Price usd={offer.priceUsd} className="block font-display text-2xl font-extrabold text-ink" />
            <p className="text-xs text-slate-500">
              {offer.priceBasis === "per-adult" ? "per adult · recent fare" : "total"}
              {offer.source === "sample" ? " · sample fare" : ""}
            </p>
          </div>
          <a
            href={offer.deepLink}
            rel="nofollow sponsored noopener"
            target={offer.source === "travelpayouts" ? "_blank" : undefined}
            onClick={() => window.gtag?.("event", "select_item", { item_id: offer.id, item_brand: offer.validatingCarrier, value: offer.priceUsd, currency: "USD" })}
            className="btn-brand min-w-32"
          >
            View deal
          </a>
          <p className="hidden text-center text-xs text-slate-500 md:block">on {airline?.name ?? offer.validatingCarrier}</p>
        </div>
      </div>
      {open && (
        <div className="border-t border-slate-100 bg-slate-50/60 p-4 sm:p-5">
          {offer.slices.some((s) => s.detailed === false) && (
            <p className="mb-3 rounded-lg bg-brand-50 px-3 py-2 text-xs text-brand-800">
              Flight numbers, layovers and baggage for this fare are confirmed on the booking site.
            </p>
          )}
          {offer.slices.filter((s) => s.detailed !== false).map((s, i) => (
            <div key={i} className="mb-4 last:mb-0">
              <p className="mb-2 text-sm font-bold">{i === 0 ? "Outbound" : "Return"} · {formatDate(s.segments[0].departAt.slice(0, 10))}</p>
              <ol className="space-y-3 border-l-2 border-slate-200 pl-4">
                {s.segments.map((seg, j) => {
                  const next = s.segments[j + 1];
                  const lay = next ? (Date.parse(`${next.departAt}:00Z`) - Date.parse(`${seg.arriveAt}:00Z`)) / 60000 : 0;
                  return (
                    <li key={j} className="text-sm">
                      <p><b>{time(seg.departAt)}</b> {getAirport(seg.from)?.name ?? seg.from} ({seg.from})</p>
                      <p className="text-slate-500">{airlineByCode.get(seg.carrier)?.name ?? seg.carrier} {seg.flightNumber}{seg.aircraft ? ` · ${seg.aircraft}` : ""} · {formatDuration(seg.durationMin)}</p>
                      <p><b>{time(seg.arriveAt)}</b> {getAirport(seg.to)?.name ?? seg.to} ({seg.to})</p>
                      {next && lay > 0 && <p className="mt-2 rounded-lg bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-800">Layover in {getAirport(seg.to)?.city ?? seg.to}: {formatDuration(lay)}</p>}
                    </li>
                  );
                })}
              </ol>
            </div>
          ))}
          {airline && <p className="mt-3 text-xs text-slate-500">Baggage: {airline.baggageNote} Always confirm the fare rules before booking.</p>}
        </div>
      )}
    </article>
  );
}
