import type { Metadata } from "next";
import Link from "next/link";
import { getAirport } from "@/data/airports";

export const metadata: Metadata = { title: "Redirecting to partner", robots: { index: false, follow: false } };

export default async function PartnerRedirect({ searchParams }: PageProps<"/partner-redirect">) {
  const sp = await searchParams;
  const g = (k: string) => (Array.isArray(sp[k]) ? sp[k][0] : sp[k]) as string | undefined;
  const type = g("type") ?? "flight";
  const summary =
    type === "flight"
      ? `${getAirport(g("from"))?.city ?? g("from")} → ${getAirport(g("to"))?.city ?? g("to")} on ${g("depart")}`
      : type === "hotel"
        ? `Hotels in ${g("city")} · ${g("checkin")} to ${g("checkout")}`
        : `Car hire at ${g("location")} · ${g("pickup")} to ${g("dropoff")}`;
  return (
    <div className="container-x max-w-2xl py-16 text-center">
      <div className="card p-8">
        <p className="text-sm font-semibold tracking-wide text-brand-700 uppercase">Partner connection not configured</p>
        <h1 className="mt-2 text-3xl font-extrabold">You’d now be sent to the booking site</h1>
        <p className="mt-4 text-slate-600">{summary}</p>
        <p className="mt-4 text-sm text-slate-500">
          This deployment is running without a booking partner. Set <code className="rounded bg-slate-100 px-1">AFFILIATE_{type.toUpperCase()}_URL</code> to forward users to your affiliate partner automatically.
        </p>
        <Link href="/" className="btn-brand mt-6">Back to search</Link>
      </div>
    </div>
  );
}
