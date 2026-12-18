import type { Metadata } from "next";
import { PriceAlertPicker } from "@/components/ui/PriceAlertPicker";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Flight Price Alerts – Get Notified When Fares Drop",
  description: "Set a free flight price alert for any route and get an email when the fare changes. Book at the right time and stop checking prices every day.",
  path: "/price-alerts",
});

export default function PriceAlertsPage() {
  return (
    <div className="container-x py-10">
      <Breadcrumbs items={[{ name: "Price alerts", path: "/price-alerts" }]} />
      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <div>
          <h1 className="text-4xl font-extrabold sm:text-5xl">Let the fare come to you</h1>
          <p className="mt-4 text-lg text-slate-600">Pick a route, optionally set a target price, and we’ll email you when fares move. Free, and you can unsubscribe in one click.</p>
          <ul className="mt-8 space-y-4 text-slate-700">
            <li><b>Watch the trend:</b> see what a normal fare looks like before you buy.</li>
            <li><b>Target price:</b> only hear from us when the fare drops below your number.</li>
            <li><b>Any route:</b> one-way or return, any of the airports we cover.</li>
          </ul>
        </div>
        <PriceAlertPicker />
      </div>
    </div>
  );
}
