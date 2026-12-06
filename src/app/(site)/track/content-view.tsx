"use client";
import { CmsText } from "@/lib/cms/context";
import { useSiteContent } from "@/lib/cms/context";
import Link from "next/link";
import { PageHero } from "@/components/decor";
import { TrackFromUrlSuspense } from "@/components/forms";
import { WhatsAppIcon } from "@/components/icons";
import { site, waHref } from "@/lib/site";



export default function TrackPage() {
  const { data: websiteContent } = useSiteContent();
  const site = websiteContent.site;
  const waHref = (text = "Hi! I would like to plan an event.") => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

  return (
    <>
      <PageHero
        title="Track Booking"
        script="Your celebration, step by step"
        subtitle="Enter the booking ID you received (e.g. DD-AB12CD) and the mobile number you booked with."
        crumbs={[{ label: "Track Booking" }]}
      />
      <section className="py-14 sm:py-16">
        <div className="container-x max-w-4xl">
          <TrackFromUrlSuspense />
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              { t: "Lost your booking ID?", d: "WhatsApp us your name and event date — we'll find it for you." },
              { t: "Need to change something?", d: "Date, venue or theme changes are easy — just tell us early." },
              { t: "No booking yet?", d: "It takes under 2 minutes to request your date online." },
            ].map((c) => (
              <div key={c.t} className="rounded-3xl bg-white p-5 ring-1 ring-maroon-100">
                <h3 className="font-semibold text-ink"><CmsText>{c.t}</CmsText></h3>
                <p className="mt-1 text-sm text-ink/65"><CmsText>{c.d}</CmsText></p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={waHref("Hi! I need help with my booking.")} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
              <WhatsAppIcon className="h-5 w-5" /> <CmsText id="t1d5zzif">{"WhatsApp "}</CmsText><CmsText>{site.phoneDisplay}</CmsText>
            </a>
            <Link href="/book" className="btn btn-maroon">
              <CmsText id="t1gvn2h3">{"Book an event"}</CmsText></Link>
          </div>
        </div>
      </section>
    </>
  );
}
