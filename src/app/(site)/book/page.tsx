import type { Metadata } from "next";
import { BookFromUrl } from "@/components/BookFromUrl";
import { PageHero } from "@/components/decor";

export const metadata: Metadata = {
  title: "Book Your Event",
  description: "Book wedding, birthday, party plot, stage, entry, indoor & outdoor decoration with The Dream Decors, Kadapa. Instant estimate and date availability.",
};

export default function BookPage() {
  return (
    <>
      <PageHero
        title="Book Your Event"
        script="Let's make it magical"
        subtitle="Four quick steps — check your date, choose your décor and get an instant estimate. We'll confirm everything personally."
        crumbs={[{ label: "Book" }]}
      />
      <section className="py-14 sm:py-16">
        <div className="container-x">
          <BookFromUrl />
        </div>
      </section>
    </>
  );
}
