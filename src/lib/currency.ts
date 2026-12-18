export type CurrencyCode = "USD" | "PKR" | "GBP" | "EUR" | "AED" | "SAR" | "CAD" | "AUD" | "INR";

// Approximate display rates vs USD. Replace with a live FX feed in production;
// providers return prices in their own currency and we convert only for display.
export const currencies: Record<CurrencyCode, { rate: number; symbol: string; label: string; decimals: number }> = {
  USD: { rate: 1, symbol: "$", label: "US Dollar", decimals: 0 },
  PKR: { rate: 280, symbol: "Rs", label: "Pakistani Rupee", decimals: 0 },
  GBP: { rate: 0.79, symbol: "£", label: "British Pound", decimals: 0 },
  EUR: { rate: 0.92, symbol: "€", label: "Euro", decimals: 0 },
  AED: { rate: 3.6725, symbol: "AED", label: "UAE Dirham", decimals: 0 },
  SAR: { rate: 3.75, symbol: "SAR", label: "Saudi Riyal", decimals: 0 },
  CAD: { rate: 1.37, symbol: "C$", label: "Canadian Dollar", decimals: 0 },
  AUD: { rate: 1.52, symbol: "A$", label: "Australian Dollar", decimals: 0 },
  INR: { rate: 84, symbol: "₹", label: "Indian Rupee", decimals: 0 },
};

export function convert(usd: number, to: CurrencyCode) {
  return usd * currencies[to].rate;
}

export function formatMoney(usd: number, to: CurrencyCode = "USD") {
  const c = currencies[to];
  const v = convert(usd, to);
  const n = new Intl.NumberFormat("en-US", { maximumFractionDigits: c.decimals }).format(Math.round(v));
  return c.symbol.length > 1 && !c.symbol.endsWith("$") ? `${c.symbol} ${n}` : `${c.symbol}${n}`;
}

export function isCurrency(x: unknown): x is CurrencyCode {
  return typeof x === "string" && x in currencies;
}
