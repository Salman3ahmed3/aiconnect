import type { Metadata } from "next";
import Link from "next/link";
import { SearchWidget } from "@/components/search/SearchWidget";
import { CollapsibleSearch } from "@/components/search/CollapsibleSearch";
import { Results } from "@/components/results/Results";
import { getAirport } from "@/data/airports";
import { parseFlightQuery } from "@/lib/query";
import { formatDate } from "@/lib/utils";
import { routeSlug } from "@/data/routes";

export async function generateMetadata({ searchParams }: PageProps<"/flights/search">): Promise<Metadata> {
  const p = parseFlightQuery(await searchParams);
  const title = p.ok ? `Flights ${getAirport(p.query.from)?.city} to ${getAirport(p.query.to)?.city}` : "Search flights";
  // Search result URLs are infinite and thin: keep them out of the index (route pages are the indexable version).
  return { title, robots: { index: false, follow: true } };
}

export default async function SearchPage({ searchParams }: PageProps<"/flights/search">) {
  const parsed = parseFlightQuery(await searchParams);
  if (!parsed.ok) {
    return (
      <div className="container-x py-10">
        <h1 className="mb-2 text-2xl font-bold">Search flights</h1>
        <p className="mb-6 text-slate-600">{Object.keys(await searchParams).length ? parsed.error : "Where would you like to go?"}</p>
        <SearchWidget tabs={false} />
      </div>
    );
  }
  const q = parsed.query;
  const o = getAirport(q.from)!;
  const d = getAirport(q.to)!;
  return (
    <div className="pb-10">
      <div className="border-b border-slate-200 bg-white">
        <div className="container-x py-4">
          <h1 className="mb-3 text-xl font-bold sm:text-2xl">
            {o.city} ({o.code}) → {d.city} ({d.code})
            <span className="ml-2 hidden align-middle text-sm font-medium text-slate-500 lg:inline">
              {formatDate(q.depart)}{q.return ? ` – ${formatDate(q.return)}` : " · one way"}
            </span>
          </h1>
          <CollapsibleSearch
            key={`${q.from}${q.to}${q.depart}${q.return}`}
            defaults={{ ...q, oneWay: !q.return }}
            summary={
              <>
                <b>{formatDate(q.depart)}{q.return ? ` – ${formatDate(q.return)}` : " · one way"}</b>
                <span className="block text-slate-500">{q.adults + q.children + q.infants} traveller(s) · {q.cabin}</span>
              </>
            }
          />
        </div>
      </div>
      <div className="container-x mt-6">
        <Results query={q} />
        <p className="mt-8 text-sm text-slate-600">
          Planning ahead? Read our <Link className="font-semibold text-brand-700" href={`/flights/${routeSlug(q.from, q.to)}`}>{o.city} to {d.city} flight guide</Link>.
        </p>
      </div>
    </div>
  );
}
