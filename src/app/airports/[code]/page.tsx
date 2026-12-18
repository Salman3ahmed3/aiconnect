import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { Hero } from "@/components/home/Hero";
import { RouteGrid, SectionHeading } from "@/components/home/Sections";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { AirlineBadge } from "@/components/ui/AirlineBadge";
import { airports, getAirport } from "@/data/airports";
import { airlines } from "@/data/airlines";
import { destinationForAirport } from "@/data/destinations";
import { routesFrom, routesTo } from "@/data/routes";
import { pageMeta } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const dynamicParams = true;

export function generateStaticParams() {
  return airports.map((a) => ({ code: a.code.toLowerCase() }));
}

export async function generateMetadata({ params }: PageProps<"/airports/[code]">): Promise<Metadata> {
  const a = getAirport((await params).code);
  if (!a) return {};
  return pageMeta({
    title: `${a.name} (${a.code}) – Flights from ${a.city}`,
    description: `${a.name} (${a.code}) in ${a.city}, ${a.country}: airlines based here, popular routes and cheap flights from and to ${a.city}.`,
    path: `/airports/${a.code.toLowerCase()}`,
  });
}

export default async function AirportPage({ params }: PageProps<"/airports/[code]">) {
  const { code } = await params;
  const a = getAirport(code);
  if (!a) notFound();
  if (code !== a.code.toLowerCase()) permanentRedirect(`/airports/${a.code.toLowerCase()}`);
  const based = airlines.filter((al) => al.hubs.includes(a.code));
  const from = routesFrom(a.code);
  const to = routesTo(a.code);
  const dest = destinationForAirport(a.code);

  return (
    <>
      <Hero eyebrow={`${a.code} · ${a.country}`} title={<>Flights from {a.name}</>} subtitle={`Compare cheap flights departing ${a.city} (${a.code}) with airlines and travel sites.`} defaults={{ from: a.code }} />
      <div className="container-x mt-6">
        <Breadcrumbs items={[{ name: "Airports", path: "/airports" }, { name: `${a.name} (${a.code})`, path: `/airports/${a.code.toLowerCase()}` }]} />
      </div>
      <section className="container-x mt-8 grid gap-4 sm:grid-cols-3">
        <div className="card p-5"><p className="text-sm text-slate-500">IATA code</p><p className="font-mono text-2xl font-bold">{a.code}</p></div>
        <div className="card p-5"><p className="text-sm text-slate-500">City</p><p className="text-2xl font-bold">{dest ? <Link className="text-brand-700 hover:underline" href={`/destinations/${dest.slug}`}>{a.city}</Link> : a.city}</p></div>
        <div className="card p-5"><p className="text-sm text-slate-500">Country</p><p className="text-2xl font-bold">{a.country}</p></div>
      </section>
      {based.length > 0 && (
        <section className="container-x mt-12">
          <SectionHeading title={`Airlines with a hub at ${a.code}`} />
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {based.map((al) => (
              <li key={al.code}><Link href={`/airlines/${al.slug}`} className="card flex items-center gap-3 p-4 hover:border-brand-300"><AirlineBadge code={al.code} /><span className="font-semibold">{al.name}</span></Link></li>
            ))}
          </ul>
        </section>
      )}
      {from.length > 0 && (
        <section className="container-x mt-12"><SectionHeading title={`Popular flights from ${a.city}`} /><RouteGrid routes={from} /></section>
      )}
      {to.length > 0 && (
        <section className="container-x mt-12"><SectionHeading title={`Popular flights to ${a.city}`} /><RouteGrid routes={to} /></section>
      )}
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Airport", name: a.name, iataCode: a.code, url: absoluteUrl(`/airports/${a.code.toLowerCase()}`), geo: { "@type": "GeoCoordinates", latitude: a.lat, longitude: a.lon }, address: { "@type": "PostalAddress", addressLocality: a.city, addressCountry: a.cc } }} />
    </>
  );
}
