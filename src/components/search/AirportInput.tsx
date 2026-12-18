"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { MapPin, Plane } from "lucide-react";
import { getAirport, searchAirports, type Airport } from "@/data/airports";
import { cn } from "@/lib/utils";

type Props = {
  label: string;
  value: string; // IATA code
  onChange: (code: string) => void;
  placeholder?: string;
  icon?: "from" | "to";
  className?: string;
};

export function AirportInput({ label, value, onChange, placeholder, icon = "from", className }: Props) {
  const id = useId();
  const listId = `${id}-list`;
  const selected = getAirport(value);
  const [text, setText] = useState(selected ? `${selected.city} (${selected.code})` : "");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const a = getAirport(value);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- keep text in sync when value changes externally (swap)
    setText(a ? `${a.city} (${a.code})` : "");
  }, [value]);

  const results = useMemo<Airport[]>(() => {
    if (!open) return [];
    const q = text.replace(/\s*\([A-Z]{3}\)$/, "");
    return searchAirports(q, 7);
  }, [text, open]);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  function pick(a: Airport) {
    onChange(a.code);
    setText(`${a.city} (${a.code})`);
    setOpen(false);
  }

  const Icon = icon === "from" ? Plane : MapPin;

  return (
    <div ref={ref} className={cn("relative", className)}>
      <label htmlFor={id} className="pointer-events-none absolute top-2 left-11 text-[11px] font-semibold tracking-wide text-slate-500 uppercase">
        {label}
      </label>
      <Icon className={cn("pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-slate-400", icon === "from" && "-rotate-45")} aria-hidden />
      <input
        id={id}
        role="combobox"
        aria-expanded={open && results.length > 0}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={open && results[active] ? `${listId}-${results[active].code}` : undefined}
        autoComplete="off"
        spellCheck={false}
        value={text}
        placeholder={placeholder ?? "City or airport"}
        onFocus={(e) => {
          e.target.select();
          setOpen(true);
        }}
        onChange={(e) => {
          setText(e.target.value);
          setActive(0);
          setOpen(true);
        }}
        onBlur={() => {
          // Auto-pick the top match when the user tabs away with partial text.
          setTimeout(() => {
            const a = getAirport(value);
            if (!text.trim()) return;
            if (!a || !text.includes(a.code)) {
              const top = searchAirports(text, 1)[0];
              if (top) pick(top);
            }
          }, 120);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") {
            e.preventDefault();
            setActive((i) => Math.min(i + 1, results.length - 1));
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setActive((i) => Math.max(i - 1, 0));
          } else if (e.key === "Enter" && open && results[active]) {
            e.preventDefault();
            pick(results[active]);
          } else if (e.key === "Escape") setOpen(false);
        }}
        className="h-16 w-full rounded-xl border border-slate-200 bg-white pt-5 pr-3 pl-11 text-[15px] font-semibold text-ink placeholder:font-normal placeholder:text-slate-400 focus:border-brand-500 focus:ring-4 focus:ring-brand-100 focus:outline-none"
      />
      {open && results.length > 0 && (
        <ul id={listId} role="listbox" className="absolute top-full right-0 left-0 z-40 mt-2 max-h-80 overflow-auto rounded-xl border border-slate-200 bg-white p-1.5 shadow-pop sm:min-w-80">
          {results.map((a, i) => (
            <li
              key={a.code}
              id={`${listId}-${a.code}`}
              role="option"
              aria-selected={i === active}
              onMouseDown={(e) => {
                e.preventDefault();
                pick(a);
              }}
              onMouseEnter={() => setActive(i)}
              className={cn("flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2.5", i === active && "bg-brand-50")}
            >
              <span className="min-w-0">
                <span className="block truncate font-semibold text-ink">{a.city}, {a.country}</span>
                <span className="block truncate text-sm text-slate-500">{a.name}</span>
              </span>
              <span className="rounded-md bg-slate-100 px-2 py-1 font-mono text-xs font-bold text-slate-700">{a.code}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
