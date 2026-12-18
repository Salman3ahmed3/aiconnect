import { ogImage, ogSize } from "@/lib/og";
import { parseRouteSlug, popularRoutes } from "@/data/routes";
import { getAirport } from "@/data/airports";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Cheap flights";

export function generateStaticParams() {
  return popularRoutes.map((r) => ({ route: r.slug }));
}

export default async function Image({ params }: { params: Promise<{ route: string }> }) {
  const r = parseRouteSlug((await params).route);
  const o = r && getAirport(r.from);
  const d = r && getAirport(r.to);
  return ogImage({
    eyebrow: r ? `${r.from} to ${r.to}` : undefined,
    title: o && d ? `Cheap flights ${o.city} to ${d.city}` : "Cheap flights",
    subtitle: "Compare airlines · Find the cheapest day · Price alerts",
  });
}
