import ContentView from "./content-view";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarCheck, CalendarDays, Check, ChevronRight, MapPin, Quote, Users } from "lucide-react";
import { CtaBanner, SectionHeading, Wave } from "@/components/decor";
import { categoryColors, EventCard } from "@/components/EventCard";
import { GalleryGrid } from "@/components/GalleryGrid";
import { Img } from "@/components/Img";
import { ServiceBadge, WhatsAppIcon } from "@/components/icons";
import { coreServices, eventTypes } from "@/lib/catalog";
import { getPortfolioEvent, getPortfolioEvents } from "@/lib/queries";
import { seedEvents } from "@/lib/content";
import { waHref } from "@/lib/site";

type Params = Promise<{ slug: string }>;

/** Pre-build a static page for every sample event (GitHub Pages friendly). */
export function generateStaticParams() {
  return seedEvents.map((e) => ({ slug: e.slug }));
}

const typeMap: Record<string, string> = {
  reception: "reception",
  "1st birthday": "first-birthday",
  birthday: "birthday",
  sangeet: "haldi-mehendi",
  haldi: "haldi-mehendi",
  mehendi: "haldi-mehendi",
  nikah: "nikah-walima",
  walima: "nikah-walima",
  wedding: "wedding",
  engagement: "engagement",
  anniversary: "anniversary",
  housewarming: "housewarming",
  gruhapravesam: "housewarming",
  "baby shower": "baby-shower",
  corporate: "corporate",
  "grand opening": "grand-opening",
  festival: "festival",
};

const toEventType = (t: string | null) => (t && typeMap[t.toLowerCase()]) || (t && eventTypes.find((e) => e.label.toLowerCase().includes(t.toLowerCase()))?.value) || "other";

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const e = await getPortfolioEvent(slug);
  if (!e) return { title: "Event not found" };
  return { title: e.title, description: e.summary ?? undefined, openGraph: { images: [{ url: e.coverImage }] } };
}

export default async function Page({ params }: { params: Params }) { const { slug } = await params; return <ContentView slug={slug} />; }
