"use client";
import { CmsText } from "@/lib/cms/context";
import { useSiteContent } from "@/lib/cms/context";
import Link from "next/link";
import { ArrowRight, CalendarCheck } from "lucide-react";
import { CallBand, CheckItem, PageHero, SectionHeading } from "@/components/decor";
import { EventTypesSection, FaqList, GrandEntriesSection, ProcessSection, ThemesStrip } from "@/components/home/sections";
import { Img } from "@/components/Img";
import { Icon, ServiceBadge } from "@/components/icons";
import { addons, coreServices } from "@/lib/catalog";
import { faqs, serviceDetails } from "@/lib/content";
import { inr } from "@/lib/pricing";
import { delay } from "@/lib/ui";



export default function ServicesPage() {
  const { data: websiteContent } = useSiteContent();
  const addons = websiteContent.catalog.addons;
  const coreServices = websiteContent.catalog.coreServices;
  const faqs = websiteContent.content.faqs;
  const serviceDetails = websiteContent.content.serviceDetails;

  const extras = addons.filter((a) => a.group === "extra");
  return (
    <>
      <PageHero
        title="Our Services"
        script="Custom decorations for every occasion"
        subtitle="Eight signature decoration services, show-stopping grand entries and every add-on you need — planned, delivered and decorated by one passionate team."
        crumbs={[{ label: "Services" }]}
      >
        <div className="mt-6 flex flex-wrap gap-2">
          {coreServices.map((s) => (
            <a key={s.slug} href={`#${s.slug}`} className="inline-flex items-center gap-2 rounded-full bg-white/85 py-1.5 pl-1.5 pr-3 text-sm font-semibold text-ink shadow-sm hover:bg-white">
              <ServiceBadge icon={s.icon} color={s.color} size="sm" className="!h-7 !w-7 !ring-2 [&_svg]:!h-4 [&_svg]:!w-4" />
              <CmsText>{s.label}</CmsText>
            </a>
          ))}
        </div>
      </PageHero>

      <section className="py-16 sm:py-20">
        <div className="container-x space-y-20 sm:space-y-28">
          {coreServices.map((s, i) => {
            const d = serviceDetails[s.slug];
            const flip = i % 2 === 1;
            return (
              <article data-cms-card key={s.slug} id={s.slug} className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <div className={`relative ${flip ? "lg:order-2" : ""}`} data-reveal={flip ? "right" : "left"}>
                  <div className="absolute -inset-3 -rotate-2 rounded-[2.5rem] opacity-90" style={{ background: s.color }} aria-hidden />
                  <div className="relative overflow-hidden rounded-[2rem] shadow-2xl">
                    <Img src={s.image} alt={s.name} className="aspect-[4/3] w-full object-cover" />
                  </div>
                  <div className="absolute -bottom-6 right-6 flex gap-2">
                    {d.gallery.slice(1, 3).map((g) => (
                      <Img key={g} src={g} alt="" className="hidden h-24 w-24 rounded-2xl object-cover shadow-xl ring-4 ring-white sm:block" />
                    ))}
                  </div>
                </div>
                <div data-reveal style={delay(100)}>
                  <div className="flex items-center gap-4">
                    <ServiceBadge icon={s.icon} color={s.color} size="md" />
                    <span className="font-display text-sm font-bold uppercase tracking-widest text-ink/40"><CmsText id="t1eklb0k">{"Service "}</CmsText>{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h2 className="mt-4 font-display text-4xl font-bold uppercase text-ink sm:text-5xl"><CmsText>{s.name}</CmsText></h2>
                  <p className="mt-1 font-script text-2xl" style={{ color: s.color }}>
                    <CmsText>{d.tagline}</CmsText>
                  </p>
                  <p className="mt-4 leading-relaxed text-ink/75"><CmsText>{d.description[0]}</CmsText></p>
                  <ul className="mt-6 grid gap-2 text-sm font-medium text-ink/85 sm:grid-cols-2">
                    {d.includes.slice(0, 6).map((inc) => (
                      <CheckItem key={inc}><CmsText>{inc}</CmsText></CheckItem>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {d.idealFor.map((t) => (
                      <span key={t} className="rounded-full bg-maroon-50 px-3 py-1 text-xs font-semibold text-maroon-800">
                        <CmsText>{t}</CmsText>
                      </span>
                    ))}
                  </div>
                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <span className="mr-2 font-display text-2xl font-bold text-maroon-700"><CmsText id="t6s9hn9">{"From "}</CmsText>{inr(s.from)}</span>
                    <Link href={`/services/${s.slug}`} className="btn btn-ghost btn-sm">
                      <CmsText id="t1a2r61u">{"Full details "}</CmsText><ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link href={`/book?service=${s.slug}`} className="btn btn-maroon btn-sm">
                      <CalendarCheck className="h-4 w-4" /> <CmsText id="t1xhjfg0">{"Book now"}</CmsText></Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <GrandEntriesSection />

      <section className="bg-white py-24">
        <div className="container-x">
          <SectionHeading
            pill="Additional Services"
            title="Everything else,"
            script="handled for you"
            subtitle="Make your celebration complete — we coordinate lighting, sound, photography, cakes, gifts, entertainment and more."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {extras.map((a, i) => (
              <div key={a.id} data-reveal style={delay((i % 4) * 80)} className="group rounded-3xl bg-cream p-6 ring-1 ring-maroon-100 transition hover:-translate-y-1 hover:bg-sun-50 hover:shadow-xl">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-maroon-700 text-sun-300 transition group-hover:rotate-6">
                  <Icon name={a.icon} className="h-7 w-7" />
                </span>
                <h3 className="mt-4 font-display text-xl font-bold uppercase text-ink"><CmsText>{a.name}</CmsText></h3>
                <p className="mt-1 text-sm text-ink/65"><CmsText>{a.desc}</CmsText></p>
                <p className="mt-3 text-sm font-bold text-maroon-700">{a.price ? `from ${inr(a.price)}` : "Quoted on request"}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <EventTypesSection />
      <ThemesStrip />
      <ProcessSection />

      <section className="py-24">
        <div className="container-x max-w-4xl">
          <SectionHeading pill="Good to know" title="Service" script="FAQs" />
          <div className="mt-10" data-reveal>
            <FaqList items={faqs} />
          </div>
        </div>
      </section>

      <CallBand />
    </>
  );
}
