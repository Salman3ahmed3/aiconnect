import type { Metadata } from "next";
import { StaticPage } from "@/components/layout/StaticPage";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta({ title: "Privacy Policy", description: `How ${site.name} collects and uses personal data.`, path: "/privacy" });

export default function Privacy() {
  return (
    <StaticPage title="Privacy policy" path="/privacy" intro="Template — have this reviewed by a qualified professional before launch.">
      <h2>What we collect</h2>
      <ul>
        <li><strong>Search data</strong> such as routes and dates, to show results and improve the service.</li>
        <li><strong>Email address</strong> if you create a price alert or subscribe to our newsletter.</li>
        <li><strong>Usage data</strong> via analytics cookies, if you consent where required.</li>
      </ul>
      <h2>How we use it</h2>
      <p>To run searches, send the alerts and emails you asked for, measure and improve our site, and meet legal obligations. We don’t sell your personal data.</p>
      <h2>Sharing</h2>
      <p>When you click through to a partner, they receive the search details needed to show your deal. Their own privacy policy then applies.</p>
      <h2>Your rights</h2>
      <p>You can unsubscribe from emails at any time and ask us to access or delete your data by emailing <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
    </StaticPage>
  );
}
