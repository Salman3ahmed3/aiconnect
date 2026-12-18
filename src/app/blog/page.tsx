import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { posts } from "@/data/posts";
import { pageMeta } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = pageMeta({
  title: "Travel Blog – Cheap Flight Tips & Destination Guides",
  description: "Practical guides to finding cheap flights, choosing airports, baggage rules, Umrah travel and more.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <div className="container-x py-10">
      <Breadcrumbs items={[{ name: "Blog", path: "/blog" }]} />
      <h1 className="mt-4 text-4xl font-extrabold">Travel guides & tips</h1>
      <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => (
          <li key={p.slug}>
            <Link href={`/blog/${p.slug}`} className="card group block h-full overflow-hidden">
              <div className={`h-40 bg-gradient-to-br ${p.gradient}`} aria-hidden />
              <div className="p-5">
                <p className="text-xs font-semibold tracking-wide text-brand-700 uppercase">{p.category} · {p.readMins} min read</p>
                <h2 className="mt-1 font-sans text-lg font-bold group-hover:text-brand-700">{p.title}</h2>
                <p className="mt-2 text-sm text-slate-600">{p.excerpt}</p>
                <p className="mt-3 text-xs text-slate-500">Updated {formatDate(p.updated, { day: "numeric", month: "short", year: "numeric" })}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
