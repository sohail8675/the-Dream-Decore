"use client";
import { useSiteContent } from "@/lib/cms/context";
import { CmsText } from "@/lib/cms/context";
import { Quote } from "lucide-react";
import { CtaBanner, PageHero, Stars } from "@/components/decor";
import { ReviewForm } from "@/components/forms";
import { Img } from "@/components/Img";

import { delay } from "@/lib/ui";



export default function ReviewsPage() {
  const { data: websiteContent } = useSiteContent();
  const reviews = websiteContent.content.seedReviews.filter(r => r.approved);
  const stats = {
    total: reviews.length,
    average: reviews.length ? reviews.reduce((n, r) => n + r.rating, 0) / reviews.length : 0,
    distribution: [5, 4, 3, 2, 1].map(stars => ({ stars, count: reviews.filter(r => r.rating === stars).length })),
  };
  const max = Math.max(1, ...stats.distribution.map((d) => d.count));

  return (
    <>
      <PageHero title="Reviews" script="Kind words from happy families" subtitle="Real experiences from weddings, birthdays, surprises and celebrations we've decorated." crumbs={[{ label: "Reviews" }]} />

      <section className="py-14">
        <div className="container-x grid gap-6 lg:grid-cols-[360px_1fr]">
          <div className="rounded-[2rem] bg-maroon-700 p-8 text-center text-white shadow-xl" data-reveal="left">
            <p className="font-display text-7xl font-bold text-sun-300">{stats.average.toFixed(1)}</p>
            <div className="mt-2 flex justify-center">
              <Stars rating={stats.average} className="h-6 w-6" />
            </div>
            <p className="mt-2 text-sm text-white/75"><CmsText id="t9ket0l">{"Based on "}</CmsText><CmsText>{stats.total}</CmsText> <CmsText id="t14yxn8v">{"approved reviews"}</CmsText></p>
            <div className="mt-6 space-y-2 text-left">
              {stats.distribution.map((d) => (
                <div key={d.stars} className="flex items-center gap-3 text-sm">
                  <span className="w-10 shrink-0"><CmsText>{d.stars}</CmsText> ★</span>
                  <span className="h-2.5 flex-1 overflow-hidden rounded-full bg-white/15">
                    <span className="block h-full rounded-full bg-sun" style={{ width: `${(d.count / max) * 100}%` }} />
                  </span>
                  <span className="w-6 text-right text-white/70"><CmsText>{d.count}</CmsText></span>
                </div>
              ))}
            </div>
            <a href="#write" className="btn btn-sun mt-8 w-full">
              <CmsText id="t1vv1l6x">{"Write a review"}</CmsText></a>
          </div>

          <div className="columns-1 gap-5 md:columns-2">
            {reviews.map((r, i) => (
              <figure data-cms-card key={`${r.name}-${i}`} data-reveal style={delay((i % 4) * 70)} className="relative mb-5 break-inside-avoid rounded-[2rem] bg-white p-6 ring-1 ring-maroon-100">
                <Quote className="absolute right-5 top-5 h-8 w-8 text-sun-300" />
                <Stars rating={r.rating} />
                <blockquote className="mt-3 leading-relaxed text-ink/80">“<CmsText>{r.message}</CmsText>”</blockquote>
                <figcaption className="mt-4 flex items-center gap-3 border-t border-maroon-50 pt-4">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-sun font-display text-lg font-bold text-maroon-800">{r.name.charAt(0)}</span>
                  <span>
                    <span className="block font-semibold text-ink"><CmsText>{r.name}</CmsText></span>
                    <span className="block text-xs text-ink/55">{[r.eventType, r.location].filter(Boolean).join(" · ")}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="write" className="scroll-mt-24 bg-white py-20">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div className="relative hidden lg:block" data-reveal="left">
            <div className="overflow-hidden rounded-[2.5rem] bg-sunburst px-8 pt-10 shadow-2xl">
              <p className="font-script text-4xl text-maroon-700"><CmsText id="tern0un">{"Thank you for the love!"}</CmsText></p>
              <p className="mt-2 max-w-sm text-ink/70"><CmsText id="t1xvy9s6">{"Your words help other families trust us with their special day — and they make our whole team smile."}</CmsText></p>
              <Img src="/images/home-team-cutout.webp" alt="The Dream Decors team" className="mx-auto mt-6 h-80 w-auto" />
            </div>
          </div>
          <div className="card p-6 sm:p-10" data-reveal="right">
            <p className="font-script text-3xl text-maroon-700"><CmsText id="t1hnk4rv">{"Celebrated with us?"}</CmsText></p>
            <h2 className="font-display text-4xl font-bold uppercase text-ink"><CmsText id="t1vv1l6x">{"Write a review"}</CmsText></h2>
            <p className="mb-6 mt-2 text-sm text-ink/60"><CmsText id="tvdprrt">{"Reviews appear after a quick check by our team."}</CmsText></p>
            <ReviewForm />
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
