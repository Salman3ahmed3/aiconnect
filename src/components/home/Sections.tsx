import Link from "next/link";
import { ArrowRight, BellRing, CalendarRange, Scale, ShieldCheck } from "lucide-react";
import { getAirport } from "@/data/airports";
import type { Route } from "@/data/routes";
import type { Destination } from "@/data/destinations";
import { routeStats } from "@/lib/providers/sample";
import { formatDuration } from "@/lib/utils";

export function SectionHeading({ title, subtitle, href, cta }: { title: string; subtitle?: string; href?: string; cta?: string }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h2 className="text-3xl font-extrabold sm:text-4xl">{title}</h2>
        {subtitle && <p className="mt-2 max-w-2xl text-slate-600">{subtitle}</p>}
      </div>
      {href && (
        <Link href={href} className="flex items-center gap-1 font-semibold text-brand-700 hover:gap-2 transition-all">
          {cta ?? "View all"} <ArrowRight className="size-4" />
        </Link>
      )}
    </div>
  );
}

export function ValueProps() {
  const items = [
    { icon: Scale, title: "Compare in one search", text: "Airlines and travel sites side by side — sorted by best value, cheapest or fastest." },
    { icon: ShieldCheck, title: "No booking fees from us", text: "We’re free to use. You book directly with the airline or travel site you choose." },
    { icon: BellRing, title: "Price alerts", text: "Track a route and get an email when the fare moves, so you can book at the right time." },
    { icon: CalendarRange, title: "Flexible dates", text: "See nearby-day prices instantly and shift your trip by a day or two to save." },
  ];
  return (
    <section className="container-x -mt-8 relative z-10">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ icon: Icon, title, text }) => (
          <li key={title} className="card p-5">
            <span className="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand-600"><Icon className="size-5" aria-hidden /></span>
            <h3 className="mt-4 font-sans text-base font-bold">{title}</h3>
            <p className="mt-1 text-sm leading-6 text-slate-600">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function RouteGrid({ routes }: { routes: Route[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {routes.map((r) => {
        const o = getAirport(r.from)!;
        const d = getAirport(r.to)!;
        const st = routeStats(r.from, r.to)!;
        return (
          <li key={r.slug}>
            <Link href={`/flights/${r.slug}`} className="card group flex items-center justify-between gap-3 p-4 transition hover:-translate-y-0.5 hover:border-brand-300">
              <div className="min-w-0">
                <p className="truncate font-bold text-ink">{o.city} → {d.city}</p>
                <p className="text-sm text-slate-500">{r.from}–{r.to} · {st.km.toLocaleString()} km · ~{formatDuration(st.directMinutes)}</p>
              </div>
              <ArrowRight className="size-5 shrink-0 text-slate-400 transition group-hover:translate-x-1 group-hover:text-brand-600" aria-hidden />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function DestinationCards({ items }: { items: Destination[] }) {
  return (
    <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
      {items.map((d, i) => (
        <li key={d.slug} className={i === 0 ? "col-span-2 row-span-2" : ""}>
          <Link href={`/destinations/${d.slug}`} className={`group relative flex h-full min-h-44 flex-col justify-end overflow-hidden rounded-2xl bg-gradient-to-br ${d.gradient} p-5 text-white`}>
            <svg aria-hidden viewBox="0 0 200 200" className="absolute -top-6 -right-6 size-40 opacity-20 transition group-hover:scale-110">
              <circle cx="100" cy="100" r="80" fill="none" stroke="white" strokeWidth="2" />
              <circle cx="100" cy="100" r="50" fill="none" stroke="white" strokeWidth="2" />
            </svg>
            <p className="text-xs font-semibold tracking-wider uppercase opacity-80">{d.country}</p>
            <h3 className={`font-display font-extrabold ${i === 0 ? "text-4xl" : "text-2xl"}`}>{d.city}</h3>
            {i === 0 && <p className="mt-2 max-w-md text-sm opacity-90">{d.blurb}</p>}
            <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold">Explore flights <ArrowRight className="size-4" /></span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function HowItWorks() {
  const steps = [
    ["Search once", "Tell us where and when. We check airlines and travel sites for your route."],
    ["Compare honestly", "Filter by stops, times, baggage and airline. Sort by best value, price or speed."],
    ["Book direct", "Click through to the airline or travel site to book. We never add a fee."],
  ];
  return (
    <ol className="grid gap-6 md:grid-cols-3">
      {steps.map(([t, d], i) => (
        <li key={t} className="relative card p-6">
          <span className="font-display text-5xl font-extrabold text-brand-100">0{i + 1}</span>
          <h3 className="mt-2 font-sans text-lg font-bold">{t}</h3>
          <p className="mt-1 text-slate-600">{d}</p>
        </li>
      ))}
    </ol>
  );
}

export function Faq({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
      {faqs.map((f) => (
        <details key={f.q} className="group p-5 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink">
            <h3 className="font-sans text-base">{f.q}</h3>
            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-slate-100 text-lg transition group-open:rotate-45" aria-hidden>+</span>
          </summary>
          <p className="mt-3 leading-7 text-slate-600">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
