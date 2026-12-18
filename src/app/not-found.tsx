import Link from "next/link";
import { SearchWidget } from "@/components/search/SearchWidget";

export default function NotFound() {
  return (
    <div className="container-x py-16">
      <p className="font-display text-7xl font-extrabold text-brand-200">404</p>
      <h1 className="mt-2 text-3xl font-extrabold">This page has taken off without you</h1>
      <p className="mt-2 text-slate-600">The page you’re looking for doesn’t exist. Try a new search or head <Link href="/" className="font-semibold text-brand-700">home</Link>.</p>
      <div className="mt-8"><SearchWidget tabs={false} /></div>
    </div>
  );
}
