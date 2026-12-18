export const site = {
  name: "Fareloop",
  tagline: "Compare cheap flights, hotels and car hire in one search",
  description:
    "Fareloop compares flight, hotel and car-hire prices across airlines and travel sites so you can find the cheapest fare, track prices and book direct.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  locale: "en_US",
  twitter: "@fareloop",
  email: "hello@fareloop.com",
  themeColor: "#0b5cff",
} as const;

export function absoluteUrl(path = "/") {
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}
