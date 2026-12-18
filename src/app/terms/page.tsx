import type { Metadata } from "next";
import { StaticPage } from "@/components/layout/StaticPage";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta({ title: "Terms of Use", description: `Terms for using ${site.name}.`, path: "/terms" });

export default function Terms() {
  return (
    <StaticPage title="Terms of use" path="/terms" intro="Template — have this reviewed by a qualified professional before launch.">
      <h2>Our service</h2>
      <p>{site.name} is a search and comparison service. We are not a travel agent or airline and are not party to any booking you make with a third party.</p>
      <h2>Prices and availability</h2>
      <p>Prices and availability come from partners and can change at any time. The price and terms shown by the booking site at the time of purchase apply.</p>
      <h2>Acceptable use</h2>
      <p>Don’t scrape, overload or misuse the service. Automated access requires our written permission.</p>
      <h2>Liability</h2>
      <p>We provide the service “as is” and, to the extent permitted by law, aren’t liable for losses arising from bookings made with third parties.</p>
    </StaticPage>
  );
}
