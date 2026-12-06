"use client";
import { CmsText } from "@/lib/cms/context";

import { useSiteContent } from "@/lib/cms/context";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { categoryColors, EventCard, type EventCardData } from "./EventCard";

export function EventsExplorer({ categories }: { events: EventCardData[]; categories: string[] }) {
  const { data } = useSiteContent();
  const events = data.content.seedEvents;
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("new");

  const counts = useMemo(() => {
    const m: Record<string, number> = {};
    for (const e of events) m[e.category] = (m[e.category] ?? 0) + 1;
    return m;
  }, [events]);

  const list = useMemo(() => {
    let l = events.filter((e) => cat === "All" || e.category === cat);
    const s = q.trim().toLowerCase();
    if (s) l = l.filter((e) => [e.title, e.location, e.eventType, e.summary, e.category].filter(Boolean).join(" ").toLowerCase().includes(s));
    return [...l].sort((a, b) =>
      sort === "guests" ? (b.guests ?? 0) - (a.guests ?? 0) : sort === "old" ? (a.eventDate ?? "").localeCompare(b.eventDate ?? "") : (b.eventDate ?? "").localeCompare(a.eventDate ?? ""),
    );
  }, [events, cat, q, sort]);

  return (
    <div>
      <div className="card flex flex-col gap-4 p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
          {["All", ...categories.filter((c) => counts[c])].map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition ${cat === c ? "bg-maroon-700 text-white" : "bg-cream text-ink hover:bg-sun-50"}`}
            >
              {c !== "All" && <span className="h-2 w-2 rounded-full" style={{ background: categoryColors[c] ?? "#7A1E24" }} />}
              <CmsText>{c}</CmsText>
              <span className={`text-xs ${cat === c ? "text-sun-300" : "text-ink/40"}`}>{c === "All" ? events.length : counts[c]}</span>
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <div className="relative flex-1 lg:w-64">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" />
            <input value={q} onChange={(e) => setQ(e.target.value)} className="field !py-2.5 !pl-10" placeholder="Search events, places…" aria-label="Search events" />
          </div>
          <label className="relative">
            <span className="sr-only"><CmsText id="t10q0c8h">{"Sort"}</CmsText></span>
            <SlidersHorizontal className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" />
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="field !w-auto !py-2.5 !pl-9">
              <option value="new"><CmsText id="tdydn9n">{"Newest"}</CmsText></option>
              <option value="old"><CmsText id="tkpkcmm">{"Oldest"}</CmsText></option>
              <option value="guests"><CmsText id="t3taqbu">{"Biggest"}</CmsText></option>
            </select>
          </label>
        </div>
      </div>

      <p className="mt-6 text-sm text-ink/60">
        <CmsText id="t1j6rifw">{"Showing "}</CmsText><b className="text-ink"><CmsText>{list.length}</CmsText></b> <CmsText id="tt6uqnc">{"of "}</CmsText><CmsText>{events.length}</CmsText> <CmsText id="t589chw">{"events"}</CmsText></p>

      {list.length ? (
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {list.map((e) => (
            <div key={e.slug} className="animate-pop">
              <EventCard event={e} reveal={false} />
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-[2rem] bg-white p-12 text-center ring-1 ring-maroon-100">
          <p className="font-display text-2xl font-bold uppercase text-ink"><CmsText id="t126ex7d">{"No events match that search"}</CmsText></p>
          <p className="mt-2 text-ink/60"><CmsText id="t1x64w7q">{"Try another keyword — or let us create the first one for you!"}</CmsText></p>
          <Link href="/book" className="btn btn-maroon mt-6">
            <CmsText id="t17xzxq8">{"Plan my event"}</CmsText></Link>
        </div>
      )}
    </div>
  );
}
