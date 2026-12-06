import type { MetadataRoute } from "next";

export const dynamic = "force-static";
import { coreServices } from "@/lib/catalog";
import { seedEvents } from "@/lib/content";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  const pages = ["", "/about", "/services", "/events", "/gallery", "/packages", "/reviews", "/contact", "/book", "/track"];
  return [
    ...pages.map((p) => ({ url: `${base}${p}`, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.8 })),
    ...coreServices.map((s) => ({ url: `${base}/services/${s.slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...seedEvents.map((e) => ({ url: `${base}/events/${e.slug}`, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
