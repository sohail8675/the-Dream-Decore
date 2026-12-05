import type { Metadata } from "next";
import { BookingWizard, type WizardInitial } from "@/components/BookingWizard";
import { PageHero } from "@/components/decor";
import { addons, coreServices, eventTypes, levels, venueTypes } from "@/lib/catalog";
import { packageGroups } from "@/lib/content";

export const metadata: Metadata = {
  title: "Book Your Event",
  description: "Book wedding, birthday, party plot, stage, entry, indoor & outdoor decoration with The Dream Decors, Kadapa. Instant estimate and date availability.",
};

type SP = Promise<Record<string, string | string[] | undefined>>;

export default async function BookPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const get = (k: string) => {
    const v = sp[k];
    return Array.isArray(v) ? v[0] : v;
  };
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
      <PageHero
        title="Book Your Event"
        script="Let's make it magical"
        subtitle="Four quick steps — check your date, choose your décor and get an instant estimate. We'll confirm everything personally."
        crumbs={[{ label: "Book" }]}
      >
        {pkg && (
          <p className="mt-5 inline-flex rounded-full bg-maroon-700 px-4 py-2 text-sm font-semibold text-white">
            Selected package: <span className="ml-1 text-sun-300">{pkg.name}</span>
          </p>
        )}
      </PageHero>
      <section className="py-14 sm:py-16">
        <div className="container-x">
          <BookingWizard initial={initial} />
        </div>
      </section>
    </>
  );
}
