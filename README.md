# Fareloop — flight, hotel & car-hire comparison

A production-ready travel meta-search site built with **Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS v4**.

## What's included

| Area | Details |
|---|---|
| Flight search | Airport autocomplete (keyboard + screen-reader friendly), return/one-way, passengers & cabin, direct-only |
| Results | Best / Cheapest / Fastest sorting, filters (stops, departure time, max price, checked bag, airline), ±3-day price strip, itinerary details, mobile filter sheet |
| Data providers | `src/lib/providers`: **Amadeus** live fares when keys are set, otherwise clearly-labelled **sample fares** (deterministic demo engine) |
| Monetisation | All outbound clicks go through `/go` → affiliate URL templates via env (`AFFILIATE_*_URL`) |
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
2. Add `AMADEUS_CLIENT_ID` / `AMADEUS_CLIENT_SECRET` (set `AMADEUS_ENV=production` after Amadeus approves you). Without them the site shows a "Demo mode" banner.
3. Add affiliate templates (`AFFILIATE_FLIGHT_URL`, `AFFILIATE_HOTEL_URL`, `AFFILIATE_CAR_URL`).
4. Set `LEADS_WEBHOOK_URL` so alerts/newsletter signups reach your CRM, and build the actual alert-sending job there.
5. Replace the approximate FX rates in `src/lib/currency.ts` with a live feed.
6. Have the privacy policy and terms reviewed; add a cookie-consent banner if you target the UK/EU.
7. Submit `/sitemap.xml` in Google Search Console.

## Rebranding

Name, tagline, email and colours live in `src/lib/site.ts` and `src/app/globals.css` (`--color-brand-*`, `--color-accent-*`). Logo: `src/components/layout/Logo.tsx` and `src/app/icon.svg`.

## Adding SEO pages

- Routes: add pairs to `src/data/routes.ts` (only these are indexable).
- Destinations: add an editorial guide in `src/data/destinations.ts` (pages without a guide are `noindex`).
- Blog: add posts to `src/data/posts.ts`.
