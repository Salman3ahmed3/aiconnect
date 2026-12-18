import type { Metadata } from "next";
import { StaticPage } from "@/components/layout/StaticPage";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta({ title: "About Us", description: `${site.name} is a travel search engine that helps you compare flights, hotels and car hire and book direct.`, path: "/about" });

export default function About() {
  return (
    <StaticPage title={`About ${site.name}`} path="/about" intro="We built the travel search we wanted to use: fast, honest and free.">
      <p>{site.name} compares flights, hotels and car hire across airlines and travel sites so you can see your options in one place. We don’t sell tickets ourselves — when you find the right deal, you book directly with the provider.</p>
      <h2>What we believe</h2>
      <ul>
        <li><strong>The total price matters.</strong> We highlight baggage and fare rules so “cheap” really is cheap.</li>
        <li><strong>No fees from us.</strong> Searching is free. We may earn a commission from partners when you book, at no extra cost to you.</li>
        <li><strong>Your data is yours.</strong> We collect only what we need to run alerts and improve search.</li>
      </ul>
      <h2>How we make money</h2>
      <p>Some links to airlines and travel sites are affiliate links. That never changes the order of results: you can always sort by price, duration or our “best” score, which weighs price and travel time.</p>
    </StaticPage>
  );
}
