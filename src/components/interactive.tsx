"use client";
import { CmsText } from "@/lib/cms/context";
import { useSiteContent } from "@/lib/cms/context";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, useTransition } from "react";
import { CalendarCheck, Check, ChevronLeft, ChevronRight, Copy, Loader2, Quote, Search } from "lucide-react";
import { checkAvailability } from "@/lib/static-actions";
import { Stars } from "./decor";
import { eventTypes } from "@/lib/catalog";

/* ---------------- animated counter ---------------- */

export function CountUp({ value, suffix = "", duration = 1800 }: { value: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [v, setV] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (t: number) => {
          // A frame timestamp can precede the observer callback on some browsers.
          // Clamp both ends so animated business numbers never become negative.
          const p = Math.max(0, Math.min(1, (t - t0) / Math.max(1, duration)));
          setV(Math.round(value * (1 - Math.pow(1 - p, 3))));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        setV(0);
        raf = requestAnimationFrame(tick);
      },
      { rootMargin: "0px 0px 10% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, duration]);

  return (
    <span ref={ref}>
      {v.toLocaleString("en-IN")}
      <CmsText>{suffix}</CmsText>
    </span>
  );
}

/* ---------------- testimonials slider ---------------- */

export type SlideReview = { id: number; name: string; location: string | null; eventType: string | null; rating: number; message: string };

export function TestimonialSlider({ reviews }: { reviews: SlideReview[] }) {
  const [i, setI] = useState(0);
  const [per, setPer] = useState(1);
  const [paused, setPaused] = useState(false);
  const n = reviews.length;
  const max = Math.max(0, n - per);

  useEffect(() => {
    const update = () => setPer(window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    if (paused || max === 0) return;
    const t = window.setInterval(() => setI((v) => (v >= max ? 0 : v + 1)), 5500);
    return () => window.clearInterval(t);
  }, [paused, max]);

  const idx = Math.min(i, max);
  if (!n) return null;

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="overflow-hidden">
        <div className="flex transition-transform duration-700 ease-out" style={{ transform: `translateX(-${(idx * 100) / per}%)` }}>
          {reviews.map((r) => (
            <div key={r.id} className="w-full shrink-0 px-3 md:w-1/2 lg:w-1/3">
              <figure data-cms-card className="relative flex h-full flex-col rounded-3xl bg-white p-7 shadow-[0_18px_40px_-22px_rgba(94,22,27,0.45)] ring-1 ring-maroon-100">
                <Quote className="absolute right-6 top-6 h-10 w-10 text-sun-300" />
                <Stars rating={r.rating} />
                <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-ink/80">“<CmsText>{r.message}</CmsText>”</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-maroon-50 pt-5">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-maroon-700 font-display text-lg font-bold text-sun-300">
                    {r.name
                      .split(/[\s&]+/)
                      .filter(Boolean)
                      .slice(0, 2)
                      .map((w) => w[0])
                      .join("")}
                  </span>
                  <span>
                    <span className="block font-semibold text-ink"><CmsText>{r.name}</CmsText></span>
                    <span className="block text-xs text-ink/55">
                      {[r.eventType, r.location].filter(Boolean).join(" · ")}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </div>
          ))}
        </div>
      </div>
      {max > 0 && (
        <div className="mt-8 flex items-center justify-center gap-4">
          <button type="button" onClick={() => setI((v) => (v <= 0 ? max : v - 1))} className="grid h-11 w-11 place-items-center rounded-full bg-maroon-700 text-white shadow-[0_3px_0_#430f13] hover:bg-maroon-600" aria-label="Previous reviews">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="flex gap-1.5">
            {Array.from({ length: max + 1 }).map((_, d) => (
              <button key={d} type="button" onClick={() => setI(d)} aria-label={`Go to slide ${d + 1}`} className={`h-2.5 rounded-full transition-all ${d === idx ? "w-8 bg-maroon-700" : "w-2.5 bg-maroon-200"}`} />
            ))}
          </div>
          <button type="button" onClick={() => setI((v) => (v >= max ? 0 : v + 1))} className="grid h-11 w-11 place-items-center rounded-full bg-maroon-700 text-white shadow-[0_3px_0_#430f13] hover:bg-maroon-600" aria-label="Next reviews">
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </div>
  );
}

/* ---------------- today's date (client-only, hydration-safe) ---------------- */

const noopSubscribe = () => () => {};
const todayISTString = () => new Date(Date.now() + 330 * 60 * 1000).toISOString().slice(0, 10);

/** Today's date in India (yyyy-mm-dd). Read on the client only, so server and client HTML always match. */
export function useTodayIST() {
  return useSyncExternalStore(noopSubscribe, todayISTString, () => undefined);
}

/* ---------------- availability checker ---------------- */

type AvailState = { ok: true; status: "unconfirmed"; left: number; date: string } | { ok: false; error: string } | null;

export function AvailabilityChecker() {
  const { data: websiteContent } = useSiteContent();
  const eventTypes = websiteContent.catalog.eventTypes;

  const [type, setType] = useState("birthday");
  const [date, setDate] = useState("");
  const min = useTodayIST();
  const [res, setRes] = useState<AvailState>(null);
  const [pending, start] = useTransition();

  const onCheck = () => {
    if (!date) return;
    start(async () => {
      const r = await checkAvailability(date);
      setRes(r.ok ? { ok: true, status: r.status, left: r.left, date: r.date } : { ok: false, error: r.error });
    });
  };

  const pretty = (d: string) => new Date(`${d}T00:00:00`).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" });

  return (
    <div className="rounded-[2rem] bg-white p-4 shadow-[0_30px_60px_-25px_rgba(94,22,27,0.5)] ring-1 ring-maroon-100 sm:p-5">
      <div className="grid gap-3 md:grid-cols-[1.2fr_1fr_auto] md:items-end">
        <div>
          <label className="label" htmlFor="av-type"><CmsText id="t19ff9o5">{"What are you celebrating?"}</CmsText></label>
          <select id="av-type" className="field" value={type} onChange={(e) => setType(e.target.value)}>
            {eventTypes.map((t) => (
              <option key={t.value} value={t.value}>
                <CmsText>{t.label}</CmsText>
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="av-date"><CmsText id="t1yis9i9">{"Event date"}</CmsText></label>
          <input id="av-date" type="date" min={min} className="field" value={date} onChange={(e) => { setDate(e.target.value); setRes(null); }} />
        </div>
        <button type="button" onClick={onCheck} disabled={!date || pending} className="btn btn-maroon h-[52px]">
          {pending ? <Loader2 className="h-5 w-5 animate-spin" /> : <Search className="h-5 w-5" />} <CmsText id="t1qp7gs6">{"Check Availability"}</CmsText></button>
      </div>
      {res && (
        <div className="mt-4 animate-pop">
          {res.ok ? (
            <div
              className="flex flex-col gap-3 rounded-2xl bg-amber-50 p-4 text-amber-900 sm:flex-row sm:items-center sm:justify-between"
            >
              <p className="flex items-center gap-2 font-semibold">
                <Check className="h-5 w-5" />
                {`Request ${pretty(res.date)} — our team will confirm availability.`}
              </p>
              {(
                <Link href={`/book?type=${type}&date=${res.date}`} className="btn btn-maroon btn-sm">
                  <CalendarCheck className="h-4 w-4" /> <CmsText id="t1st3j74">{"Book this date"}</CmsText></Link>
              )}
            </div>
          ) : (
            <p className="rounded-2xl bg-red-50 p-4 text-sm font-medium text-red-700"><CmsText>{res.error}</CmsText></p>
          )}
        </div>
      )}
    </div>
  );
}

/* ---------------- copy button ---------------- */

export function CopyButton({ text, label = "Copy" }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1800);
        } catch {
          /* clipboard blocked */
        }
      }}
      className="btn btn-ghost btn-sm"
    >
      {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />} {copied ? "Copied!" : label}
    </button>
  );
}
