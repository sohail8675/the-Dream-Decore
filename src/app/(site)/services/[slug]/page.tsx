import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CalendarCheck, Check, ChevronRight, Phone } from "lucide-react";
import { CallBand, CheckItem, SectionHeading, Wave } from "@/components/decor";
import { GalleryGrid } from "@/components/GalleryGrid";
import { FaqList } from "@/components/home/sections";
import { Img } from "@/components/Img";
import { Icon, ServiceBadge, WhatsAppIcon } from "@/components/icons";
import { addons, coreServices } from "@/lib/catalog";
import { serviceDetails } from "@/lib/content";
import { inr } from "@/lib/pricing";
import { site, telHref, waHref } from "@/lib/site";
import { delay } from "@/lib/ui";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return coreServices.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const s = coreServices.find((c) => c.slug === slug);
  if (!s) return { title: "Service not found" };
  return { title: `${s.name} in Kadapa`, description: `${s.short} Starting from ${inr(s.from)}. Call ${site.phoneDisplay}.` };
}

export default async function ServiceDetailPage({ params }: { params: Params }) {
  const { slug } = await params;
  const s = coreServices.find((c) => c.slug === slug);
  const d = serviceDetails[slug];
  if (!s || !d) notFound();

  const others = coreServices.filter((c) => c.slug !== s.slug);
  const entryAddons = addons.filter((a) => a.group === "entry").slice(0, 4);

  return (
    <>
      <section className="relative overflow-hidden bg-maroon-900 text-white">
        <Img src={s.image} alt={s.name} loading="eager" className="absolute inset-0 h-full w-full object-cover opacity-45" />
        <div className="absolute inset-0 bg-gradient-to-r from-maroon-900 via-maroon-900/85 to-maroon-900/20" />
        <div className="container-x relative py-16 sm:py-24">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-sm text-white/70">
            <Link href="/" className="hover:text-sun-300">Home</Link>
            <ChevronRight className="h-4 w-4" />
            <Link href="/services" className="hover:text-sun-300">Services</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-white">{s.name}</span>
          </nav>
          <div className="mt-8 max-w-2xl" data-reveal="left">
            <ServiceBadge icon={s.icon} color={s.color} size="lg" />
            <h1 className="mt-6 font-display text-5xl font-bold uppercase leading-[0.95] sm:text-7xl">{s.name}</h1>
            <p className="mt-2 font-script text-3xl text-sun-300">{d.tagline}</p>
            <p className="mt-4 text-lg text-white/80">{s.short}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={`/book?service=${s.slug}`} className="btn btn-sun">
                <CalendarCheck className="h-5 w-5" /> Book this service
              </Link>
              <a href={waHref(`Hi! I'd like a quote for ${s.name}.`)} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
                <WhatsAppIcon className="h-5 w-5" /> WhatsApp quote
              </a>
              <a href={telHref} className="btn btn-ghost">
                <Phone className="h-5 w-5" /> {site.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
        <Wave />
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_360px]">
          <div className="space-y-14">
            <div data-reveal>
              <SectionHeading align="left" pill="About this service" title="Designed around" script="your story" />
              <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink/75">
                {d.description.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
            </div>

            <div data-reveal>
              <h2 className="font-display text-3xl font-bold uppercase text-ink">What&apos;s included</h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {d.includes.map((inc, i) => (
                  <li key={inc} className="flex items-center gap-3 rounded-2xl bg-white p-4 font-medium text-ink ring-1 ring-maroon-100" style={delay(i * 40)}>
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-white" style={{ background: s.color }}>
                      <Check className="h-4 w-4" strokeWidth={3} />
                    </span>
                    {inc}
                  </li>
                ))}
              </ul>
            </div>

            <div data-reveal>
              <h2 className="font-display text-3xl font-bold uppercase text-ink">Perfect for</h2>
              <div className="mt-5 flex flex-wrap gap-2">
                {d.idealFor.map((t) => (
                  <span key={t} className="rounded-full bg-sun px-4 py-2 text-sm font-bold text-maroon-800">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div data-reveal>
              <h2 className="font-display text-3xl font-bold uppercase text-ink">Gallery</h2>
              <div className="mt-6">
                <GalleryGrid items={d.gallery.map((src, i) => ({ src, title: `${s.name} #${i + 1}`, category: s.slug }))} showFilters={false} />
              </div>
            </div>

            <div data-reveal>
              <h2 className="font-display text-3xl font-bold uppercase text-ink">Questions</h2>
              <div className="mt-6">
                <FaqList items={d.faqs} />
              </div>
            </div>
          </div>

          <aside className="space-y-5 lg:sticky lg:top-28 lg:h-fit">
            <div className="overflow-hidden rounded-[2rem] bg-white shadow-xl ring-1 ring-maroon-100">
              <div className="p-6 text-white" style={{ background: s.color }}>
                <p className="text-xs font-bold uppercase tracking-widest text-white/80">Starting from</p>
                <p className="font-display text-5xl font-bold">{inr(s.from)}</p>
                <p className="mt-1 text-sm text-white/85">Final price depends on venue, size & design.</p>
              </div>
              <div className="space-y-3 p-6">
                <ul className="space-y-2 text-sm text-ink/80">
                  {site.highlights.map((h) => (
                    <CheckItem key={h}>{h}</CheckItem>
                  ))}
                </ul>
                <Link href={`/book?service=${s.slug}`} className="btn btn-maroon w-full">
                  <CalendarCheck className="h-5 w-5" /> Book this service
                </Link>
                <a href={waHref(`Hi! I'd like a quote for ${s.name}.`)} target="_blank" rel="noopener noreferrer" className="btn btn-wa w-full">
                  <WhatsAppIcon className="h-5 w-5" /> Get a quote
                </a>
              </div>
            </div>
            <div className="rounded-[2rem] bg-maroon-700 p-6 text-white">
              <p className="font-script text-2xl text-sun-300">Add a grand entry</p>
              <ul className="mt-3 space-y-2">
                {entryAddons.map((a) => (
                  <li key={a.id}>
                    <Link href={`/book?service=${s.slug}&addons=${a.id}`} className="flex items-center justify-between gap-3 rounded-xl bg-white/10 px-3 py-2 text-sm hover:bg-white/20">
                      <span className="flex items-center gap-2">
                        <Icon name={a.icon} className="h-5 w-5 text-sun-300" /> {a.name}
                      </span>
                      <span className="font-semibold text-sun-300">{inr(a.price)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="container-x">
          <SectionHeading pill="Explore More" title="Other" script="services" />
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
            {others.map((o, i) => (
              <Link key={o.slug} href={`/services/${o.slug}`} data-reveal="zoom" style={delay(i * 60)} className="group flex flex-col items-center rounded-3xl bg-cream p-5 text-center ring-1 ring-maroon-100 transition hover:-translate-y-1 hover:bg-sun-50">
                <ServiceBadge icon={o.icon} color={o.color} size="md" className="transition group-hover:rotate-6" />
                <span className="mt-3 text-sm font-bold text-ink">{o.name}</span>
                <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-maroon-700">
                  View <ArrowRight className="h-3 w-3" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CallBand />
    </>
  );
}
