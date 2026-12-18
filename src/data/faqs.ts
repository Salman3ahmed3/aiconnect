export const homeFaqs = [
  { q: "How does Fareloop find cheap flights?", a: "Fareloop is a travel search engine. We search airlines and travel sites for your route and dates, then show the results side by side so you can compare price, duration, stops and baggage before booking." },
  { q: "Does Fareloop charge a booking fee?", a: "No. Searching is free and we don’t add fees. When you choose a flight you book directly with the airline or travel site, and the price you pay is set by them." },
  { q: "When is the best time to book a flight?", a: "There’s no single magic day. For most international routes, booking roughly 1–4 months ahead and avoiding peak holidays gives the best balance. Set a price alert on your route so you can see how fares move and book when they dip." },
  { q: "Are the prices shown final?", a: "Prices are refreshed when you search but airlines can change fares at any time. Always check the final price, baggage allowance and fare rules on the booking page before you pay." },
  { q: "How do price alerts work?", a: "Choose a route (and optionally a date and target price), enter your email, and we’ll notify you when fares change. You can unsubscribe from any alert with one click." },
  { q: "Can I search flights in my local currency?", a: "Yes. Use the currency selector in the header to view prices in PKR, USD, GBP, EUR, AED, SAR, CAD, AUD or INR. Converted prices are approximate; the booking site charges in its own currency." },
];

export function routeFaqs(o: { city: string; code: string }, d: { city: string; code: string }, km: number, mins: string) {
  return [
    { q: `How long is the flight from ${o.city} to ${d.city}?`, a: `The distance between ${o.city} (${o.code}) and ${d.city} (${d.code}) is about ${km.toLocaleString()} km. A direct flight typically takes around ${mins}; connecting itineraries take longer depending on the layover.` },
    { q: `How can I find cheap flights from ${o.city} to ${d.city}?`, a: `Compare several nearby dates, include connecting flights, consider alternative airports in ${d.city} if available, and set a price alert so you can book when fares drop. Midweek departures are often cheaper than Fridays and Sundays.` },
    { q: `When should I book ${o.city} to ${d.city} flights?`, a: `For international routes, booking 1–4 months ahead is usually a good window. Prices rise sharply around school holidays, Eid, Christmas and summer peaks, so book earlier for those dates.` },
    { q: `Which airport do flights to ${d.city} arrive at?`, a: `This page uses ${d.code} for ${d.city}. If the city has more than one airport, search each one — fares can differ significantly between them.` },
  ];
}
