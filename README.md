# Fareloop — flight, hotel & car-hire comparison

A production-ready travel meta-search site built with **Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS v4**.

## What's included

| Area | Details |
|---|---|
| Flight search | Airport autocomplete (keyboard + screen-reader friendly), return/one-way, passengers & cabin, direct-only |
| Results | Best / Cheapest / Fastest sorting, filters (stops, departure time, max price, checked bag, airline), ±3-day price strip, itinerary details, mobile filter sheet |
| Data providers | `src/lib/providers`, in priority order: **Travelpayouts** (Aviasales Data API — cached lowest fares from the last 48h), **Amadeus**, then clearly-labelled **sample fares** (demo engine). A live provider that fails returns no results, never sample fares |
| Monetisation | All outbound clicks go through `/go`. Aviasales links are host-allowlisted and turned into tracked links via the Travelpayouts Partner Links API (or `?marker=`); hotels/cars use `AFFILIATE_*_URL` templates |
| Leads | Price alerts + newsletter → `LEADS_WEBHOOK_URL` (Zapier / Make / GoHighLevel / Klaviyo) |
| Hotels & cars | Search forms that deep-link to your partner via `/go` |
| Programmatic SEO | ~80 route pages (`/flights/lahore-to-dubai`), 100+ destination, 110+ airport and 39 airline pages, blog |
| Technical SEO | Per-page metadata + canonicals, OG images (per route & post), sitemap.xml, robots.txt, manifest, JSON-LD (Organization, WebSite, BreadcrumbList, FAQPage, BlogPosting, Airport, Airline, TouristDestination), noindex on thin/infinite URLs, 308 redirects for code-style slugs |
| Performance | Static generation for all content pages, `next/font`, no client-side image weight, security headers |
| Analytics | GA4 (`NEXT_PUBLIC_GA_ID`) with `search`, `view_search_results`, `select_item`, `generate_lead`, `sign_up` events |
| Currency | USD, PKR, GBP, EUR, AED, SAR, CAD, AUD, INR (auto-detected from timezone; approximate rates) |

## Run it

```bash
npm install
cp .env.example .env.local   # fill in what you have
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

## Going live checklist

1. Set `NEXT_PUBLIC_SITE_URL` to the real domain (canonicals, sitemap and OG depend on it).
2. Join Travelpayouts, connect the **Aviasales** program, then set `TRAVELPAYOUTS_TOKEN`, `TRAVELPAYOUTS_MARKER` and `TRAVELPAYOUTS_TRS` (project ID). Without a provider the site shows a "Demo mode" banner.
3. For hotels and car hire, connect programs in Travelpayouts, create partner links in the dashboard and set `AFFILIATE_HOTEL_URL` / `AFFILIATE_CAR_URL`.
4. Before going live, click a "View deal" button and confirm the click appears in your Travelpayouts statistics.
5. Set `LEADS_WEBHOOK_URL` so alerts/newsletter signups reach your CRM, and build the actual alert-sending job there.
6. Replace the approximate FX rates in `src/lib/currency.ts` with a live feed.
7. Have the privacy policy and terms reviewed; add a cookie-consent banner if you target the UK/EU.
8. Submit `/sitemap.xml` in Google Search Console.

## Rebranding

Name, tagline, email and colours live in `src/lib/site.ts` and `src/app/globals.css` (`--color-brand-*`, `--color-accent-*`). Logo: `src/components/layout/Logo.tsx` and `src/app/icon.svg`.

## Adding SEO pages

- Routes: add pairs to `src/data/routes.ts` (only these are indexable).
- Destinations: add an editorial guide in `src/data/destinations.ts` (pages without a guide are `noindex`).
- Blog: add posts to `src/data/posts.ts`.

## Travelpayouts notes

- The Data API returns **cached** fares (lowest prices Aviasales users saw in the last ~48 hours), per adult. The UI says so and the live price is confirmed on Aviasales. Popular routes have good coverage; small airports may have none, in which case users get a "Search live prices" button.
- The real-time Flights Search API requires 50k+ monthly users. Add it as another provider once you qualify.
- Local testing without internet access: point `TRAVELPAYOUTS_API_BASE` at a mock server.
