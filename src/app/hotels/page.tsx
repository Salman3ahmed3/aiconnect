import type { Metadata } from "next";
import { BadgePercent, Bed, MapPinned, Star } from "lucide-react";
import { Hero } from "@/components/home/Hero";
import { DestinationCards, Faq, SectionHeading } from "@/components/home/Sections";
import { JsonLd } from "@/components/seo/JsonLd";
import { featuredDestinations } from "@/data/destinations";
import { faqLd, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Cheap Hotels – Compare Hotel Prices Worldwide",
  description: "Compare hotel prices across booking sites. Find cheap hotels, apartments and resorts with free cancellation options and real guest reviews.",
  path: "/hotels",
});

const faqs = [
  { q: "How do I find the cheapest hotel?", a: "Compare several booking sites for the same dates, look slightly outside the city centre near good transport, and check whether breakfast and taxes are included in the total." },
  { q: "Should I book refundable or non-refundable?", a: "Non-refundable rates are usually cheaper. If your plans may change — for example visa dates — a free-cancellation rate is often worth the small premium." },
  { q: "Are taxes included in the price?", a: "It depends on the country and booking site. Always check the final total, including city taxes and resort fees, before you pay." },
];

export default function HotelsPage() {
  return (
    <>
      <Hero tab="hotels" title="Compare cheap hotels" subtitle="Hotels, apartments and resorts from top booking sites — compare total prices, including taxes." />
      <section className="container-x mt-12">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            [BadgePercent, "Compare total prices", "See which site offers the lowest price for the same room."],
            [Star, "Filter by rating", "Shortlist by guest score, stars and amenities."],
            [MapPinned, "Stay in the right area", "Check the map for transport links and landmarks."],
            [Bed, "Flexible options", "Free-cancellation rates for plans that may change."],
          ].map(([Icon, t, d]) => {
            const I = Icon as typeof Bed;
            return (
              <li key={t as string} className="card p-5">
                <I className="size-6 text-brand-600" aria-hidden />
                <h2 className="mt-3 font-sans text-base font-bold">{t as string}</h2>
                <p className="mt-1 text-sm text-slate-600">{d as string}</p>
              </li>
            );
          })}
        </ul>
      </section>
      <section className="container-x mt-16">
        <SectionHeading title="Popular hotel destinations" />
        <DestinationCards items={featuredDestinations.slice(0, 8)} />
      </section>
      <section className="container-x mt-16">
        <SectionHeading title="Hotel booking FAQs" />
        <Faq faqs={faqs} />
      </section>
      <JsonLd data={faqLd(faqs)} />
    </>
  );
}
