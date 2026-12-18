import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { ArrowLeftRight, Clock, MapPin, Plane, Ruler } from "lucide-react";
import { Hero } from "@/components/home/Hero";
import { Faq, RouteGrid, SectionHeading } from "@/components/home/Sections";
import { FareCalendar } from "@/components/results/FareCalendar";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { AirlineBadge } from "@/components/ui/AirlineBadge";
import { getAirport } from "@/data/airports";
import { airlineByCode } from "@/data/airlines";
import { destinationForAirport } from "@/data/destinations";
import { parseRouteSlug, popularRoutes, routesFrom, routesTo, routeSlug } from "@/data/routes";
import { routeFaqs } from "@/data/faqs";
import { routeStats, tzOffset } from "@/lib/providers/sample";
import { faqLd, pageMeta } from "@/lib/seo";
import { formatDuration } from "@/lib/utils";

export const dynamicParams = true;
export const revalidate = 86400;

export function generateStaticParams() {
  return popularRoutes.map((r) => ({ route: r.slug }));
}

export async function generateMetadata({ params }: PageProps<"/flights/[route]">): Promise<Metadata> {
  const r = parseRouteSlug((await params).route);
  if (!r) return {};
  const o = getAirport(r.from)!;
  const d = getAirport(r.to)!;
  const st = routeStats(r.from, r.to)!;
  const popular = popularRoutes.some((p) => p.slug === r.slug);
  return pageMeta({
    title: `Cheap Flights from ${o.city} to ${d.city} (${o.code}–${d.code})`,
    description: `Compare cheap flights from ${o.city} to ${d.city}. ~${formatDuration(st.directMinutes)} direct, ${st.km.toLocaleString()} km. Find the cheapest dates, compare airlines and set a price alert.`,
    path: `/flights/${r.slug}`,
    // Only curated routes are indexable; long-tail combinations stay crawlable but noindex until they have demand.
    noindex: !popular,
  });
}

export default async function RoutePage({ params }: PageProps<"/flights/[route]">) {
  const { route } = await params;
  const r = parseRouteSlug(route);
  if (!r) notFound();
  if (r.slug !== route) permanentRedirect(`/flights/${r.slug}`);

  const o = getAirport(r.from)!;
  const d = getAirport(r.to)!;
  const st = routeStats(r.from, r.to)!;
  const dest = destinationForAirport(r.to);
  const origin = destinationForAirport(r.from);
  const tzDiff = tzOffset(d) - tzOffset(o);
  const faqs = routeFaqs(o, d, st.km, formatDuration(st.directMinutes));
  const related = [...routesFrom(r.from), ...routesTo(r.to)].filter((x) => x.slug !== r.slug).filter((x, i, a) => a.findIndex((y) => y.slug === x.slug) === i).slice(0, 9);
  const reverse = routeSlug(r.to, r.from);

  return (
    <>
      <Hero
        eyebrow={`${o.code} → ${d.code}`}
        title={<>Cheap flights from {o.city} to {d.city}</>}
        subtitle={`Compare airlines and travel sites for ${o.city} to ${d.city} and find the best day to fly.`}
        defaults={{ from: r.from, to: r.to }}
      />
      <div className="container-x mt-6">
        <Breadcrumbs items={[{ name: "Flights", path: "/flights" }, { name: `${o.city} to ${d.city}`, path: `/flights/${r.slug}` }]} />
      </div>

      <section className="container-x mt-8" aria-labelledby="facts">
        <h2 id="facts" className="sr-only">Route facts</h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Ruler, label: "Distance", value: `${st.km.toLocaleString()} km`, sub: `${st.miles.toLocaleString()} miles` },
            { icon: Clock, label: "Direct flight time", value: `~${formatDuration(st.directMinutes)}`, sub: "Typical, gate to gate" },
            { icon: MapPin, label: "Airports", value: `${o.code} → ${d.code}`, sub: `${o.name} to ${d.name}` },
            { icon: Plane, label: "Time difference", value: tzDiff === 0 ? "None" : `${tzDiff > 0 ? "+" : ""}${tzDiff}h`, sub: `${d.city} vs ${o.city} (standard time)` },
          ].map(({ icon: Icon, label, value, sub }) => (
            <li key={label} className="card p-5">
              <p className="flex items-center gap-2 text-sm font-semibold text-slate-500"><Icon className="size-4 text-brand-600" aria-hidden /> {label}</p>
              <p className="mt-1 font-display text-2xl font-extrabold">{value}</p>
              <p className="truncate text-sm text-slate-500">{sub}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-x mt-16 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <h2 className="text-2xl font-extrabold sm:text-3xl">Cheapest days to fly {o.city} to {d.city}</h2>
          <p className="mt-2 mb-5 text-slate-600">Estimated one-way fares for the next eight weeks. Green bars show the cheapest days.</p>
          <FareCalendar from={r.from} to={r.to} />
        </div>
        <div>
          <h2 className="text-2xl font-extrabold">Tips for this route</h2>
          <ul className="mt-4 space-y-3 text-slate-700">
            <li className="card p-4"><b>Compare dates:</b> moving your trip by a day or two is often the easiest saving. Use the chart to spot cheaper days.</li>
            {st.km > 3000 && <li className="card p-4"><b>Consider one stop:</b> on a {st.km.toLocaleString()} km route, a connection via a Gulf or European hub can cost noticeably less than direct.</li>}
            {(dest?.airports.length ?? 1) > 1 && <li className="card p-4"><b>Check every airport:</b> {d.city} has {dest!.airports.join(", ")} — fares can differ significantly.</li>}
            <li className="card p-4"><b>Bags matter:</b> low-cost fares may exclude checked baggage. Use the “Checked bag included” filter to compare fairly.</li>
            {dest && <li className="card p-4"><b>Best time to visit {d.city}:</b> {dest.bestTime}</li>}
          </ul>
        </div>
      </section>

      {st.carriers.length > 0 && (
        <section className="container-x mt-16">
          <SectionHeading title={`Airlines based in ${o.city} & ${d.city}`} subtitle="Carriers with a base or home market at either end of this route. Availability varies by season — search to see who flies your dates." />
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {st.carriers.slice(0, 8).map((c) => {
              const a = airlineByCode.get(c)!;
              return (
                <li key={c}>
                  <Link href={`/airlines/${a.slug}`} className="card flex items-center gap-3 p-4 hover:border-brand-300">
                    <AirlineBadge code={c} />
                    <span>
                      <span className="block font-semibold">{a.name}</span>
                      <span className="block text-xs text-slate-500 capitalize">{a.type.replace("-", " ")}{a.alliance ? ` · ${a.alliance}` : ""}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <section className="container-x mt-16 grid gap-10 lg:grid-cols-[1fr_1.3fr]">
        <div className="prose-travel">
          <h2>About flying {o.city} to {d.city}</h2>
          <p>
            Flights from {o.city} ({o.code}) to {d.city} ({d.code}) cover roughly {st.km.toLocaleString()} km. A nonstop flight usually takes about {formatDuration(st.directMinutes)},
            while one-stop itineraries vary with the connection time.
          </p>
          {dest && <p>{dest.blurb}</p>}
          {origin && origin.airports.length > 1 && <p>Departing {o.city}? You can also fly from {origin.airports.filter((x) => x !== o.code).join(", ")}.</p>}
          <p>
            Heading back? See <Link href={`/flights/${reverse}`}>flights from {d.city} to {o.city}</Link>
            {dest ? <>, or read our <Link href={`/destinations/${dest.slug}`}>{d.city} travel guide</Link></> : null}.
          </p>
          <p className="flex items-center gap-2 text-sm"><ArrowLeftRight className="size-4" aria-hidden /> Facts above are estimates based on great-circle distance.</p>
        </div>
        <div>
          <h2 className="mb-4 text-2xl font-extrabold">{o.city} to {d.city}: FAQs</h2>
          <Faq faqs={faqs} />
        </div>
      </section>

      {related.length > 0 && (
        <section className="container-x mt-16">
          <SectionHeading title="Related routes" />
          <RouteGrid routes={related} />
        </section>
      )}
      <JsonLd data={faqLd(faqs)} />
    </>
  );
}
