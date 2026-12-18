import { SearchWidget, type SearchDefaults } from "../search/SearchWidget";

export function Hero({ title, subtitle, defaults, tab = "flights", eyebrow, underHeader }: {
  title: React.ReactNode;
  subtitle: string;
  defaults?: SearchDefaults;
  tab?: "flights" | "hotels" | "cars";
  eyebrow?: string;
  underHeader?: boolean;
}) {
  return (
    <section className={`relative isolate overflow-hidden bg-brand-950 ${underHeader ? "pt-[68px]" : ""}`}>
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(1200px_500px_at_10%_-10%,#3370ff_0%,transparent_60%),radial-gradient(900px_500px_at_100%_10%,#7c3aed55_0%,transparent_60%),linear-gradient(180deg,#0d1f4d_0%,#0f3ba8_100%)]" />
      <svg aria-hidden className="absolute inset-0 -z-10 h-full w-full opacity-[0.07]">
        <defs>
          <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M48 0H0V48" fill="none" stroke="white" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
      <svg aria-hidden viewBox="0 0 1200 200" className="absolute right-0 bottom-24 -z-10 hidden w-[70%] opacity-30 lg:block">
        <path d="M0 180 C 300 40, 700 40, 1200 120" stroke="#ff9a0a" strokeWidth="2" strokeDasharray="6 10" fill="none" />
      </svg>
      <div className="container-x pt-12 pb-16 sm:pt-16 sm:pb-20">
        {eyebrow && <p className="mb-3 text-sm font-semibold tracking-wider text-accent-400 uppercase">{eyebrow}</p>}
        <h1 className="max-w-3xl text-4xl leading-[1.08] font-extrabold text-white sm:text-5xl lg:text-6xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-brand-100">{subtitle}</p>
        <div className="mt-8">
          <SearchWidget defaults={defaults} initialTab={tab} />
        </div>
      </div>
    </section>
  );
}
