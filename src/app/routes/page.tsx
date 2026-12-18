import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { getAirport } from "@/data/airports";
import { popularRoutes } from "@/data/routes";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Popular Flight Routes – Cheap Flights by City Pair",
  description: "Browse popular flight routes from Pakistan, the UK, the Gulf, North America and Asia. Compare flight times, distances and cheapest days to fly.",
  path: "/routes",
});

export default function RoutesPage() {
  const byOrigin = new Map<string, typeof popularRoutes>();
  for (const r of popularRoutes) {
    const city = getAirport(r.from)!.city;
    byOrigin.set(city, [...(byOrigin.get(city) ?? []), r]);
  }
  return (
    <div className="container-x py-10">
      <Breadcrumbs items={[{ name: "Popular routes", path: "/routes" }]} />
      <h1 className="mt-4 text-4xl font-extrabold">Popular flight routes</h1>
      <p className="mt-2 max-w-2xl text-slate-600">Route guides with flight times, distances, airlines and the cheapest days to fly.</p>
      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {[...byOrigin.entries()].sort((a, b) => a[0].localeCompare(b[0])).map(([city, routes]) => (
          <section key={city} className="card p-5">
            <h2 className="font-sans text-lg font-bold">Flights from {city}</h2>
            <ul className="mt-3 space-y-2">
              {routes.map((r) => (
                <li key={r.slug}>
                  <Link href={`/flights/${r.slug}`} className="text-brand-700 hover:underline">
                    {city} to {getAirport(r.to)!.city} <span className="text-sm text-slate-500">({r.from}–{r.to})</span>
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
