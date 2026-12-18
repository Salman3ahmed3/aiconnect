import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { SearchWidget } from "@/components/search/SearchWidget";
import { postBySlug, posts } from "@/data/posts";
import { pageMeta } from "@/lib/seo";
import { absoluteUrl, site } from "@/lib/site";
import { formatDate } from "@/lib/utils";

export const dynamicParams = false;
export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const p = postBySlug.get((await params).slug);
  if (!p) return {};
  return { ...pageMeta({ title: p.title, description: p.description, path: `/blog/${p.slug}`, ogType: "article" }) };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const p = postBySlug.get((await params).slug);
  if (!p) notFound();
  const more = posts.filter((x) => x.slug !== p.slug).slice(0, 3);
  return (
    <article className="pb-10">
      <header className={`bg-gradient-to-br ${p.gradient} text-white`}>
        <div className="container-x max-w-4xl py-14">
          <Breadcrumbs light items={[{ name: "Blog", path: "/blog" }, { name: p.title, path: `/blog/${p.slug}` }]} />
          <p className="mt-6 text-sm font-semibold tracking-wide uppercase opacity-90">{p.category}</p>
          <h1 className="mt-2 text-4xl font-extrabold sm:text-5xl">{p.title}</h1>
          <p className="mt-4 text-lg opacity-90">{p.description}</p>
          <p className="mt-4 text-sm opacity-80">
            By the {site.name} team · Updated <time dateTime={p.updated}>{formatDate(p.updated, { day: "numeric", month: "long", year: "numeric" })}</time> · {p.readMins} min read
          </p>
        </div>
      </header>
      <div className="container-x mt-10 grid max-w-6xl gap-10 lg:grid-cols-[1fr_320px]">
        <div className="prose-travel" dangerouslySetInnerHTML={{ __html: p.html }} />
        <aside className="space-y-6">
          <div className="card sticky top-24 p-5">
            <p className="font-bold">Search flights</p>
            <p className="mb-3 text-sm text-slate-600">Put these tips to work.</p>
            <Link href="/flights" className="btn-primary w-full">Find cheap flights</Link>
          </div>
        </aside>
      </div>
      <section className="container-x mt-16 max-w-6xl">
        <h2 className="mb-4 text-2xl font-extrabold">Ready to search?</h2>
        <SearchWidget tabs={false} compact />
      </section>
      <section className="container-x mt-16 max-w-6xl">
        <h2 className="mb-4 text-2xl font-extrabold">More guides</h2>
        <ul className="grid gap-4 md:grid-cols-3">
          {more.map((m) => (
            <li key={m.slug}><Link href={`/blog/${m.slug}`} className="card block p-5 font-semibold hover:text-brand-700">{m.title}</Link></li>
          ))}
        </ul>
      </section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: p.title,
          description: p.description,
          datePublished: p.published,
          dateModified: p.updated,
          mainEntityOfPage: absoluteUrl(`/blog/${p.slug}`),
          author: { "@type": "Organization", name: site.name, url: site.url },
          publisher: { "@type": "Organization", name: site.name, logo: { "@type": "ImageObject", url: absoluteUrl("/icon.svg") } },
          image: absoluteUrl(`/blog/${p.slug}/opengraph-image`),
        }}
      />
    </article>
  );
}
