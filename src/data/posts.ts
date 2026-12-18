export type Post = {
  slug: string;
  title: string;
  description: string;
  excerpt: string;
  category: "Tips" | "Guides" | "Umrah & Hajj" | "Airports";
  published: string;
  updated: string;
  readMins: number;
  gradient: string;
  html: string; // authored in-house, trusted
};

export const posts: Post[] = [
  {
    slug: "how-to-find-cheap-flights",
    title: "How to find cheap flights: 12 tactics that actually work",
    description: "Practical, no-nonsense ways to pay less for flights: flexible dates, nearby airports, price alerts, baggage maths and more.",
    excerpt: "Forget myths about clearing cookies. These are the habits that consistently lower what you pay for airfare.",
    category: "Tips",
    published: "2026-10-02",
    updated: "2026-12-10",
    readMins: 8,
    gradient: "from-brand-500 to-violet-600",
    html: `
<p>Airfares move constantly because airlines price seats by demand. You can’t control the market, but you can control <strong>when, where and how</strong> you search. Here’s what works.</p>
<h2>1. Be flexible by a day or two</h2>
<p>Shifting a departure by one or two days is often the single biggest saving. Use the date strip on the results page to compare nearby days before you commit.</p>
<h2>2. Compare every airport in the city</h2>
<p>London has Heathrow, Gatwick, Stansted and more; Dubai has DXB and DWC; New York has JFK, Newark and LaGuardia. Fares can differ a lot between them once you include transfer costs.</p>
<h2>3. Don’t ignore one-stop flights</h2>
<p>A well-timed connection through a Gulf or European hub can be far cheaper than a direct flight — and sometimes only an hour or two longer.</p>
<h2>4. Set a price alert early</h2>
<p>Create an alert as soon as you know your route. Watching the price for a few weeks shows you what “normal” looks like, so you recognise a genuine drop.</p>
<h2>5. Do the baggage maths</h2>
<p>A low-cost fare without a checked bag can end up more expensive than a full-service fare once you add luggage. Compare the <em>total</em> trip cost.</p>
<h2>6. Avoid peak dates where you can</h2>
<p>School holidays, Eid, Christmas and the summer peak push prices up. Travelling a week either side can make a big difference.</p>
<h2>7. Book separate one-ways when it’s cheaper</h2>
<p>On some routes, two one-way tickets on different airlines beat a return. Just remember you’re not protected if the first flight is delayed and you miss the second.</p>
<h2>8. Fly midweek</h2>
<p>Tuesday and Wednesday departures are frequently cheaper than Friday and Sunday, when leisure and business demand peaks.</p>
<h2>9. Check the airline’s own site</h2>
<p>After comparing, click through and check the airline’s fare brands. Sometimes a small upgrade includes a bag and free changes for little extra.</p>
<h2>10. Use your local currency carefully</h2>
<p>Card foreign-transaction fees and dynamic currency conversion can add a few percent. Pay in the booking site’s currency with a fee-free card where possible.</p>
<h2>11. Book long-haul 1–4 months ahead</h2>
<p>There’s no magic day, but for most international routes this window balances choice and price. Very last-minute fares tend to be the highest.</p>
<h2>12. Read the fare rules</h2>
<p>Cheapest isn’t best if a change costs more than the ticket. Check change, refund and no-show rules before you pay.</p>
`,
  },
  {
    slug: "cheap-umrah-flights-from-pakistan",
    title: "Cheap Umrah flights from Pakistan: Jeddah vs Madinah",
    description: "How to choose between Jeddah (JED) and Madinah (MED), the best times to book Umrah flights from Lahore, Karachi and Islamabad, and baggage tips.",
    excerpt: "Jeddah or Madinah? Direct or via the Gulf? A practical guide to booking Umrah flights from Pakistan.",
    category: "Umrah & Hajj",
    published: "2026-09-14",
    updated: "2026-12-01",
    readMins: 6,
    gradient: "from-emerald-500 to-teal-700",
    html: `
<p>Most Umrah travellers from Pakistan fly into <strong>Jeddah (JED)</strong> for Makkah, or <strong>Madinah (MED)</strong> if they want to start with Masjid an-Nabawi. Here’s how to choose and save.</p>
<h2>Jeddah or Madinah?</h2>
<ul>
<li><strong>Jeddah</strong> usually has more flights and more competition, which often means lower fares.</li>
<li><strong>Madinah</strong> is ideal if your itinerary starts there; consider an “open-jaw” trip — fly into one city and out of the other.</li>
</ul>
<h2>When to book</h2>
<p>Fares climb steeply around Ramadan (especially the last ten nights), school holidays and the weeks around Hajj. Book early for those periods and set a price alert to monitor changes.</p>
<h2>Direct vs connecting</h2>
<p>Direct flights from Lahore, Karachi, Islamabad, Multan and other cities save time. Connecting via Dubai, Doha or Muscat can be cheaper — but check the layover and baggage rules.</p>
<h2>Baggage and Zamzam</h2>
<p>Allowances vary by airline and fare. Many airlines have specific rules for carrying Zamzam water on the return flight, so check before you travel.</p>
<h2>Checklist</h2>
<ol>
<li>Confirm visa and Nusuk requirements for your dates.</li>
<li>Compare JED and MED, and open-jaw options.</li>
<li>Check the total price including bags.</li>
<li>Book refundable or changeable fares if your visa dates may move.</li>
</ol>
`,
  },
  {
    slug: "best-time-to-book-flights",
    title: "When is the best time to book flights?",
    description: "What really affects airfare timing — advance purchase, season, day of week — and how to use price alerts to book at the right moment.",
    excerpt: "Is there a cheapest day to book? Here’s what matters more than the myths.",
    category: "Tips",
    published: "2026-08-20",
    updated: "2026-11-28",
    readMins: 5,
    gradient: "from-amber-400 to-orange-600",
    html: `
<p>You’ll read claims that a particular weekday is the cheapest time to <em>book</em>. In practice, <strong>when you fly</strong> and <strong>how far ahead you book</strong> matter far more.</p>
<h2>Advance purchase</h2>
<p>Very early and very late bookings tend to be expensive. For most international trips, the sweet spot is roughly one to four months ahead; for peak holidays, earlier.</p>
<h2>Season and events</h2>
<p>Demand drives price. Summer holidays, Christmas, Eid and major events raise fares. Shoulder seasons are usually better value.</p>
<h2>Day of travel</h2>
<p>Midweek flights are often cheaper than Fridays and Sundays. Early-morning and late-night departures can be cheaper too.</p>
<h2>Use alerts, not guesswork</h2>
<p>Set a price alert as soon as you know your route. When you see a fare noticeably below what you’ve been watching, that’s your moment.</p>
`,
  },
  {
    slug: "lahore-to-dubai-flight-guide",
    title: "Lahore to Dubai flight guide: airlines, airports and tips",
    description: "Everything you need for flights from Lahore (LHE) to Dubai: DXB vs DWC vs Sharjah, flight time, baggage tips and how to find cheaper fares.",
    excerpt: "One of Pakistan’s busiest international routes — here’s how to fly it smarter.",
    category: "Guides",
    published: "2026-07-11",
    updated: "2026-12-05",
    readMins: 5,
    gradient: "from-sky-500 to-indigo-700",
    html: `
<p>Lahore to Dubai is one of the busiest routes out of Pakistan, served by national, Gulf and low-cost airlines. With roughly a three-hour flight time, small choices make a big difference to price.</p>
<h2>Which airport?</h2>
<ul>
<li><strong>Dubai International (DXB)</strong> — the main airport, closest to the city.</li>
<li><strong>Sharjah (SHJ)</strong> — a low-cost hub around 30–45 minutes from Dubai by road, often cheaper.</li>
<li><strong>Al Maktoum (DWC)</strong> — further south, served by fewer flights.</li>
</ul>
<h2>Tips for cheaper fares</h2>
<ol>
<li>Compare DXB and SHJ, including the cost of getting into the city.</li>
<li>Low-cost fares often exclude checked bags — add the bag before comparing.</li>
<li>Avoid travelling right before Eid and during school holidays.</li>
<li>Set a price alert for your dates.</li>
</ol>
<p><a href="/flights/lahore-to-dubai">Compare Lahore to Dubai flights →</a></p>
`,
  },
  {
    slug: "carry-on-vs-checked-baggage",
    title: "Carry-on vs checked baggage: how to avoid surprise fees",
    description: "Understand fare brands, personal items, cabin bags and checked allowances so you can compare the true price of a flight.",
    excerpt: "The cheapest fare isn’t always cheapest once bags are added. Here’s how to compare properly.",
    category: "Tips",
    published: "2026-06-03",
    updated: "2026-11-15",
    readMins: 4,
    gradient: "from-rose-500 to-pink-700",
    html: `
<p>Many airlines now sell “fare brands” — Basic, Light, Standard, Flex — that differ mainly in baggage and flexibility.</p>
<h2>Three bag types</h2>
<ul>
<li><strong>Personal item</strong>: a small bag that fits under the seat.</li>
<li><strong>Cabin bag</strong>: a larger carry-on for the overhead bin — not always included on low-cost fares.</li>
<li><strong>Checked bag</strong>: goes in the hold; allowances are by piece or by weight depending on the route.</li>
</ul>
<h2>How to compare</h2>
<p>Use the “Checked bag included” filter on the results page, then compare the total. Adding a bag later — especially at the airport — is usually the most expensive option.</p>
`,
  },
  {
    slug: "london-airports-compared",
    title: "London airports compared: Heathrow, Gatwick, Stansted and more",
    description: "Which London airport should you fly from? Compare location, transport links and the airlines that use each.",
    excerpt: "Choosing the right London airport can save money and time. Here’s a quick comparison.",
    category: "Airports",
    published: "2026-05-18",
    updated: "2026-11-02",
    readMins: 5,
    gradient: "from-slate-600 to-slate-900",
    html: `
<p>London is served by several airports, each with different airlines and transport links.</p>
<h2>Heathrow (LHR)</h2>
<p>The main long-haul hub, west of London, linked by the Elizabeth line, Heathrow Express and the Piccadilly line.</p>
<h2>Gatwick (LGW)</h2>
<p>South of London with fast trains to central London; a mix of long-haul leisure and low-cost European flights.</p>
<h2>Stansted (STN)</h2>
<p>North-east of London and a major low-cost base, linked by the Stansted Express.</p>
<h2>Luton and London City</h2>
<p>Luton is another low-cost base; London City is small and close to Canary Wharf, popular with business travellers.</p>
<h2>The bottom line</h2>
<p>Always compare total trip cost, including the train or taxi to your airport, not just the fare.</p>
`,
  },
];

export const postBySlug = new Map(posts.map((p) => [p.slug, p]));
