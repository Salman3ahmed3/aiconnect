"use client";

import { useEffect, useRef, useState } from "react";
import { Minus, Plus, Users } from "lucide-react";
import type { Cabin } from "@/lib/types";

export const cabinLabels: Record<Cabin, string> = { economy: "Economy", premium: "Premium economy", business: "Business", first: "First" };

type Pax = { adults: number; children: number; infants: number; cabin: Cabin };

export function PassengerPicker({ value, onChange }: { value: Pax; onChange: (v: Pax) => void }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onDoc = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && setOpen(false);
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);
  const total = value.adults + value.children + value.infants;

  const row = (key: "adults" | "children" | "infants", label: string, hint: string, min: number, max: number) => (
    <div className="flex items-center justify-between py-2.5">
      <div>
        <p className="font-semibold text-ink">{label}</p>
        <p className="text-xs text-slate-500">{hint}</p>
      </div>
      <div className="flex items-center gap-3">
        <button type="button" aria-label={`Fewer ${label.toLowerCase()}`} disabled={value[key] <= min} onClick={() => onChange({ ...value, [key]: value[key] - 1 })} className="grid size-8 place-items-center rounded-full border border-slate-300 disabled:opacity-30">
          <Minus className="size-4" />
        </button>
        <span className="w-4 text-center font-semibold tabular-nums" aria-live="polite">{value[key]}</span>
        <button type="button" aria-label={`More ${label.toLowerCase()}`} disabled={value[key] >= max} onClick={() => onChange({ ...value, [key]: value[key] + 1 })} className="grid size-8 place-items-center rounded-full border border-slate-300 disabled:opacity-30">
          <Plus className="size-4" />
        </button>
      </div>
    </div>
  );

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="relative h-16 w-full rounded-xl border border-slate-200 bg-white pt-5 pr-3 pl-11 text-left text-[15px] font-semibold text-ink focus:border-brand-500 focus:ring-4 focus:ring-brand-100 focus:outline-none"
      >
        <span className="absolute top-2 left-11 text-[11px] font-semibold tracking-wide text-slate-500 uppercase">Travellers & class</span>
        <Users className="absolute top-1/2 left-4 size-5 -translate-y-1/2 text-slate-400" aria-hidden />
        <span className="block truncate">{total} {total === 1 ? "traveller" : "travellers"}, {cabinLabels[value.cabin]}</span>
      </button>
      {open && (
        <div className="absolute top-full right-0 z-40 mt-2 w-80 rounded-xl border border-slate-200 bg-white p-4 shadow-pop">
          {row("adults", "Adults", "12+ years", 1, 9 - value.children)}
          {row("children", "Children", "2–11 years", 0, 9 - value.adults)}
          {row("infants", "Infants", "Under 2, on lap", 0, value.adults)}
          <div className="mt-3 border-t border-slate-100 pt-3">
            <p className="mb-2 text-sm font-semibold text-ink">Cabin class</p>
            <div className="grid grid-cols-2 gap-2">
              {(Object.keys(cabinLabels) as Cabin[]).map((c) => (
                <button key={c} type="button" onClick={() => onChange({ ...value, cabin: c })} className={`chip justify-center ${value.cabin === c ? "chip-active" : ""}`}>
                  {cabinLabels[c]}
                </button>
              ))}
            </div>
          </div>
          <button type="button" onClick={() => setOpen(false)} className="btn-brand mt-4 w-full py-2.5">Done</button>
        </div>
      )}
    </div>
  );
}
