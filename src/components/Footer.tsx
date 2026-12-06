"use client";
import { CmsText } from "@/lib/cms/context";
import { useSiteContent } from "@/lib/cms/context";
import Link from "next/link";
import { Clock, MapPin, Phone } from "lucide-react";
import { Img } from "./Img";
import { Logo } from "./Logo";
import { NewsletterForm } from "./forms";
import { InstagramIcon, WhatsAppIcon } from "./icons";
import { cities, coreServices } from "@/lib/catalog";
import { site, telHref, waHref } from "@/lib/site";

const quickLinks = [
  { href: "/about", label: "About Us" },
  { href: "/events", label: "Events We've Organised" },
  { href: "/gallery", label: "Gallery" },
  { href: "/packages", label: "Packages & Budget Estimator" },
  { href: "/reviews", label: "Reviews" },
  { href: "/book", label: "Book Your Event" },
  { href: "/track", label: "Track Booking" },
  { href: "/contact", label: "Contact" },
  { href: "/admin", label: "Team Login" },
];

export function Footer() {
  const { data: websiteContent } = useSiteContent();
  const cities = websiteContent.catalog.cities;
  const coreServices = websiteContent.catalog.coreServices;
  const site = websiteContent.site;
  const telHref = `tel:${site.phoneE164}`;
  const waHref = (text = "Hi! I would like to plan an event.") => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

  const year = new Date().getFullYear();
  return (
    <footer className="relative bg-maroon-900 text-white/80">
      <div className="container-x grid grid-cols-1 gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_1.35fr]">
        <div>
          <div className="inline-block rounded-2xl bg-sun px-4 py-3 shadow-lg">
            <Logo />
          </div>
          <p className="mt-5 text-sm leading-relaxed">
            <span className="font-script text-lg text-sun-300"><CmsText>{site.tagline}</CmsText>.</span>
            <br />
            <CmsText>{site.promise}</CmsText> <CmsText id="tfpc43n">{"Weddings, birthdays, party plots, grand entries and every celebration in between — designed and decorated with love in "}</CmsText><CmsText>{site.city}</CmsText>.
          </p>
          <div className="mt-5 flex items-center gap-4">
            <div className="rounded-xl bg-white p-1.5">
              <Img src="/images/instagram-qr.svg" alt="Instagram QR code for dream_decors_kadapa" className="h-20 w-20" />
            </div>
            <div className="text-sm">
              <p className="font-semibold text-white"><CmsText id="tva0mu3">{"Scan & follow"}</CmsText></p>
              <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="font-display uppercase tracking-wide text-sun-300 hover:underline">
                <CmsText>{site.instagramHandle}</CmsText>
              </a>
              <div className="mt-2 flex gap-2">
                <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid h-9 w-9 place-items-center rounded-full bg-white/10 hover:bg-gradient-to-br hover:from-fuchsia-500 hover:to-orange-400">
                  <InstagramIcon className="h-4 w-4" />
                </a>
                <a href={waHref()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="grid h-9 w-9 place-items-center rounded-full bg-white/10 hover:bg-wa">
                  <WhatsAppIcon className="h-4 w-4" />
                </a>
                <a href={telHref} aria-label="Call" className="grid h-9 w-9 place-items-center rounded-full bg-white/10 hover:bg-maroon-600">
                  <Phone className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h3 className="font-display text-lg font-semibold uppercase tracking-wider text-white"><CmsText id="t1pftzp3">{"Our Services"}</CmsText></h3>
          <ul className="mt-4 space-y-2 text-sm">
            {coreServices.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="flex items-center gap-2 hover:text-sun-300">
                  <span className="h-2 w-2 rounded-full" style={{ background: s.color }} />
                  <CmsText>{s.name}</CmsText>
                </Link>
              </li>
            ))}
            <li>
              <Link href="/services#grand-entries" className="flex items-center gap-2 font-semibold text-sun-300 hover:underline">
                <CmsText id="t95478v">{"✦ Fog · Pyro · Car Entry"}</CmsText></Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg font-semibold uppercase tracking-wider text-white"><CmsText id="t14k3d3p">{"Quick Links"}</CmsText></h3>
          <ul className="mt-4 space-y-2 text-sm">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-sun-300">
                  <CmsText>{l.label}</CmsText>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg font-semibold uppercase tracking-wider text-white"><CmsText id="t1hatcp9">{"Get in Touch"}</CmsText></h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a href={telHref} className="flex items-center gap-3 hover:text-sun-300">
                <Phone className="h-4 w-4 text-sun-300" /> <span className="font-display text-xl font-semibold text-white"><CmsText>{site.phoneDisplay}</CmsText></span>
              </a>
            </li>
            <li>
              <a href={waHref()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-sun-300">
                <WhatsAppIcon className="h-4 w-4 text-wa" /> <CmsText id="t1b9vjte">{"WhatsApp us anytime"}</CmsText></a>
            </li>
            <li className="flex items-center gap-3">
              <MapPin className="h-4 w-4 text-sun-300" /> <CmsText>{site.address}</CmsText>
            </li>
            <li className="flex items-center gap-3">
              <Clock className="h-4 w-4 text-sun-300" /> <CmsText>{site.hours[0].days}</CmsText>: <CmsText>{site.hours[0].time}</CmsText>
            </li>
          </ul>
          <div className="mt-6 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
            <p className="text-sm font-semibold text-white"><CmsText id="t12ynuov">{"Get décor ideas & festive offers"}</CmsText></p>
            <p className="mb-3 text-xs text-white/60"><CmsText id="t9mze5q">{"Email or WhatsApp number — no spam, promise."}</CmsText></p>
            <NewsletterForm />
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x py-5 text-xs text-white/60">
          <p className="text-center">
            <span className="font-semibold text-white/80"><CmsText id="t1dhl3pl">{"We decorate across: "}</CmsText></span>
            {cities.filter((c) => c !== "Other").join(" · ")}
          </p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-5 text-xs sm:flex-row">
          <p>© <CmsText>{year}</CmsText> <CmsText>{site.name}</CmsText>, <CmsText>{site.city}</CmsText><CmsText id="t1q1tedb">{". All rights reserved."}</CmsText></p>
          <p className="font-script text-base text-sun-300">{site.motto.join(" • ")}</p>
        </div>
      </div>
    </footer>
  );
}
