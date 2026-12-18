import Link from "next/link";
import { site } from "@/lib/site";

export function LogoMark({ className = "size-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect width="32" height="32" rx="9" fill="#0b5cff" />
      <path d="M7 19.5c3.5-7 11-10.5 18-9" stroke="#ff9a0a" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      <path d="M9.5 23.5 21 12l2.6 2.6-6.8 2.4-2.2 5.9-1.7-1.7.9-3.5-3.4 3.6z" fill="#fff" />
    </svg>
  );
}

export function Logo({ light }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label={`${site.name} home`}>
      <LogoMark />
      <span className={`font-display text-xl font-extrabold tracking-tight ${light ? "text-white" : "text-ink"}`}>
        {site.name.slice(0, 4)}
        <span className="text-accent-500">{site.name.slice(4)}</span>
      </span>
    </Link>
  );
}
