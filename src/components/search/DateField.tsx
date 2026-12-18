"use client";

import { useId } from "react";
import { CalendarDays } from "lucide-react";
import { cn } from "@/lib/utils";

export function DateField({ label, value, onChange, min, max, disabled, placeholder, className }: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  min?: string;
  max?: string;
  disabled?: boolean;
  placeholder?: string;
  className?: string;
}) {
  const id = useId();
  return (
    <div className={cn("relative", className)}>
      <label htmlFor={id} className="pointer-events-none absolute top-2 left-11 z-10 text-[11px] font-semibold tracking-wide text-slate-500 uppercase">
        {label}
      </label>
      <CalendarDays className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-slate-400" aria-hidden />
      <input
        id={id}
        type="date"
        value={value}
        min={min}
        max={max}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        aria-label={placeholder ? `${label} (${placeholder})` : label}
        className="h-16 w-full rounded-xl border border-slate-200 bg-white pt-5 pr-3 pl-11 text-[15px] font-semibold text-ink focus:border-brand-500 focus:ring-4 focus:ring-brand-100 focus:outline-none disabled:bg-slate-50 disabled:text-slate-400"
      />
    </div>
  );
}
