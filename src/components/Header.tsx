"use client";
import { CmsText } from "@/lib/cms/context";
import { useSiteContent } from "@/lib/cms/context";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CalendarCheck, ChevronDown, Clock, MapPin, Menu, Phone, Search, X } from "lucide-react";
import { Logo } from "./Logo";
import { HeaderAuth, MobileAuthLinks } from "./HeaderAuth";
import { InstagramIcon, ServiceBadge, WhatsAppIcon } from "./icons";
import { coreServices } from "@/lib/catalog";
import { navLinks, site, telHref, waHref } from "@/lib/site";

const linkCls = (active: boolean) =>
  `relative inline-flex items-center gap-1 rounded-full px-3 py-2 text-[15px] font-semibold transition ${
    active ? "bg-maroon-700 text-white shadow-[0_3px_0_#430f13]" : "text-ink hover:bg-white/70"
  }`;

export function Header() {
  const { data: websiteContent } = useSiteContent();
  const coreServices = websiteContent.catalog.coreServices;
  const navLinks = websiteContent.navigation;
  const site = websiteContent.site;
  const telHref = `tel:${site.phoneE164}`;
  const waHref = (text = "Hi! I would like to plan an event.") => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileSvc, setMobileSvc] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const close = () => setOpen(false);

  return (
    <>
      <div className="hidden bg-maroon-800 text-[13px] text-white/90 md:block">
        <div className="container-x flex h-9 items-center justify-between gap-4">
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-sun-300" /> <CmsText>{site.city}</CmsText>, <CmsText>{site.state}</CmsText>
            </span>
            <span className="hidden items-center gap-1.5 lg:flex">
              <Clock className="h-3.5 w-3.5 text-sun-300" /> <CmsText id="tkdkmdv">{"Open all 7 days · 9 AM – 9 PM"}</CmsText></span>
          </div>
          <div className="flex items-center gap-5">
            <span className="hidden font-script text-sun-300 lg:inline"><CmsText>{site.custom}</CmsText></span>
            <a href={telHref} className="flex items-center gap-1.5 hover:text-sun-300">
              <Phone className="h-3.5 w-3.5" /> <CmsText>{site.phoneDisplay}</CmsText>
            </a>
            <a href={waHref()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-sun-300">
              <WhatsAppIcon className="h-4 w-4" /> <CmsText id="t1d5zzif">{"WhatsApp"}</CmsText></a>
            <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-sun-300">
              <InstagramIcon className="h-4 w-4" /> @<CmsText>{site.instagramHandle}</CmsText>
            </a>
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled ? "bg-sun/95 shadow-[0_10px_30px_-12px_rgba(94,22,27,0.4)] backdrop-blur" : "bg-sun"
        }`}
      >
        <div className={`container-x flex items-center justify-between gap-4 transition-all duration-300 ${scrolled ? "h-16" : "h-20"}`}>
          <Link href="/" aria-label="The Dream Decors – Home" className="shrink-0">
            <Logo />
          </Link>

          <nav className="hidden items-center gap-1 xl:flex" aria-label="Main navigation">
            {navLinks.map((l) =>
              l.href === "/services" ? (
                <div key={l.href} className="group relative">
                  <Link href="/services" className={linkCls(isActive(l.href))}>
                    <CmsText id="trnv8lx">{"Services "}</CmsText><ChevronDown className="h-4 w-4 transition group-hover:rotate-180" />
                  </Link>
                  <div className="invisible absolute left-1/2 top-full z-50 w-[680px] -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    <div className="grid grid-cols-[1fr_210px] gap-4 rounded-3xl bg-white p-4 shadow-2xl ring-1 ring-maroon-100">
                      <div className="grid grid-cols-2 gap-1">
                        {coreServices.map((s) => (
                          <Link key={s.slug} href={`/services/${s.slug}`} className="flex items-center gap-3 rounded-2xl p-2.5 transition hover:bg-sun-50">
                            <ServiceBadge icon={s.icon} color={s.color} size="sm" />
                            <span>
                              <span className="block text-sm font-semibold text-ink"><CmsText>{s.name}</CmsText></span>
                              <span className="block text-xs text-ink/55"><CmsText id="t76dahu">{"From ₹"}</CmsText>{s.from.toLocaleString("en-IN")}</span>
                            </span>
                          </Link>
                        ))}
                      </div>
                      <div className="flex flex-col justify-between rounded-2xl bg-maroon-700 p-4 text-white">
                        <div>
                          <p className="font-script text-2xl text-sun-300"><CmsText id="txww3vh">{"Grand Entries"}</CmsText></p>
                          <ul className="mt-2 space-y-1 font-display text-xl font-semibold">
                            {site.signatureEntries.map((e) => (
                              <li key={e}><CmsText>{e}</CmsText></li>
                            ))}
                          </ul>
                          <p className="mt-2 text-xs text-white/70"><CmsText id="tqnuxn9">{"+ flower shower, bubbles, confetti & dhol entries"}</CmsText></p>
                        </div>
                        <div className="mt-4 grid gap-2">
                          <Link href="/services#grand-entries" className="btn btn-sun btn-sm"><CmsText id="t8qacx8">{"Explore entries"}</CmsText></Link>
                          <Link href="/services" className="text-center text-xs font-semibold underline underline-offset-4"><CmsText id="tajl68q">{"All services →"}</CmsText></Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <Link key={l.href} href={l.href} className={linkCls(isActive(l.href))}>
                  <CmsText>{l.label}</CmsText>
                </Link>
              ),
            )}
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/track" aria-label="Track booking" className="hidden h-11 w-11 place-items-center rounded-full bg-white/80 text-maroon-700 shadow-sm transition hover:scale-105 sm:grid xl:hidden">
              <Search className="h-5 w-5" />
            </Link>
            <HeaderAuth />
            <Link href="/book" className="btn btn-maroon btn-sm hidden sm:inline-flex">
              <CalendarCheck className="h-4 w-4" /> <CmsText id="t1658jm8">{"Book Now"}</CmsText></Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="grid h-11 w-11 place-items-center rounded-full bg-maroon-700 text-white shadow-[0_3px_0_#430f13] xl:hidden"
              aria-label="Open menu"
              aria-expanded={open}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <div className={`fixed inset-0 z-[60] xl:hidden ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
        <div onClick={close} className={`absolute inset-0 bg-ink/55 backdrop-blur-sm transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`} />
        <aside
          className={`absolute right-0 top-0 flex h-full w-[88%] max-w-sm flex-col overflow-y-auto bg-maroon-800 text-white shadow-2xl transition-transform duration-300 ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between bg-sun px-4 py-3">
            <Logo />
            <button type="button" onClick={close} className="grid h-10 w-10 place-items-center rounded-full bg-maroon-700 text-white" aria-label="Close menu">
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav className="flex-1 px-3 py-4" aria-label="Mobile navigation">
            {navLinks.map((l) =>
              l.href === "/services" ? (
                <div key={l.href}>
                  <button
                    type="button"
                    onClick={() => setMobileSvc((v) => !v)}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-3 text-lg font-semibold ${isActive(l.href) ? "text-sun-300" : ""}`}
                  >
                    <CmsText id="trnv8lx">{"Services "}</CmsText><ChevronDown className={`h-5 w-5 transition ${mobileSvc ? "rotate-180" : ""}`} />
                  </button>
                  {mobileSvc && (
                    <div className="grid grid-cols-2 gap-2 px-1 pb-3">
                      {coreServices.map((s) => (
                        <Link key={s.slug} href={`/services/${s.slug}`} onClick={close} className="flex items-center gap-2 rounded-xl bg-white/5 p-2 text-sm font-medium">
                          <ServiceBadge icon={s.icon} color={s.color} size="sm" />
                          <CmsText>{s.label}</CmsText>
                        </Link>
                      ))}
                      <Link href="/services" onClick={close} className="col-span-2 rounded-xl bg-sun px-3 py-2 text-center text-sm font-semibold text-maroon-900">
                        <CmsText id="t73mkha">{"All services & grand entries →"}</CmsText></Link>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={close}
                  className={`block rounded-xl px-3 py-3 text-lg font-semibold ${isActive(l.href) ? "bg-white/10 text-sun-300" : ""}`}
                >
                  <CmsText>{l.label}</CmsText>
                </Link>
              ),
            )}
            <Link href="/track" onClick={close} className={`block rounded-xl px-3 py-3 text-lg font-semibold ${isActive("/track") ? "bg-white/10 text-sun-300" : ""}`}>
              <CmsText id="t185h8rr">{"Track Booking"}</CmsText></Link>
            <MobileAuthLinks onNavigate={close} />
          </nav>
          <div className="space-y-3 border-t border-white/10 p-4">
            <Link href="/book" onClick={close} className="btn btn-sun w-full">
              <CalendarCheck className="h-5 w-5" /> <CmsText id="t1toq3bn">{"Book Your Event"}</CmsText></Link>
            <div className="grid grid-cols-2 gap-3">
              <a href={telHref} className="btn btn-ghost btn-sm">
                <Phone className="h-4 w-4" /> <CmsText id="tegkrm1">{"Call"}</CmsText></a>
              <a href={waHref()} target="_blank" rel="noopener noreferrer" className="btn btn-wa btn-sm">
                <WhatsAppIcon className="h-4 w-4" /> <CmsText id="t1d5zzif">{"WhatsApp"}</CmsText></a>
            </div>
            <p className="text-center font-script text-lg text-sun-300"><CmsText>{site.promise}</CmsText></p>
          </div>
        </aside>
      </div>
    </>
  );
}
