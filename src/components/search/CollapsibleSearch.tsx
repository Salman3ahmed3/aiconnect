"use client";

import { useState } from "react";
import { Pencil } from "lucide-react";
import { SearchWidget, type SearchDefaults } from "./SearchWidget";

/** On mobile, show a compact summary that expands into the full search form. */
export function CollapsibleSearch({ summary, defaults }: { summary: React.ReactNode; defaults: SearchDefaults }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="lg:hidden">
        {!open ? (
          <button onClick={() => setOpen(true)} className="flex w-full items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-left">
            <span className="min-w-0 text-sm">{summary}</span>
            <Pencil className="size-4 shrink-0 text-brand-600" aria-label="Edit search" />
          </button>
        ) : (
          <SearchWidget tabs={false} compact defaults={defaults} />
        )}
      </div>
      <div className="hidden lg:block">
        <SearchWidget tabs={false} compact defaults={defaults} />
      </div>
    </>
  );
}
