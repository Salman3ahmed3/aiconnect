import { airports } from "./airports";
import { slugify } from "@/lib/utils";

export type Destination = {
  slug: string;
  city: string;
  country: string;
  region: string;
  airports: string[];
  blurb: string;
  bestTime: string;
  highlights: string[];
  gradient: string;
};

type Guide = Pick<Destination, "blurb" | "bestTime" | "highlights"> & { gradient?: string };

// Editorial guides for featured destinations. Other cities get a generic page.
const guides: Record<string, Guide> = {
  Dubai: { blurb: "A year-round hub for shopping, desert trips and long-haul connections, with two airports and some of the busiest routes from South Asia and Europe.", bestTime: "November to March, when daytime temperatures are mild.", highlights: ["Burj Khalifa & Downtown", "Desert safari", "Dubai Marina", "Gold & spice souks"], gradient: "from-amber-400 to-orange-600" },
  London: { blurb: "Six airports serve London, so comparing Heathrow, Gatwick and Stansted can change the fare a lot, especially on European routes.", bestTime: "May to September for long days; shoulder months for lower fares.", highlights: ["British Museum (free)", "South Bank walk", "Camden & Borough markets", "Day trips to Oxford"], gradient: "from-sky-500 to-indigo-700" },
  Istanbul: { blurb: "Straddling Europe and Asia, Istanbul is both a destination and one of the world's biggest connecting hubs.", bestTime: "April to June and September to November.", highlights: ["Hagia Sophia", "Bosphorus ferry", "Grand Bazaar", "Kadıköy food scene"], gradient: "from-rose-500 to-red-700" },
  Jeddah: { blurb: "The main gateway for Umrah travellers heading to Makkah, with strong competition on routes from Pakistan.", bestTime: "November to February for cooler weather; fares rise around Ramadan and Hajj.", highlights: ["Al-Balad old town", "Corniche", "Gateway to Makkah"], gradient: "from-emerald-500 to-teal-700" },
  Doha: { blurb: "Compact, modern and a common stopover city for flights between Europe, Asia and Australia.", bestTime: "November to March.", highlights: ["Museum of Islamic Art", "Souq Waqif", "Desert inland sea"], gradient: "from-fuchsia-500 to-purple-700" },
  Bangkok: { blurb: "Great-value food, hotels and onward flights to Thailand's islands make Bangkok a favourite first stop in Southeast Asia.", bestTime: "November to February, the cool and dry season.", highlights: ["Grand Palace", "Chatuchak market", "Chao Phraya river", "Street food in Yaowarat"], gradient: "from-yellow-400 to-pink-600" },
  "Kuala Lumpur": { blurb: "An affordable base for Malaysia and a strong low-cost hub for onward flights across Asia.", bestTime: "May to July and December to February tend to be drier.", highlights: ["Petronas Towers", "Batu Caves", "Bukit Bintang"], gradient: "from-cyan-500 to-blue-700" },
  Paris: { blurb: "Two major airports and fast rail links from London and Brussels give you plenty of ways to reach Paris cheaply.", bestTime: "April to June and September to October.", highlights: ["Louvre", "Montmartre", "Seine river walk", "Versailles day trip"], gradient: "from-indigo-400 to-violet-700" },
  "New York": { blurb: "JFK, Newark and LaGuardia compete for your booking, so always search all three.", bestTime: "April to June and September to early November.", highlights: ["Central Park", "Brooklyn Bridge", "Met Museum", "Broadway"], gradient: "from-slate-500 to-slate-800" },
  Toronto: { blurb: "Canada's largest city and its busiest airport, with strong links to the UK, Pakistan and the Gulf.", bestTime: "June to September.", highlights: ["CN Tower", "Distillery District", "Niagara Falls day trip"], gradient: "from-red-500 to-rose-800" },
  Singapore: { blurb: "Changi is consistently rated one of the best airports in the world, and the city is an easy, safe stopover.", bestTime: "February to April is usually the driest.", highlights: ["Gardens by the Bay", "Hawker centres", "Sentosa", "Jewel Changi"], gradient: "from-lime-500 to-emerald-700" },
  Tokyo: { blurb: "Haneda is closer to the city, Narita often cheaper: compare both before you book.", bestTime: "March to May and October to November.", highlights: ["Shibuya & Shinjuku", "Asakusa", "Day trip to Nikko or Hakone"], gradient: "from-pink-400 to-rose-600" },
  Barcelona: { blurb: "Beaches, architecture and plenty of low-cost flights from across Europe.", bestTime: "May to June and September.", highlights: ["Sagrada Família", "Gothic Quarter", "Barceloneta beach"], gradient: "from-orange-400 to-red-600" },
  Rome: { blurb: "Fiumicino handles most long-haul flights, while Ciampino serves many low-cost carriers.", bestTime: "April to June and September to October.", highlights: ["Colosseum", "Vatican Museums", "Trastevere"], gradient: "from-amber-500 to-red-700" },
  Maldives: { blurb: "Most trips start at Malé's Velana airport before a speedboat or seaplane transfer to your island.", bestTime: "November to April, the dry season.", highlights: ["Overwater villas", "Snorkelling & diving", "Local-island guesthouses"], gradient: "from-teal-400 to-cyan-600" },
  Bali: { blurb: "Indonesia's most popular island, served by Ngurah Rai airport near Kuta.", bestTime: "April to October, the dry season.", highlights: ["Ubud rice terraces", "Uluwatu temple", "Nusa Penida"], gradient: "from-green-400 to-emerald-700" },
  Sydney: { blurb: "Australia's busiest gateway, with long-haul connections usually via the Gulf or Asia from Europe and South Asia.", bestTime: "September to November and March to May.", highlights: ["Opera House", "Bondi to Coogee walk", "Blue Mountains"], gradient: "from-sky-400 to-blue-700" },
  Lahore: { blurb: "Pakistan's cultural capital, with growing direct links to the Gulf, the UK and Europe.", bestTime: "October to March.", highlights: ["Badshahi Mosque", "Lahore Fort", "Walled City food streets", "Wagah border ceremony"], gradient: "from-emerald-500 to-green-800" },
  Karachi: { blurb: "Pakistan's largest city and busiest airport, with the widest choice of international routes.", bestTime: "November to February.", highlights: ["Clifton beach", "Mohatta Palace", "Burns Road food street"], gradient: "from-blue-500 to-cyan-700" },
  Islamabad: { blurb: "The green capital and the gateway to Pakistan's northern areas.", bestTime: "March to May and September to November.", highlights: ["Faisal Mosque", "Margalla Hills trails", "Day trip to Murree"], gradient: "from-green-500 to-teal-700" },
  Manchester: { blurb: "The North of England's main airport, with direct flights to Pakistan, the Gulf and the US.", bestTime: "May to September.", highlights: ["Northern Quarter", "Old Trafford", "Peak District day trip"], gradient: "from-red-600 to-zinc-800" },
  Baku: { blurb: "A rising visa-friendly city break with modern architecture and an old walled town.", bestTime: "April to June and September to October.", highlights: ["Icherisheher old city", "Flame Towers", "Gobustan rock art"], gradient: "from-blue-400 to-indigo-700" },
};

function cityKey(city: string) {
  return city;
}

const byCity = new Map<string, Destination>();
for (const a of airports) {
  const key = cityKey(a.city);
  const existing = byCity.get(key);
  if (existing) {
    existing.airports.push(a.code);
    continue;
  }
  const g = guides[a.city] ?? (a.city === "Malé" ? guides.Maldives : undefined);
  byCity.set(key, {
    slug: slugify(a.city),
    city: a.city,
    country: a.country,
    region: a.region,
    airports: [a.code],
    blurb: g?.blurb ?? `Compare flights to ${a.city}, ${a.country} from hundreds of airlines and travel sites, and track fares to book at the right time.`,
    bestTime: g?.bestTime ?? "Shoulder seasons usually offer the best balance of weather and price.",
    highlights: g?.highlights ?? [],
    gradient: g?.gradient ?? "from-brand-500 to-brand-800",
  });
}

export const destinations = [...byCity.values()];
export const destinationBySlug = new Map(destinations.map((d) => [d.slug, d]));
export const featuredDestinations = destinations.filter((d) => guides[d.city] || d.city === "Malé");

export function destinationForAirport(code: string) {
  return destinations.find((d) => d.airports.includes(code.toUpperCase()));
}
