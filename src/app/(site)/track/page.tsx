import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/decor";
import { TrackForm } from "@/components/forms";
import { WhatsAppIcon } from "@/components/icons";
import { site, waHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Track Your Booking",
  description: "Check the status of your decoration booking with The Dream Decors using your booking ID.",
};

export default async function TrackPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const code = typeof sp.code === "string" ? sp.code : "";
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
          <TrackForm initialCode={code} />
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              { t: "Lost your booking ID?", d: "WhatsApp us your name and event date — we'll find it for you." },
              { t: "Need to change something?", d: "Date, venue or theme changes are easy — just tell us early." },
              { t: "No booking yet?", d: "It takes under 2 minutes to request your date online." },
            ].map((c) => (
              <div key={c.t} className="rounded-3xl bg-white p-5 ring-1 ring-maroon-100">
                <h3 className="font-semibold text-ink">{c.t}</h3>
                <p className="mt-1 text-sm text-ink/65">{c.d}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={waHref("Hi! I need help with my booking.")} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
              <WhatsAppIcon className="h-5 w-5" /> WhatsApp {site.phoneDisplay}
            </a>
            <Link href="/book" className="btn btn-maroon">
              Book an event
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
