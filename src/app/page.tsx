import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/home/Hero";
import { DestinationCards, Faq, HowItWorks, RouteGrid, SectionHeading, ValueProps } from "@/components/home/Sections";
import { JsonLd } from "@/components/seo/JsonLd";
import { NewsletterForm } from "@/components/ui/NewsletterForm";
import { popularRoutes } from "@/data/routes";
import { featuredDestinations } from "@/data/destinations";
import { airlines } from "@/data/airlines";
import { homeFaqs } from "@/data/faqs";
import { posts } from "@/data/posts";
import { faqLd, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { AirlineBadge } from "@/components/ui/AirlineBadge";

export const metadata: Metadata = pageMeta({
  title: `${site.name} – Compare Cheap Flights, Hotels & Car Hire`,
  description: "Search and compare cheap flights from hundreds of airlines and travel sites. Find the lowest fares, track prices with alerts and book direct with no extra fees.",
  path: "/",
});

export default function Home() {
  const pkRoutes = popularRoutes.filter((r) => ["LHE", "KHI", "ISB", "MUX"].includes(r.from)).slice(0, 9);
  const intlRoutes = popularRoutes.filter((r) => !["LHE", "KHI", "ISB", "MUX", "PEW", "SKT"].includes(r.from)).slice(0, 9);
  return (
    <>
      <Hero
        underHeader
        title={<>Find the cheapest flights. <span className="text-accent-400">Every time.</span></>}
        subtitle="Compare airlines and travel sites in one search, track fares with alerts, and book direct — no fees from us."
      />
      <ValueProps />

      <section className="container-x mt-20">
        <SectionHeading title="Popular flights from Pakistan" subtitle="The routes our travellers search most — tap one for flight times, tips and the cheapest dates." href="/routes" cta="All routes" />
        <RouteGrid routes={pkRoutes} />
      </section>

      <section className="container-x mt-16">
        <SectionHeading title="Trending international routes" subtitle="Busy long-haul and regional routes from the UK, Gulf, North America and Asia." />
        <RouteGrid routes={intlRoutes} />
      </section>

      <section className="container-x mt-20">
        <SectionHeading title="Top destinations" subtitle="Ideas for your next trip, with airport tips and the best time to visit." href="/destinations" cta="Explore all" />
        <DestinationCards items={featuredDestinations.slice(0, 9)} />
      </section>

      <section className="container-x mt-20">
        <SectionHeading title="How Fareloop works" />
        <HowItWorks />
      </section>

      <section className="container-x mt-20">
        <SectionHeading title="Compare airlines" subtitle="Full-service, hybrid and low-cost carriers — know what’s included before you book." href="/airlines" />
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {airlines.slice(0, 12).map((a) => (
            <li key={a.code}>
              <Link href={`/airlines/${a.slug}`} className="card flex items-center gap-3 p-3 hover:border-brand-300">
                <AirlineBadge code={a.code} />
                <span className="truncate text-sm font-semibold">{a.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-x mt-20">
        <SectionHeading title="Travel guides & money-saving tips" href="/blog" cta="Read the blog" />
        <ul className="grid gap-5 md:grid-cols-3">
          {posts.slice(0, 3).map((p) => (
            <li key={p.slug}>
              <Link href={`/blog/${p.slug}`} className="card group block h-full overflow-hidden">
                <div className={`h-36 bg-gradient-to-br ${p.gradient}`} aria-hidden />
                <div className="p-5">
                  <p className="text-xs font-semibold tracking-wide text-brand-700 uppercase">{p.category}</p>
                  <h3 className="mt-1 font-sans text-lg font-bold group-hover:text-brand-700">{p.title}</h3>
                  <p className="mt-2 line-clamp-2 text-sm text-slate-600">{p.excerpt}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-x mt-20 grid gap-10 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <h2 className="text-3xl font-extrabold sm:text-4xl">Frequently asked questions</h2>
          <p className="mt-3 text-slate-600">Everything you need to know about searching and booking with {site.name}.</p>
          <div className="card mt-8 bg-brand-600 p-6 text-white">
            <h3 className="font-sans text-xl font-bold">Never miss a fare drop</h3>
            <p className="mt-1 text-brand-100">One email a week with the best deals from your home airport.</p>
            <div className="mt-4"><NewsletterForm /></div>
          </div>
        </div>
        <Faq faqs={homeFaqs} />
      </section>
      <JsonLd data={faqLd(homeFaqs)} />
    </>
  );
}
