import { hash } from "@/lib/utils";

const palette = ["#0b5cff", "#e11d48", "#059669", "#7c3aed", "#ea580c", "#0891b2", "#4f46e5", "#be123c", "#15803d", "#b45309"];

/** Neutral code badge (we don't use airline logos without a licence). */
export function AirlineBadge({ code, size = 36 }: { code: string; size?: number }) {
  const bg = palette[hash(code) % palette.length];
  return (
    <span
      className="grid shrink-0 place-items-center rounded-lg font-mono text-xs font-bold text-white"
      style={{ width: size, height: size, background: bg }}
      aria-hidden
    >
      {code}
    </span>
  );
}
