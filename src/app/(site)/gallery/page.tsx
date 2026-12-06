import type { Metadata } from "next";
import { CtaBanner, PageHero } from "@/components/decor";
import { GalleryFromUrl } from "@/components/GalleryFromUrl";
import { InstagramSection } from "@/components/home/sections";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photos of wedding, birthday, party plot, entry, indoor, outdoor decorations and grand entries by The Dream Decors, Kadapa.",
};

export default function GalleryPage() {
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
          <GalleryFromUrl />
        </div>
      </section>
      <InstagramSection />
      <CtaBanner title="Loved what you saw?" subtitle="Let's create something just as beautiful for your celebration." />
    </>
  );
}
