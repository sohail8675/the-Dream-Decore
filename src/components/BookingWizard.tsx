"use client";
import { CmsText } from "@/lib/cms/context";
import { useSiteContent } from "@/lib/cms/context";

import Link from "next/link";
import { useEffect, useMemo, useState, useTransition, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, CalendarCheck, Check, CheckCircle2, Loader2, Pencil, Phone, Sparkles } from "lucide-react";
import { checkAvailability, createBooking } from "@/lib/static-actions";
import { useAuth } from "@/lib/auth-context";
import { Icon, ServiceBadge, WhatsAppIcon } from "./icons";
import { Img } from "./Img";
import { CopyButton, useTodayIST } from "./interactive";
import { addons, budgets, cities, coreServices, eventTypeLabel, eventTypes, levels, referralSources, themes, timeSlots, venueTypes } from "@/lib/catalog";
import { estimateCost, inr } from "@/lib/pricing";
import { site, telHref, waHref } from "@/lib/site";

export type WizardInitial = {
  eventType?: string;
  date?: string;
  services?: string[];
  addons?: string[];
  level?: string;
  guests?: number;
  venueType?: string;
  theme?: string;
  packageName?: string;
};

type Form = {
  eventType: string;
  eventDate: string;
  timeSlot: string;
  city: string;
  venue: string;
  venueType: string;
  guests: number;
  services: string[];
  addons: string[];
  level: string;
  theme: string;
  budget: string;
  name: string;
  phone: string;
  email: string;
  referral: string;
  notes: string;
  agree: boolean;
};

type Avail = { status: "unconfirmed"; left: number } | { error: string } | null;

const STEPS = ["Event", "Décor", "Your details", "Review"];
const prettyDate = (d: string) => (d ? new Date(`${d}T00:00:00`).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "long", year: "numeric" }) : "—");
const validPhone = (p: string) => {
  const d = p.replace(/\D/g, "");
  return /^[6-9]\d{9}$/.test(d.length > 10 ? d.slice(-10) : d);
};

function Err({ msg }: { msg?: string }) {
  return msg ? <p className="mt-1.5 text-xs font-semibold text-red-600"><CmsText>{msg}</CmsText></p> : null;
}

function Block({ title, hint, children }: { title: string; hint?: string; children: ReactNode }) {
  return (
    <div className="space-y-3">
      <div>
        <h3 className="font-display text-xl font-bold uppercase text-ink"><CmsText>{title}</CmsText></h3>
        {hint && <p className="text-sm text-ink/60"><CmsText>{hint}</CmsText></p>}
      </div>
      <CmsText>{children}</CmsText>
    </div>
  );
}

export function BookingWizard({ initial }: { initial: WizardInitial }) {
  const { data: websiteContent } = useSiteContent();
  const eventTypeLabel = (value: string) => websiteContent.catalog.eventTypes.find(e => e.value === value)?.label ?? value;
  const addons = websiteContent.catalog.addons;
  const budgets = websiteContent.catalog.budgets;
  const cities = websiteContent.catalog.cities;
  const coreServices = websiteContent.catalog.coreServices;
  const eventTypes = websiteContent.catalog.eventTypes;
  const levels = websiteContent.catalog.levels;
  const referralSources = websiteContent.catalog.referralSources;
  const themes = websiteContent.catalog.themes;
  const timeSlots = websiteContent.catalog.timeSlots;
  const venueTypes = websiteContent.catalog.venueTypes;
  const site = websiteContent.site;
  const telHref = `tel:${site.phoneE164}`;
  const waHref = (text = "Hi! I would like to plan an event.") => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

  const [step, setStep] = useState(0);
  const [f, setF] = useState<Form>(() => ({
    eventType: initial.eventType ?? "",
    eventDate: initial.date ?? "",
    timeSlot: timeSlots[2],
    city: "Kadapa",
    venue: "",
    venueType: initial.venueType ?? "indoor",
    guests: initial.guests ?? 150,
    services: initial.services ?? [],
    addons: initial.addons ?? [],
    level: initial.level ?? "premium",
    theme: initial.theme ?? "",
    budget: budgets[budgets.length - 1],
    name: "",
    phone: "",
    email: "",
    referral: referralSources[0],
    notes: initial.packageName ? `Interested in the "${initial.packageName}" package.` : "",
    agree: true,
  }));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [avail, setAvail] = useState<Avail>(null);
  const [checking, startCheck] = useTransition();
  const [submitting, startSubmit] = useTransition();
  const [result, setResult] = useState<{ code: string; low: number; high: number } | null>(null);
  const [serverError, setServerError] = useState("");
  const min = useTodayIST();
  const { user, enabled: accountsEnabled } = useAuth();

  useEffect(() => {
    if (!f.eventDate) return;
    const t = window.setTimeout(() => {
      startCheck(async () => {
        const r = await checkAvailability(f.eventDate);
        setAvail(r.ok ? { status: r.status, left: r.left } : { error: r.error });
      });
    }, 300);
    return () => window.clearTimeout(t);
  }, [f.eventDate]);

  const set = <K extends keyof Form>(k: K, v: Form[K]) => setF((p) => ({ ...p, [k]: v }));
  const toggle = (k: "services" | "addons", v: string) =>
    setF((p) => ({ ...p, [k]: p[k].includes(v) ? p[k].filter((x) => x !== v) : [...p[k], v] }));

  const est = useMemo(
    () => estimateCost({ eventType: f.eventType || "other", guests: f.guests, venueType: f.venueType, level: f.level, services: f.services, addons: f.addons }, websiteContent.catalog),
    [f.eventType, f.guests, f.venueType, f.level, f.services, f.addons, websiteContent.catalog],
  );

  const scrollTop = () => document.getElementById("wizard")?.scrollIntoView({ behavior: "smooth", block: "start" });

  const validate = (s: number) => {
    const e: Record<string, string> = {};
    if (s === 0) {
      if (!f.eventType) e.eventType = "Pick what you're celebrating.";
      if (!f.eventDate) e.eventDate = "Choose your event date.";
      else if (min && f.eventDate < min) e.eventDate = "Please choose an upcoming date.";
      if (!f.guests || f.guests < 1) e.guests = "Approximate guest count, please.";
    }
    if (s === 2) {
      if (f.name.trim().length < 2) e.name = "Please enter your name.";
      if (!validPhone(f.phone)) e.phone = "Enter a valid 10-digit mobile number.";
      if (f.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email)) e.email = "Enter a valid email or leave it empty.";
    }
    if (s === 3 && !f.agree) e.agree = "Please accept to continue.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (!validate(step)) return;
    setStep((s) => Math.min(STEPS.length - 1, s + 1));
    scrollTop();
  };
  const back = () => {
    setStep((s) => Math.max(0, s - 1));
    scrollTop();
  };

  const submit = () => {
    if (accountsEnabled && !user) {
      setServerError("Please login with your free account first (10 seconds with Google) — your booking will be saved to your account and you can track it anytime. In a hurry? WhatsApp us instead.");
      scrollTop();
      return;
    }
    if (!validate(0) ) return setStep(0);
    if (!validate(2)) return setStep(2);
    if (!validate(3)) return;
    setServerError("");
    startSubmit(async () => {
      const res = await createBooking({
        name: f.name,
        phone: f.phone,
        email: f.email,
        eventType: f.eventType,
        eventDate: f.eventDate,
        timeSlot: f.timeSlot,
        city: f.city,
        venue: f.venue,
        venueType: f.venueType,
        guests: Number(f.guests),
        level: f.level,
        budget: f.budget,
        theme: f.theme,
        services: f.services,
        addons: f.addons,
        referral: f.referral,
        notes: f.notes,
        userId: user?.uid,
        userEmail: user?.email ?? undefined,
      }, websiteContent.catalog);
      if (res.ok) {
        setResult({ code: res.code, low: res.low, high: res.high });
        scrollTop();
      } else {
        setServerError(res.error);
        if (res.fields) {
          setErrors(res.fields);
          setStep(Object.keys(res.fields).some((k) => k === "eventType" || k === "eventDate") ? 0 : 2);
        }
      }
    });
  };

  /* ---------------- success ---------------- */
  if (result) {
    const summary = [
      "Hi The Dream Decors! I just booked on your website.",
      `Booking ID: ${result.code}`,
      `Name: ${f.name}`,
      `Event: ${eventTypeLabel(f.eventType)} on ${prettyDate(f.eventDate)} (${f.timeSlot})`,
      `Venue: ${[f.venue, f.city].filter(Boolean).join(", ")} · ${f.venueType}`,
      `Guests: ${f.guests}`,
      f.services.length ? `Services: ${f.services.map((s) => coreServices.find((c) => c.slug === s)?.name).join(", ")}` : "",
      f.addons.length ? `Add-ons: ${f.addons.map((a) => addons.find((x) => x.id === a)?.name).join(", ")}` : "",
      `Estimate: ${inr(result.low)} – ${inr(result.high)}`,
    ]
      .filter(Boolean)
      .join("\n");
    return (
      <div id="wizard" className="card mx-auto max-w-2xl scroll-mt-28 overflow-hidden text-center">
        <div className="relative bg-sunburst px-6 pt-8">
          <span className="absolute left-8 top-8 -rotate-12 font-fun text-5xl text-ink" style={{ WebkitTextStroke: "0px" }}>
            <CmsText id="t1w24tfd">{"Yay!"}</CmsText></span>
          <Img src="/images/home-team-cutout.webp" alt="The Dream Decors team celebrating your booking" className="mx-auto h-56 w-auto" loading="eager" />
        </div>
        <div className="p-8">
          <CheckCircle2 className="mx-auto h-14 w-14 text-green-600" />
          <h2 className="mt-3 font-display text-3xl font-bold uppercase text-ink"><CmsText id="t1lcd4iv">{"Booking request received!"}</CmsText></h2>
          <p className="mt-2 text-ink/70"><CmsText id="t1wu5yyk">{"Thank you, "}</CmsText><CmsText>{f.name.split(" ")[0]}</CmsText><CmsText id="t17wunhe">{"! Our team will call you shortly to confirm the details and share your final quote."}</CmsText></p>
          <div className="mx-auto mt-6 max-w-sm rounded-2xl bg-maroon-50 p-5 ring-1 ring-maroon-100">
            <p className="text-xs font-bold uppercase tracking-widest text-maroon-700"><CmsText id="t9prng2">{"Your booking ID"}</CmsText></p>
            <p className="mt-1 font-display text-4xl font-bold tracking-wider text-maroon-800"><CmsText>{result.code}</CmsText></p>
            <div className="mt-3">
              <CopyButton text={result.code} label="Copy ID" />
            </div>
          </div>
          <p className="mt-5 text-sm text-ink/70">
            <CmsText id="t14af9us">{"Estimated budget: "}</CmsText><b className="text-ink">{inr(result.low)} – {inr(result.high)}</b>
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a href={waHref(summary)} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
              <WhatsAppIcon className="h-5 w-5" /> <CmsText id="t1a6btuc">{"Send details on WhatsApp"}</CmsText></a>
            <Link href={`/track?code=${result.code}`} className="btn btn-ghost">
              <CmsText id="t1emvk1z">{"Track booking"}</CmsText></Link>
            {accountsEnabled && user && (
              <Link href="/account" className="btn btn-sun">
                <CmsText id="t1kpin4d">{"View in My Bookings"}</CmsText></Link>
            )}
            <Link href="/" className="btn btn-maroon">
              <CmsText id="t1tj3b6q">{"Back to home"}</CmsText></Link>
          </div>
        </div>
      </div>
    );
  }

  const entryAddons = addons.filter((a) => a.group === "entry");
  const extraAddons = addons.filter((a) => a.group === "extra");

  return (
    <div id="wizard" className="grid scroll-mt-28 gap-8 lg:grid-cols-[1fr_360px]">
      <div className="card p-5 sm:p-8">
        {/* stepper */}
        <ol className="mb-8 grid grid-cols-4 gap-2">
          {STEPS.map((s, i) => (
            <li key={s}>
              <button
                type="button"
                onClick={() => i < step && setStep(i)}
                disabled={i > step}
                className="flex w-full flex-col items-center gap-2 text-center disabled:cursor-default"
              >
                <span
                  className={`grid h-10 w-10 place-items-center rounded-full font-display text-lg font-bold transition ${
                    i < step ? "bg-green-600 text-white" : i === step ? "bg-maroon-700 text-white shadow-[0_3px_0_#430f13]" : "bg-maroon-50 text-maroon-300"
                  }`}
                >
                  {i < step ? <Check className="h-5 w-5" /> : i + 1}
                </span>
                <span className={`text-[11px] font-bold uppercase tracking-wide sm:text-xs ${i === step ? "text-maroon-700" : "text-ink/45"}`}><CmsText>{s}</CmsText></span>
              </button>
            </li>
          ))}
        </ol>

        {step === 0 && (
          <div className="space-y-8">
            <Block title="What are you celebrating?" hint="Pick the closest match — you can explain more later.">
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {eventTypes.map((t) => {
                  const on = f.eventType === t.value;
                  return (
                    <button
                      key={t.value}
                      type="button"
                      onClick={() => set("eventType", t.value)}
                      className={`flex items-center gap-2 rounded-2xl border-2 p-3 text-left text-sm font-semibold transition ${
                        on ? "border-maroon-700 bg-sun-50 text-maroon-800" : "border-maroon-100 bg-white text-ink hover:border-maroon-300"
                      }`}
                    >
                      <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${on ? "bg-maroon-700 text-sun-300" : "bg-sun-100 text-maroon-700"}`}>
                        <Icon name={t.icon} className="h-5 w-5" />
                      </span>
                      <CmsText>{t.label}</CmsText>
                    </button>
                  );
                })}
              </div>
              <Err msg={errors.eventType} />
            </Block>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor="w-date"><CmsText id="tiwnvi3">{"Event date *"}</CmsText></label>
                <input id="w-date" type="date" min={min} className="field" value={f.eventDate} onChange={(e) => set("eventDate", e.target.value)} />
                <Err msg={errors.eventDate} />
                {f.eventDate && (
                  <div className="mt-2 text-xs font-semibold">
                    {checking ? (
                      <span className="flex items-center gap-1 text-ink/60">
                        <Loader2 className="h-3.5 w-3.5 animate-spin" /> <CmsText id="tdf5b3q">{"Checking availability…"}</CmsText></span>
                    ) : avail && "status" in avail ? (
                      <span className="text-amber-700">
                        <CmsText id="t1h3kilf">{"Date requested — our team will confirm availability."}</CmsText></span>
                    ) : avail && "error" in avail ? (
                      <span className="text-red-600"><CmsText>{avail.error}</CmsText></span>
                    ) : null}
                  </div>
                )}
              </div>
              <div>
                <label className="label" htmlFor="w-slot"><CmsText id="t95nvv9">{"Time of event"}</CmsText></label>
                <select id="w-slot" className="field" value={f.timeSlot} onChange={(e) => set("timeSlot", e.target.value)}>
                  {timeSlots.map((t) => (
                    <option key={t}><CmsText>{t}</CmsText></option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label" htmlFor="w-guests"><CmsText id="tglovlo">{"Approx. guests *"}</CmsText></label>
                <input
                  id="w-guests"
                  type="number"
                  min={1}
                  max={10000}
                  className="field"
                  value={f.guests || ""}
                  onChange={(e) => set("guests", Math.max(0, Math.min(10000, Number(e.target.value))))}
                />
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {[30, 100, 250, 500, 1000].map((g) => (
                    <button key={g} type="button" onClick={() => set("guests", g)} className={`rounded-full px-3 py-1 text-xs font-semibold ${f.guests === g ? "bg-maroon-700 text-white" : "bg-maroon-50 text-maroon-800"}`}>
                      <CmsText>{g}</CmsText>
                      {g === 1000 ? "+" : ""}
                    </button>
                  ))}
                </div>
                <Err msg={errors.guests} />
              </div>
              <div>
                <label className="label" htmlFor="w-city"><CmsText id="ty0jh69">{"City / town"}</CmsText></label>
                <select id="w-city" className="field" value={f.city} onChange={(e) => set("city", e.target.value)}>
                  {cities.map((c) => (
                    <option key={c}><CmsText>{c}</CmsText></option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="label" htmlFor="w-venue"><CmsText id="tkymwju">{"Venue name / address"}</CmsText></label>
                <input id="w-venue" className="field" placeholder="Function hall, home address, party plot…" value={f.venue} onChange={(e) => set("venue", e.target.value)} />
              </div>
              <div className="sm:col-span-2">
                <span className="label"><CmsText id="t1isypgc">{"Venue type"}</CmsText></span>
                <div className="grid grid-cols-3 gap-2 rounded-2xl bg-maroon-50 p-1.5">
                  {venueTypes.map((v) => (
                    <button
                      key={v.value}
                      type="button"
                      onClick={() => set("venueType", v.value)}
                      className={`rounded-xl px-3 py-2.5 text-sm font-semibold transition ${f.venueType === v.value ? "bg-maroon-700 text-white shadow" : "text-maroon-800 hover:bg-white"}`}
                    >
                      <CmsText>{v.label}</CmsText>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-9">
            <Block title="Decoration services" hint="Select everything you'd like us to handle.">
              <div className="grid gap-2 sm:grid-cols-2">
                {coreServices.map((s) => {
                  const on = f.services.includes(s.slug);
                  return (
                    <button
                      key={s.slug}
                      type="button"
                      onClick={() => toggle("services", s.slug)}
                      className={`flex items-center gap-3 rounded-2xl border-2 p-3 text-left transition ${on ? "border-maroon-700 bg-sun-50" : "border-maroon-100 bg-white hover:border-maroon-300"}`}
                    >
                      <ServiceBadge icon={s.icon} color={s.color} size="sm" />
                      <span className="flex-1">
                        <span className="block text-sm font-semibold text-ink"><CmsText>{s.name}</CmsText></span>
                        <span className="block text-xs text-ink/55"><CmsText id="t6s9hn9">{"From "}</CmsText>{inr(s.from)}</span>
                      </span>
                      <span className={`grid h-6 w-6 place-items-center rounded-full border-2 ${on ? "border-maroon-700 bg-maroon-700 text-white" : "border-maroon-200"}`}>
                        {on && <Check className="h-4 w-4" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </Block>

            <Block title="Grand entries" hint="Fog, Pyro & Car entries — straight from our card.">
              <div className="grid gap-2 sm:grid-cols-2">
                {entryAddons.map((a) => {
                  const on = f.addons.includes(a.id);
                  return (
                    <button
                      key={a.id}
                      type="button"
                      onClick={() => toggle("addons", a.id)}
                      className={`flex items-start gap-3 rounded-2xl border-2 p-3 text-left transition ${on ? "border-maroon-700 bg-maroon-700 text-white" : "border-maroon-100 bg-white hover:border-maroon-300"}`}
                    >
                      <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${on ? "bg-sun text-maroon-800" : "bg-maroon-50 text-maroon-700"}`}>
                        <Icon name={a.icon} className="h-6 w-6" />
                      </span>
                      <span className="flex-1">
                        <span className="flex items-center justify-between gap-2 text-sm font-semibold">
                          <CmsText>{a.name}</CmsText> <span className={on ? "text-sun-300" : "text-maroon-700"}>{inr(a.price)}</span>
                        </span>
                        <span className={`block text-xs ${on ? "text-white/75" : "text-ink/55"}`}><CmsText>{a.desc}</CmsText></span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </Block>

            <Block title="Extras" hint="Make it complete — we coordinate everything.">
              <div className="flex flex-wrap gap-2">
                {extraAddons.map((a) => {
                  const on = f.addons.includes(a.id);
                  return (
                    <button
                      key={a.id}
                      type="button"
                      onClick={() => toggle("addons", a.id)}
                      title={a.desc}
                      className={`inline-flex items-center gap-2 rounded-full border-2 px-3.5 py-2 text-sm font-semibold transition ${
                        on ? "border-maroon-700 bg-maroon-700 text-white" : "border-maroon-100 bg-white text-ink hover:border-maroon-300"
                      }`}
                    >
                      <Icon name={a.icon} className="h-4 w-4" /> <CmsText>{a.name}</CmsText>
                      <span className={`text-xs ${on ? "text-sun-300" : "text-ink/50"}`}>{a.price ? inr(a.price) : "On request"}</span>
                    </button>
                  );
                })}
              </div>
            </Block>

            <Block title="Décor level">
              <div className="grid gap-2 sm:grid-cols-3">
                {levels.map((l) => (
                  <button
                    key={l.value}
                    type="button"
                    onClick={() => set("level", l.value)}
                    className={`rounded-2xl border-2 p-4 text-left transition ${f.level === l.value ? "border-maroon-700 bg-sun-50" : "border-maroon-100 bg-white hover:border-maroon-300"}`}
                  >
                    <span className="flex items-center gap-1 font-display text-lg font-bold uppercase text-ink">
                      {l.value === "luxury" && <Sparkles className="h-4 w-4 text-sun-500" />} <CmsText>{l.label}</CmsText>
                    </span>
                    <span className="mt-1 block text-xs text-ink/60"><CmsText>{l.note}</CmsText></span>
                  </button>
                ))}
              </div>
            </Block>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor="w-theme"><CmsText id="tef9u9q">{"Theme / colours"}</CmsText></label>
                <input id="w-theme" list="theme-list" className="field" placeholder="e.g. Royal Floral, pastel pink…" value={f.theme} onChange={(e) => set("theme", e.target.value)} />
                <datalist id="theme-list">
                  {themes.map((t) => (
                    <option key={t.name} value={t.name} />
                  ))}
                </datalist>
              </div>
              <div>
                <label className="label" htmlFor="w-budget"><CmsText id="t1w6wvb">{"Your budget"}</CmsText></label>
                <select id="w-budget" className="field" value={f.budget} onChange={(e) => set("budget", e.target.value)}>
                  {budgets.map((b) => (
                    <option key={b}><CmsText>{b}</CmsText></option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <h3 className="font-display text-xl font-bold uppercase text-ink"><CmsText id="tyd6zke">{"How can we reach you?"}</CmsText></h3>
              <p className="text-sm text-ink/60"><CmsText id="t6oljb5">{"We'll call or WhatsApp you to confirm — no spam, ever."}</CmsText></p>
            </div>
            <div>
              <label className="label" htmlFor="w-name"><CmsText id="tx0n5lh">{"Full name *"}</CmsText></label>
              <input id="w-name" className="field" autoComplete="name" value={f.name} onChange={(e) => set("name", e.target.value)} />
              <Err msg={errors.name} />
            </div>
            <div>
              <label className="label" htmlFor="w-phone"><CmsText id="t1fbo4rn">{"Mobile / WhatsApp number *"}</CmsText></label>
              <input id="w-phone" className="field" inputMode="tel" autoComplete="tel" placeholder="10-digit mobile" value={f.phone} onChange={(e) => set("phone", e.target.value)} />
              <Err msg={errors.phone} />
            </div>
            <div>
              <label className="label" htmlFor="w-email"><CmsText id="tttwh0y">{"Email (optional)"}</CmsText></label>
              <input id="w-email" type="email" className="field" autoComplete="email" value={f.email} onChange={(e) => set("email", e.target.value)} />
              <Err msg={errors.email} />
            </div>
            <div>
              <label className="label" htmlFor="w-ref"><CmsText id="t144r9yz">{"How did you find us?"}</CmsText></label>
              <select id="w-ref" className="field" value={f.referral} onChange={(e) => set("referral", e.target.value)}>
                {referralSources.map((r) => (
                  <option key={r}><CmsText>{r}</CmsText></option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="label" htmlFor="w-notes"><CmsText id="t19cg4kx">{"Anything else? (ideas, references, special requests)"}</CmsText></label>
              <textarea id="w-notes" rows={4} className="field resize-none" value={f.notes} onChange={(e) => set("notes", e.target.value)} placeholder="Names for the backdrop, colours, reference links…" />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <h3 className="font-display text-xl font-bold uppercase text-ink"><CmsText id="t1710uwb">{"Review your booking"}</CmsText></h3>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { t: "Event", s: 0, v: `${eventTypeLabel(f.eventType)} · ${f.guests} guests` },
                { t: "Date & time", s: 0, v: `${prettyDate(f.eventDate)} · ${f.timeSlot}` },
                { t: "Venue", s: 0, v: `${[f.venue, f.city].filter(Boolean).join(", ")} · ${venueTypes.find((v) => v.value === f.venueType)?.label}` },
                { t: "Décor level & theme", s: 1, v: `${levels.find((l) => l.value === f.level)?.label}${f.theme ? ` · ${f.theme}` : ""}` },
                { t: "Services", s: 1, v: f.services.map((s) => coreServices.find((c) => c.slug === s)?.name).join(", ") || "We'll suggest" },
                { t: "Entries & extras", s: 1, v: f.addons.map((a) => addons.find((x) => x.id === a)?.name).join(", ") || "None selected" },
                { t: "Contact", s: 2, v: `${f.name} · ${f.phone}${f.email ? ` · ${f.email}` : ""}` },
                { t: "Budget", s: 1, v: f.budget },
              ].map((r) => (
                <div key={r.t} className="rounded-2xl bg-cream p-4 ring-1 ring-maroon-100">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-bold uppercase tracking-wider text-maroon-700"><CmsText>{r.t}</CmsText></p>
                    <button type="button" onClick={() => setStep(r.s)} className="flex items-center gap-1 text-xs font-semibold text-ink/50 hover:text-maroon-700">
                      <Pencil className="h-3 w-3" /> <CmsText id="t1i1lcq9">{"Edit"}</CmsText></button>
                  </div>
                  <p className="mt-1 text-sm font-medium text-ink"><CmsText>{r.v}</CmsText></p>
                </div>
              ))}
            </div>
            {f.notes && <p className="rounded-2xl bg-cream p-4 text-sm text-ink/75 ring-1 ring-maroon-100">“<CmsText>{f.notes}</CmsText>”</p>}
            <label className="flex items-start gap-3 text-sm text-ink/75">
              <input type="checkbox" checked={f.agree} onChange={(e) => set("agree", e.target.checked)} className="mt-1 h-4 w-4 accent-maroon-700" />
              <CmsText id="t17hazhh">{"I understand this is a booking request — The Dream Decors will contact me to confirm availability, design and the final quote."}</CmsText></label>
            <Err msg={errors.agree} />
            {accountsEnabled && !user && (
              <div className="rounded-2xl bg-sun-50 p-4 text-sm text-ink/80 ring-1 ring-sun-200">
                <b><CmsText id="t1tudvox">{"One last step:"}</CmsText></b> <CmsText id="t1tqy57z">{"login with your free account so this booking is saved and trackable anytime."}</CmsText><div className="mt-3 flex flex-wrap gap-2">
                  <Link href="/login?next=/book" className="btn btn-maroon btn-sm"><CmsText id="t1hofwtq">{"Login / Sign up (free)"}</CmsText></Link>
                  <a href={waHref("Hi The Dream Decors! I want to book an event decoration.")} target="_blank" rel="noopener noreferrer" className="btn btn-wa btn-sm">
                    <WhatsAppIcon className="h-4 w-4" /> <CmsText id="t1d4q0ef">{"Book on WhatsApp instead"}</CmsText></a>
                </div>
              </div>
            )}
            {serverError && <p className="rounded-2xl bg-red-50 p-4 text-sm font-medium text-red-700"><CmsText>{serverError}</CmsText></p>}
          </div>
        )}

        <div className="mt-10 flex items-center justify-between gap-3 border-t border-maroon-50 pt-6">
          <button type="button" onClick={back} disabled={step === 0} className="btn btn-ghost btn-sm disabled:invisible">
            <ArrowLeft className="h-4 w-4" /> <CmsText id="t1hzmxtu">{"Back"}</CmsText></button>
          {step < STEPS.length - 1 ? (
            <button type="button" onClick={next} className="btn btn-maroon">
              <CmsText id="t1bipuuc">{"Continue "}</CmsText><ArrowRight className="h-5 w-5" />
            </button>
          ) : (
            <button type="button" onClick={submit} disabled={submitting} className="btn btn-maroon">
              {submitting ? <Loader2 className="h-5 w-5 animate-spin" /> : <CalendarCheck className="h-5 w-5" />} <CmsText id="t1281n6x">{"Confirm Booking Request"}</CmsText></button>
          )}
        </div>
      </div>

      {/* sidebar */}
      <aside className="space-y-5 lg:sticky lg:top-28 lg:h-fit">
        <div className="overflow-hidden rounded-[2rem] bg-maroon-700 text-white shadow-2xl">
          <div className="p-6">
            <p className="text-xs font-bold uppercase tracking-widest text-white/70"><CmsText id="t12z8cgf">{"Live estimate"}</CmsText></p>
            <p className="mt-1 font-display text-4xl font-bold text-sun-300">
              {inr(est.low)} – {inr(est.high)}
            </p>
            <p className="mt-1 text-xs text-white/60">{f.eventType ? eventTypeLabel(f.eventType) : "Choose an event"} · <CmsText>{f.guests}</CmsText> <CmsText id="t8ljkl1">{"guests · "}</CmsText><CmsText>{levels.find((l) => l.value === f.level)?.label}</CmsText></p>
          </div>
          <ul className="max-h-64 space-y-2 overflow-y-auto border-t border-white/10 px-6 py-4 text-sm">
            {est.lines.map((l) => (
              <li key={l.label} className="flex justify-between gap-3">
                <span className="text-white/80"><CmsText>{l.label}</CmsText></span>
                <span className="shrink-0 font-semibold">{inr(l.amount)}</span>
              </li>
            ))}
          </ul>
          <p className="bg-maroon-800 px-6 py-3 text-[11px] text-white/60"><CmsText id="twtzv5z">{"Indicative only — final quote after we understand your venue & design."}</CmsText></p>
        </div>
        <div className="flex items-center gap-4 rounded-[2rem] bg-sun p-5 shadow-lg">
          <Img src="/images/home-team-cutout.webp" alt="" className="h-24 w-auto" />
          <div>
            <p className="font-fun text-2xl leading-none text-ink"><CmsText id="tdz2by9">{"Hi!"}</CmsText></p>
            <p className="mt-1 text-sm text-ink/75"><CmsText id="t1s1nqm6">{"Need help choosing? Talk to us."}</CmsText></p>
            <div className="mt-2 flex flex-wrap gap-2">
              <a href={telHref} className="btn btn-maroon btn-sm">
                <Phone className="h-4 w-4" /> <CmsText id="tegkrm1">{"Call"}</CmsText></a>
              <a href={waHref("Hi! I need help planning my event decoration.")} target="_blank" rel="noopener noreferrer" className="btn btn-wa btn-sm">
                <WhatsAppIcon className="h-4 w-4" /> <CmsText id="t9kdcjv">{"Chat"}</CmsText></a>
            </div>
          </div>
        </div>
        <p className="px-2 text-center text-xs text-ink/50"><CmsText id="t1bgtvo1">{"Prefer to talk? Call "}</CmsText><CmsText>{site.phoneDisplay}</CmsText> <CmsText id="t1fik1xc">{"— open all 7 days."}</CmsText></p>
      </aside>
    </div>
  );
}
