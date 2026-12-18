export type Airline = {
  code: string;
  slug: string;
  name: string;
  country: string;
  alliance?: "Star Alliance" | "oneworld" | "SkyTeam";
  hubs: string[];
  type: "full-service" | "low-cost" | "hybrid";
  baggageNote: string;
};

// Public, factual airline reference data. Baggage notes are general guidance only:
// allowances vary by fare brand and route, always confirm on the airline's site.
export const airlines: Airline[] = [
  { code: "PK", slug: "pia", name: "Pakistan International Airlines", country: "Pakistan", hubs: ["KHI", "LHE", "ISB"], type: "full-service", baggageNote: "Checked bags are usually included on international economy fares." },
  { code: "PA", slug: "airblue", name: "Airblue", country: "Pakistan", hubs: ["KHI", "LHE", "ISB"], type: "hybrid", baggageNote: "Baggage depends on the fare family selected." },
  { code: "9P", slug: "fly-jinnah", name: "Fly Jinnah", country: "Pakistan", hubs: ["KHI", "LHE"], type: "low-cost", baggageNote: "Low-cost model: checked bags are often an add-on." },
  { code: "ER", slug: "serene-air", name: "SereneAir", country: "Pakistan", hubs: ["ISB", "KHI"], type: "hybrid", baggageNote: "Allowance varies by fare type." },
  { code: "EK", slug: "emirates", name: "Emirates", country: "United Arab Emirates", hubs: ["DXB"], type: "full-service", baggageNote: "Checked bags typically included except on the lowest fare brands on some routes." },
  { code: "EY", slug: "etihad", name: "Etihad Airways", country: "United Arab Emirates", hubs: ["AUH"], type: "full-service", baggageNote: "Allowance depends on fare brand." },
  { code: "FZ", slug: "flydubai", name: "flydubai", country: "United Arab Emirates", hubs: ["DXB"], type: "hybrid", baggageNote: "Lite fares may exclude checked baggage." },
  { code: "G9", slug: "air-arabia", name: "Air Arabia", country: "United Arab Emirates", hubs: ["SHJ", "AUH"], type: "low-cost", baggageNote: "Checked baggage usually purchased separately." },
  { code: "QR", slug: "qatar-airways", name: "Qatar Airways", country: "Qatar", alliance: "oneworld", hubs: ["DOH"], type: "full-service", baggageNote: "Checked bags typically included in economy." },
  { code: "SV", slug: "saudia", name: "Saudia", country: "Saudi Arabia", alliance: "SkyTeam", hubs: ["JED", "RUH"], type: "full-service", baggageNote: "Allowance depends on fare and route." },
  { code: "XY", slug: "flynas", name: "flynas", country: "Saudi Arabia", hubs: ["RUH", "JED"], type: "low-cost", baggageNote: "Basic fares may be cabin-bag only." },
  { code: "WY", slug: "oman-air", name: "Oman Air", country: "Oman", alliance: "oneworld", hubs: ["MCT"], type: "full-service", baggageNote: "Allowance depends on fare brand." },
  { code: "GF", slug: "gulf-air", name: "Gulf Air", country: "Bahrain", hubs: ["BAH"], type: "full-service", baggageNote: "Allowance depends on fare brand." },
  { code: "TK", slug: "turkish-airlines", name: "Turkish Airlines", country: "Türkiye", alliance: "Star Alliance", hubs: ["IST"], type: "full-service", baggageNote: "Checked bags usually included on international routes." },
  { code: "PC", slug: "pegasus", name: "Pegasus Airlines", country: "Türkiye", hubs: ["SAW"], type: "low-cost", baggageNote: "Basic fares often exclude checked bags." },
  { code: "BA", slug: "british-airways", name: "British Airways", country: "United Kingdom", alliance: "oneworld", hubs: ["LHR", "LGW"], type: "full-service", baggageNote: "Short-haul basic fares may be hand-baggage only." },
  { code: "VS", slug: "virgin-atlantic", name: "Virgin Atlantic", country: "United Kingdom", alliance: "SkyTeam", hubs: ["LHR", "MAN"], type: "full-service", baggageNote: "Economy Light excludes checked bags." },
  { code: "U2", slug: "easyjet", name: "easyJet", country: "United Kingdom", hubs: ["LGW", "MAN", "BER"], type: "low-cost", baggageNote: "Checked bags are an add-on." },
  { code: "FR", slug: "ryanair", name: "Ryanair", country: "Ireland", hubs: ["DUB", "STN"], type: "low-cost", baggageNote: "Only a small under-seat bag is included on basic fares." },
  { code: "AF", slug: "air-france", name: "Air France", country: "France", alliance: "SkyTeam", hubs: ["CDG"], type: "full-service", baggageNote: "Light fares exclude checked bags on many routes." },
  { code: "KL", slug: "klm", name: "KLM", country: "Netherlands", alliance: "SkyTeam", hubs: ["AMS"], type: "full-service", baggageNote: "Light fares exclude checked bags on many routes." },
  { code: "LH", slug: "lufthansa", name: "Lufthansa", country: "Germany", alliance: "Star Alliance", hubs: ["FRA", "MUC"], type: "full-service", baggageNote: "Economy Light excludes checked bags." },
  { code: "LX", slug: "swiss", name: "SWISS", country: "Switzerland", alliance: "Star Alliance", hubs: ["ZRH"], type: "full-service", baggageNote: "Economy Light excludes checked bags." },
  { code: "IB", slug: "iberia", name: "Iberia", country: "Spain", alliance: "oneworld", hubs: ["MAD"], type: "full-service", baggageNote: "Basic fares may exclude checked bags." },
  { code: "W6", slug: "wizz-air", name: "Wizz Air", country: "Hungary", hubs: ["BUD"], type: "low-cost", baggageNote: "Basic fares include a small personal item only." },
  { code: "AA", slug: "american-airlines", name: "American Airlines", country: "United States", alliance: "oneworld", hubs: ["DFW", "MIA", "ORD"], type: "full-service", baggageNote: "Domestic economy usually charges for the first checked bag." },
  { code: "DL", slug: "delta", name: "Delta Air Lines", country: "United States", alliance: "SkyTeam", hubs: ["ATL", "JFK", "LAX", "SEA"], type: "full-service", baggageNote: "Basic Economy has extra restrictions." },
  { code: "UA", slug: "united", name: "United Airlines", country: "United States", alliance: "Star Alliance", hubs: ["ORD", "EWR", "SFO", "IAH", "DEN"], type: "full-service", baggageNote: "Basic Economy has extra restrictions." },
  { code: "B6", slug: "jetblue", name: "JetBlue", country: "United States", hubs: ["JFK", "BOS"], type: "hybrid", baggageNote: "Blue Basic fares exclude a full-size carry-on on many routes." },
  { code: "AC", slug: "air-canada", name: "Air Canada", country: "Canada", alliance: "Star Alliance", hubs: ["YYZ", "YVR", "YUL"], type: "full-service", baggageNote: "Basic fares may exclude checked bags." },
  { code: "SQ", slug: "singapore-airlines", name: "Singapore Airlines", country: "Singapore", alliance: "Star Alliance", hubs: ["SIN"], type: "full-service", baggageNote: "Checked bags included on most fares." },
  { code: "CX", slug: "cathay-pacific", name: "Cathay Pacific", country: "Hong Kong", alliance: "oneworld", hubs: ["HKG"], type: "full-service", baggageNote: "Allowance depends on fare brand." },
  { code: "TG", slug: "thai-airways", name: "Thai Airways", country: "Thailand", alliance: "Star Alliance", hubs: ["BKK"], type: "full-service", baggageNote: "Checked bags usually included." },
  { code: "MH", slug: "malaysia-airlines", name: "Malaysia Airlines", country: "Malaysia", alliance: "oneworld", hubs: ["KUL"], type: "full-service", baggageNote: "Lite fares may exclude checked bags." },
  { code: "AK", slug: "airasia", name: "AirAsia", country: "Malaysia", hubs: ["KUL"], type: "low-cost", baggageNote: "Checked bags are an add-on." },
  { code: "AI", slug: "air-india", name: "Air India", country: "India", alliance: "Star Alliance", hubs: ["DEL", "BOM"], type: "full-service", baggageNote: "Allowance depends on fare and route." },
  { code: "NH", slug: "ana", name: "ANA", country: "Japan", alliance: "Star Alliance", hubs: ["HND", "NRT"], type: "full-service", baggageNote: "Checked bags usually included on international fares." },
  { code: "QF", slug: "qantas", name: "Qantas", country: "Australia", alliance: "oneworld", hubs: ["SYD", "MEL"], type: "full-service", baggageNote: "Checked bags usually included on international fares." },
  { code: "ET", slug: "ethiopian", name: "Ethiopian Airlines", country: "Ethiopia", alliance: "Star Alliance", hubs: ["ADD"], type: "full-service", baggageNote: "Checked bags usually included." },
];

export const airlineByCode = new Map(airlines.map((a) => [a.code, a]));
export const airlineBySlug = new Map(airlines.map((a) => [a.slug, a]));
