"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export function NewsletterForm({ dark }: { dark?: boolean }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("loading");
    const res = await fetch("/api/subscribe", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) });
    const json = await res.json().catch(() => ({}));
    if (res.ok) {
      setState("done");
      setMsg("You're in! Watch your inbox for fare drops.");
      window.gtag?.("event", "sign_up", { method: "newsletter" });
    } else {
      setState("error");
      setMsg(json.error ?? "Something went wrong.");
    }
  }

  if (state === "done") return <p className={cn("text-sm", dark ? "text-emerald-300" : "text-emerald-700")}>{msg}</p>;

  return (
    <form onSubmit={submit} className="flex gap-2" noValidate>
      <label htmlFor={dark ? "nl-footer" : "nl-body"} className="sr-only">Email address</label>
      <input
        id={dark ? "nl-footer" : "nl-body"}
        type="email"
        required
        autoComplete="email"
        placeholder="you@email.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className={cn("field py-2.5", dark && "border-white/15 bg-white/5 text-white placeholder:text-slate-500")}
      />
      <button className="btn-primary shrink-0 py-2.5" disabled={state === "loading"}>
        {state === "loading" ? "…" : "Subscribe"}
      </button>
      {state === "error" && <p role="alert" className="sr-only">{msg}</p>}
    </form>
  );
}
