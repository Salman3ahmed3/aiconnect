import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Infinite search-result URLs, API and outbound redirects waste crawl budget.
        disallow: ["/api/", "/go", "/partner-redirect", "/flights/search"],
      },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
