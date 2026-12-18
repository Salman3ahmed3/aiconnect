"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { formatMoney, isCurrency, type CurrencyCode } from "@/lib/currency";

type Ctx = { currency: CurrencyCode; setCurrency: (c: CurrencyCode) => void; format: (usd: number) => string };
const CurrencyContext = createContext<Ctx>({ currency: "USD", setCurrency: () => {}, format: (u) => formatMoney(u) });

const KEY = "fl_currency";

function guessCurrency(): CurrencyCode {
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "";
  if (tz === "Asia/Karachi") return "PKR";
  if (tz === "Asia/Dubai") return "AED";
  if (tz === "Asia/Riyadh") return "SAR";
  if (tz === "Europe/London") return "GBP";
  if (tz.startsWith("Australia/")) return "AUD";
  if (tz === "Asia/Kolkata" || tz === "Asia/Calcutta") return "INR";
  if (["America/Toronto", "America/Vancouver", "America/Edmonton", "America/Winnipeg", "America/Halifax"].includes(tz)) return "CAD";
  if (tz.startsWith("Europe/")) return "EUR";
  return "USD";
}

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, setState] = useState<CurrencyCode>("USD");
  useEffect(() => {
    const saved = localStorage.getItem(KEY);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate from storage after mount
    setState(isCurrency(saved) ? saved : guessCurrency());
  }, []);
  const setCurrency = useCallback((c: CurrencyCode) => {
    setState(c);
    localStorage.setItem(KEY, c);
  }, []);
  const format = useCallback((usd: number) => formatMoney(usd, currency), [currency]);
  return <CurrencyContext.Provider value={{ currency, setCurrency, format }}>{children}</CurrencyContext.Provider>;
}

export const useCurrency = () => useContext(CurrencyContext);

export function Price({ usd, className }: { usd: number; className?: string }) {
  const { format } = useCurrency();
  return <span className={className}>{format(usd)}</span>;
}
