import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Sparkles, Sun } from "lucide-react";
import { Hero } from "@/components/home/Hero";
import { RouteGrid, SectionHeading } from "@/components/home/Sections";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { destinationBySlug, destinations } from "@/data/destinations";
import { getAirport } from "@/data/airports";
import { popularRoutes, routeSlug } from "@/data/routes";
import { pageMeta } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return destinations.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: PageProps<"/destinations/[slug]">): Promise<Metadata> {
  const d = destinationBySlug.get((await params).slug);
  if (!d) return {};
  return pageMeta({
    title: `Cheap Flights to ${d.city}, ${d.country} – Travel Guide`,
    description: `Find cheap flights to ${d.city}. ${d.blurb.slice(0, 110)}${d.blurb.length > 110 ? "…" : ""} Best time to visit, airports and popular routes.`,
    path: `/destinations/${d.slug}`,
    noindex: d.highlights.length === 0,
  });
}

export default async function DestinationPage({ params }: PageProps<"/destinations/[slug]">) {
  const d = destinationBySlug.get((await params).slug);
  if (!d) notFound();
  const inbound = popularRoutes.filter((r) => d.airports.includes(r.to));
  const outbound = popularRoutes.filter((r) => d.airports.includes(r.from));
  const suggestedFrom = ["LHE", "KHI", "ISB", "LHR", "DXB", "JFK"].filter((c) => !d.airports.includes(c));
  const extra = suggestedFrom.map((c) => ({ from: c, to: d.airports[0], slug: routeSlug(c, d.airports[0]) })).filter((r) => !inbound.some((x) => x.slug === r.slug));

  return (
    <>
      <Hero eyebrow={d.country} title={<>Cheap flights to {d.city}</>} subtitle={d.blurb} defaults={{ to: d.airports[0] }} />
      <div className="container-x mt-6">
        <Breadcrumbs items={[{ name: "Destinations", path: "/destinations" }, { name: d.city, path: `/destinations/${d.slug}` }]} />
      </div>
      <section className="container-x mt-8 grid gap-4 md:grid-cols-3">
        <div className="card p-6">
          <p className="flex items-center gap-2 text-sm font-semibold text-slate-500"><Sun className="size-4 text-accent-500" /> Best time to visit</p>
          <p className="mt-2 text-lg font-semibold">{d.bestTime}</p>
        </div>
        <div className="card p-6 md:col-span-2">
          <p className="text-sm font-semibold text-slate-500">Airports serving {d.city}</p>
          <ul className="mt-2 grid gap-2 sm:grid-cols-2">
            {d.airports.map((c) => (
              <li key={c}>
                <Link href={`/airports/${c.toLowerCase()}`} className="font-semibold text-brand-700 hover:underline">{getAirport(c)!.name} ({c})</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      {d.highlights.length > 0 && (
        <section className="container-x mt-12">
          <SectionHeading title={`Top things to do in ${d.city}`} />
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {d.highlights.map((h) => (
              <li key={h} className="card flex items-center gap-3 p-4 font-semibold"><Sparkles className="size-5 text-accent-500" aria-hidden /> {h}</li>
            ))}
          </ul>
        </section>
      )}
      <section className="container-x mt-12">
        <SectionHeading title={`Flights to ${d.city}`} />
        <RouteGrid routes={[...inbound, ...extra].slice(0, 9)} />
      </section>
      {outbound.length > 0 && (
        <section className="container-x mt-12">
          <SectionHeading title={`Flights from ${d.city}`} />
          <RouteGrid routes={outbound.slice(0, 9)} />
        </section>
      )}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TouristDestination",
          name: d.city,
          description: d.blurb,
          url: absoluteUrl(`/destinations/${d.slug}`),
          containedInPlace: { "@type": "Country", name: d.country },
          ...(d.highlights.length ? { includesAttraction: d.highlights.map((h) => ({ "@type": "TouristAttraction", name: h })) } : {}),
        }}
      />
    </>
  );
}
