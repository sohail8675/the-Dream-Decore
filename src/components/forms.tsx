"use client";
import { CmsText } from "@/lib/cms/context";
import { useSiteContent } from "@/lib/cms/context";

import Link from "next/link";
import { Suspense, useState, useTransition, type FormEvent, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { CalendarDays, CheckCircle2, Loader2, MapPin, PhoneCall, Search, Send, Star, Users } from "lucide-react";
import { submitInquiry, submitReview, subscribe, trackBooking, type TrackedBooking } from "@/lib/static-actions";
import { useAuth } from "@/lib/auth-context";
import { WhatsAppIcon } from "./icons";
import { addons, bookingStatuses, coreServices, eventTypeLabel, eventTypes, statusMeta } from "@/lib/catalog";
import { inr } from "@/lib/pricing";
import { site, telHref, waHref } from "@/lib/site";

type Fields = Record<string, string>;
const fd = (e: FormEvent<HTMLFormElement>) => Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;

function FieldError({ msg }: { msg?: string }) {
  return msg ? <p className="mt-1 text-xs font-medium text-red-600"><CmsText>{msg}</CmsText></p> : null;
}

function Success({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="animate-pop rounded-3xl bg-green-50 p-6 text-center ring-1 ring-green-200">
      <CheckCircle2 className="mx-auto h-12 w-12 text-green-600" />
      <h3 className="mt-3 font-display text-2xl font-bold uppercase text-ink"><CmsText>{title}</CmsText></h3>
      <div className="mt-2 text-ink/70"><CmsText>{children}</CmsText></div>
    </div>
  );
}

/* ---------------- contact form ---------------- */

export function ContactForm() {
  const { data: websiteContent } = useSiteContent();
  const coreServices = websiteContent.catalog.coreServices;
  const waHref = (text = "Hi! I would like to plan an event.") => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
  const site = websiteContent.site;

  const [pending, start] = useTransition();
  const [fields, setFields] = useState<Fields>({});
  const [error, setError] = useState("");
  const [done, setDone] = useState<{ name: string; phone: string; subject: string; message: string } | null>(null);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = fd(e);
    start(async () => {
      const res = await submitInquiry({ kind: "contact", name: data.name, phone: data.phone, email: data.email, subject: data.subject, message: data.message });
      if (res.ok) {
        setDone({ name: data.name ?? "", phone: data.phone ?? "", subject: data.subject ?? "", message: data.message ?? "" });
        setFields({});
        setError("");
      } else {
        setFields(res.fields ?? {});
        setError(res.error);
      }
    });
  };

  if (done)
    return (
      <Success title="Message received!">
        <p><CmsText id="tq0t6k8">{"Thank you "}</CmsText><CmsText>{done.name.split(" ")[0]}</CmsText><CmsText id="t19jrcas">{"! Tap below to send your enquiry straight to our WhatsApp — or just wait, we'll call you back shortly."}</CmsText></p>
        <a href={waHref(["Hi The Dream Decors! I just sent an enquiry on your website.", `Name: ${done.name}`, `Phone: ${done.phone}`, `Interested in: ${done.subject}`, `Message: ${done.message}`].join("\n"))} target="_blank" rel="noopener noreferrer" className="btn btn-wa mt-4">
          <WhatsAppIcon className="h-5 w-5" /> <CmsText id="t1csyi3o">{"Follow up on WhatsApp"}</CmsText></a>
      </Success>
    );

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2" noValidate>
      <div>
        <label className="label" htmlFor="c-name"><CmsText id="t1mmstx3">{"Your name *"}</CmsText></label>
        <input id="c-name" name="name" className="field" placeholder="e.g. Sravani Reddy" autoComplete="name" />
        <FieldError msg={fields.name} />
      </div>
      <div>
        <label className="label" htmlFor="c-phone"><CmsText id="t19wis1a">{"Mobile number *"}</CmsText></label>
        <input id="c-phone" name="phone" className="field" placeholder="10-digit mobile" inputMode="tel" autoComplete="tel" />
        <FieldError msg={fields.phone} />
      </div>
      <div>
        <label className="label" htmlFor="c-email"><CmsText id="tttwh0y">{"Email (optional)"}</CmsText></label>
        <input id="c-email" name="email" type="email" className="field" placeholder="you@example.com" autoComplete="email" />
        <FieldError msg={fields.email} />
      </div>
      <div>
        <label className="label" htmlFor="c-subject"><CmsText id="t1nlw872">{"I'm interested in"}</CmsText></label>
        <select id="c-subject" name="subject" className="field" defaultValue="General enquiry">
          <option><CmsText id="tcvkeeu">{"General enquiry"}</CmsText></option>
          {coreServices.map((s) => (
            <option key={s.slug}><CmsText>{s.name}</CmsText></option>
          ))}
          <option><CmsText id="t1e6vjpp">{"Fog / Pyro / Car Entry"}</CmsText></option>
          <option><CmsText id="txeryg4">{"Corporate event"}</CmsText></option>
          <option><CmsText id="t1h5358q">{"Something custom"}</CmsText></option>
        </select>
      </div>
      <div className="sm:col-span-2">
        <label className="label" htmlFor="c-message"><CmsText id="t4wpdlk">{"Tell us about your event *"}</CmsText></label>
        <textarea id="c-message" name="message" rows={5} className="field resize-none" placeholder="Date, venue, number of guests, theme ideas…" />
        <FieldError msg={fields.message} />
      </div>
      {error && <p className="text-sm font-medium text-red-600 sm:col-span-2"><CmsText>{error}</CmsText></p>}
      <div className="sm:col-span-2">
        <button type="submit" disabled={pending} className="btn btn-maroon w-full sm:w-auto">
          {pending ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />} <CmsText id="tffjwc">{"Send Message"}</CmsText></button>
      </div>
    </form>
  );
}

/* ---------------- callback form ---------------- */

export function CallbackForm({ compact = false }: { compact?: boolean }) {
  const { data: websiteContent } = useSiteContent();
  const site = websiteContent.site;
  const waHref = (text = "Hi! I would like to plan an event.") => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

  const [pending, start] = useTransition();
  const [fields, setFields] = useState<Fields>({});
  const [done, setDone] = useState<{ name: string; phone: string; preferredTime: string; message: string } | null>(null);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = fd(e);
    start(async () => {
      const res = await submitInquiry({ kind: "callback", name: data.name, phone: data.phone, preferredTime: data.preferredTime, message: data.message });
      if (res.ok) setDone({ name: data.name ?? "", phone: data.phone ?? "", preferredTime: data.preferredTime ?? "Anytime", message: data.message ?? "" });
      else setFields(res.fields ?? {});
    });
  };

  if (done)
    return (
      <Success title="We'll call you!">
        <p><CmsText id="t1k8pl37">{"Expect a call from "}</CmsText><CmsText>{site.phoneDisplay}</CmsText> <CmsText id="t1mlfzn5">{"at your preferred time. Want a faster reply? Send this on WhatsApp:"}</CmsText></p>
        <a href={waHref(["Hi! Please call me back about my event.", `Name: ${done.name}`, `Phone: ${done.phone}`, `Preferred time: ${done.preferredTime}`, done.message ? `Event: ${done.message}` : ""].filter(Boolean).join("\n"))} target="_blank" rel="noopener noreferrer" className="btn btn-wa mt-4">
          <WhatsAppIcon className="h-5 w-5" /> <CmsText id="tq15i6m">{"Send on WhatsApp"}</CmsText></a>
      </Success>
    );

  return (
    <form onSubmit={onSubmit} className={`grid gap-3 ${compact ? "" : "sm:grid-cols-2"}`} noValidate>
      <div>
        <input name="name" className="field" placeholder="Your name" aria-label="Your name" />
        <FieldError msg={fields.name} />
      </div>
      <div>
        <input name="phone" className="field" placeholder="Mobile number" inputMode="tel" aria-label="Mobile number" />
        <FieldError msg={fields.phone} />
      </div>
      <select name="preferredTime" className="field" defaultValue="Anytime" aria-label="Preferred time">
        <option><CmsText id="t1xqm018">{"Anytime"}</CmsText></option>
        <option><CmsText id="tinkory">{"Morning (9 AM – 12 PM)"}</CmsText></option>
        <option><CmsText id="t15x8043">{"Afternoon (12 – 4 PM)"}</CmsText></option>
        <option><CmsText id="tjlmpvd">{"Evening (4 – 9 PM)"}</CmsText></option>
      </select>
      <input name="message" className="field" placeholder="Event type (optional)" aria-label="Event type" />
      <button type="submit" disabled={pending} className={`btn btn-sun ${compact ? "" : "sm:col-span-2"}`}>
        {pending ? <Loader2 className="h-5 w-5 animate-spin" /> : <PhoneCall className="h-5 w-5" />} <CmsText id="t1fi020o">{"Request a Callback"}</CmsText></button>
    </form>
  );
}

/* ---------------- review form ---------------- */

export function ReviewForm() {
  const { data: websiteContent } = useSiteContent();
  const eventTypes = websiteContent.catalog.eventTypes;
  const waHref = (text = "Hi! I would like to plan an event.") => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
  const site = websiteContent.site;

  const [pending, start] = useTransition();
  const [fields, setFields] = useState<Fields>({});
  const [rating, setRating] = useState(5);
  const [hover, setHover] = useState(0);
  const [done, setDone] = useState<{ name: string; location: string; eventType: string; message: string } | null>(null);
  const [error, setError] = useState("");

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = fd(e);
    start(async () => {
      const res = await submitReview({ name: data.name, location: data.location, eventType: data.eventType, rating, message: data.message });
      if (res.ok) setDone({ name: data.name ?? "", location: data.location ?? "", eventType: data.eventType ?? "", message: data.message ?? "" });
      else {
        setFields(res.fields ?? {});
        setError(res.error);
      }
    });
  };

  if (done)
    return (
      <Success title="Thank you for the love!">
        <p><CmsText id="tvt7omq">{"Tap below to send your review to our WhatsApp — we'll publish it on the website after a quick check."}</CmsText></p>
        <a href={waHref(["Hi! I'd like to share a review on your website.", `Name: ${done.name}`, done.location ? `City: ${done.location}` : "", done.eventType ? `Event: ${done.eventType}` : "", `Rating: ${rating} / 5`, `Review: ${done.message}`].filter(Boolean).join("\n"))} target="_blank" rel="noopener noreferrer" className="btn btn-wa mt-4">
          <WhatsAppIcon className="h-5 w-5" /> <CmsText id="two8si8">{"Send review on WhatsApp"}</CmsText></a>
      </Success>
    );

  return (
    <form onSubmit={onSubmit} className="grid gap-4" noValidate>
      <div>
        <span className="label"><CmsText id="tpvkh3j">{"Your rating"}</CmsText></span>
        <div className="flex gap-1" onMouseLeave={() => setHover(0)}>
          {[1, 2, 3, 4, 5].map((i) => (
            <button key={i} type="button" onClick={() => setRating(i)} onMouseEnter={() => setHover(i)} aria-label={`${i} star${i > 1 ? "s" : ""}`} className="transition hover:scale-110">
              <Star className={`h-9 w-9 ${(hover || rating) >= i ? "fill-sun-400 text-sun-500" : "fill-transparent text-ink/25"}`} />
            </button>
          ))}
        </div>
        <FieldError msg={fields.rating} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="r-name"><CmsText id="t1mmstx3">{"Your name *"}</CmsText></label>
          <input id="r-name" name="name" className="field" placeholder="Name" />
          <FieldError msg={fields.name} />
        </div>
        <div>
          <label className="label" htmlFor="r-location"><CmsText id="t142k4ma">{"City"}</CmsText></label>
          <input id="r-location" name="location" className="field" placeholder="e.g. Kadapa" />
        </div>
      </div>
      <div>
        <label className="label" htmlFor="r-type"><CmsText id="t1lrcegv">{"Event"}</CmsText></label>
        <select id="r-type" name="eventType" className="field" defaultValue="Birthday Party">
          {eventTypes.map((t) => (
            <option key={t.value}><CmsText>{t.label}</CmsText></option>
          ))}
        </select>
      </div>
      <div>
        <label className="label" htmlFor="r-message"><CmsText id="tfnwik8">{"Your experience *"}</CmsText></label>
        <textarea id="r-message" name="message" rows={4} className="field resize-none" placeholder="What did you love about the décor?" />
        <FieldError msg={fields.message} />
      </div>
      {error && <p className="text-sm font-medium text-red-600"><CmsText>{error}</CmsText></p>}
      <button type="submit" disabled={pending} className="btn btn-maroon">
        {pending ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />} <CmsText id="t1chl1bb">{"Submit Review"}</CmsText></button>
    </form>
  );
}

/* ---------------- newsletter ---------------- */

export function NewsletterForm() {
  const { data: websiteContent } = useSiteContent();
  const waHref = (text = "Hi! I would like to plan an event.") => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
  const site = websiteContent.site;

  const [pending, start] = useTransition();
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = fd(e);
    start(async () => {
      const res = await subscribe(data.contact ?? "");
      if (res.ok) window.open(waHref(`Hi! Please subscribe me for decoration ideas on WhatsApp. My contact: ${data.contact ?? ""}`), "_blank", "noopener,noreferrer");
      setMsg(res.ok ? { ok: true, text: res.message } : { ok: false, text: res.error });
      if (res.ok) form.reset();
    });
  };

  return (
    <form onSubmit={onSubmit} className="space-y-2">
      <div className="flex gap-2">
        <input name="contact" className="min-w-0 flex-1 rounded-full bg-white px-4 py-2.5 text-sm text-ink outline-none ring-2 ring-transparent focus:ring-sun-400" placeholder="Email or WhatsApp no." aria-label="Email or WhatsApp number" />
        <button type="submit" disabled={pending} className="btn btn-sun btn-sm shrink-0" aria-label="Subscribe">
          {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        </button>
      </div>
      {msg && <p className={`text-xs ${msg.ok ? "text-green-300" : "text-red-300"}`}><CmsText>{msg.text}</CmsText></p>}
    </form>
  );
}

/* ---------------- booking tracker ---------------- */

export function TrackForm({ initialCode = "" }: { initialCode?: string }) {
  const { data: websiteContent } = useSiteContent();
  const eventTypeLabel = (value: string) => websiteContent.catalog.eventTypes.find(e => e.value === value)?.label ?? value;
  const addons = websiteContent.catalog.addons;
  const coreServices = websiteContent.catalog.coreServices;
  const site = websiteContent.site;
  const telHref = `tel:${site.phoneE164}`;
  const waHref = (text = "Hi! I would like to plan an event.") => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

  const { user } = useAuth();
  const [pending, start] = useTransition();
  const [error, setError] = useState("");
  const [booking, setBooking] = useState<TrackedBooking | null>(null);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = fd(e);
    start(async () => {
      const res = await trackBooking(data.code ?? "", data.phone ?? "", user?.uid);
      if (res.ok) {
        setBooking(res.booking);
        setError("");
      } else {
        setBooking(null);
        setError(res.error);
      }
    });
  };

  const flow = bookingStatuses.filter((s) => s.value !== "cancelled");
  const idx = booking ? flow.findIndex((s) => s.value === booking.status) : -1;
  const meta = booking ? statusMeta(booking.status) : null;

  return (
    <div className="space-y-8">
      <form onSubmit={onSubmit} className="card grid gap-4 p-5 sm:grid-cols-[1fr_1fr_auto] sm:items-end sm:p-6">
        <div>
          <label className="label" htmlFor="t-code"><CmsText id="tltkdpp">{"Booking ID"}</CmsText></label>
          <input id="t-code" name="code" defaultValue={initialCode} className="field uppercase" placeholder="DD-AB12CD" />
        </div>
        <div>
          <label className="label" htmlFor="t-phone"><CmsText id="t391cj4">{"Mobile number"}</CmsText></label>
          <input id="t-phone" name="phone" className="field" placeholder="Used while booking" inputMode="tel" />
        </div>
        <button type="submit" disabled={pending} className="btn btn-maroon h-[52px]">
          {pending ? <Loader2 className="h-5 w-5 animate-spin" /> : <Search className="h-5 w-5" />} <CmsText id="t95ckws">{"Track"}</CmsText></button>
        {error && <p className="text-sm font-medium text-red-600 sm:col-span-3"><CmsText>{error}</CmsText></p>}
      </form>

      {booking && meta && (
        <div className="card animate-pop overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-maroon-700 px-6 py-5 text-white">
            <div>
              <p className="text-xs uppercase tracking-widest text-white/70"><CmsText id="t56ee40">{"Booking"}</CmsText></p>
              <p className="font-display text-3xl font-bold tracking-wide"><CmsText>{booking.code}</CmsText></p>
            </div>
            <span className="rounded-full px-4 py-1.5 text-sm font-bold" style={{ background: meta.color }}>
              <CmsText>{meta.label}</CmsText>
            </span>
          </div>
          <div className="p-6">
            {booking.status === "cancelled" ? (
              <p className="rounded-2xl bg-red-50 p-4 text-red-700"><CmsText id="t1t0vsjo">{"This booking was cancelled. Please contact us if this is unexpected."}</CmsText></p>
            ) : (
              <ol className="grid gap-4 sm:grid-cols-4">
                {flow.map((s, i) => (
                  <li key={s.value} className="flex items-center gap-3 sm:flex-col sm:text-center">
                    <span
                      className={`grid h-10 w-10 shrink-0 place-items-center rounded-full text-sm font-bold ${i <= idx ? "text-white" : "bg-maroon-50 text-maroon-300"}`}
                      style={i <= idx ? { background: s.color } : undefined}
                    >
                      {i < idx ? "✓" : i + 1}
                    </span>
                    <span className={`text-sm font-semibold ${i <= idx ? "text-ink" : "text-ink/40"}`}><CmsText>{s.label}</CmsText></span>
                  </li>
                ))}
              </ol>
            )}
            {booking.adminNote && (
              <div className="mt-6 rounded-2xl bg-sun-50 p-4 ring-1 ring-sun-200">
                <p className="text-xs font-bold uppercase tracking-wider text-maroon-700"><CmsText id="t1jn1inz">{"Message from our team"}</CmsText></p>
                <p className="mt-1 text-ink/80"><CmsText>{booking.adminNote}</CmsText></p>
              </div>
            )}
            <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-2 lg:grid-cols-3">
              <div className="flex items-center gap-2"><CalendarDays className="h-4 w-4 text-maroon-700" /><dt className="sr-only"><CmsText id="tggjuyh">{"Date"}</CmsText></dt><dd><b>{eventTypeLabel(booking.eventType)}</b> · {new Date(`${booking.eventDate}T00:00:00`).toLocaleDateString("en-IN", { dateStyle: "medium" })}</dd></div>
              <div className="flex items-center gap-2"><MapPin className="h-4 w-4 text-maroon-700" /><dt className="sr-only"><CmsText id="tosf0rg">{"Venue"}</CmsText></dt><dd>{[booking.venue, booking.city].filter(Boolean).join(", ") || "Venue to be confirmed"}</dd></div>
              <div className="flex items-center gap-2"><Users className="h-4 w-4 text-maroon-700" /><dt className="sr-only"><CmsText id="tvpb928">{"Guests"}</CmsText></dt><dd>{booking.guests ?? "–"} <CmsText id="tc9a3r4">{"guests "}</CmsText>{booking.timeSlot ? `· ${booking.timeSlot}` : ""}</dd></div>
            </dl>
            <div className="mt-5 flex flex-wrap gap-2">
              {booking.services.map((s) => (
                <span key={s} className="rounded-full bg-maroon-50 px-3 py-1 text-xs font-semibold text-maroon-800">{coreServices.find((c) => c.slug === s)?.name ?? s}</span>
              ))}
              {booking.addons.map((a) => (
                <span key={a} className="rounded-full bg-sun-100 px-3 py-1 text-xs font-semibold text-maroon-800">{addons.find((x) => x.id === a)?.name ?? a}</span>
              ))}
            </div>
            {booking.estimate ? <p className="mt-5 text-sm text-ink/70"><CmsText id="t14af9us">{"Estimated budget: "}</CmsText><b className="text-ink">{inr(booking.estimate)}</b> <CmsText id="t1517hnl">{"(final quote shared by our team)"}</CmsText></p> : null}
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={waHref(`Hi! I'm checking on my booking ${booking.code}.`)} target="_blank" rel="noopener noreferrer" className="btn btn-wa btn-sm">
                <WhatsAppIcon className="h-4 w-4" /> <CmsText id="tila5ov">{"Ask on WhatsApp"}</CmsText></a>
              <a href={telHref} className="btn btn-ghost btn-sm"><CmsText id="tegkrm1">{"Call "}</CmsText><CmsText>{site.phoneDisplay}</CmsText></a>
              <Link href="/book" className="btn btn-sun btn-sm"><CmsText id="t6mplg2">{"New booking"}</CmsText></Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/** Reads ?code= from the URL on the client (static-export friendly). */
export function TrackFromUrl() {
  const sp = useSearchParams();
  return <TrackForm initialCode={sp.get("code") ?? ""} />;
}

export function TrackFromUrlSuspense() {
  return (
    <Suspense fallback={null}>
      <TrackFromUrl />
    </Suspense>
  );
}
