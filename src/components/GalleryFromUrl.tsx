"use client";
import { CmsText } from "@/lib/cms/context";
import { useSiteContent } from "@/lib/cms/context";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { GalleryGrid } from "./GalleryGrid";
import { galleryCategories } from "@/lib/catalog";
import { galleryItems } from "@/lib/content";

/**
 * Reads the ?cat= filter from the URL on the client so the gallery page can
 * be pre-built as static HTML (replaces server-side searchParams).
 */
function GalleryFromUrlInner() {
  const { data: websiteContent } = useSiteContent();
  const galleryCategories = websiteContent.catalog.galleryCategories;
  const galleryItems = websiteContent.content.galleryItems;

  const sp = useSearchParams();
  const requested = sp.get("cat") ?? "all";
  const cat = galleryCategories.some((c) => c.value === requested) ? requested : "all";
  return <GalleryGrid key={cat} items={galleryItems} categories={galleryCategories} initial={cat} />;
}

export function GalleryFromUrl() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-ink/60"><CmsText id="t1iznfkh">{"Loading gallery…"}</CmsText></div>}>
      <GalleryFromUrlInner />
    </Suspense>
  );
}
