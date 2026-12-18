import type { Metadata } from "next";
import { StaticPage } from "@/components/layout/StaticPage";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta({ title: "Contact Us", description: `Get in touch with the ${site.name} team.`, path: "/contact" });

export default function Contact() {
  return (
    <StaticPage title="Contact us" path="/contact" intro="We usually reply within two working days.">
      <p>Email: <a href={`mailto:${site.email}`}>{site.email}</a></p>
      <h2>Questions about a booking?</h2>
      <p>Bookings are made with the airline or travel site you chose, so they can help fastest with changes, refunds and baggage. Your confirmation email has their contact details.</p>
      <h2>Partnerships</h2>
      <p>Airlines, travel sites and data providers interested in working with us can email the address above with “Partnership” in the subject line.</p>
    </StaticPage>
  );
}
