"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BedDouble, Car, Menu, Plane, Tag, X, Compass, BellRing } from "lucide-react";
import { Logo } from "./Logo";
import { CurrencySelect } from "../ui/CurrencySelect";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/flights", label: "Flights", icon: Plane },
  { href: "/hotels", label: "Hotels", icon: BedDouble },
  { href: "/cars", label: "Car hire", icon: Car },
  { href: "/deals", label: "Deals", icon: Tag },
  { href: "/destinations", label: "Explore", icon: Compass },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const transparent = pathname === "/";
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  // Close the mobile menu on navigation (adjust state during render, not in an effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  const light = transparent && !scrolled && !open;

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-colors",
        light ? "bg-transparent" : "border-b border-slate-200/70 bg-white/90 backdrop-blur",
        transparent && "-mb-[68px]",
      )}
    >
      <div className="container-x flex h-[68px] items-center justify-between gap-4">
        <Logo light={light} />
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {nav.map(({ href, label, icon: Icon }) => {
            const active = pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold transition",
                  light ? "text-white/90 hover:bg-white/15" : "text-slate-700 hover:bg-slate-100",
                  active && (light ? "bg-white/20 text-white" : "bg-brand-50 text-brand-700"),
                )}
              >
                <Icon className="size-4" aria-hidden />
                {label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <CurrencySelect light={light} />
          <Link
            href="/price-alerts"
            className={cn("hidden items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold lg:flex", light ? "bg-white text-ink" : "bg-ink text-white")}
          >
            <BellRing className="size-4" aria-hidden /> Price alerts
          </Link>
          <button
            className={cn("rounded-lg p-2 md:hidden", light ? "text-white" : "text-ink")}
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-slate-200 bg-white md:hidden">
          <ul className="container-x grid gap-1 py-3">
            {[...nav, { href: "/price-alerts", label: "Price alerts", icon: BellRing }].map(({ href, label, icon: Icon }) => (
              <li key={href}>
                <Link href={href} className="flex items-center gap-3 rounded-xl px-3 py-3 font-semibold text-ink hover:bg-slate-100">
                  <Icon className="size-5 text-brand-600" aria-hidden /> {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
