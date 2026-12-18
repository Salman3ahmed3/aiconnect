"use client";

import { useEffect, useRef, useState } from "react";
import { BellRing, X } from "lucide-react";
import { getAirport } from "@/data/airports";

export function PriceAlertDialog({ open, onClose, from, to, depart }: { open: boolean; onClose: () => void; from: string; to: string; depart?: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog ref={ref} onClose={onClose} className="m-auto w-[min(92vw,440px)] rounded-2xl p-0 shadow-pop backdrop:bg-ink/50">
      <div className="p-6">
        <div className="flex items-start justify-between">
          <span className="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand-600"><BellRing className="size-5" /></span>
          <button onClick={onClose} aria-label="Close"><X className="size-5 text-slate-500" /></button>
        </div>
        <h2 className="mt-4 text-xl font-bold">Track this route</h2>
        <p className="mt-1 text-sm text-slate-600">
          We’ll email you when fares from {getAirport(from)?.city} to {getAirport(to)?.city} change.
        </p>
        <AlertForm from={from} to={to} depart={depart} onDone={() => setTimeout(onClose, 1800)} />
      </div>
    </dialog>
  );
}

export function AlertForm({ from, to, depart, onDone }: { from: string; to: string; depart?: string; onDone?: () => void }) {
  const [email, setEmail] = useState("");
  const [target, setTarget] = useState("");
  const [consent, setConsent] = useState(false);
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");
  const [err, setErr] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!consent) return setErr("Please agree to receive alert emails.");
    setState("loading");
    setErr("");
    const res = await fetch("/api/alerts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, from, to, depart, targetPriceUsd: target ? Number(target) : undefined, consent }),
    });
    const j = await res.json().catch(() => ({}));
    if (!res.ok) {
      setState("idle");
      return setErr(j.error ?? "Something went wrong.");
    }
    setState("done");
    window.gtag?.("event", "generate_lead", { lead_type: "price_alert", route: `${from}-${to}` });
    onDone?.();
  }

  if (state === "done") return <p className="mt-5 rounded-xl bg-emerald-50 p-4 text-sm font-semibold text-emerald-800">Alert created. Check your inbox to confirm.</p>;

  return (
    <form onSubmit={submit} className="mt-5 space-y-3" noValidate>
      <label className="block">
        <span className="mb-1 block text-sm font-semibold">Email</span>
        <input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="field" placeholder="you@email.com" />
      </label>
      <label className="block">
        <span className="mb-1 block text-sm font-semibold">Alert me below (USD, optional)</span>
        <input type="number" inputMode="numeric" min={1} value={target} onChange={(e) => setTarget(e.target.value)} className="field" placeholder="e.g. 350" />
      </label>
      <label className="flex items-start gap-2 text-sm text-slate-600">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 size-4 accent-brand-600" />
        I agree to receive price-alert emails. Unsubscribe any time.
      </label>
      {err && <p role="alert" className="text-sm font-medium text-red-600">{err}</p>}
      <button className="btn-brand w-full" disabled={state === "loading"}>{state === "loading" ? "Saving…" : "Create price alert"}</button>
    </form>
  );
}
