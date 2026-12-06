"use client";
import { CmsText } from "@/lib/cms/context";
import { useSiteContent } from "@/lib/cms/context";
import Link from "next/link";
import { Eye, Heart, Target } from "lucide-react";
import { BrushStroke, CtaBanner, HiBadge, PageHero, SectionHeading } from "@/components/decor";
import { StatsSection, WhyUsSection } from "@/components/home/sections";
import { Img } from "@/components/Img";
import { LogoMark } from "@/components/Logo";
import { cities } from "@/lib/catalog";
import { site } from "@/lib/site";
import { delay } from "@/lib/ui";



const journey = [
  { title: "It started with balloons", desc: "A love for colourful balloon décor at family birthdays — and the joy on every child's face." },
  { title: "Homes & birthdays", desc: "Word spread quickly. Room surprises, kids' themes and home parties across Kadapa followed." },
  { title: "Weddings & stages", desc: "We grew into full wedding, flower and stage décor — Haldi to reception, Nikah to Walima." },
  { title: "Grand entries", desc: "Fog, Pyro and Car entries joined our signature list for unforgettable arrivals." },
  { title: "Across the district", desc: "Today we decorate across YSR Kadapa district and travel to nearby cities for celebrations big and small." },
];

const values = [
  { icon: Target, title: "Our Mission", desc: "To make every celebration feel like a dream — with creative, affordable and on-time décor that families remember forever." },
  { icon: Eye, title: "Our Vision", desc: "To be the most loved event decoration brand in Rayalaseema, known for warmth, creativity and trust." },
  { icon: Heart, title: "Our Values", desc: "Honest pricing, respect for every culture and tradition, safety first, and treating every event like our own family function." },
];

/* crop helpers for the founders portrait (single cut-out image) */
const crops = {
  her: { width: "210%", left: "-3%", top: "-12%" },
  him: { width: "210%", left: "-105%", top: "-3%" },
};

export default function AboutPage() {
  const { data: websiteContent } = useSiteContent();
  const cities = websiteContent.catalog.cities;
  const site = websiteContent.site;

  return (
    <>
      <PageHero
        title="About Us"
        script="The faces behind the magic"
        subtitle={`${site.name} is a ${site.city}-based event management & decoration team. ${site.tagline} — that's how it began, and it's still what we love most.`}
        crumbs={[{ label: "About" }]}
      />

      <section className="py-20 sm:py-24">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <div className="relative" data-reveal="left">
            <div className="relative overflow-hidden rounded-[2.5rem] bg-sunburst px-6 pt-10 shadow-2xl ring-8 ring-white">
              <HiBadge className="absolute left-6 top-6 z-20" size="text-6xl" arrow={false} />
              <div className="absolute right-5 top-5 z-20 flex flex-col items-center">
                <LogoMark className="w-24" />
                <span className="font-brand text-xl text-ink"><CmsText>{site.name}</CmsText></span>
              </div>
              <Img src="/images/home-team-cutout.webp" alt="The founders of The Dream Decors" className="relative z-10 mx-auto mt-10 w-[85%]" />
            </div>
            <div className="absolute -bottom-6 -right-2 rotate-3 rounded-2xl bg-maroon-700 px-5 py-3 text-white shadow-xl sm:right-6">
              <p className="font-script text-xl text-sun-300"><CmsText id="t16j517i">{"Event Management"}</CmsText></p>
              <p className="text-xs font-semibold uppercase tracking-widest"><CmsText>{site.city}</CmsText> · <CmsText>{site.state}</CmsText></p>
            </div>
          </div>
          <div>
            <SectionHeading align="left" pill="Our Story" title="Two dreamers," script="one colourful idea" />
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink/75" data-reveal>
              <p>
                <CmsText id="t1fez64o">{"The two smiling faces on our visiting card aren't just mascots — they represent the heart of The Dream Decors. What began with balloon décor for family birthdays has grown into a full event management company serving weddings, birthdays, party plots, ceremonies, corporate events and festivals."}</CmsText></p>
              <p>
                <CmsText id="tzyj11p">{"One of us brings the eye for colour, fabric, flowers and themes. The other makes sure every balloon, light, fog machine and pyro fountain is set up perfectly — and on time. Together, with our professional team, we turn your ideas into décor that looks even better than the picture in your head."}</CmsText></p>
              <p className="font-script text-2xl text-maroon-700">“<CmsText>{site.promise}</CmsText>”</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="container-x">
          <SectionHeading pill="Meet the Team" title="Say hi to" script="the dream team" subtitle="The faces you see on our card lead every project personally — from first call to final balloon." />
          <div className="mx-auto mt-14 grid max-w-4xl gap-8 sm:grid-cols-2">
            {[
              { key: "her" as const, title: "The Creative Heart", role: "Design · Themes · Florals", desc: "Colour palettes, fabric draping, flower walls and theme ideas — she designs every setup to feel personal, elegant and photo-ready." },
              { key: "him" as const, title: "The Execution Expert", role: "Operations · Setup · Grand Entries", desc: "Logistics, team coordination, lighting and Fog/Pyro/Car entries — he makes sure everything is ready well before the guests arrive." },
            ].map((p, i) => (
              <div key={p.key} data-reveal style={delay(i * 150)} className="group overflow-hidden rounded-[2rem] bg-cream text-center ring-1 ring-maroon-100">
                <div className="relative mx-auto mt-8 h-52 w-52 overflow-hidden rounded-full bg-sunburst ring-8 ring-white shadow-xl">
                  <Img src="/images/home-team-cutout.webp" alt={p.title} className="absolute max-w-none transition duration-700 group-hover:scale-105" style={crops[p.key]} />
                </div>
                <div className="p-7">
                  <h3 className="font-display text-2xl font-bold uppercase text-ink"><CmsText>{p.title}</CmsText></h3>
                  <p className="font-script text-lg text-maroon-700"><CmsText>{p.role}</CmsText></p>
                  <p className="mt-3 text-sm leading-relaxed text-ink/70"><CmsText>{p.desc}</CmsText></p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-10 text-center text-ink/70" data-reveal>
            <CmsText id="t1w6221a">{"…plus a "}</CmsText><b className="text-ink"><CmsText id="talnugf">{"professional team"}</CmsText></b> <CmsText id="t12q51xw">{"of decorators, florists, balloon artists and effect operators."}</CmsText></p>
        </div>
      </section>

      <StatsSection />

      <section className="py-24">
        <div className="container-x grid gap-6 md:grid-cols-3">
          {values.map((v, i) => (
            <div key={v.title} data-reveal style={delay(i * 120)} className="relative overflow-hidden rounded-[2rem] bg-white p-8 shadow-[0_18px_40px_-24px_rgba(94,22,27,0.5)] ring-1 ring-maroon-100">
              <BrushStroke className="absolute -right-10 -top-6 h-24 w-48 opacity-15" color="#7A1E24" />
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-sun text-maroon-800">
                <v.icon className="h-7 w-7" />
              </span>
              <h3 className="mt-5 font-display text-2xl font-bold uppercase text-ink"><CmsText>{v.title}</CmsText></h3>
              <p className="mt-2 leading-relaxed text-ink/70"><CmsText>{v.desc}</CmsText></p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden bg-maroon-900 py-24 text-white">
        <div className="container-x">
          <SectionHeading light pill="Our Journey" title="From balloons to" script="grand celebrations" />
          <ol className="relative mx-auto mt-14 max-w-3xl space-y-8 border-l-4 border-dashed border-sun/40 pl-8">
            {journey.map((j, i) => (
              <li key={j.title} data-reveal style={delay(i * 100)} className="relative">
                <span className="absolute -left-[3.05rem] top-0 grid h-10 w-10 place-items-center rounded-full bg-sun font-display text-lg font-bold text-maroon-900 ring-4 ring-maroon-900">{i + 1}</span>
                <h3 className="font-display text-2xl font-bold uppercase"><CmsText>{j.title}</CmsText></h3>
                <p className="mt-1 text-white/75"><CmsText>{j.desc}</CmsText></p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <WhyUsSection />

      <section className="py-20">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2">
          <div data-reveal="left">
            <SectionHeading align="left" pill="Service Areas" title="Proudly from" script={site.city} subtitle="We decorate across YSR Kadapa district and travel to nearby cities for weddings and large events." />
            <div className="mt-6 flex flex-wrap gap-2">
              {cities
                .filter((c) => c !== "Other")
                .map((c) => (
                  <span key={c} className={`rounded-full px-3 py-1.5 text-sm font-semibold ${c === site.city ? "bg-maroon-700 text-white" : "bg-white text-maroon-800 ring-1 ring-maroon-100"}`}>
                    <CmsText>{c}</CmsText>
                  </span>
                ))}
            </div>
            <Link href="/contact" className="btn btn-maroon mt-8">
              <CmsText id="ts95lil">{"Get in touch"}</CmsText></Link>
          </div>
          <div className="overflow-hidden rounded-[2rem] shadow-xl ring-8 ring-white" data-reveal="right">
            <iframe title="Map of Kadapa" src={site.mapEmbed} className="h-80 w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
