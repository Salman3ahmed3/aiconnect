import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { DealsBoard } from "@/components/results/DealsBoard";
import { popularRoutes } from "@/data/routes";
import { pageMeta } from "@/lib/seo";
import { NewsletterForm } from "@/components/ui/NewsletterForm";

export const metadata: Metadata = pageMeta({
  title: "Flight Deals – Cheapest Dates on Popular Routes",
  description: "Spot the cheapest days to fly on popular routes from Pakistan, the UK, the Gulf and beyond, then check live prices in one click.",
  path: "/deals",
});

const dealRoutes = ["LHE-DXB", "KHI-JED", "ISB-LHR", "LHE-IST", "KHI-DOH", "LHR-DXB", "MAN-ISB", "JFK-LHR", "DXB-BKK", "LHE-BAK", "KHI-KUL", "YYZ-LHE"]
  .map((k) => popularRoutes.find((r) => `${r.from}-${r.to}` === k))
  .filter((r): r is NonNullable<typeof r> => Boolean(r));

export default function DealsPage() {
  return (
    <div className="container-x py-10">
      <Breadcrumbs items={[{ name: "Deals", path: "/deals" }]} />
      <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-extrabold">Flight deals</h1>
          <p className="mt-2 max-w-2xl text-slate-600">The cheapest upcoming days on popular routes, ranked by how far below the route average they are. Fares change often — tap through to check the date.</p>
        </div>
        <div className="w-full max-w-sm">
          <p className="mb-2 text-sm font-semibold">Get deals by email</p>
          <NewsletterForm />
        </div>
      </div>
      <div className="mt-8"><DealsBoard routes={dealRoutes} /></div>
    </div>
  );
}
