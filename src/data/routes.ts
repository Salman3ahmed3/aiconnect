import { getAirport } from "./airports";
import { destinationBySlug, destinationForAirport } from "./destinations";

export type Route = { from: string; to: string; slug: string };

const pairs: [string, string][] = [
  // Pakistan outbound
  ["LHE", "DXB"], ["KHI", "DXB"], ["ISB", "DXB"], ["LHE", "JED"], ["KHI", "JED"], ["ISB", "JED"], ["MUX", "DXB"], ["PEW", "DXB"],
  ["LHE", "LHR"], ["ISB", "LHR"], ["KHI", "LHR"], ["ISB", "MAN"], ["LHE", "MAN"], ["LHE", "DOH"], ["KHI", "DOH"], ["LHE", "IST"],
  ["ISB", "IST"], ["LHE", "RUH"], ["KHI", "RUH"], ["LHE", "YYZ"], ["ISB", "YYZ"], ["KHI", "KUL"], ["LHE", "BKK"], ["LHE", "BAK"],
  ["KHI", "ISB"], ["LHE", "KHI"], ["ISB", "KHI"], ["MUX", "JED"], ["SKT", "DXB"], ["LHE", "MED"], ["KHI", "SHJ"], ["LHE", "AUH"],
  // UK & Europe
  ["LHR", "DXB"], ["LHR", "LHE"], ["MAN", "ISB"], ["LHR", "JFK"], ["LHR", "IST"], ["LGW", "BCN"], ["STN", "FCO"], ["LHR", "CDG"],
  ["MAN", "DXB"], ["BHX", "ISB"], ["LHR", "BKK"], ["LHR", "SIN"], ["LHR", "YYZ"], ["LHR", "DOH"], ["LHR", "MLE"], ["DUB", "LHR"],
  // North America
  ["JFK", "LHR"], ["JFK", "LAX"], ["JFK", "DXB"], ["LAX", "NRT"], ["ORD", "LHR"], ["YYZ", "LHE"], ["YYZ", "LHR"], ["YYZ", "DXB"],
  ["MIA", "CUN"], ["SFO", "HND"], ["IAH", "DXB"], ["JFK", "IST"],
  // Middle East & Asia
  ["DXB", "LHE"], ["DXB", "KHI"], ["DXB", "ISB"], ["DXB", "LHR"], ["DXB", "BKK"], ["DXB", "MLE"], ["DOH", "LHE"], ["JED", "KHI"],
  ["RUH", "LHE"], ["DXB", "IST"], ["SIN", "SYD"], ["KUL", "BKK"], ["DEL", "DXB"], ["BOM", "DXB"], ["DAC", "DXB"], ["DXB", "BAK"],
  // Oceania
  ["SYD", "LHE"], ["SYD", "LHR"], ["MEL", "DXB"], ["SYD", "DPS"],
];

export function citySlugFor(code: string) {
  return destinationForAirport(code)?.slug ?? code.toLowerCase();
}

export function routeSlug(from: string, to: string) {
  return `${citySlugFor(from)}-to-${citySlugFor(to)}`;
}

export const popularRoutes: Route[] = pairs
  .filter(([a, b]) => getAirport(a) && getAirport(b))
  .map(([from, to]) => ({ from, to, slug: routeSlug(from, to) }))
  .filter((r, i, all) => all.findIndex((x) => x.slug === r.slug) === i);

/** Resolve "lahore-to-dubai" (city slugs) or "lhe-to-dxb" (IATA codes). */
export function parseRouteSlug(slug: string): Route | undefined {
  const parts = slug.toLowerCase().split("-to-");
  if (parts.length !== 2) return undefined;
  const resolve = (s: string) => {
    if (s.length === 3 && getAirport(s)) return s.toUpperCase();
    return destinationBySlug.get(s)?.airports[0];
  };
  const from = resolve(parts[0]);
  const to = resolve(parts[1]);
  if (!from || !to || from === to) return undefined;
  return { from, to, slug: routeSlug(from, to) };
}

export function routesFrom(code: string) {
  return popularRoutes.filter((r) => r.from === code);
}
export function routesTo(code: string) {
  return popularRoutes.filter((r) => r.to === code);
}
