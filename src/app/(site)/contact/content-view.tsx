"use client";
import { CmsText } from "@/lib/cms/context";
import { useSiteContent } from "@/lib/cms/context";
import { Clock, MapPin, Phone } from "lucide-react";
import { CallBand, PageHero, SectionHeading } from "@/components/decor";
import { CallbackForm, ContactForm } from "@/components/forms";
import { FaqList } from "@/components/home/sections";
import { Img } from "@/components/Img";
import { InstagramIcon, WhatsAppIcon } from "@/components/icons";
import { cities } from "@/lib/catalog";
import { faqs } from "@/lib/content";
import { site, telHref, waHref } from "@/lib/site";
import { delay } from "@/lib/ui";



export default function ContactPage() {
  const { data: websiteContent } = useSiteContent();
  const cities = websiteContent.catalog.cities;
  const faqs = websiteContent.content.faqs;
  const site = websiteContent.site;
  const telHref = `tel:${site.phoneE164}`;
  const waHref = (text = "Hi! I would like to plan an event.") => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

  const cards = [
    { icon: <Phone className="h-7 w-7" />, title: "Call Now", value: site.phoneDisplay, href: telHref, bg: "bg-maroon-700", note: "Open all 7 days" },
    { icon: <WhatsAppIcon className="h-7 w-7" />, title: "WhatsApp", value: site.phoneDisplay, href: waHref(), bg: "bg-wa", note: "Quick replies & photos" },
    { icon: <InstagramIcon className="h-7 w-7" />, title: "Instagram", value: `@${site.instagramHandle}`, href: site.instagramUrl, bg: "bg-gradient-to-br from-fuchsia-600 via-pink-500 to-orange-400", note: "Latest setups & reels" },
    { icon: <MapPin className="h-7 w-7" />, title: "Location", value: `${site.city}, ${site.state}`, href: site.mapLink, bg: "bg-sun-500", note: "We come to your venue" },
  ];
  return (
    <>
      <PageHero
        title="Contact Us"
        script="Let's plan something beautiful"
        subtitle="Call, WhatsApp, DM on Instagram or drop us a message — we usually respond within a few hours."
        crumbs={[{ label: "Contact" }]}
      />

      <section className="py-14">
        <div className="container-x grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c, i) => (
            <a
              key={c.title}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
              data-reveal
              style={delay(i * 90)}
              className="group rounded-[2rem] bg-white p-6 shadow-[0_18px_40px_-24px_rgba(94,22,27,0.5)] ring-1 ring-maroon-100 transition hover:-translate-y-1.5"
            >
              <span className={`grid h-14 w-14 place-items-center rounded-2xl text-white shadow-lg transition group-hover:scale-110 ${c.bg}`}><CmsText>{c.icon}</CmsText></span>
              <p className="mt-4 text-xs font-bold uppercase tracking-widest text-ink/50"><CmsText>{c.title}</CmsText></p>
              <p className="mt-1 break-words font-display text-2xl font-bold text-ink"><CmsText>{c.value}</CmsText></p>
              <p className="text-sm text-ink/60"><CmsText>{c.note}</CmsText></p>
            </a>
          ))}
        </div>
      </section>

      <section className="pb-20">
        <div className="container-x grid gap-8 lg:grid-cols-[1fr_380px]">
          <div className="card p-6 sm:p-10" data-reveal>
            <p className="font-script text-3xl text-maroon-700"><CmsText id="tk55rs6">{"Say hi!"}</CmsText></p>
            <h2 className="font-display text-4xl font-bold uppercase text-ink"><CmsText id="t705o9l">{"Send us a message"}</CmsText></h2>
            <p className="mb-8 mt-2 text-ink/65"><CmsText id="t1q3vrcp">{"Tell us about your celebration and we'll get back with ideas and a quote."}</CmsText></p>
            <ContactForm />
          </div>
          <aside className="space-y-6">
            <div className="rounded-[2rem] bg-maroon-700 p-6 text-white" data-reveal="right">
              <h3 className="flex items-center gap-2 font-display text-xl font-bold uppercase">
                <Clock className="h-5 w-5 text-sun-300" /> <CmsText id="t1vw0qew">{"Business hours"}</CmsText></h3>
              <ul className="mt-4 space-y-2 text-sm">
                {site.hours.map((h) => (
                  <li key={h.days} className="flex justify-between gap-3 border-b border-white/10 pb-2">
                    <span className="text-white/75"><CmsText>{h.days}</CmsText></span>
                    <span className="font-semibold"><CmsText>{h.time}</CmsText></span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4" data-reveal="right">
              <div className="rounded-[2rem] bg-white p-4 text-center ring-1 ring-maroon-100">
                <Img src="/images/instagram-qr.svg" alt="Instagram QR" className="mx-auto w-full max-w-[140px]" />
                <p className="mt-2 text-xs font-bold uppercase tracking-wide text-ink"><CmsText id="tslxud1">{"Follow on Instagram"}</CmsText></p>
              </div>
              <div className="rounded-[2rem] bg-white p-4 text-center ring-1 ring-maroon-100">
                <Img src="/images/whatsapp-qr.svg" alt="WhatsApp QR" className="mx-auto w-full max-w-[140px]" />
                <p className="mt-2 text-xs font-bold uppercase tracking-wide text-ink"><CmsText id="t7yadm">{"Chat on WhatsApp"}</CmsText></p>
              </div>
            </div>
            <div className="rounded-[2rem] bg-sun p-6" data-reveal="right">
              <h3 className="font-display text-xl font-bold uppercase text-maroon-900"><CmsText id="t1hz6788">{"Request a callback"}</CmsText></h3>
              <p className="mb-4 text-sm text-maroon-900/75"><CmsText id="t1oc3n55">{"We'll call you at your preferred time."}</CmsText></p>
              <CallbackForm compact />
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2">
          <div className="overflow-hidden rounded-[2rem] shadow-xl ring-8 ring-cream" data-reveal="left">
            <iframe title="The Dream Decors – Kadapa map" src={site.mapEmbed} className="h-96 w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
          <div data-reveal="right">
            <SectionHeading align="left" pill="Where we work" title="We bring the décor" script="to you" subtitle="Based in Kadapa — decorating homes, halls, party plots and venues across the region." />
            <div className="mt-6 flex flex-wrap gap-2">
              {cities
                .filter((c) => c !== "Other")
                .map((c) => (
                  <span key={c} className="rounded-full bg-cream px-3 py-1.5 text-sm font-semibold text-maroon-800 ring-1 ring-maroon-100">
                    <CmsText>{c}</CmsText>
                  </span>
                ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-x max-w-4xl">
          <SectionHeading pill="FAQs" title="Before you" script="ask" />
          <div className="mt-10" data-reveal>
            <FaqList items={faqs} />
          </div>
        </div>
      </section>

      <CallBand />
    </>
  );
}
