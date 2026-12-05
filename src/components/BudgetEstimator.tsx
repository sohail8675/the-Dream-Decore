"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { CalendarCheck, Check } from "lucide-react";
import { Icon, ServiceBadge, WhatsAppIcon } from "./icons";
import { addons, coreServices, eventTypeLabel, eventTypes, levels, venueTypes } from "@/lib/catalog";
import { estimateCost, inr } from "@/lib/pricing";
import { waHref } from "@/lib/site";

export function BudgetEstimator() {
  const [eventType, setEventType] = useState("birthday");
  const [guests, setGuests] = useState(150);
  const [venueType, setVenueType] = useState("indoor");
  const [level, setLevel] = useState("premium");
  const [services, setServices] = useState<string[]>(["birthday-decoration"]);
  const [extras, setExtras] = useState<string[]>([]);

  const est = useMemo(() => estimateCost({ eventType, guests, venueType, level, services, addons: extras }), [eventType, guests, venueType, level, services, extras]);
  const toggle = (list: string[], set: (v: string[]) => void, v: string) => set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  const qs = new URLSearchParams({ type: eventType, guests: String(guests), venue: venueType, level });
  if (services.length) qs.set("services", services.join(","));
  if (extras.length) qs.set("addons", extras.join(","));

  const waText = [
    "Hi The Dream Decors! I used your budget estimator:",
    `Event: ${eventTypeLabel(eventType)} · ${guests} guests · ${venueTypes.find((v) => v.value === venueType)?.label}`,
    `Level: ${levels.find((l) => l.value === level)?.label}`,
    services.length ? `Services: ${services.map((s) => coreServices.find((c) => c.slug === s)?.name).join(", ")}` : "",
    extras.length ? `Add-ons: ${extras.map((a) => addons.find((x) => x.id === a)?.name).join(", ")}` : "",
    `Estimate: ${inr(est.low)} – ${inr(est.high)}`,
    "Please share a detailed quote.",
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
      <div className="card space-y-8 p-6 sm:p-8">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="be-type">1. Event type</label>
            <select id="be-type" className="field" value={eventType} onChange={(e) => setEventType(e.target.value)}>
              {eventTypes.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <span className="label">3. Venue</span>
            <div className="grid grid-cols-3 gap-1.5 rounded-2xl bg-maroon-50 p-1.5">
              {venueTypes.map((v) => (
                <button key={v.value} type="button" onClick={() => setVenueType(v.value)} className={`rounded-xl px-2 py-2 text-xs font-semibold sm:text-sm ${venueType === v.value ? "bg-maroon-700 text-white" : "text-maroon-800 hover:bg-white"}`}>
                  {v.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div>
          <label className="label flex items-center justify-between" htmlFor="be-guests">
            2. Guests <span className="rounded-full bg-maroon-700 px-3 py-0.5 text-xs text-white">{guests}</span>
          </label>
          <input id="be-guests" type="range" min={20} max={1500} step={10} value={guests} onChange={(e) => setGuests(Number(e.target.value))} className="w-full accent-maroon-700" />
          <div className="mt-1 flex justify-between text-xs text-ink/50">
            <span>20</span>
            <span>500</span>
            <span>1000</span>
            <span>1500+</span>
          </div>
        </div>

        <div>
          <span className="label">4. Décor level</span>
          <div className="grid gap-2 sm:grid-cols-3">
            {levels.map((l) => (
              <button key={l.value} type="button" onClick={() => setLevel(l.value)} className={`rounded-2xl border-2 p-3 text-left ${level === l.value ? "border-maroon-700 bg-sun-50" : "border-maroon-100 bg-white"}`}>
                <span className="block font-display text-base font-bold uppercase">{l.label}</span>
                <span className="text-xs text-ink/60">{l.note}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="label">5. Services</span>
          <div className="grid gap-2 sm:grid-cols-2">
            {coreServices.map((s) => {
              const on = services.includes(s.slug);
              return (
                <button key={s.slug} type="button" onClick={() => toggle(services, setServices, s.slug)} className={`flex items-center gap-3 rounded-2xl border-2 p-2.5 text-left ${on ? "border-maroon-700 bg-sun-50" : "border-maroon-100 bg-white"}`}>
                  <ServiceBadge icon={s.icon} color={s.color} size="sm" />
                  <span className="flex-1 text-sm font-semibold">{s.name}</span>
                  {on && <Check className="h-5 w-5 text-maroon-700" />}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <span className="label">6. Grand entries & extras</span>
          <div className="flex flex-wrap gap-2">
            {addons.map((a) => {
              const on = extras.includes(a.id);
              return (
                <button key={a.id} type="button" onClick={() => toggle(extras, setExtras, a.id)} className={`inline-flex items-center gap-2 rounded-full border-2 px-3 py-1.5 text-xs font-semibold sm:text-sm ${on ? "border-maroon-700 bg-maroon-700 text-white" : "border-maroon-100 bg-white"}`}>
                  <Icon name={a.icon} className="h-4 w-4" /> {a.name}
                  <span className={on ? "text-sun-300" : "text-ink/45"}>{a.price ? inr(a.price) : "Quote"}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <aside className="h-fit overflow-hidden rounded-[2rem] bg-maroon-700 text-white shadow-2xl lg:sticky lg:top-28">
        <div className="p-7">
          <p className="text-xs font-bold uppercase tracking-widest text-white/70">Estimated budget</p>
          <p className="mt-2 font-display text-5xl font-bold leading-none text-sun-300">{inr(est.low)}</p>
          <p className="font-display text-2xl text-white/80">to {inr(est.high)}</p>
          <ul className="mt-6 space-y-2 border-t border-white/10 pt-5 text-sm">
            {est.lines.map((l) => (
              <li key={l.label} className="flex justify-between gap-3">
                <span className="text-white/80">{l.label}</span>
                <span className="shrink-0 font-semibold">{inr(l.amount)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-7 grid gap-2">
            <Link href={`/book?${qs.toString()}`} className="btn btn-sun">
              <CalendarCheck className="h-5 w-5" /> Book with this plan
            </Link>
            <a href={waHref(waText)} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
              <WhatsAppIcon className="h-5 w-5" /> Get quote on WhatsApp
            </a>
          </div>
        </div>
        <p className="bg-maroon-800 px-7 py-3 text-[11px] text-white/60">Estimates are indicative and based on typical Kadapa-region pricing. Your final quote depends on venue size, design & materials.</p>
      </aside>
    </div>
  );
}
