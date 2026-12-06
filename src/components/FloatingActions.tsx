"use client";
import { CmsText } from "@/lib/cms/context";
import { useSiteContent } from "@/lib/cms/context";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUp, CalendarCheck, Phone, X } from "lucide-react";
import { Img } from "./Img";
import { WhatsAppIcon } from "./icons";
import { telHref, waHref } from "@/lib/site";

export function FloatingActions() {
  const { data: websiteContent } = useSiteContent();
  const site = websiteContent.site;
  const telHref = `tel:${site.phoneE164}`;
  const waHref = (text = "Hi! I would like to plan an event.") => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

  const [showTop, setShowTop] = useState(false);
  const [bubble, setBubble] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    let timer: number | undefined;
    try {
      if (!sessionStorage.getItem("dd-bubble")) timer = window.setTimeout(() => setBubble(true), 10000);
    } catch {
      /* storage unavailable */
    }
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (timer) window.clearTimeout(timer);
    };
  }, []);

  const dismiss = () => {
    setBubble(false);
    try {
      sessionStorage.setItem("dd-bubble", "1");
    } catch {
      /* ignore */
    }
  };

  return (
    <>
      <div className="fixed bottom-6 right-5 z-40 hidden flex-col items-end gap-3 md:flex">
        {bubble && (
          <div className="relative mb-1 w-72 animate-pop rounded-3xl bg-white p-4 shadow-2xl ring-1 ring-maroon-100">
            <button type="button" onClick={dismiss} className="absolute right-3 top-3 grid h-7 w-7 place-items-center rounded-full bg-maroon-50 text-maroon-700" aria-label="Dismiss">
              <X className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-3">
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full bg-sun ring-2 ring-sun-300">
                <Img src="/images/home-team-cutout.webp" alt="" className="h-full w-full object-cover object-top" />
              </div>
              <div>
                <p className="font-fun text-2xl leading-none text-ink"><CmsText id="tdz2by9">{"Hi!"}</CmsText></p>
                <p className="text-sm text-ink/70"><CmsText id="tziqczh">{"Planning a celebration? We'd love to help."}</CmsText></p>
              </div>
            </div>
            <div className="mt-3 grid gap-2">
              <a href={waHref()} target="_blank" rel="noopener noreferrer" onClick={dismiss} className="btn btn-wa btn-sm">
                <WhatsAppIcon className="h-4 w-4" /> <CmsText id="t7yadm">{"Chat on WhatsApp"}</CmsText></a>
              <Link href="/book" onClick={dismiss} className="btn btn-ghost btn-sm">
                <CalendarCheck className="h-4 w-4" /> <CmsText id="t1rcuf20">{"Check date & book"}</CmsText></Link>
            </div>
          </div>
        )}
        <button
          type="button"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className={`grid h-11 w-11 place-items-center rounded-full bg-white text-maroon-700 shadow-lg ring-1 ring-maroon-100 transition ${
            showTop ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0"
          }`}
        >
          <ArrowUp className="h-5 w-5" />
        </button>
        <a href={telHref} aria-label="Call The Dream Decors" className="grid h-14 w-14 place-items-center rounded-full bg-maroon-700 text-white shadow-xl transition hover:scale-105">
          <Phone className="h-6 w-6" />
        </a>
        <a
          href={waHref()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="group relative grid h-16 w-16 animate-pulse-ring place-items-center rounded-full bg-wa text-white shadow-xl transition hover:scale-105"
        >
          <WhatsAppIcon className="h-8 w-8" />
          <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-full bg-ink px-3 py-1.5 text-xs font-semibold text-white opacity-0 transition group-hover:opacity-100">
            <CmsText id="t1c036wn">{"Chat with us"}</CmsText></span>
        </a>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-maroon-900/30 bg-maroon-800 text-white shadow-[0_-8px_24px_-10px_rgba(0,0,0,0.4)] md:hidden">
        <a href={telHref} className="flex flex-col items-center gap-0.5 py-2.5 text-xs font-semibold">
          <Phone className="h-5 w-5 text-sun-300" /> <CmsText id="tegkrm1">{"Call"}</CmsText></a>
        <a href={waHref()} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-0.5 bg-wa py-2.5 text-xs font-semibold">
          <WhatsAppIcon className="h-5 w-5" /> <CmsText id="t1d5zzif">{"WhatsApp"}</CmsText></a>
        <Link href="/book" className="flex flex-col items-center gap-0.5 py-2.5 text-xs font-semibold">
          <CalendarCheck className="h-5 w-5 text-sun-300" /> <CmsText id="t1658jm8">{"Book Now"}</CmsText></Link>
      </div>
    </>
  );
}
