import Link from "next/link";
import { Logo } from "./Logo";
import { site } from "@/lib/site";
import { popularRoutes } from "@/data/routes";
import { getAirport } from "@/data/airports";
import { NewsletterForm } from "../ui/NewsletterForm";

const groups = [
  {
    title: "Search",
    links: [
      { href: "/flights", label: "Cheap flights" },
      { href: "/hotels", label: "Hotels" },
      { href: "/cars", label: "Car hire" },
      { href: "/deals", label: "Flight deals" },
      { href: "/price-alerts", label: "Price alerts" },
    ],
  },
  {
    title: "Explore",
    links: [
      { href: "/destinations", label: "Destinations" },
      { href: "/airlines", label: "Airlines" },
      { href: "/airports", label: "Airports" },
      { href: "/routes", label: "Popular routes" },
      { href: "/blog", label: "Travel guides" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About us" },
      { href: "/how-it-works", label: "How it works" },
      { href: "/contact", label: "Contact" },
      { href: "/privacy", label: "Privacy policy" },
      { href: "/terms", label: "Terms of use" },
    ],
  },
];

export function Footer() {
  const routes = popularRoutes.slice(0, 12);
  return (
    <footer className="mt-24 bg-ink text-slate-300">
      <div className="container-x grid gap-12 py-16 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="max-w-sm">
          <Logo light />
          <p className="mt-4 text-sm leading-6 text-slate-400">{site.description}</p>
          <div className="mt-6">
            <p className="mb-2 text-sm font-semibold text-white">Get weekly fare drops</p>
            <NewsletterForm dark />
          </div>
        </div>
        {groups.map((g) => (
          <div key={g.title}>
            <h2 className="font-sans text-sm font-semibold tracking-wide text-white uppercase">{g.title}</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {g.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-white">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="container-x py-8">
          <h2 className="font-sans text-sm font-semibold text-white">Popular flight routes</h2>
          <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 text-sm sm:grid-cols-3 lg:grid-cols-4">
            {routes.map((r) => (
              <li key={r.slug}>
                <Link href={`/flights/${r.slug}`} className="hover:text-white">
                  {getAirport(r.from)!.city} to {getAirport(r.to)!.city}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-6 text-xs text-slate-500 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>{site.name} is a travel search engine. We don’t sell tickets — you book directly with the airline or travel site.</p>
        </div>
      </div>
    </footer>
  );
}
