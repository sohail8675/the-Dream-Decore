import type { Metadata } from "next";
import { CallBand, PageHero } from "@/components/decor";
import { EventsExplorer } from "@/components/EventsExplorer";
import { EventTypesSection } from "@/components/home/sections";
import { portfolioCategories } from "@/lib/catalog";
import { getPortfolioEvents } from "@/lib/queries";
import { delay } from "@/lib/ui";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Events We've Organised",
  description: "Weddings, birthdays, party plots, grand entries, indoor & outdoor events organised and decorated by The Dream Decors across Kadapa district.",
};

export default async function EventsPage() {
  const events = await getPortfolioEvents();
  const cards = events.map((e) => ({
    slug: e.slug,
    title: e.title,
    category: e.category,
    eventType: e.eventType,
    location: e.location,
    eventDate: e.eventDate,
    guests: e.guests,
    coverImage: e.coverImage,
    summary: e.summary,
  }));
  const guests = events.reduce((a, e) => a + (e.guests ?? 0), 0);
  const places = new Set(events.map((e) => e.location).filter(Boolean)).size;
  const cats = new Set(events.map((e) => e.category)).size;

  const facts = [
    { v: `${events.length}`, l: "Featured stories" },
    { v: `${guests.toLocaleString("en-IN")}+`, l: "Guests wowed" },
    { v: `${places}`, l: "Towns & cities" },
    { v: `${cats}`, l: "Event categories" },
  ];

  return (
    <>
      <PageHero
        title="Our Events"
        script="Celebrations we've organised"
        subtitle="A showcase of weddings, birthdays, party plots, entries, indoor & outdoor events we've designed and decorated. Filter by category or search by place."
        crumbs={[{ label: "Our Events" }]}
      />

      <section className="pb-6 pt-12">
        <div className="container-x grid grid-cols-2 gap-4 lg:grid-cols-4">
          {facts.map((f, i) => (
            <div key={f.l} data-reveal style={delay(i * 80)} className="rounded-3xl bg-white p-5 text-center ring-1 ring-maroon-100">
              <p className="font-display text-4xl font-bold text-maroon-700">{f.v}</p>
              <p className="text-xs font-bold uppercase tracking-widest text-ink/55">{f.l}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-10">
        <div className="container-x">
          <EventsExplorer events={cards} categories={portfolioCategories} />
        </div>
      </section>

      <EventTypesSection />
      <CallBand />
    </>
  );
}
