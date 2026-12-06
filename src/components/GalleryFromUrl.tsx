"use client";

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
  const sp = useSearchParams();
  const requested = sp.get("cat") ?? "all";
  const cat = galleryCategories.some((c) => c.value === requested) ? requested : "all";
  return <GalleryGrid key={cat} items={galleryItems} categories={galleryCategories} initial={cat} />;
}

export function GalleryFromUrl() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-ink/60">Loading gallery…</div>}>
      <GalleryFromUrlInner />
    </Suspense>
  );
}
