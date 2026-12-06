"use client";
import { CmsText } from "@/lib/cms/context";
import { useSiteContent } from "@/lib/cms/context";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { BookingWizard, type WizardInitial } from "./BookingWizard";
import { addons, coreServices, eventTypes, levels, venueTypes } from "@/lib/catalog";
import { packageGroups } from "@/lib/content";

/**
 * Reads booking choices from the URL (?type=…&date=…&package=…) on the client
 * and opens the wizard pre-filled. This replaces the old server-side
 * searchParams parsing so the page can be pre-built as static HTML.
 */
function BookFromUrlInner() {
  const { data: websiteContent } = useSiteContent();
  const addons = websiteContent.catalog.addons;
  const coreServices = websiteContent.catalog.coreServices;
  const eventTypes = websiteContent.catalog.eventTypes;
  const levels = websiteContent.catalog.levels;
  const venueTypes = websiteContent.catalog.venueTypes;
  const packageGroups = websiteContent.content.packageGroups;

  const sp = useSearchParams();
  const get = (k: string) => sp.get(k) ?? undefined;
  const list = (k: string) =>
    (get(k) ?? "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

  const initial: WizardInitial = {};
  const pkgSlug = get("package");
  const pkg = pkgSlug ? packageGroups.flatMap((g) => g.packages).find((p) => p.slug === pkgSlug) : undefined;
  if (pkg) {
    initial.eventType = pkg.eventType;
    initial.level = pkg.level;
    initial.services = pkg.services ?? [];
    initial.addons = pkg.addons ?? [];
    initial.packageName = pkg.name;
  }
  const type = get("type");
  if (type && eventTypes.some((e) => e.value === type)) initial.eventType = type;
  const date = get("date");
  if (date && /^\d{4}-\d{2}-\d{2}$/.test(date)) initial.date = date;
  const svc = [...list("services"), ...list("service")].filter((s) => coreServices.some((c) => c.slug === s));
  if (svc.length) initial.services = Array.from(new Set([...(initial.services ?? []), ...svc]));
  const ad = list("addons").filter((a) => addons.some((x) => x.id === a));
  if (ad.length) initial.addons = Array.from(new Set([...(initial.addons ?? []), ...ad]));
  const level = get("level");
  if (level && levels.some((l) => l.value === level)) initial.level = level;
  const venue = get("venue");
  if (venue && venueTypes.some((v) => v.value === venue)) initial.venueType = venue;
  const guests = Number(get("guests"));
  if (guests > 0) initial.guests = Math.min(10000, Math.round(guests));
  const theme = get("theme");
  if (theme) initial.theme = theme.slice(0, 160);

  return (
    <>
      {pkg && (
        <p className="mx-auto mb-6 w-fit rounded-full bg-maroon-700 px-4 py-2 text-sm font-semibold text-white">
          <CmsText id="ttnle96">{"Selected package: "}</CmsText><span className="ml-1 text-sun-300"><CmsText>{pkg.name}</CmsText></span>
        </p>
      )}
      <BookingWizard initial={initial} />
    </>
  );
}

export function BookFromUrl() {
  return (
    <Suspense
      fallback={
        <div className="card mx-auto max-w-2xl p-10 text-center text-ink/60"><CmsText id="ttz7xfn">{"Loading the booking form…"}</CmsText></div>
      }
    >
      <BookFromUrlInner />
    </Suspense>
  );
}
