import ContentView from "./content-view";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CalendarCheck, Check, ChevronRight, Phone } from "lucide-react";
import { CallBand, CheckItem, SectionHeading, Wave } from "@/components/decor";
import { GalleryGrid } from "@/components/GalleryGrid";
import { FaqList } from "@/components/home/sections";
import { Img } from "@/components/Img";
import { Icon, ServiceBadge, WhatsAppIcon } from "@/components/icons";
import { addons, coreServices } from "@/lib/catalog";
import { serviceDetails } from "@/lib/content";
import { inr } from "@/lib/pricing";
import { site, telHref, waHref } from "@/lib/site";
import { delay } from "@/lib/ui";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return coreServices.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const s = coreServices.find((c) => c.slug === slug);
  if (!s) return { title: "Service not found" };
  return { title: `${s.name} in Kadapa`, description: `${s.short} Starting from ${inr(s.from)}. Call ${site.phoneDisplay}.` };
}

export default async function Page({ params }: { params: Params }) { const { slug } = await params; return <ContentView slug={slug} />; }
