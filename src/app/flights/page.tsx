import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Faq, RouteGrid, SectionHeading, ValueProps } from "@/components/home/Sections";
import { JsonLd } from "@/components/seo/JsonLd";
import { getAirport } from "@/data/airports";
import { popularRoutes } from "@/data/routes";
import { homeFaqs } from "@/data/faqs";
import { faqLd, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Cheap Flights – Compare Airfares from Hundreds of Airlines",
  description: "Compare cheap flights and airline tickets in one search. Filter by stops, times and baggage, see nearby-date prices and set fare alerts. No booking fees.",
  path: "/flights",
});

const regions: { title: string; match: (code: string) => boolean }[] = [
  { title: "From Pakistan", match: (c) => getAirport(c)?.cc === "PK" },
  { title: "From the UK & Europe", match: (c) => getAirport(c)?.region === "Europe" },
  { title: "From the Middle East", match: (c) => getAirport(c)?.region === "Middle East" },
  { title: "From North America", match: (c) => getAirport(c)?.region === "North America" },
  { title: "From Asia & Oceania", match: (c) => ["Asia", "Oceania"].includes(getAirport(c)?.region ?? "") && getAirport(c)?.cc !== "PK" },
];

export default function FlightsPage() {
  return (
    <>
      <Hero title="Compare cheap flights worldwide" subtitle="One search across airlines and travel sites. Find the cheapest day, the fastest route and the best value." />
      <ValueProps />
      {regions.map((r) => {
        const routes = popularRoutes.filter((x) => r.match(x.from)).slice(0, 9);
        if (!routes.length) return null;
        return (
          <section key={r.title} className="container-x mt-16">
            <SectionHeading title={`Popular flights ${r.title.charAt(0).toLowerCase()}${r.title.slice(1)}`} />
            <RouteGrid routes={routes} />
          </section>
        );
      })}
      <section className="container-x mt-16">
        <SectionHeading title="Flight search FAQs" />
        <Faq faqs={homeFaqs} />
      </section>
      <JsonLd data={faqLd(homeFaqs)} />
    </>
  );
}
