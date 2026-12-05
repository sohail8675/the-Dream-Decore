import type { Metadata } from "next";
import { CtaBanner, PageHero } from "@/components/decor";
import { GalleryGrid } from "@/components/GalleryGrid";
import { InstagramSection } from "@/components/home/sections";
import { galleryCategories } from "@/lib/catalog";
import { galleryItems } from "@/lib/content";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photos of wedding, birthday, party plot, entry, indoor, outdoor decorations and grand entries by The Dream Decors, Kadapa.",
};

export default async function GalleryPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const requested = typeof sp.cat === "string" ? sp.cat : "all";
  const cat = galleryCategories.some((c) => c.value === requested) ? requested : "all";

  return (
    <>
      <PageHero
        title="Gallery"
        script="Moments we've decorated"
        subtitle="Wedding · Birthday · Party Plot · Entry · Indoor · Outdoor — plus our signature Fog, Pyro & Car grand entries. Tap any photo to view it full screen."
        crumbs={[{ label: "Gallery" }]}
      />
      <section className="py-14 sm:py-16">
        <div className="container-x">
          <GalleryGrid key={cat} items={galleryItems} categories={galleryCategories} initial={cat} />
        </div>
      </section>
      <InstagramSection />
      <CtaBanner title="Loved what you saw?" subtitle="Let's create something just as beautiful for your celebration." />
    </>
  );
}
