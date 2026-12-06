"use client";
import { CmsText } from "@/lib/cms/context";
import { useSiteContent } from "@/lib/cms/context";
import Link from "next/link";
import { Check } from "lucide-react";
import { Icon } from "./icons";
import type { IconKey } from "@/lib/catalog";
import type { Package } from "@/lib/content";
import { inr } from "@/lib/pricing";
import { waHref } from "@/lib/site";
import { delay } from "@/lib/ui";

export function PackageCard({ pkg, color, icon, delayMs = 0 }: { pkg: Package; color: string; icon: IconKey; delayMs?: number }) {
  const { data: websiteContent } = useSiteContent();
  const waHref = (text = "Hi! I would like to plan an event.") => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
  const site = websiteContent.site;

  const featured = Boolean(pkg.badge);
  return (
    <div
      data-cms-card
      data-reveal
      style={delay(delayMs)}
      className={`relative flex flex-col rounded-[2rem] p-7 transition hover:-translate-y-1.5 ${
        featured ? "bg-maroon-700 text-white shadow-2xl ring-4 ring-sun lg:scale-[1.03]" : "bg-white text-ink shadow-[0_18px_40px_-24px_rgba(94,22,27,0.5)] ring-1 ring-maroon-100"
      }`}
    >
      {pkg.badge && (
        <span className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-sun px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-maroon-900 shadow">
          <CmsText>{pkg.badge}</CmsText>
        </span>
      )}
      <span className="grid h-12 w-12 place-items-center rounded-2xl text-white shadow-md" style={{ background: color }}>
        <Icon name={icon} className="h-7 w-7" />
      </span>
      <h3 className="mt-5 font-display text-2xl font-bold uppercase"><CmsText>{pkg.name}</CmsText></h3>
      <p className={`text-sm ${featured ? "text-white/75" : "text-ink/60"}`}><CmsText>{pkg.tagline}</CmsText></p>
      <p className="mt-5">
        <span className={`text-xs font-semibold uppercase tracking-wider ${featured ? "text-white/70" : "text-ink/50"}`}><CmsText id="t8s4sum">{"Starting at"}</CmsText></span>
        <span className={`block font-display text-5xl font-bold ${featured ? "text-sun-300" : "text-maroon-700"}`}>{inr(pkg.price)}</span>
      </p>
      <ul className="mt-6 flex-1 space-y-2.5 text-sm">
        {pkg.features.map((f) => (
          <li key={f} className="flex gap-2">
            <Check className={`mt-0.5 h-4 w-4 shrink-0 ${featured ? "text-sun-300" : "text-maroon-700"}`} strokeWidth={3} />
            <CmsText>{f}</CmsText>
          </li>
        ))}
      </ul>
      <div className="mt-7 grid gap-2">
        <Link href={`/book?package=${pkg.slug}`} className={`btn ${featured ? "btn-sun" : "btn-maroon"}`}>
          <CmsText id="t7amdws">{"Book this package"}</CmsText></Link>
        <a
          href={waHref(`Hi! I'm interested in the "${pkg.name}" package (${inr(pkg.price)}). Please share details.`)}
          target="_blank"
          rel="noopener noreferrer"
          className={`text-center text-sm font-semibold underline-offset-4 hover:underline ${featured ? "text-white/85" : "text-maroon-700"}`}
        >
          <CmsText id="tila5ov">{"Ask on WhatsApp"}</CmsText></a>
      </div>
    </div>
  );
}
