import type { Metadata } from "next";
import { StaticPage } from "@/components/layout/StaticPage";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({ title: "How It Works", description: "How our flight comparison works: searching providers, ranking results, price alerts and booking direct.", path: "/how-it-works" });

export default function HowItWorksPage() {
  return (
    <StaticPage title="How it works" path="/how-it-works" intro="From search to booking in three steps.">
      <h2>1. We search providers</h2>
      <p>When you search, we query our flight data partners for your route, dates, passengers and cabin, and normalise the results so they can be compared fairly.</p>
      <h2>2. We rank results transparently</h2>
      <ul>
        <li><strong>Best</strong> — a blend of price (65%) and total travel time (35%), with a small penalty per stop.</li>
        <li><strong>Cheapest</strong> — lowest total price first.</li>
        <li><strong>Fastest</strong> — shortest total journey time first.</li>
      </ul>
      <h2>3. You book direct</h2>
      <p>Click <em>View deal</em> to go to the airline or travel site. Prices can change between search and booking, so always check the final price and fare rules there.</p>
      <h2>Price alerts</h2>
      <p>Create an alert for any route and we’ll email you when fares change. Every email includes a one-click unsubscribe.</p>
    </StaticPage>
  );
}
