export type Airport = {
  code: string;
  name: string;
  city: string;
  country: string;
  cc: string;
  region: "Asia" | "Middle East" | "Europe" | "North America" | "South America" | "Africa" | "Oceania";
  lat: number;
  lon: number;
};

// Major international airports. Coordinates are approximate (used for distance estimates only).
export const airports: Airport[] = [
  // Pakistan
  { code: "KHI", name: "Jinnah International", city: "Karachi", country: "Pakistan", cc: "PK", region: "Asia", lat: 24.906, lon: 67.161 },
  { code: "LHE", name: "Allama Iqbal International", city: "Lahore", country: "Pakistan", cc: "PK", region: "Asia", lat: 31.522, lon: 74.404 },
  { code: "ISB", name: "Islamabad International", city: "Islamabad", country: "Pakistan", cc: "PK", region: "Asia", lat: 33.549, lon: 72.825 },
  { code: "MUX", name: "Multan International", city: "Multan", country: "Pakistan", cc: "PK", region: "Asia", lat: 30.203, lon: 71.419 },
  { code: "PEW", name: "Bacha Khan International", city: "Peshawar", country: "Pakistan", cc: "PK", region: "Asia", lat: 33.994, lon: 71.515 },
  { code: "SKT", name: "Sialkot International", city: "Sialkot", country: "Pakistan", cc: "PK", region: "Asia", lat: 32.536, lon: 74.364 },
  { code: "LYP", name: "Faisalabad International", city: "Faisalabad", country: "Pakistan", cc: "PK", region: "Asia", lat: 31.365, lon: 72.995 },
  { code: "BHV", name: "Bahawalpur Airport", city: "Bahawalpur", country: "Pakistan", cc: "PK", region: "Asia", lat: 29.348, lon: 71.718 },
  { code: "UET", name: "Quetta International", city: "Quetta", country: "Pakistan", cc: "PK", region: "Asia", lat: 30.251, lon: 66.938 },
  // Middle East
  { code: "DXB", name: "Dubai International", city: "Dubai", country: "United Arab Emirates", cc: "AE", region: "Middle East", lat: 25.253, lon: 55.364 },
  { code: "DWC", name: "Al Maktoum International", city: "Dubai", country: "United Arab Emirates", cc: "AE", region: "Middle East", lat: 24.896, lon: 55.161 },
  { code: "AUH", name: "Zayed International", city: "Abu Dhabi", country: "United Arab Emirates", cc: "AE", region: "Middle East", lat: 24.433, lon: 54.651 },
  { code: "SHJ", name: "Sharjah International", city: "Sharjah", country: "United Arab Emirates", cc: "AE", region: "Middle East", lat: 25.329, lon: 55.517 },
  { code: "DOH", name: "Hamad International", city: "Doha", country: "Qatar", cc: "QA", region: "Middle East", lat: 25.273, lon: 51.608 },
  { code: "JED", name: "King Abdulaziz International", city: "Jeddah", country: "Saudi Arabia", cc: "SA", region: "Middle East", lat: 21.68, lon: 39.157 },
  { code: "RUH", name: "King Khalid International", city: "Riyadh", country: "Saudi Arabia", cc: "SA", region: "Middle East", lat: 24.958, lon: 46.699 },
  { code: "MED", name: "Prince Mohammad bin Abdulaziz", city: "Madinah", country: "Saudi Arabia", cc: "SA", region: "Middle East", lat: 24.553, lon: 39.705 },
  { code: "DMM", name: "King Fahd International", city: "Dammam", country: "Saudi Arabia", cc: "SA", region: "Middle East", lat: 26.471, lon: 49.798 },
  { code: "MCT", name: "Muscat International", city: "Muscat", country: "Oman", cc: "OM", region: "Middle East", lat: 23.593, lon: 58.284 },
  { code: "BAH", name: "Bahrain International", city: "Manama", country: "Bahrain", cc: "BH", region: "Middle East", lat: 26.271, lon: 50.634 },
  { code: "KWI", name: "Kuwait International", city: "Kuwait City", country: "Kuwait", cc: "KW", region: "Middle East", lat: 29.227, lon: 47.969 },
  { code: "IST", name: "Istanbul Airport", city: "Istanbul", country: "Türkiye", cc: "TR", region: "Europe", lat: 41.275, lon: 28.752 },
  { code: "SAW", name: "Sabiha Gökçen International", city: "Istanbul", country: "Türkiye", cc: "TR", region: "Europe", lat: 40.898, lon: 29.309 },
  { code: "AYT", name: "Antalya Airport", city: "Antalya", country: "Türkiye", cc: "TR", region: "Europe", lat: 36.9, lon: 30.793 },
  { code: "CAI", name: "Cairo International", city: "Cairo", country: "Egypt", cc: "EG", region: "Africa", lat: 30.122, lon: 31.406 },
  // UK & Ireland
  { code: "LHR", name: "Heathrow", city: "London", country: "United Kingdom", cc: "GB", region: "Europe", lat: 51.47, lon: -0.454 },
  { code: "LGW", name: "Gatwick", city: "London", country: "United Kingdom", cc: "GB", region: "Europe", lat: 51.153, lon: -0.182 },
  { code: "STN", name: "Stansted", city: "London", country: "United Kingdom", cc: "GB", region: "Europe", lat: 51.885, lon: 0.235 },
  { code: "MAN", name: "Manchester Airport", city: "Manchester", country: "United Kingdom", cc: "GB", region: "Europe", lat: 53.354, lon: -2.275 },
  { code: "BHX", name: "Birmingham Airport", city: "Birmingham", country: "United Kingdom", cc: "GB", region: "Europe", lat: 52.454, lon: -1.748 },
  { code: "EDI", name: "Edinburgh Airport", city: "Edinburgh", country: "United Kingdom", cc: "GB", region: "Europe", lat: 55.95, lon: -3.373 },
  { code: "GLA", name: "Glasgow Airport", city: "Glasgow", country: "United Kingdom", cc: "GB", region: "Europe", lat: 55.872, lon: -4.433 },
  { code: "DUB", name: "Dublin Airport", city: "Dublin", country: "Ireland", cc: "IE", region: "Europe", lat: 53.421, lon: -6.27 },
  // Europe
  { code: "CDG", name: "Charles de Gaulle", city: "Paris", country: "France", cc: "FR", region: "Europe", lat: 49.01, lon: 2.548 },
  { code: "ORY", name: "Orly", city: "Paris", country: "France", cc: "FR", region: "Europe", lat: 48.723, lon: 2.379 },
  { code: "NCE", name: "Nice Côte d'Azur", city: "Nice", country: "France", cc: "FR", region: "Europe", lat: 43.658, lon: 7.216 },
  { code: "AMS", name: "Schiphol", city: "Amsterdam", country: "Netherlands", cc: "NL", region: "Europe", lat: 52.31, lon: 4.768 },
  { code: "FRA", name: "Frankfurt Airport", city: "Frankfurt", country: "Germany", cc: "DE", region: "Europe", lat: 50.037, lon: 8.562 },
  { code: "MUC", name: "Munich Airport", city: "Munich", country: "Germany", cc: "DE", region: "Europe", lat: 48.354, lon: 11.786 },
  { code: "BER", name: "Berlin Brandenburg", city: "Berlin", country: "Germany", cc: "DE", region: "Europe", lat: 52.366, lon: 13.503 },
  { code: "MAD", name: "Adolfo Suárez Madrid–Barajas", city: "Madrid", country: "Spain", cc: "ES", region: "Europe", lat: 40.472, lon: -3.561 },
  { code: "BCN", name: "Josep Tarradellas Barcelona–El Prat", city: "Barcelona", country: "Spain", cc: "ES", region: "Europe", lat: 41.297, lon: 2.078 },
  { code: "AGP", name: "Málaga–Costa del Sol", city: "Malaga", country: "Spain", cc: "ES", region: "Europe", lat: 36.675, lon: -4.499 },
  { code: "PMI", name: "Palma de Mallorca", city: "Palma", country: "Spain", cc: "ES", region: "Europe", lat: 39.552, lon: 2.739 },
  { code: "LIS", name: "Humberto Delgado", city: "Lisbon", country: "Portugal", cc: "PT", region: "Europe", lat: 38.774, lon: -9.134 },
  { code: "FCO", name: "Leonardo da Vinci–Fiumicino", city: "Rome", country: "Italy", cc: "IT", region: "Europe", lat: 41.8, lon: 12.239 },
  { code: "MXP", name: "Milan Malpensa", city: "Milan", country: "Italy", cc: "IT", region: "Europe", lat: 45.63, lon: 8.723 },
  { code: "ATH", name: "Athens International", city: "Athens", country: "Greece", cc: "GR", region: "Europe", lat: 37.936, lon: 23.947 },
  { code: "ZRH", name: "Zurich Airport", city: "Zurich", country: "Switzerland", cc: "CH", region: "Europe", lat: 47.458, lon: 8.555 },
  { code: "VIE", name: "Vienna International", city: "Vienna", country: "Austria", cc: "AT", region: "Europe", lat: 48.11, lon: 16.57 },
  { code: "CPH", name: "Copenhagen Airport", city: "Copenhagen", country: "Denmark", cc: "DK", region: "Europe", lat: 55.618, lon: 12.656 },
  { code: "OSL", name: "Oslo Gardermoen", city: "Oslo", country: "Norway", cc: "NO", region: "Europe", lat: 60.194, lon: 11.1 },
  { code: "ARN", name: "Stockholm Arlanda", city: "Stockholm", country: "Sweden", cc: "SE", region: "Europe", lat: 59.652, lon: 17.919 },
  { code: "PRG", name: "Václav Havel Airport", city: "Prague", country: "Czechia", cc: "CZ", region: "Europe", lat: 50.101, lon: 14.26 },
  { code: "BUD", name: "Budapest Ferenc Liszt", city: "Budapest", country: "Hungary", cc: "HU", region: "Europe", lat: 47.439, lon: 19.262 },
  // North America
  { code: "JFK", name: "John F. Kennedy International", city: "New York", country: "United States", cc: "US", region: "North America", lat: 40.641, lon: -73.778 },
  { code: "EWR", name: "Newark Liberty International", city: "New York", country: "United States", cc: "US", region: "North America", lat: 40.69, lon: -74.174 },
  { code: "LGA", name: "LaGuardia", city: "New York", country: "United States", cc: "US", region: "North America", lat: 40.777, lon: -73.874 },
  { code: "LAX", name: "Los Angeles International", city: "Los Angeles", country: "United States", cc: "US", region: "North America", lat: 33.942, lon: -118.408 },
  { code: "SFO", name: "San Francisco International", city: "San Francisco", country: "United States", cc: "US", region: "North America", lat: 37.621, lon: -122.379 },
  { code: "ORD", name: "O'Hare International", city: "Chicago", country: "United States", cc: "US", region: "North America", lat: 41.974, lon: -87.907 },
  { code: "MIA", name: "Miami International", city: "Miami", country: "United States", cc: "US", region: "North America", lat: 25.795, lon: -80.287 },
  { code: "MCO", name: "Orlando International", city: "Orlando", country: "United States", cc: "US", region: "North America", lat: 28.431, lon: -81.308 },
  { code: "ATL", name: "Hartsfield–Jackson Atlanta International", city: "Atlanta", country: "United States", cc: "US", region: "North America", lat: 33.641, lon: -84.428 },
  { code: "DFW", name: "Dallas/Fort Worth International", city: "Dallas", country: "United States", cc: "US", region: "North America", lat: 32.9, lon: -97.04 },
  { code: "IAH", name: "George Bush Intercontinental", city: "Houston", country: "United States", cc: "US", region: "North America", lat: 29.99, lon: -95.337 },
  { code: "SEA", name: "Seattle–Tacoma International", city: "Seattle", country: "United States", cc: "US", region: "North America", lat: 47.45, lon: -122.309 },
  { code: "BOS", name: "Logan International", city: "Boston", country: "United States", cc: "US", region: "North America", lat: 42.366, lon: -71.01 },
  { code: "LAS", name: "Harry Reid International", city: "Las Vegas", country: "United States", cc: "US", region: "North America", lat: 36.084, lon: -115.154 },
  { code: "DEN", name: "Denver International", city: "Denver", country: "United States", cc: "US", region: "North America", lat: 39.856, lon: -104.674 },
  { code: "IAD", name: "Washington Dulles International", city: "Washington, D.C.", country: "United States", cc: "US", region: "North America", lat: 38.953, lon: -77.456 },
  { code: "YYZ", name: "Toronto Pearson International", city: "Toronto", country: "Canada", cc: "CA", region: "North America", lat: 43.678, lon: -79.625 },
  { code: "YVR", name: "Vancouver International", city: "Vancouver", country: "Canada", cc: "CA", region: "North America", lat: 49.195, lon: -123.178 },
  { code: "YUL", name: "Montréal–Trudeau International", city: "Montreal", country: "Canada", cc: "CA", region: "North America", lat: 45.47, lon: -73.741 },
  { code: "YYC", name: "Calgary International", city: "Calgary", country: "Canada", cc: "CA", region: "North America", lat: 51.131, lon: -114.01 },
  { code: "MEX", name: "Mexico City International", city: "Mexico City", country: "Mexico", cc: "MX", region: "North America", lat: 19.436, lon: -99.072 },
  { code: "CUN", name: "Cancún International", city: "Cancun", country: "Mexico", cc: "MX", region: "North America", lat: 21.037, lon: -86.877 },
  // South America
  { code: "GRU", name: "São Paulo/Guarulhos International", city: "São Paulo", country: "Brazil", cc: "BR", region: "South America", lat: -23.435, lon: -46.473 },
  { code: "EZE", name: "Ministro Pistarini International", city: "Buenos Aires", country: "Argentina", cc: "AR", region: "South America", lat: -34.822, lon: -58.536 },
  // Asia
  { code: "DEL", name: "Indira Gandhi International", city: "Delhi", country: "India", cc: "IN", region: "Asia", lat: 28.556, lon: 77.1 },
  { code: "BOM", name: "Chhatrapati Shivaji Maharaj International", city: "Mumbai", country: "India", cc: "IN", region: "Asia", lat: 19.089, lon: 72.866 },
  { code: "DAC", name: "Hazrat Shahjalal International", city: "Dhaka", country: "Bangladesh", cc: "BD", region: "Asia", lat: 23.843, lon: 90.398 },
  { code: "CMB", name: "Bandaranaike International", city: "Colombo", country: "Sri Lanka", cc: "LK", region: "Asia", lat: 7.181, lon: 79.884 },
  { code: "MLE", name: "Velana International", city: "Malé", country: "Maldives", cc: "MV", region: "Asia", lat: 4.192, lon: 73.529 },
  { code: "KTM", name: "Tribhuvan International", city: "Kathmandu", country: "Nepal", cc: "NP", region: "Asia", lat: 27.697, lon: 85.359 },
  { code: "BKK", name: "Suvarnabhumi", city: "Bangkok", country: "Thailand", cc: "TH", region: "Asia", lat: 13.69, lon: 100.75 },
  { code: "HKT", name: "Phuket International", city: "Phuket", country: "Thailand", cc: "TH", region: "Asia", lat: 8.113, lon: 98.317 },
  { code: "SIN", name: "Changi", city: "Singapore", country: "Singapore", cc: "SG", region: "Asia", lat: 1.364, lon: 103.991 },
  { code: "KUL", name: "Kuala Lumpur International", city: "Kuala Lumpur", country: "Malaysia", cc: "MY", region: "Asia", lat: 2.746, lon: 101.71 },
  { code: "CGK", name: "Soekarno–Hatta International", city: "Jakarta", country: "Indonesia", cc: "ID", region: "Asia", lat: -6.126, lon: 106.656 },
  { code: "DPS", name: "Ngurah Rai International", city: "Bali", country: "Indonesia", cc: "ID", region: "Asia", lat: -8.748, lon: 115.167 },
  { code: "MNL", name: "Ninoy Aquino International", city: "Manila", country: "Philippines", cc: "PH", region: "Asia", lat: 14.509, lon: 121.02 },
  { code: "SGN", name: "Tan Son Nhat International", city: "Ho Chi Minh City", country: "Vietnam", cc: "VN", region: "Asia", lat: 10.819, lon: 106.652 },
  { code: "HKG", name: "Hong Kong International", city: "Hong Kong", country: "Hong Kong", cc: "HK", region: "Asia", lat: 22.308, lon: 113.918 },
  { code: "PEK", name: "Beijing Capital International", city: "Beijing", country: "China", cc: "CN", region: "Asia", lat: 40.08, lon: 116.585 },
  { code: "PVG", name: "Shanghai Pudong International", city: "Shanghai", country: "China", cc: "CN", region: "Asia", lat: 31.144, lon: 121.808 },
  { code: "NRT", name: "Narita International", city: "Tokyo", country: "Japan", cc: "JP", region: "Asia", lat: 35.772, lon: 140.393 },
  { code: "HND", name: "Haneda", city: "Tokyo", country: "Japan", cc: "JP", region: "Asia", lat: 35.549, lon: 139.78 },
  { code: "KIX", name: "Kansai International", city: "Osaka", country: "Japan", cc: "JP", region: "Asia", lat: 34.434, lon: 135.244 },
  { code: "ICN", name: "Incheon International", city: "Seoul", country: "South Korea", cc: "KR", region: "Asia", lat: 37.46, lon: 126.441 },
  { code: "TAS", name: "Tashkent International", city: "Tashkent", country: "Uzbekistan", cc: "UZ", region: "Asia", lat: 41.258, lon: 69.281 },
  { code: "BAK", name: "Heydar Aliyev International", city: "Baku", country: "Azerbaijan", cc: "AZ", region: "Asia", lat: 40.468, lon: 50.047 },
  // Africa
  { code: "JNB", name: "O. R. Tambo International", city: "Johannesburg", country: "South Africa", cc: "ZA", region: "Africa", lat: -26.139, lon: 28.246 },
  { code: "CPT", name: "Cape Town International", city: "Cape Town", country: "South Africa", cc: "ZA", region: "Africa", lat: -33.97, lon: 18.602 },
  { code: "NBO", name: "Jomo Kenyatta International", city: "Nairobi", country: "Kenya", cc: "KE", region: "Africa", lat: -1.319, lon: 36.928 },
  { code: "ADD", name: "Addis Ababa Bole International", city: "Addis Ababa", country: "Ethiopia", cc: "ET", region: "Africa", lat: 8.978, lon: 38.799 },
  { code: "CMN", name: "Mohammed V International", city: "Casablanca", country: "Morocco", cc: "MA", region: "Africa", lat: 33.367, lon: -7.59 },
  { code: "RAK", name: "Marrakesh Menara", city: "Marrakesh", country: "Morocco", cc: "MA", region: "Africa", lat: 31.607, lon: -8.036 },
  { code: "LOS", name: "Murtala Muhammed International", city: "Lagos", country: "Nigeria", cc: "NG", region: "Africa", lat: 6.577, lon: 3.321 },
  // Oceania
  { code: "SYD", name: "Sydney Kingsford Smith", city: "Sydney", country: "Australia", cc: "AU", region: "Oceania", lat: -33.94, lon: 151.175 },
  { code: "MEL", name: "Melbourne Airport", city: "Melbourne", country: "Australia", cc: "AU", region: "Oceania", lat: -37.669, lon: 144.841 },
  { code: "BNE", name: "Brisbane Airport", city: "Brisbane", country: "Australia", cc: "AU", region: "Oceania", lat: -27.384, lon: 153.117 },
  { code: "PER", name: "Perth Airport", city: "Perth", country: "Australia", cc: "AU", region: "Oceania", lat: -31.94, lon: 115.967 },
  { code: "AKL", name: "Auckland Airport", city: "Auckland", country: "New Zealand", cc: "NZ", region: "Oceania", lat: -37.008, lon: 174.785 },
];

export const airportByCode = new Map(airports.map((a) => [a.code, a]));

export function getAirport(code: string | undefined | null) {
  if (!code) return undefined;
  return airportByCode.get(code.toUpperCase());
}

export function searchAirports(q: string, limit = 8): Airport[] {
  const query = q.trim().toLowerCase();
  if (!query) return [];
  const scored: { a: Airport; s: number }[] = [];
  for (const a of airports) {
    const code = a.code.toLowerCase();
    const city = a.city.toLowerCase();
    const name = a.name.toLowerCase();
    const country = a.country.toLowerCase();
    let s = 0;
    if (code === query) s = 100;
    else if (city.startsWith(query)) s = 80;
    else if (code.startsWith(query)) s = 70;
    else if (name.startsWith(query)) s = 60;
    else if (city.includes(query) || name.includes(query)) s = 40;
    else if (country.startsWith(query)) s = 30;
    if (s) scored.push({ a, s });
  }
  return scored.sort((x, y) => y.s - x.s || x.a.city.localeCompare(y.a.city)).slice(0, limit).map((x) => x.a);
}
