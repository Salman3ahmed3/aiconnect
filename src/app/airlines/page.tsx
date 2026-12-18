import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { AirlineBadge } from "@/components/ui/AirlineBadge";
import { airlines } from "@/data/airlines";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Airlines – Compare Full-Service & Low-Cost Carriers",
  description: "Compare airlines: alliances, hubs, baggage policies and booking tips for full-service, hybrid and low-cost carriers.",
  path: "/airlines",
});

const groups = [
  ["full-service", "Full-service airlines"],
  ["hybrid", "Hybrid airlines"],
  ["low-cost", "Low-cost airlines"],
] as const;

export default function AirlinesPage() {
  return (
    <div className="container-x py-10">
      <Breadcrumbs items={[{ name: "Airlines", path: "/airlines" }]} />
      <h1 className="mt-4 text-4xl font-extrabold">Compare airlines</h1>
      <p className="mt-2 max-w-2xl text-slate-600">Know what you get before you book: alliances, hubs and what’s usually included.</p>
      {groups.map(([type, title]) => (
        <section key={type} className="mt-10">
          <h2 className="mb-4 text-2xl font-extrabold">{title}</h2>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {airlines.filter((a) => a.type === type).map((a) => (
              <li key={a.code}>
                <Link href={`/airlines/${a.slug}`} className="card flex items-center gap-3 p-4 hover:border-brand-300">
                  <AirlineBadge code={a.code} size={42} />
                  <span>
                    <span className="block font-bold">{a.name}</span>
                    <span className="block text-sm text-slate-500">{a.country}{a.alliance ? ` · ${a.alliance}` : ""}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
