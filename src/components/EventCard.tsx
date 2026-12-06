"use client";
import { useSiteContent } from "@/lib/cms/context";
import { CmsText } from "@/lib/cms/context";
import Link from "next/link";
import { ArrowRight, CalendarDays, MapPin, Users } from "lucide-react";
import { Img } from "./Img";
import { delay } from "@/lib/ui";

export type EventCardData = {
  slug: string;
  title: string;
  category: string;
  eventType: string | null;
  location: string | null;
  eventDate: string | null;
  guests: number | null;
  coverImage: string;
  summary: string | null;
};

export const categoryColors: Record<string, string> = {
  Wedding: "#E5487D",
  Birthday: "#8E44C9",
  "Party Plot": "#5DBB46",
  Entry: "#2B4FC9",
  Indoor: "#1E9E5A",
  Outdoor: "#F26B2A",
  Corporate: "#334155",
  Ceremony: "#F28C28",
};

export const fmtMonth = (d: string | null) =>
  d ? new Date(`${d}T00:00:00`).toLocaleDateString("en-IN", { month: "short", year: "numeric" }) : "";

export function EventCard({ event: originalEvent, reveal = true, delayMs = 0 }: { event: EventCardData; reveal?: boolean; delayMs?: number }) {
  const { data } = useSiteContent();
  const event = data.content.seedEvents.find(e => e.slug === originalEvent.slug) ?? originalEvent;
  return (
    <Link
      data-cms-card
      href={`/events/${event.slug}`}
      data-reveal={reveal ? "" : undefined}
      style={reveal ? delay(delayMs) : undefined}
      className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-[0_18px_40px_-24px_rgba(94,22,27,0.5)] ring-1 ring-maroon-100 transition hover:-translate-y-1.5 hover:shadow-2xl"
    >
      <div className="relative aspect-[16/11] overflow-hidden">
        <Img src={event.coverImage} alt={event.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
        <span
          className="absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide text-white shadow"
          style={{ background: categoryColors[event.category] ?? "#7A1E24" }}
        >
          <CmsText>{event.category}</CmsText>
        </span>
        {event.eventType && (
          <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-maroon-800"><CmsText>{event.eventType}</CmsText></span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-2xl font-bold uppercase leading-tight text-ink transition group-hover:text-maroon-700"><CmsText>{event.title}</CmsText></h3>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs font-medium text-ink/60">
          {event.location && (
            <span className="flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-maroon-600" /> <CmsText>{event.location}</CmsText>
            </span>
          )}
          {event.eventDate && (
            <span className="flex items-center gap-1">
              <CalendarDays className="h-3.5 w-3.5 text-maroon-600" /> {fmtMonth(event.eventDate)}
            </span>
          )}
          {event.guests ? (
            <span className="flex items-center gap-1">
              <Users className="h-3.5 w-3.5 text-maroon-600" /> <CmsText>{event.guests}</CmsText> <CmsText id="tc9a3r4">{"guests"}</CmsText></span>
          ) : null}
        </div>
        <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-ink/70"><CmsText>{event.summary}</CmsText></p>
        <span className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-maroon-700">
          <CmsText id="t10d4fcl">{"View event story "}</CmsText><ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
