import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Faq, SectionHeading } from "@/components/home/Sections";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqLd, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Cheap Car Hire – Compare Rental Car Prices",
  description: "Compare car hire prices from rental companies at airports and city locations. Check fuel policy, mileage and insurance before you book.",
  path: "/cars",
});

const faqs = [
  { q: "What should I check before renting a car?", a: "Compare the fuel policy (full-to-full is usually best), mileage limits, the insurance excess, deposit amount and whether an additional driver costs extra." },
  { q: "Is it cheaper to rent at the airport?", a: "Airport desks are convenient but can include airport surcharges. City locations are sometimes cheaper — compare both, including the cost of getting there." },
  { q: "Do I need an International Driving Permit?", a: "It depends on your licence and the country you’re visiting. Check the local rules and the rental company’s terms before you travel." },
];

export default function CarsPage() {
  return (
    <>
      <Hero tab="cars" title="Compare cheap car hire" subtitle="Rental cars at airports and city locations — compare price, fuel policy and inclusions." />
      <section className="container-x mt-16 prose-travel">
        <h2>Car hire tips that save money</h2>
        <ol>
          <li><strong>Book early for peak dates</strong> — fleets sell out in summer and holidays.</li>
          <li><strong>Choose full-to-full fuel</strong> so you only pay for what you use.</li>
          <li><strong>Check the excess</strong> and consider standalone excess insurance instead of the desk upsell.</li>
          <li><strong>Photograph the car</strong> at pick-up and drop-off.</li>
        </ol>
      </section>
      <section className="container-x mt-16">
        <SectionHeading title="Car hire FAQs" />
        <Faq faqs={faqs} />
      </section>
      <JsonLd data={faqLd(faqs)} />
    </>
  );
}
