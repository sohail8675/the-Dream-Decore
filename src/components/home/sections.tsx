"use client";
import { CmsText } from "@/lib/cms/context";
import { useSiteContent } from "@/lib/cms/context";
import Link from "next/link";
import { ArrowRight, Check, Plus } from "lucide-react";
import { CallbackForm } from "@/components/forms";
import { Confetti, SectionHeading } from "@/components/decor";
import { EventCard, type EventCardData } from "@/components/EventCard";
import { Img } from "@/components/Img";
import { Icon, InstagramIcon, ServiceBadge } from "@/components/icons";
import { CountUp, TestimonialSlider, type SlideReview } from "@/components/interactive";
import { PackageCard } from "@/components/PackageCard";
import { coreServices, themes } from "@/lib/catalog";
import { eventCategories, faqs, grandEntries, moreEntries, packageGroups, processSteps, stats, whyUs } from "@/lib/content";
import { px } from "@/lib/img";
import { inr } from "@/lib/pricing";
import { site } from "@/lib/site";
import { delay } from "@/lib/ui";

/* ---------------- ticker ---------------- */

export function Ticker() {
  const { data: websiteContent } = useSiteContent();
  const coreServices = websiteContent.catalog.coreServices;
  const site = websiteContent.site;

  const items = [...coreServices.map((s) => s.name), ...site.signatureEntries, site.custom];
  return (
    <div className="relative -mx-[5%] -rotate-1 overflow-hidden border-y-4 border-maroon-900 bg-maroon-700 py-3 text-white shadow-lg">
      <div className="flex w-max animate-marquee gap-8 whitespace-nowrap font-display text-lg font-semibold uppercase tracking-wider">
        {[...items, ...items].map((t, i) => (
          <span key={i} className="flex items-center gap-8">
            <CmsText>{t}</CmsText>
            <span className="text-sun-300">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------------- our services ---------------- */

/* ---------------- photo strip (from the card) ---------------- */

export function WorkStrip() {
  const { data: websiteContent } = useSiteContent();
  const strip = websiteContent.work;
  return (
    <section className="relative overflow-hidden bg-sun py-20 sm:py-28">
      <Confetti count={7} />
      <div className="container-x relative">
        <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left" data-reveal>
          <h2 className="font-display text-4xl font-bold uppercase text-ink sm:text-6xl">
            <CmsText id="tywhq7m">{"A peek at our "}</CmsText><span className="font-script normal-case text-maroon-700"><CmsText id="tpexppc">{"work"}</CmsText></span>
          </h2>
          <Link href="/gallery" className="btn btn-maroon btn-sm">
            <CmsText id="tuh6ie3">{"View full gallery "}</CmsText><ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-10 min-[480px]:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-12">
          {strip.map((s, i) => (
            <Link key={s.label} href={`/gallery?cat=${s.cat}`} data-reveal style={delay(i * 80)} className="group flex flex-col items-center">
              <div className="w-full rounded-[2rem] bg-gradient-to-br from-[#f7d774] via-[#c9962b] to-[#f3d27a] p-[5px] shadow-xl transition duration-300 group-hover:-rotate-2 group-hover:scale-105">
                <div className="aspect-[4/3] overflow-hidden rounded-[1.65rem]">
                  <Img src={s.src} alt={`${s.label} decoration by The Dream Decors`} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                </div>
              </div>
              <span className="relative -mt-4 rounded-full bg-maroon-700 px-7 py-2 font-script text-2xl text-white shadow-[0_3px_0_#430f13]"><CmsText>{s.label}</CmsText></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- grand entries ---------------- */

export function GrandEntriesSection() {
  const { data: websiteContent } = useSiteContent();
  const grandEntries = websiteContent.content.grandEntries.map(g => ({ ...g, from: websiteContent.catalog.addons.find(a => a.id === g.id)?.price ?? g.from }));
  const moreEntries = websiteContent.content.moreEntries;

  return (
    <section id="grand-entries" className="relative scroll-mt-24 overflow-hidden bg-maroon-900 py-24 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(255,210,31,0.18),transparent_45%),radial-gradient(circle_at_85%_75%,rgba(229,72,125,0.2),transparent_40%)]" aria-hidden />
      <div className="container-x relative">
        <SectionHeading
          light
          pill="Grand Entries"
          title="Make an entry they'll"
          script="never forget"
          subtitle="Fog Entry, Pyro Entry and Car Entry — our signature showstoppers, handled safely by trained operators."
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {grandEntries.map((g, i) => (
            <article data-cms-card key={g.id} data-reveal style={delay(i * 120)} className="group flex flex-col overflow-hidden rounded-[2rem] bg-white/5 ring-1 ring-white/10 backdrop-blur">
              <div className="relative h-72 overflow-hidden">
                <Img src={g.image} alt={`${g.name} by The Dream Decors`} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-maroon-900 via-maroon-900/25 to-transparent" />
                <span className="absolute left-5 top-5 rounded-full bg-sun px-3 py-1 text-xs font-bold uppercase text-maroon-900"><CmsText id="t6s9hn9">{"From "}</CmsText>{inr(g.from)}</span>
                <div className="absolute bottom-4 left-5 right-5">
                  <p className="font-script text-2xl text-sun-300"><CmsText>{g.tagline}</CmsText></p>
                  <h3 className="font-display text-4xl font-bold uppercase"><CmsText>{g.name}</CmsText></h3>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-white/75"><CmsText>{g.desc}</CmsText></p>
                <ul className="mt-4 flex-1 space-y-2 text-sm">
                  {g.features.map((f) => (
                    <li key={f} className="flex gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-sun-300" strokeWidth={3} /> <CmsText>{f}</CmsText>
                    </li>
                  ))}
                </ul>
                <Link href={`/book?addons=${g.id}`} className="btn btn-sun btn-sm mt-6 self-start">
                  <CmsText id="t1e3vb05">{"Add to my event "}</CmsText><ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap justify-center gap-3" data-reveal>
          {moreEntries.map((m) => (
            <span key={m.name} className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold ring-1 ring-white/15">
              <Icon name={m.icon} className="h-4 w-4 text-sun-300" /> <CmsText>{m.name}</CmsText>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- stats ---------------- */

export function StatsSection() {
  const { data: websiteContent } = useSiteContent();
  const stats = websiteContent.content.stats;

  return (
    <section className="relative bg-maroon-700 py-14 text-white">
      <div className="bg-dots absolute inset-0 opacity-25" aria-hidden />
      <div className="container-x relative grid grid-cols-2 gap-8 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div key={s.label} data-reveal style={delay(i * 100)} className="text-center">
            <p className="font-display text-5xl font-bold text-sun-300 sm:text-6xl">
              <CountUp value={s.value} suffix={s.suffix} />
            </p>
            <p className="mt-2 text-sm font-semibold uppercase tracking-widest text-white/80"><CmsText>{s.label}</CmsText></p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- every type of event ---------------- */

export function EventTypesSection() {
  const { data: websiteContent } = useSiteContent();
  const eventCategories = websiteContent.content.eventCategories;

  return (
    <section className="py-24">
      <div className="container-x">
        <SectionHeading
          pill="Events We Cover"
          title="Every celebration,"
          script="beautifully covered"
          subtitle="Weddings, birthday parties, grand entries, indoor & outdoor events, corporate functions and every tradition in between."
        />
        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {eventCategories.map((c, i) => (
            <Link
              key={c.name}
              href={`/book?type=${c.type}`}
              data-reveal
              style={delay((i % 6) * 70)}
              className="group relative overflow-hidden rounded-3xl shadow-[0_14px_30px_-18px_rgba(0,0,0,0.5)]"
            >
              <div className="aspect-[3/4]">
                <Img src={c.image} alt={c.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-maroon-900/95 via-maroon-900/30 to-transparent" />
              <span className="absolute left-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-sun text-maroon-800 shadow-md transition group-hover:rotate-12">
                <Icon name={c.icon} className="h-5 w-5" />
              </span>
              <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                <h3 className="font-display text-lg font-bold uppercase leading-tight"><CmsText>{c.name}</CmsText></h3>
                <p className="mt-1 max-h-0 overflow-hidden text-xs text-white/80 transition-all duration-500 group-hover:max-h-20"><CmsText>{c.desc}</CmsText></p>
                <span className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-sun-300">
                  <CmsText id="t1ffb0hq">{"Plan this "}</CmsText><ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- why choose us ---------------- */

export function WhyUsSection() {
  const { data: websiteContent } = useSiteContent();
  const whyUs = websiteContent.content.whyUs;

  return (
    <section className="relative overflow-hidden bg-white py-24">
      <div className="container-x grid items-center gap-16 lg:grid-cols-2">
        <div className="relative pb-8" data-reveal="left">
          <div className="grid grid-cols-2 gap-4">
            <Img src="/images/fog-entry.jpg" alt="Fog and cold-pyro couple entry" className="col-span-2 h-64 w-full rounded-3xl object-cover shadow-xl sm:h-80" />
            <Img src="/images/jungle-birthday.jpg" alt="Jungle theme birthday" className="h-44 w-full rounded-3xl object-cover shadow-xl sm:h-56" />
            <Img src="/images/nikah-stage.jpg" alt="Nikah stage decoration" className="h-44 w-full rounded-3xl object-cover shadow-xl sm:h-56" />
          </div>
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 rounded-2xl bg-sun px-6 py-3 text-center shadow-xl ring-4 ring-white">
            <p className="font-display text-3xl font-bold text-maroon-800">100%</p>
            <p className="text-[11px] font-bold uppercase tracking-wider text-maroon-800"><CmsText id="t1blpm44">{"On-time setups"}</CmsText></p>
          </div>
        </div>
        <div>
          <SectionHeading
            align="left"
            pill="Why Choose Us"
            title="Décor that feels"
            script="like a dream"
            subtitle="Creative Designs · Professional Team · On-Time Service · Affordable Packages — the four promises printed on our card, and a few more we live by."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {whyUs.map((w, i) => (
              <div key={w.title} data-reveal style={delay((i % 2) * 100)} className="flex gap-4 rounded-2xl bg-cream p-4 ring-1 ring-maroon-100">
                <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl ${w.fromCard ? "bg-maroon-700 text-sun-300" : "bg-sun text-maroon-800"}`}>
                  <Icon name={w.icon} className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-semibold text-ink"><CmsText>{w.title}</CmsText></h3>
                  <p className="mt-1 text-sm text-ink/65"><CmsText>{w.desc}</CmsText></p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- portfolio preview ---------------- */

export function PortfolioPreview({ events: initialEvents }: { events: EventCardData[] }) {
  const { data } = useSiteContent();
  const events = data.content.seedEvents.filter(e => e.featured);
  void initialEvents;
  return (
    <section className="py-24">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading align="left" pill="Events We've Organised" title="Real celebrations," script="real memories" subtitle="A few of the weddings, birthdays, entries and celebrations we've decorated recently." />
          <Link href="/events" className="btn btn-maroon shrink-0" data-reveal>
            <CmsText id="tx0ua6g">{"View all events "}</CmsText><ArrowRight className="h-5 w-5" />
          </Link>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.slice(0, 6).map((e, i) => (
            <EventCard key={e.slug} event={e} delayMs={(i % 3) * 100} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- process ---------------- */

export function ProcessSection() {
  const { data: websiteContent } = useSiteContent();
  const processSteps = websiteContent.content.processSteps;

  return (
    <section className="relative bg-white py-24">
      <div className="container-x">
        <SectionHeading pill="How It Works" title="From hello to" script="happily ever after" subtitle="Booking your décor is as easy as saying Hi!" />
        <ol className="relative mt-16 grid gap-10 md:grid-cols-5 md:gap-6">
          <span className="absolute left-[10%] right-[10%] top-8 hidden border-t-4 border-dashed border-maroon-200 md:block" aria-hidden />
          {processSteps.map((p, i) => (
            <li key={p.title} data-reveal style={delay(i * 120)} className="relative flex flex-col items-center text-center">
              <span className="relative z-10 grid h-16 w-16 place-items-center rounded-full bg-sun font-display text-2xl font-bold text-maroon-800 shadow-lg ring-8 ring-white">{i + 1}</span>
              <h3 className="mt-5 font-display text-xl font-bold uppercase text-ink"><CmsText>{p.title}</CmsText></h3>
              <p className="mt-2 max-w-[220px] text-sm text-ink/65"><CmsText>{p.desc}</CmsText></p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------- packages preview ---------------- */

export function PackagesPreview() {
  const { data: websiteContent } = useSiteContent();
  const packageGroups = websiteContent.content.packageGroups;

  const picks = [...packageGroups].sort((a,b) => ["birthday", "entries", "wedding", "special"].indexOf(a.id) - ["birthday", "entries", "wedding", "special"].indexOf(b.id)).filter(g => g.packages.length).slice(0, 3).map(group => ({ group, pkg: group.packages[1] ?? group.packages[0] }));
  return (
    <section className="relative overflow-hidden bg-cream py-24">
      <div className="bg-dots absolute inset-0 opacity-60" aria-hidden />
      <div className="container-x relative">
        <SectionHeading pill="Affordable Packages" title="Packages for" script="every budget" subtitle="Transparent starting prices. Every package can be customised to your venue, theme and guest count." />
        <div className="mt-16 grid items-stretch gap-8 lg:grid-cols-3">
          {picks.map(({ group, pkg }, i) => (
            <PackageCard key={pkg.slug} pkg={pkg} color={group.color} icon={group.icon} delayMs={i * 120} />
          ))}
        </div>
        <div className="mt-12 flex flex-wrap justify-center gap-3" data-reveal>
          <Link href="/packages" className="btn btn-maroon">
            <CmsText id="tl8cgwo">{"Compare all packages"}</CmsText></Link>
          <Link href="/packages#estimator" className="btn btn-ghost">
            <CmsText id="tuny6js">{"Try the budget estimator"}</CmsText></Link>
        </div>
      </div>
    </section>
  );
}

/* ---------------- themes ---------------- */

export function ThemesStrip() {
  const { data: websiteContent } = useSiteContent();
  const themes = websiteContent.catalog.themes;

  return (
    <section className="py-24">
      <div className="container-x">
        <SectionHeading pill="Trending Themes" title="Pick a theme," script="we'll do the magic" subtitle="Popular looks our clients love — every one can be customised in your colours." />
      </div>
      <div className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-6 sm:px-8 lg:px-[max(2rem,calc((100vw_-_80rem)/2_+_2rem))]">
        {themes.map((t, i) => (
          <Link
            key={t.name}
            href={`/book?theme=${encodeURIComponent(t.name)}`}
            data-reveal
            style={delay(Math.min(i, 4) * 90)}
            className="group relative w-64 shrink-0 snap-start overflow-hidden rounded-[2rem] shadow-xl sm:w-72"
          >
            <div className="aspect-[3/4]">
              <Img src={t.image} alt={`${t.name} theme`} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white">
              <p className="text-xs font-semibold uppercase tracking-widest text-sun-300"><CmsText>{t.best}</CmsText></p>
              <h3 className="mt-1 font-display text-2xl font-bold uppercase"><CmsText>{t.name}</CmsText></h3>
              <p className="text-sm text-white/75"><CmsText>{t.tone}</CmsText></p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* ---------------- testimonials ---------------- */

export function TestimonialsSection({ reviews: originalReviews, average: originalAverage, total: originalTotal }: { reviews: SlideReview[]; average: number; total: number }) {
  const { data } = useSiteContent();
  const reviews = data.content.seedReviews.filter(r => r.approved).map((r,i) => ({ ...r, id: i+1 }));
  const total = reviews.length;
  const average = total ? reviews.reduce((sum,r) => sum+r.rating,0)/total : 0;
  void originalReviews; void originalAverage; void originalTotal;
  return (
    <section className="relative overflow-hidden bg-sunburst py-24">
      <Confetti count={8} />
      <div className="container-x relative">
        <SectionHeading pill="Happy Clients" title="Smiles we've" script="decorated" subtitle={`Rated ${average.toFixed(1)} out of 5 from ${total} verified reviews.`} />
        <div className="mt-12">
          <TestimonialSlider reviews={reviews} />
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href="/reviews" className="btn btn-maroon">
            <CmsText id="t1elrx7j">{"Read all reviews"}</CmsText></Link>
          <Link href="/reviews#write" className="btn btn-ghost">
            <CmsText id="t1vv1l6x">{"Write a review"}</CmsText></Link>
        </div>
      </div>
    </section>
  );
}

/* ---------------- instagram ---------------- */

const insta = [px(14457430, 500), "/images/fog-entry.jpg", px(33508474, 500), "/images/jungle-birthday.jpg", px(30722358, 500), "/images/party-plot.jpg"];

export function InstagramSection() {
  const { data: websiteContent } = useSiteContent();
  const site = websiteContent.site;

  return (
    <section className="py-24">
      <div className="container-x grid items-center gap-10 lg:grid-cols-[360px_1fr]">
        <div className="card relative overflow-hidden p-8 text-center" data-reveal="left">
          <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-fuchsia-500 via-orange-400 to-yellow-400" />
          <div className="mx-auto w-48 rounded-2xl bg-white p-3 shadow-inner ring-4 ring-sun">
            <Img src="/images/instagram-qr.svg" alt="Scan to open Instagram: dream_decors_kadapa" className="w-full" />
          </div>
          <p className="mt-5 flex items-center justify-center gap-2 font-display text-xl font-bold uppercase tracking-wide text-ink">
            <InstagramIcon className="h-5 w-5 text-fuchsia-600" /> <CmsText>{site.instagramHandle}</CmsText>
          </p>
          <p className="mt-2 text-sm text-ink/65"><CmsText id="tsjsr9j">{"Scan the QR from our card to follow our latest setups, reels & offers."}</CmsText></p>
          <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn btn-maroon mt-6">
            <CmsText id="tslxud1">{"Follow on Instagram"}</CmsText></a>
        </div>
        <div className="grid grid-cols-3 gap-3 sm:gap-4">
          {insta.map((src, i) => (
            <a key={src} href={site.instagramUrl} target="_blank" rel="noopener noreferrer" data-reveal="zoom" style={delay(i * 70)} className="group relative aspect-square overflow-hidden rounded-2xl">
              <Img src={src} alt="The Dream Decors on Instagram" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
              <span className="absolute inset-0 grid place-items-center bg-maroon-900/0 text-white opacity-0 transition group-hover:bg-maroon-900/50 group-hover:opacity-100">
                <InstagramIcon className="h-8 w-8" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="space-y-3">
      {items.map((f) => (
        <details key={f.q} className="group rounded-2xl bg-white p-5 shadow-sm ring-1 ring-maroon-100 open:ring-2 open:ring-maroon-300">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink [&::-webkit-details-marker]:hidden">
            <CmsText>{f.q}</CmsText>
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sun text-maroon-800 transition group-open:rotate-45">
              <Plus className="h-4 w-4" />
            </span>
          </summary>
          <p className="mt-3 text-sm leading-relaxed text-ink/70"><CmsText>{f.a}</CmsText></p>
        </details>
      ))}
    </div>
  );
}

export function FaqSection() {
  const { data: websiteContent } = useSiteContent();
  const faqs = websiteContent.content.faqs;

  return (
    <section className="bg-white py-24">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_380px]">
        <div>
          <SectionHeading align="left" pill="FAQs" title="Questions?" script="We've got answers" />
          <div className="mt-10" data-reveal>
            <FaqList items={faqs} />
          </div>
        </div>
        <aside className="h-fit rounded-[2rem] bg-maroon-700 p-7 text-white lg:sticky lg:top-28" data-reveal="right">
          <p className="font-script text-3xl text-sun-300"><CmsText id="t1eywww2">{"Still unsure?"}</CmsText></p>
          <h3 className="mt-1 font-display text-2xl font-bold uppercase"><CmsText id="t19p4535">{"Get a free callback"}</CmsText></h3>
          <p className="mb-5 mt-2 text-sm text-white/75"><CmsText id="tbi75e5">{"Leave your number — we'll call you to discuss ideas, dates and budget. No obligation."}</CmsText></p>
          <CallbackForm compact />
        </aside>
      </div>
    </section>
  );
}
