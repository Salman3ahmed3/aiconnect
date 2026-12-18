import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Hero } from "@/components/home/Hero";
import { RouteGrid, SectionHeading } from "@/components/home/Sections";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { airlineBySlug, airlines } from "@/data/airlines";
import { getAirport } from "@/data/airports";
import { popularRoutes } from "@/data/routes";
import { pageMeta } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return airlines.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/airlines/[slug]">): Promise<Metadata> {
  const a = airlineBySlug.get((await params).slug);
  if (!a) return {};
  return pageMeta({
    title: `${a.name} (${a.code}) Flights – Compare Fares & Baggage`,
    description: `Compare ${a.name} flights and fares. Hubs: ${a.hubs.join(", ")}.${a.alliance ? ` ${a.alliance} member.` : ""} Baggage tips and popular routes.`,
    path: `/airlines/${a.slug}`,
  });
}

export default async function AirlinePage({ params }: PageProps<"/airlines/[slug]">) {
  const a = airlineBySlug.get((await params).slug);
  if (!a) notFound();
  const routes = popularRoutes.filter((r) => a.hubs.includes(r.from) || a.hubs.includes(r.to)).slice(0, 9);
  const typeLabel = { "full-service": "Full-service", hybrid: "Hybrid", "low-cost": "Low-cost" }[a.type];

  return (
    <>
      <Hero eyebrow={`${a.code} · ${a.country}`} title={<>{a.name} flights</>} subtitle={`Compare ${a.name} fares with other airlines on the same route — and check what’s included.`} defaults={{ from: a.hubs[0] }} />
      <div className="container-x mt-6">
        <Breadcrumbs items={[{ name: "Airlines", path: "/airlines" }, { name: a.name, path: `/airlines/${a.slug}` }]} />
      </div>
      <section className="container-x mt-8 grid gap-4 md:grid-cols-4">
        <div className="card p-5"><p className="text-sm text-slate-500">IATA code</p><p className="font-mono text-2xl font-bold">{a.code}</p></div>
        <div className="card p-5"><p className="text-sm text-slate-500">Model</p><p className="text-2xl font-bold">{typeLabel}</p></div>
        <div className="card p-5"><p className="text-sm text-slate-500">Alliance</p><p className="text-2xl font-bold">{a.alliance ?? "None"}</p></div>
        <div className="card p-5">
          <p className="text-sm text-slate-500">Main hubs</p>
          <p className="text-lg font-bold">
            {a.hubs.map((h, i) => (
              <span key={h}>{i > 0 && ", "}<Link className="text-brand-700 hover:underline" href={`/airports/${h.toLowerCase()}`}>{getAirport(h)?.city ?? h} ({h})</Link></span>
            ))}
          </p>
        </div>
      </section>
      <section className="container-x mt-10 prose-travel">
        <h2>Baggage on {a.name}</h2>
        <p>{a.baggageNote} Allowances depend on the fare brand, route and frequent-flyer status, so check the fare details on the booking page.</p>
        <h2>How to get a cheaper {a.name} fare</h2>
        <ul>
          <li>Compare {a.name} against other airlines on the same route — the cheapest carrier changes by date.</li>
          <li>Look at nearby dates; midweek flights are frequently cheaper.</li>
          <li>Compare fare brands: a slightly higher fare can include a bag and free changes.</li>
          <li>Set a price alert to catch sales.</li>
        </ul>
      </section>
      {routes.length > 0 && (
        <section className="container-x mt-12"><SectionHeading title={`Popular routes via ${a.name} hubs`} /><RouteGrid routes={routes} /></section>
      )}
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Airline", name: a.name, iataCode: a.code, url: absoluteUrl(`/airlines/${a.slug}`) }} />
    </>
  );
}
