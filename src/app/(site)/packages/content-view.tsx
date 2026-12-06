"use client";
import { CmsText } from "@/lib/cms/context";
import { useSiteContent } from "@/lib/cms/context";
import { Check } from "lucide-react";
import { BudgetEstimator } from "@/components/BudgetEstimator";
import { CallBand, PageHero, SectionHeading } from "@/components/decor";
import { Icon, ServiceBadge } from "@/components/icons";
import { PackageCard } from "@/components/PackageCard";
import { addons } from "@/lib/catalog";
import { packageGroups } from "@/lib/content";
import { inr } from "@/lib/pricing";
import { delay } from "@/lib/ui";



const included = [
  "Free design consultation",
  "Setup & dismantling by our own team",
  "Fresh flowers & quality balloons",
  "On-time setup commitment",
  "Transparent quotes — no hidden costs",
  "Custom colours, names & boards",
];

export default function PackagesPage() {
  const { data: websiteContent } = useSiteContent();
  const addons = websiteContent.catalog.addons;
  const packageGroups = websiteContent.content.packageGroups;

  return (
    <>
      <PageHero
        title="Packages"
        script="Affordable for every celebration"
        subtitle="Clear starting prices for our most-loved setups. Every package can be customised — or build your own with the estimator below."
        crumbs={[{ label: "Packages" }]}
      >
        <div className="mt-6 flex flex-wrap gap-2">
          {packageGroups.map((g) => (
            <a key={g.id} href={`#${g.id}`} className="rounded-full bg-white/80 px-4 py-2 text-sm font-semibold text-maroon-800 shadow-sm hover:bg-white">
              <CmsText>{g.title}</CmsText>
            </a>
          ))}
          <a href="#estimator" className="rounded-full bg-maroon-700 px-4 py-2 text-sm font-semibold text-white shadow-sm">
            <CmsText id="tzg3vl2">{"Budget estimator"}</CmsText></a>
        </div>
      </PageHero>

      <section className="py-12">
        <div className="container-x">
          <div className="grid gap-3 rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-maroon-100 sm:grid-cols-2 lg:grid-cols-3" data-reveal>
            <p className="font-display text-xl font-bold uppercase text-maroon-700 sm:col-span-2 lg:col-span-3"><CmsText id="t12prv08">{"Included with every package"}</CmsText></p>
            {included.map((i) => (
              <p key={i} className="flex items-center gap-2 text-sm font-medium text-ink/80">
                <Check className="h-5 w-5 text-green-600" strokeWidth={3} /> <CmsText>{i}</CmsText>
              </p>
            ))}
          </div>
        </div>
      </section>

      {packageGroups.map((g, gi) => (
        <section key={g.id} id={g.id} className={`scroll-mt-24 py-16 sm:py-20 ${gi % 2 === 0 ? "bg-white" : ""}`}>
          <div className="container-x">
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center" data-reveal>
              <ServiceBadge icon={g.icon} color={g.color} size="md" />
              <div>
                <h2 className="font-display text-3xl font-bold uppercase text-ink sm:text-4xl"><CmsText>{g.title}</CmsText></h2>
                <p className="text-ink/65"><CmsText>{g.subtitle}</CmsText></p>
              </div>
            </div>
            <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-3">
              {g.packages.map((p, i) => (
                <PackageCard key={p.slug} pkg={p} color={g.color} icon={g.icon} delayMs={i * 100} />
              ))}
            </div>
          </div>
        </section>
      ))}

      <section id="estimator" className="scroll-mt-24 bg-sun-50 py-20">
        <div className="container-x">
          <SectionHeading pill="Budget Estimator" title="Plan your budget" script="in 30 seconds" subtitle="Choose your event, guests and décor — see a transparent estimate instantly, then book or get a WhatsApp quote." />
          <div className="mt-12">
            <BudgetEstimator />
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-x">
          <SectionHeading pill="Add-ons" title="Add-on" script="price list" subtitle="Mix and match with any package. Prices are starting rates." />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {addons.map((a, i) => (
              <div key={a.id} data-reveal style={delay((i % 4) * 60)} className="flex items-start gap-3 rounded-2xl bg-white p-4 ring-1 ring-maroon-100">
                <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${a.group === "entry" ? "bg-maroon-700 text-sun-300" : "bg-sun text-maroon-800"}`}>
                  <Icon name={a.icon} className="h-6 w-6" />
                </span>
                <div>
                  <p className="font-semibold text-ink"><CmsText>{a.name}</CmsText></p>
                  <p className="text-xs text-ink/55"><CmsText>{a.desc}</CmsText></p>
                  <p className="mt-1 font-display text-lg font-bold text-maroon-700">{a.price ? `from ${inr(a.price)}` : "On request"}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CallBand />
    </>
  );
}
