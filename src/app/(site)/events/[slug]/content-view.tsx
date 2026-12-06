"use client";
import { CmsText } from "@/lib/cms/context";
import { useSiteContent } from "@/lib/cms/context";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarCheck, CalendarDays, Check, ChevronRight, MapPin, Quote, Users } from "lucide-react";
import { CtaBanner, SectionHeading, Wave } from "@/components/decor";
import { categoryColors, EventCard } from "@/components/EventCard";
import { GalleryGrid } from "@/components/GalleryGrid";
import { Img } from "@/components/Img";
import { ServiceBadge, WhatsAppIcon } from "@/components/icons";
import { coreServices, eventTypes } from "@/lib/catalog";
import { seedEvents } from "@/lib/content";
import { waHref } from "@/lib/site";

const typeMap: Record<string, string> = {
  reception: "reception",
  "1st birthday": "first-birthday",
  birthday: "birthday",
  sangeet: "haldi-mehendi",
  haldi: "haldi-mehendi",
  mehendi: "haldi-mehendi",
  nikah: "nikah-walima",
  walima: "nikah-walima",
  wedding: "wedding",
  engagement: "engagement",
  anniversary: "anniversary",
  housewarming: "housewarming",
  gruhapravesam: "housewarming",
  "baby shower": "baby-shower",
  corporate: "corporate",
  "grand opening": "grand-opening",
  festival: "festival",
};

const toEventType = (t: string | null) => (t && typeMap[t.toLowerCase()]) || (t && eventTypes.find((e) => e.label.toLowerCase().includes(t.toLowerCase()))?.value) || "other";

export default function EventDetailPage({ slug }: { slug: string }) {
  const { data: websiteContent } = useSiteContent();
  const coreServices = websiteContent.catalog.coreServices;
  const seedEvents = websiteContent.content.seedEvents;
  const waHref = (text = "Hi! I would like to plan an event.") => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
  const site = websiteContent.site;

  const { data } = useSiteContent();
  const e = data.content.seedEvents.find(e => e.slug === slug);
  if (!e) notFound();

  const all = data.content.seedEvents;
  const more = [...all.filter((x) => x.slug !== e.slug && x.category === e.category), ...all.filter((x) => x.slug !== e.slug && x.category !== e.category)].slice(0, 3);
  const services = coreServices.filter((s) => e.services.includes(s.slug));
  const gallery = (e.gallery.length ? e.gallery : [e.coverImage]).map((src, i) => ({ src, title: `${e.title} — photo ${i + 1}`, category: e.category }));
  const date = e.eventDate ? new Date(`${e.eventDate}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }) : null;
  const planType = toEventType(e.eventType);

  return (
    <>
      <section className="relative overflow-hidden bg-maroon-900 text-white">
        <Img src={e.coverImage} alt={e.title} loading="eager" className="absolute inset-0 h-full w-full object-cover opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-t from-maroon-900 via-maroon-900/60 to-maroon-900/10" />
        <div className="container-x relative pb-20 pt-28 sm:pb-24 sm:pt-40">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-sm text-white/70">
            <Link href="/" className="hover:text-sun-300"><CmsText id="tn0mxf2">{"Home"}</CmsText></Link>
            <ChevronRight className="h-4 w-4" />
            <Link href="/events" className="hover:text-sun-300"><CmsText id="tbb8r1q">{"Our Events"}</CmsText></Link>
            <ChevronRight className="h-4 w-4" />
            <span className="line-clamp-1 text-white"><CmsText>{e.title}</CmsText></span>
          </nav>
          <span className="mt-6 inline-block rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-widest" style={{ background: categoryColors[e.category] ?? "#7A1E24" }}>
            <CmsText>{e.category}</CmsText>
            {e.eventType ? ` · ${e.eventType}` : ""}
          </span>
          <h1 className="mt-4 max-w-4xl font-display text-5xl font-bold uppercase leading-[0.95] sm:text-7xl"><CmsText>{e.title}</CmsText></h1>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-white/85">
            {e.location && (
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-sun-300" /> {e.venue ? `${e.venue}` : e.location}
              </span>
            )}
            {date && (
              <span className="flex items-center gap-1.5">
                <CalendarDays className="h-4 w-4 text-sun-300" /> <CmsText>{date}</CmsText>
              </span>
            )}
            {e.guests ? (
              <span className="flex items-center gap-1.5">
                <Users className="h-4 w-4 text-sun-300" /> <CmsText>{e.guests}</CmsText> <CmsText id="tc9a3r4">{"guests"}</CmsText></span>
            ) : null}
          </div>
        </div>
        <Wave />
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_340px]">
          <div className="space-y-12">
            <div data-reveal>
              <p className="font-script text-2xl text-maroon-700"><CmsText id="tj01h7l">{"The story"}</CmsText></p>
              <p className="mt-2 text-xl font-medium leading-relaxed text-ink"><CmsText>{e.summary}</CmsText></p>
              {e.description && <p className="mt-5 text-lg leading-relaxed text-ink/75"><CmsText>{e.description}</CmsText></p>}
            </div>

            {e.highlights.length > 0 && (
              <div data-reveal>
                <h2 className="font-display text-3xl font-bold uppercase text-ink"><CmsText id="t138mf6k">{"Highlights"}</CmsText></h2>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {e.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-3 rounded-2xl bg-white p-4 font-medium ring-1 ring-maroon-100">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sun text-maroon-800">
                        <Check className="h-4 w-4" strokeWidth={3} />
                      </span>
                      <CmsText>{h}</CmsText>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div data-reveal>
              <h2 className="font-display text-3xl font-bold uppercase text-ink"><CmsText id="t1l4mw9c">{"Photos"}</CmsText></h2>
              <div className="mt-6">
                <GalleryGrid items={gallery} showFilters={false} />
              </div>
            </div>

            {e.testimonial && (
              <figure data-cms-card className="relative overflow-hidden rounded-[2rem] bg-sunburst p-8 sm:p-10" data-reveal>
                <Quote className="absolute right-6 top-6 h-16 w-16 text-maroon-700/15" />
                <blockquote className="font-display text-2xl font-semibold leading-snug text-ink sm:text-3xl">“<CmsText>{e.testimonial}</CmsText>”</blockquote>
                {e.clientName && <figcaption className="mt-4 font-script text-xl text-maroon-700">— <CmsText>{e.clientName}</CmsText></figcaption>}
              </figure>
            )}
          </div>

          <aside className="space-y-5 lg:sticky lg:top-28 lg:h-fit">
            {services.length > 0 && (
              <div className="rounded-[2rem] bg-white p-6 shadow-lg ring-1 ring-maroon-100">
                <h3 className="font-display text-xl font-bold uppercase text-ink"><CmsText id="tg2zc6">{"Services used"}</CmsText></h3>
                <ul className="mt-4 space-y-2">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link href={`/services/${s.slug}`} className="flex items-center gap-3 rounded-2xl p-2 transition hover:bg-sun-50">
                        <ServiceBadge icon={s.icon} color={s.color} size="sm" />
                        <span className="text-sm font-semibold text-ink"><CmsText>{s.name}</CmsText></span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="rounded-[2rem] bg-maroon-700 p-6 text-white shadow-xl">
              <p className="font-script text-2xl text-sun-300"><CmsText id="twzuc1b">{"Love this look?"}</CmsText></p>
              <h3 className="font-display text-2xl font-bold uppercase"><CmsText id="tko8kpg">{"Plan a similar event"}</CmsText></h3>
              <p className="mt-2 text-sm text-white/75"><CmsText id="t17w699q">{"We'll recreate this style for your venue, colours and budget."}</CmsText></p>
              <div className="mt-5 grid gap-2">
                <Link href={`/book?type=${planType}&services=${e.services.join(",")}`} className="btn btn-sun">
                  <CalendarCheck className="h-5 w-5" /> <CmsText id="t1dd3cos">{"Book similar décor"}</CmsText></Link>
                <a href={waHref(`Hi! I loved the "${e.title}" décor on your website. Can you do something similar for my event?`)} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
                  <WhatsAppIcon className="h-5 w-5" /> <CmsText id="tila5ov">{"Ask on WhatsApp"}</CmsText></a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {more.length > 0 && (
        <section className="bg-white py-20">
          <div className="container-x">
            <SectionHeading pill="More Events" title="Keep" script="exploring" />
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {more.map((m, i) => (
                <EventCard key={m.slug} event={m} delayMs={i * 100} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBanner />
    </>
  );
}
