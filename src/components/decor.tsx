"use client";
import { CmsText } from "@/lib/cms/context";
import { useSiteContent } from "@/lib/cms/context";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { CalendarCheck, Check, ChevronRight, Phone, Star } from "lucide-react";
import { Img } from "./Img";
import { WhatsAppIcon } from "./icons";
import { site, telHref, waHref } from "@/lib/site";

/* ---------------- confetti streaks (like the card) ---------------- */

const CONFETTI: { t: string; l: string; r: number; c: string }[] = [
  { t: "9%", l: "4%", r: -35, c: "#E53935" },
  { t: "13%", l: "47%", r: 40, c: "#2B4FC9" },
  { t: "7%", l: "90%", r: -20, c: "#F28C28" },
  { t: "34%", l: "95%", r: 60, c: "#5DBB46" },
  { t: "50%", l: "2%", r: 25, c: "#8E44C9" },
  { t: "72%", l: "7%", r: -50, c: "#E5487D" },
  { t: "84%", l: "46%", r: 30, c: "#E53935" },
  { t: "66%", l: "91%", r: -30, c: "#2B4FC9" },
  { t: "25%", l: "24%", r: 70, c: "#5DBB46" },
  { t: "91%", l: "79%", r: 15, c: "#F28C28" },
  { t: "42%", l: "62%", r: -60, c: "#E5487D" },
  { t: "58%", l: "33%", r: 45, c: "#F28C28" },
];

export function Confetti({ className = "", count = 12 }: { className?: string; count?: number }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {CONFETTI.slice(0, count).map((p, i) => (
        <span
          key={i}
          className="absolute block h-[7px] w-8 rounded-full animate-float"
          style={{ top: p.t, left: p.l, background: p.c, transform: `rotate(${p.r}deg)`, animationDelay: `${i * 0.45}s`, "--r": `${p.r}deg` } as CSSProperties}
        />
      ))}
    </div>
  );
}

/* ---------------- brush stroke ---------------- */

export function BrushStroke({ className = "", color = "currentColor" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 600 160" preserveAspectRatio="none" className={className} aria-hidden>
      <path fill={color} d="M22 46 C 80 26, 190 18, 300 18 C 400 18, 500 14, 566 26 C 588 30, 598 44, 590 56 C 598 70, 586 84, 596 98 C 600 120, 584 134, 552 140 C 450 152, 320 150, 190 148 C 120 147, 64 146, 30 138 C 10 132, 2 118, 12 104 C 2 92, 10 80, 4 68 C 0 56, 8 50, 22 46 Z" />
      <path fill={color} opacity=".55" d="M40 30 C 120 18, 260 10, 340 12 L 338 19 C 250 19, 130 25, 42 36 Z" />
      <path fill={color} opacity=".55" d="M120 150 C 240 158, 400 156, 520 148 L 518 155 C 400 163, 240 163, 122 157 Z" />
      <path fill={color} opacity=".45" d="M558 18 L 594 10 L 592 17 L 560 25 Z" />
      <path fill={color} opacity=".45" d="M6 120 L 30 128 L 28 134 L 4 126 Z" />
    </svg>
  );
}

/* ---------------- small glyphs ---------------- */

export function HeartGlyph({ className = "h-4 w-4 text-maroon-700" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}

function Sparks({ flip = false }: { flip?: boolean }) {
  return (
    <svg viewBox="0 0 40 30" className={`h-6 w-8 shrink-0 ${flip ? "-scale-x-100" : ""}`} aria-hidden>
      <path d="M36 9 L26 3" stroke="#E53935" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M36 15 L23 15" stroke="#1c1714" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M36 21 L26 27" stroke="#E53935" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

export function Stars({ rating, className = "h-4 w-4" }: { rating: number; className?: string }) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} className={`${className} ${i <= Math.round(rating) ? "fill-sun-400 text-sun-500" : "fill-transparent text-ink/20"}`} />
      ))}
    </span>
  );
}

export function CheckItem({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <li className={`flex items-start gap-2 ${className}`}>
      <Check className="mt-0.5 h-5 w-5 shrink-0 text-maroon-700" strokeWidth={3.5} />
      <span><CmsText>{children}</CmsText></span>
    </li>
  );
}

/* ---------------- headings ---------------- */

export function SectionPill({ children, className = "", align = "center" }: { children: ReactNode; className?: string; align?: "center" | "left" }) {
  return (
    <div className={`flex items-center gap-2 ${align === "center" ? "justify-center" : "justify-start"} ${className}`}>
      <Sparks />
      <span className="rounded-full bg-maroon-700 px-6 py-2 font-display text-base font-semibold uppercase tracking-[0.12em] text-white shadow-[0_4px_0_#430f13] sm:text-lg">
        <CmsText>{children}</CmsText>
      </span>
      <Sparks flip />
    </div>
  );
}

export function SectionHeading({
  pill,
  title,
  script,
  subtitle,
  align = "center",
  light = false,
}: {
  pill?: string;
  title: ReactNode;
  script?: string;
  subtitle?: ReactNode;
  align?: "center" | "left";
  light?: boolean;
}) {
  return (
    <div data-reveal className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {pill && <SectionPill align={align}><CmsText>{pill}</CmsText></SectionPill>}
      <h2 className={`mt-5 font-display text-4xl font-bold uppercase leading-[1.05] sm:text-5xl ${light ? "text-white" : "text-ink"}`}>
        <CmsText>{title}</CmsText>{" "}
        {script && <span className={`font-script normal-case ${light ? "text-sun-300" : "text-maroon-700"}`}><CmsText>{script}</CmsText></span>}
      </h2>
      {subtitle && <p className={`mt-4 text-lg leading-relaxed ${light ? "text-white/80" : "text-ink/70"}`}><CmsText>{subtitle}</CmsText></p>}
    </div>
  );
}

/* ---------------- the big "Hi!" from the card ---------------- */

export function HiBadge({ className = "", size = "text-7xl", arrow = true }: { className?: string; size?: string; arrow?: boolean }) {
  return (
    <div className={`pointer-events-none relative inline-block select-none ${className}`} aria-hidden>
      <svg viewBox="0 0 70 34" className="absolute -top-7 left-1/2 h-8 w-16 -translate-x-1/2">
        <path d="M14 30 L6 12" stroke="#E53935" strokeWidth="5" strokeLinecap="round" />
        <path d="M35 26 L35 4" stroke="#1c1714" strokeWidth="5" strokeLinecap="round" />
        <path d="M56 30 L64 12" stroke="#E53935" strokeWidth="5" strokeLinecap="round" />
      </svg>
      <span className={`relative inline-block font-fun leading-none animate-wiggle ${size}`}>
        <span className="absolute inset-0 text-white" style={{ WebkitTextStroke: "0.24em #fff" }}>
          <CmsText id="tdz2by9">{"Hi!"}</CmsText></span>
        <span className="relative text-ink"><CmsText id="tdz2by9">{"Hi!"}</CmsText></span>
      </span>
      {arrow && (
        <svg viewBox="0 0 60 70" className="absolute -bottom-14 -left-5 hidden h-16 w-14 sm:block">
          <path d="M50 6 C 20 10, 6 30, 13 58" stroke="#1c1714" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M3 45 L 13 60 L 26 49" stroke="#1c1714" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </div>
  );
}

/* ---------------- yellow splash badge ---------------- */

export function SplashBadge({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative grid h-40 w-40 shrink-0 place-items-center ${className}`}>
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full drop-shadow-[0_10px_18px_rgba(0,0,0,0.3)] animate-spin-slow" aria-hidden>
        <path fill="#FFD21F" d="M100 6 C 120 30, 150 8, 162 34 C 188 38, 184 72, 198 90 C 186 112, 199 136, 176 152 C 172 180, 140 172, 122 194 C 100 182, 76 199, 60 180 C 30 180, 28 150, 8 134 C 18 112, 1 90, 15 70 C 13 40, 44 40, 56 16 C 74 22, 84 0, 100 6 Z" />
      </svg>
      <p className="relative -rotate-12 px-7 text-center font-script text-lg leading-tight text-maroon-800"><CmsText>{children}</CmsText></p>
    </div>
  );
}

/* ---------------- dividers ---------------- */

export function Wave({ className = "text-cream", flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      className={`pointer-events-none absolute inset-x-0 z-10 h-8 w-full sm:h-12 ${flip ? "top-0 rotate-180" : "-bottom-px"} ${className}`}
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      aria-hidden
    >
      <path fill="currentColor" d="M0 48 C 240 88, 480 8, 720 40 C 960 72, 1200 16, 1440 44 L1440 80 L0 80 Z" />
    </svg>
  );
}

export function MottoBand({ className = "" }: { className?: string }) {
  const { data: websiteContent } = useSiteContent();
  const site = websiteContent.site;

  return (
    <div className={`relative mx-auto max-w-3xl ${className}`}>
      <BrushStroke className="absolute inset-0 h-full w-full" color="#FFD21F" />
      <p className="relative flex flex-wrap items-center justify-center gap-x-3 gap-y-1 px-10 py-4 text-center font-script text-lg text-maroon-800 sm:text-2xl">
        <HeartGlyph className="h-5 w-5 text-maroon-700" />
        {site.motto.map((m, i) => (
          <span key={m} className="flex items-center gap-3">
            <CmsText>{m}</CmsText>
            {i < site.motto.length - 1 && <span className="h-1.5 w-1.5 rounded-full bg-maroon-700" />}
          </span>
        ))}
        <HeartGlyph className="h-5 w-5 text-maroon-700" />
      </p>
    </div>
  );
}

/* ---------------- inner-page hero ---------------- */

export function PageHero({
  title,
  script,
  subtitle,
  crumbs = [],
  children,
}: {
  title: string;
  script?: string;
  subtitle?: ReactNode;
  crumbs?: { href?: string; label: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-sunburst">
      <Confetti count={9} />
      <div className="container-x relative grid items-end gap-6 pt-10 lg:grid-cols-[1fr_auto] lg:pt-14">
        <div className="pb-16 lg:pb-24">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-sm font-medium text-maroon-800/80">
            <Link href="/" className="hover:text-maroon-700"><CmsText id="tn0mxf2">{"Home"}</CmsText></Link>
            {crumbs.map((c) => (
              <span key={c.label} className="flex items-center gap-1">
                <ChevronRight className="h-4 w-4" />
                {c.href ? <Link href={c.href} className="hover:text-maroon-700"><CmsText>{c.label}</CmsText></Link> : <span className="text-maroon-900"><CmsText>{c.label}</CmsText></span>}
              </span>
            ))}
          </nav>
          <h1 className="mt-4 font-display text-5xl font-bold uppercase leading-[0.95] text-ink sm:text-6xl lg:text-7xl">
            <CmsText>{title}</CmsText>
            {script && <span className="mt-1 block font-script text-4xl normal-case text-maroon-700 sm:text-5xl"><CmsText>{script}</CmsText></span>}
          </h1>
          {subtitle && <p className="mt-5 max-w-2xl text-lg text-ink/75"><CmsText>{subtitle}</CmsText></p>}
          <CmsText>{children}</CmsText>
        </div>
        <div className="relative hidden self-end lg:block">
          <HiBadge className="absolute -left-14 top-6 z-10" size="text-5xl" arrow={false} />
          <Img src="/images/home-team-cutout.webp" alt="The faces of The Dream Decors" className="relative h-[330px] w-auto" loading="eager" />
        </div>
      </div>
      <Wave />
    </section>
  );
}

/* ---------------- the card's bottom band ---------------- */

export function CallBand() {
  const { data: websiteContent } = useSiteContent();
  const site = websiteContent.site;
  const telHref = `tel:${site.phoneE164}`;

  return (
    <section className="relative overflow-hidden bg-maroon-700 text-white">
      <div className="bg-dots absolute inset-0 opacity-30" aria-hidden />
      <div className="container-x relative grid items-center gap-8 py-12 md:grid-cols-[auto_auto_1fr_auto] md:gap-10">
        <a href={telHref} className="group flex items-center gap-4" data-reveal="left">
          <span className="grid h-16 w-16 place-items-center rounded-full bg-wa ring-4 ring-white/90 transition group-hover:scale-110">
            <WhatsAppIcon className="h-9 w-9 text-white" />
          </span>
          <span>
            <span className="font-script text-3xl text-sun-300"><CmsText id="t1c92kyt">{"Call Now"}</CmsText></span>
            <span className="block font-display text-4xl font-bold tracking-wide sm:text-5xl"><CmsText>{site.phoneDisplay}</CmsText></span>
          </span>
        </a>
        <span className="hidden h-24 w-px bg-white/30 md:block" />
        <ul className="font-display text-3xl font-bold leading-tight sm:text-4xl" data-reveal>
          {site.signatureEntries.map((e) => (
            <li key={e}><CmsText>{e}</CmsText></li>
          ))}
        </ul>
        <div data-reveal="zoom" className="justify-self-center md:justify-self-end">
          <SplashBadge><CmsText>{site.custom}</CmsText></SplashBadge>
        </div>
      </div>
      <div className="relative pb-10">
        <MottoBand />
      </div>
    </section>
  );
}

/* ---------------- closing CTA with the two characters ---------------- */

export function CtaBanner({
  title = "Ready to turn your dream into decoration?",
  subtitle = "Tell us your date and idea — we'll design, decorate and deliver on time.",
}: {
  title?: string;
  subtitle?: string;
}) {
  const { data: websiteContent } = useSiteContent();
  const site = websiteContent.site;
  const telHref = `tel:${site.phoneE164}`;
  const waHref = (text = "Hi! I would like to plan an event.") => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

  return (
    <section className="relative overflow-hidden bg-sunburst">
      <Confetti />
      <div className="container-x relative grid items-end gap-6 pt-14 lg:grid-cols-[1fr_auto]">
        <div className="pb-14" data-reveal="left">
          <p className="font-script text-3xl text-maroon-700"><CmsText id="t1g3grhk">{"Let's celebrate!"}</CmsText></p>
          <h2 className="mt-2 max-w-2xl font-display text-4xl font-bold uppercase leading-[1.02] text-ink sm:text-6xl"><CmsText>{title}</CmsText></h2>
          <p className="mt-4 max-w-xl text-lg text-ink/75"><CmsText>{subtitle}</CmsText></p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/book" className="btn btn-maroon">
              <CalendarCheck className="h-5 w-5" /> <CmsText id="t1toq3bn">{"Book Your Event"}</CmsText></Link>
            <a href={waHref()} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
              <WhatsAppIcon className="h-5 w-5" /> <CmsText id="tersxy1">{"WhatsApp Us"}</CmsText></a>
            <a href={telHref} className="btn btn-ghost">
              <Phone className="h-5 w-5" /> <CmsText>{site.phoneDisplay}</CmsText>
            </a>
          </div>
        </div>
        <div className="relative mx-auto w-64 sm:w-80" data-reveal="right">
          <HiBadge className="absolute -left-10 top-0 z-10" size="text-5xl" arrow={false} />
          <Img src="/images/home-team-cutout.webp" alt="The Dream Decors team saying hi" className="relative w-full" />
        </div>
      </div>
    </section>
  );
}
