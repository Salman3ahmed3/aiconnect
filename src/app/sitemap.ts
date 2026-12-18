import type { MetadataRoute } from "next";
import { popularRoutes } from "@/data/routes";
import { destinations } from "@/data/destinations";
import { airports } from "@/data/airports";
import { airlines } from "@/data/airlines";
import { posts } from "@/data/posts";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const s = (path: string, priority: number, changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = "weekly", lastModified: Date = now) => ({
    url: absoluteUrl(path),
    lastModified,
    changeFrequency,
    priority,
  });
  return [
    s("/", 1, "daily"),
    s("/flights", 0.9, "daily"),
    s("/hotels", 0.8),
    s("/cars", 0.7),
    s("/deals", 0.8, "daily"),
    s("/price-alerts", 0.6, "monthly"),
    s("/routes", 0.7),
    s("/destinations", 0.7),
    s("/airlines", 0.6, "monthly"),
    s("/airports", 0.6, "monthly"),
    s("/blog", 0.7),
    ...["/about", "/how-it-works", "/contact", "/privacy", "/terms"].map((p) => s(p, 0.3, "yearly")),
    ...popularRoutes.map((r) => s(`/flights/${r.slug}`, 0.8, "daily")),
    // Only destinations with editorial guides are indexable (thin pages are noindex).
    ...destinations.filter((d) => d.highlights.length).map((d) => s(`/destinations/${d.slug}`, 0.7)),
    ...airports.map((a) => s(`/airports/${a.code.toLowerCase()}`, 0.5, "monthly")),
    ...airlines.map((a) => s(`/airlines/${a.slug}`, 0.5, "monthly")),
    ...posts.map((p) => s(`/blog/${p.slug}`, 0.6, "monthly", new Date(p.updated))),
  ];
}
