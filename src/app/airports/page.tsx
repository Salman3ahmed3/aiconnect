import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { airports } from "@/data/airports";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Airports – IATA Codes, Locations & Flights",
  description: "Directory of major international airports with IATA codes, locations and popular flight routes.",
  path: "/airports",
});

export default function AirportsPage() {
  const countries = [...new Set(airports.map((a) => a.country))].sort();
  return (
    <div className="container-x py-10">
      <Breadcrumbs items={[{ name: "Airports", path: "/airports" }]} />
      <h1 className="mt-4 text-4xl font-extrabold">Airports directory</h1>
      <div className="mt-10 columns-1 gap-8 sm:columns-2 lg:columns-3">
        {countries.map((c) => (
          <section key={c} className="mb-6 break-inside-avoid">
            <h2 className="mb-2 font-sans text-lg font-bold">{c}</h2>
            <ul className="space-y-1">
              {airports.filter((a) => a.country === c).map((a) => (
                <li key={a.code}>
                  <Link href={`/airports/${a.code.toLowerCase()}`} className="text-brand-700 hover:underline">
                    <span className="font-mono font-bold">{a.code}</span> · {a.name}, {a.city}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
