import { Breadcrumbs } from "../seo/Breadcrumbs";

export function StaticPage({ title, path, intro, children }: { title: string; path: string; intro?: string; children: React.ReactNode }) {
  return (
    <div className="container-x max-w-4xl py-10">
      <Breadcrumbs items={[{ name: title, path }]} />
      <h1 className="mt-4 text-4xl font-extrabold">{title}</h1>
      {intro && <p className="mt-3 text-lg text-slate-600">{intro}</p>}
      <div className="prose-travel mt-6">{children}</div>
    </div>
  );
}
