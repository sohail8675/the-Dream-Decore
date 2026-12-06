import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarCheck, CalendarDays, Check, ChevronRight, MapPin, Quote, Users } from "lucide-react";
import { CtaBanner, SectionHeading, Wave } from "@/components/decor";
import { categoryColors, EventCard } from "@/components/EventCard";
import { GalleryGrid } from "@/components/GalleryGrid";
import { Img } from "@/components/Img";
import { ServiceBadge, WhatsAppIcon } from "@/components/icons";
import { coreServices, eventTypes } from "@/lib/catalog";
import { getPortfolioEvent, getPortfolioEvents } from "@/lib/queries";
import { seedEvents } from "@/lib/content";
import { waHref } from "@/lib/site";

type Params = Promise<{ slug: string }>;

/** Pre-build a static page for every sample event (GitHub Pages friendly). */
export function generateStaticParams() {
  return seedEvents.map((e) => ({ slug: e.slug }));
}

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

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const e = await getPortfolioEvent(slug);
  if (!e) return { title: "Event not found" };
  return { title: e.title, description: e.summary ?? undefined, openGraph: { images: [{ url: e.coverImage }] } };
}

export default async function EventDetailPage({ params }: { params: Params }) {
  const { slug } = await params;
  const e = await getPortfolioEvent(slug);
  if (!e) notFound();

  const all = await getPortfolioEvents();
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
            <Link href="/" className="hover:text-sun-300">Home</Link>
            <ChevronRight className="h-4 w-4" />
            <Link href="/events" className="hover:text-sun-300">Our Events</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="line-clamp-1 text-white">{e.title}</span>
          </nav>
          <span className="mt-6 inline-block rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-widest" style={{ background: categoryColors[e.category] ?? "#7A1E24" }}>
            {e.category}
            {e.eventType ? ` · ${e.eventType}` : ""}
          </span>
          <h1 className="mt-4 max-w-4xl font-display text-5xl font-bold uppercase leading-[0.95] sm:text-7xl">{e.title}</h1>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-white/85">
            {e.location && (
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-sun-300" /> {e.venue ? `${e.venue}` : e.location}
              </span>
            )}
            {date && (
              <span className="flex items-center gap-1.5">
                <CalendarDays className="h-4 w-4 text-sun-300" /> {date}
              </span>
            )}
            {e.guests ? (
              <span className="flex items-center gap-1.5">
                <Users className="h-4 w-4 text-sun-300" /> {e.guests} guests
              </span>
            ) : null}
          </div>
        </div>
        <Wave />
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_340px]">
          <div className="space-y-12">
            <div data-reveal>
              <p className="font-script text-2xl text-maroon-700">The story</p>
              <p className="mt-2 text-xl font-medium leading-relaxed text-ink">{e.summary}</p>
              {e.description && <p className="mt-5 text-lg leading-relaxed text-ink/75">{e.description}</p>}
            </div>

            {e.highlights.length > 0 && (
              <div data-reveal>
                <h2 className="font-display text-3xl font-bold uppercase text-ink">Highlights</h2>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {e.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-3 rounded-2xl bg-white p-4 font-medium ring-1 ring-maroon-100">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sun text-maroon-800">
                        <Check className="h-4 w-4" strokeWidth={3} />
                      </span>
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div data-reveal>
              <h2 className="font-display text-3xl font-bold uppercase text-ink">Photos</h2>
              <div className="mt-6">
                <GalleryGrid items={gallery} showFilters={false} />
              </div>
            </div>

            {e.testimonial && (
              <figure className="relative overflow-hidden rounded-[2rem] bg-sunburst p-8 sm:p-10" data-reveal>
                <Quote className="absolute right-6 top-6 h-16 w-16 text-maroon-700/15" />
                <blockquote className="font-display text-2xl font-semibold leading-snug text-ink sm:text-3xl">“{e.testimonial}”</blockquote>
                {e.clientName && <figcaption className="mt-4 font-script text-xl text-maroon-700">— {e.clientName}</figcaption>}
              </figure>
            )}
          </div>

          <aside className="space-y-5 lg:sticky lg:top-28 lg:h-fit">
            {services.length > 0 && (
              <div className="rounded-[2rem] bg-white p-6 shadow-lg ring-1 ring-maroon-100">
                <h3 className="font-display text-xl font-bold uppercase text-ink">Services used</h3>
                <ul className="mt-4 space-y-2">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link href={`/services/${s.slug}`} className="flex items-center gap-3 rounded-2xl p-2 transition hover:bg-sun-50">
                        <ServiceBadge icon={s.icon} color={s.color} size="sm" />
                        <span className="text-sm font-semibold text-ink">{s.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="rounded-[2rem] bg-maroon-700 p-6 text-white shadow-xl">
              <p className="font-script text-2xl text-sun-300">Love this look?</p>
              <h3 className="font-display text-2xl font-bold uppercase">Plan a similar event</h3>
              <p className="mt-2 text-sm text-white/75">We&apos;ll recreate this style for your venue, colours and budget.</p>
              <div className="mt-5 grid gap-2">
                <Link href={`/book?type=${planType}&services=${e.services.join(",")}`} className="btn btn-sun">
                  <CalendarCheck className="h-5 w-5" /> Book similar décor
                </Link>
                <a href={waHref(`Hi! I loved the "${e.title}" décor on your website. Can you do something similar for my event?`)} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
                  <WhatsAppIcon className="h-5 w-5" /> Ask on WhatsApp
                </a>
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
