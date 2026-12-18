"use client";

import { currencies, type CurrencyCode } from "@/lib/currency";
import { useCurrency } from "./CurrencyProvider";
import { cn } from "@/lib/utils";

export function CurrencySelect({ light }: { light?: boolean }) {
  const { currency, setCurrency } = useCurrency();
  return (
    <label className="relative">
      <span className="sr-only">Currency</span>
      <select
        value={currency}
        onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
        className={cn(
          "cursor-pointer appearance-none rounded-full border px-3 py-1.5 text-sm font-semibold",
          light ? "border-white/40 bg-white/10 text-white" : "border-slate-200 bg-white text-ink",
        )}
      >
        {(Object.keys(currencies) as CurrencyCode[]).map((c) => (
          <option key={c} value={c} className="text-ink">
            {c}
          </option>
        ))}
      </select>
    </label>
  );
}
