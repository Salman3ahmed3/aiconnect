"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowLeftRight, BedDouble, Car, Plane, Search } from "lucide-react";
import { AirportInput } from "./AirportInput";
import { DateField } from "./DateField";
import { PassengerPicker } from "./PassengerPicker";
import type { Cabin, FlightQuery } from "@/lib/types";
import { queryToSearchParams } from "@/lib/query";
import { addDays, cn, isoDate } from "@/lib/utils";
import { buildDeepLink } from "@/lib/deeplink";
import { destinations } from "@/data/destinations";

type Tab = "flights" | "hotels" | "cars";

const RECENT_KEY = "fl_recent";

export type SearchDefaults = Partial<Pick<FlightQuery, "from" | "to" | "depart" | "return" | "adults" | "children" | "infants" | "cabin">> & { oneWay?: boolean };

export function SearchWidget({ defaults = {}, initialTab = "flights", compact, tabs = true }: {
  defaults?: SearchDefaults;
  initialTab?: Tab;
  compact?: boolean;
  tabs?: boolean;
}) {
  const [tab, setTab] = useState<Tab>(initialTab);
  return (
    <div className={cn("card p-3 sm:p-4", compact ? "shadow-card" : "shadow-pop")}>
      {tabs && (
        <div role="tablist" aria-label="Search type" className="mb-3 flex gap-1">
          {([
            ["flights", "Flights", Plane],
            ["hotels", "Hotels", BedDouble],
            ["cars", "Car hire", Car],
          ] as const).map(([k, label, Icon]) => (
            <button
              key={k}
              role="tab"
              aria-selected={tab === k}
              onClick={() => setTab(k)}
              className={cn("flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition", tab === k ? "bg-brand-600 text-white" : "text-slate-600 hover:bg-slate-100")}
            >
              <Icon className="size-4" aria-hidden /> {label}
            </button>
          ))}
        </div>
      )}
      {tab === "flights" && <FlightForm defaults={defaults} />}
      {tab === "hotels" && <HotelForm defaultCity={defaults.to} />}
      {tab === "cars" && <CarForm defaultCode={defaults.to} />}
    </div>
  );
}

function FlightForm({ defaults }: { defaults: SearchDefaults }) {
  const router = useRouter();
  const today = new Date();
  const [oneWay, setOneWay] = useState(defaults.oneWay ?? false);
  const [from, setFrom] = useState(defaults.from ?? "");
  const [to, setTo] = useState(defaults.to ?? "");
  const [depart, setDepart] = useState(defaults.depart ?? isoDate(addDays(today, 14)));
  const [ret, setRet] = useState(defaults.return ?? isoDate(addDays(today, 21)));
  const [pax, setPax] = useState({ adults: defaults.adults ?? 1, children: defaults.children ?? 0, infants: defaults.infants ?? 0, cabin: (defaults.cabin ?? "economy") as Cabin });
  const [nonstop, setNonstop] = useState(false);
  const [error, setError] = useState("");

  // Pre-fill origin from the last search when nothing is provided.
  useEffect(() => {
    if (defaults.from) return;
    try {
      const recent = JSON.parse(localStorage.getItem(RECENT_KEY) ?? "[]") as FlightQuery[];
      // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate from storage after mount
      if (recent[0]?.from) setFrom(recent[0].from);
    } catch {}
  }, [defaults.from]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!from || !to) return setError("Please choose where you’re flying from and to.");
    if (from === to) return setError("Origin and destination can’t be the same.");
    if (!oneWay && ret < depart) return setError("Your return date is before your departure date.");
    setError("");
    const q: FlightQuery = { from, to, depart, return: oneWay ? undefined : ret, ...pax, nonstop };
    try {
      const recent = JSON.parse(localStorage.getItem(RECENT_KEY) ?? "[]") as FlightQuery[];
      localStorage.setItem(RECENT_KEY, JSON.stringify([q, ...recent.filter((r) => r.from !== from || r.to !== to)].slice(0, 6)));
    } catch {}
    window.gtag?.("event", "search", { search_term: `${from}-${to}`, origin: from, destination: to });
    router.push(`/flights/search?${queryToSearchParams(q)}`);
  }

  return (
    <form onSubmit={submit} noValidate>
      <div className="mb-3 flex flex-wrap items-center gap-2 text-sm">
        {[
          [false, "Return"],
          [true, "One way"],
        ].map(([v, label]) => (
          <button key={String(label)} type="button" onClick={() => setOneWay(v as boolean)} className={cn("chip", oneWay === v && "chip-active")} aria-pressed={oneWay === v}>
            {label}
          </button>
        ))}
        <label className="ml-auto flex cursor-pointer items-center gap-2 font-medium text-slate-600">
          <input type="checkbox" checked={nonstop} onChange={(e) => setNonstop(e.target.checked)} className="size-4 accent-brand-600" />
          Direct flights only
        </label>
      </div>
      <div className="grid gap-2 lg:grid-cols-[1fr_1fr_0.8fr_0.8fr_1fr_auto]">
        <div className="relative grid gap-2 sm:grid-cols-2 lg:col-span-2">
          <AirportInput label="From" value={from} onChange={setFrom} icon="from" />
          <AirportInput label="To" value={to} onChange={setTo} icon="to" placeholder="Where to?" />
          <button
            type="button"
            onClick={() => {
              setFrom(to);
              setTo(from);
            }}
            aria-label="Swap origin and destination"
            className="absolute top-1/2 left-1/2 z-10 hidden size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-slate-200 bg-white text-brand-600 shadow-sm hover:bg-brand-50 sm:grid"
          >
            <ArrowLeftRight className="size-4" />
          </button>
        </div>
        <DateField label="Depart" value={depart} min={isoDate(today)} max={isoDate(addDays(today, 360))} onChange={(v) => { setDepart(v); if (ret < v) setRet(v); }} />
        <DateField label="Return" value={oneWay ? "" : ret} min={depart} max={isoDate(addDays(today, 360))} onChange={(v) => { setRet(v); setOneWay(false); }} disabled={oneWay} placeholder={oneWay ? "One way" : undefined} />
        <PassengerPicker value={pax} onChange={setPax} />
        <button type="submit" className="btn-primary h-16 px-7 text-base">
          <Search className="size-5" aria-hidden /> <span>Search</span>
        </button>
      </div>
      {error && <p role="alert" className="mt-3 text-sm font-medium text-red-600">{error}</p>}
    </form>
  );
}

function HotelForm({ defaultCity }: { defaultCity?: string }) {
  const today = new Date();
  const [city, setCity] = useState(() => destinations.find((d) => defaultCity && d.airports.includes(defaultCity))?.city ?? "");
  const [checkin, setCheckin] = useState(isoDate(addDays(today, 14)));
  const [checkout, setCheckout] = useState(isoDate(addDays(today, 17)));
  const [guests, setGuests] = useState(2);
  const [rooms, setRooms] = useState(1);
  const [error, setError] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!city.trim()) return setError("Enter a city or hotel name.");
    if (checkout <= checkin) return setError("Check-out must be after check-in.");
    window.gtag?.("event", "search", { search_term: city, vertical: "hotels" });
    window.location.href = buildDeepLink({ type: "hotel", city, checkin, checkout, guests, rooms });
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-2 lg:grid-cols-[1.6fr_0.8fr_0.8fr_0.9fr_auto]">
      <div className="relative">
        <label htmlFor="hotel-city" className="pointer-events-none absolute top-2 left-11 text-[11px] font-semibold tracking-wide text-slate-500 uppercase">Destination</label>
        <BedDouble className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-slate-400" aria-hidden />
        <input id="hotel-city" list="hotel-cities" value={city} onChange={(e) => setCity(e.target.value)} placeholder="City, area or hotel" className="h-16 w-full rounded-xl border border-slate-200 bg-white pt-5 pr-3 pl-11 font-semibold placeholder:font-normal focus:border-brand-500 focus:ring-4 focus:ring-brand-100 focus:outline-none" />
        <datalist id="hotel-cities">
          {destinations.map((d) => <option key={d.slug} value={d.city}>{d.country}</option>)}
        </datalist>
      </div>
      <DateField label="Check-in" value={checkin} min={isoDate(today)} onChange={(v) => { setCheckin(v); if (checkout <= v) setCheckout(isoDate(addDays(new Date(v), 1))); }} />
      <DateField label="Check-out" value={checkout} min={checkin} onChange={setCheckout} />
      <div className="grid grid-cols-2 gap-2">
        <SelectField label="Guests" value={guests} onChange={setGuests} options={[1, 2, 3, 4, 5, 6, 7, 8]} />
        <SelectField label="Rooms" value={rooms} onChange={setRooms} options={[1, 2, 3, 4]} />
      </div>
      <button type="submit" className="btn-primary h-16 px-7 text-base"><Search className="size-5" aria-hidden /> Search hotels</button>
      {error && <p role="alert" className="text-sm font-medium text-red-600 lg:col-span-5">{error}</p>}
    </form>
  );
}

function CarForm({ defaultCode }: { defaultCode?: string }) {
  const today = new Date();
  const [loc, setLoc] = useState(defaultCode ?? "");
  const [pickup, setPickup] = useState(isoDate(addDays(today, 14)));
  const [dropoff, setDropoff] = useState(isoDate(addDays(today, 18)));
  const [error, setError] = useState("");
  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!loc) return setError("Choose a pick-up airport.");
    if (dropoff < pickup) return setError("Drop-off must be after pick-up.");
    window.gtag?.("event", "search", { search_term: loc, vertical: "cars" });
    window.location.href = buildDeepLink({ type: "car", location: loc, pickup, dropoff });
  }
  return (
    <form onSubmit={submit} noValidate className="grid gap-2 lg:grid-cols-[1.6fr_0.8fr_0.8fr_auto]">
      <AirportInput label="Pick-up location" value={loc} onChange={setLoc} icon="to" placeholder="Airport or city" />
      <DateField label="Pick-up" value={pickup} min={isoDate(today)} onChange={(v) => { setPickup(v); if (dropoff < v) setDropoff(v); }} />
      <DateField label="Drop-off" value={dropoff} min={pickup} onChange={setDropoff} />
      <button type="submit" className="btn-primary h-16 px-7 text-base"><Search className="size-5" aria-hidden /> Search cars</button>
      {error && <p role="alert" className="text-sm font-medium text-red-600 lg:col-span-4">{error}</p>}
    </form>
  );
}

function SelectField({ label, value, onChange, options }: { label: string; value: number; onChange: (n: number) => void; options: number[] }) {
  return (
    <label className="relative block">
      <span className="pointer-events-none absolute top-2 left-4 text-[11px] font-semibold tracking-wide text-slate-500 uppercase">{label}</span>
      <select value={value} onChange={(e) => onChange(Number(e.target.value))} className="h-16 w-full appearance-none rounded-xl border border-slate-200 bg-white pt-5 pl-4 font-semibold focus:border-brand-500 focus:ring-4 focus:ring-brand-100 focus:outline-none">
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </label>
  );
}
