import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { DestinationCards, SectionHeading } from "@/components/home/Sections";
import { destinations, featuredDestinations } from "@/data/destinations";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Travel Destinations – Flight Guides & Ideas",
  description: "Explore destinations worldwide with airport tips, the best time to visit and cheap flight routes — from Dubai and Istanbul to London, Bangkok and beyond.",
  path: "/destinations",
});

export default function DestinationsPage() {
  const regions = [...new Set(destinations.map((d) => d.region))].sort();
  return (
    <div className="container-x py-10">
      <Breadcrumbs items={[{ name: "Destinations", path: "/destinations" }]} />
      <h1 className="mt-4 text-4xl font-extrabold">Explore destinations</h1>
      <p className="mt-2 max-w-2xl text-slate-600">Airport tips, the best time to visit and the cheapest ways to get there.</p>
      <section className="mt-10">
        <SectionHeading title="Featured" />
        <DestinationCards items={featuredDestinations} />
      </section>
      {regions.map((r) => (
        <section key={r} className="mt-14">
          <h2 className="mb-4 text-2xl font-extrabold">{r}</h2>
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
            {destinations.filter((d) => d.region === r).sort((a, b) => a.city.localeCompare(b.city)).map((d) => (
              <li key={d.slug}>
                <Link href={`/destinations/${d.slug}`} className="block rounded-lg px-3 py-2 hover:bg-white hover:shadow-card">
                  <span className="font-semibold">{d.city}</span> <span className="text-sm text-slate-500">{d.country}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
