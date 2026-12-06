"use client";

import Link from "next/link";
import { site, telHref, waHref } from "@/lib/site";

/**
 * Friendly safety net: if any page ever fails to load, visitors see this
 * simple message (with call/WhatsApp buttons) instead of a blank error.
 */
export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="grid min-h-[70vh] place-items-center bg-cream p-6 text-center">
      <div className="max-w-md">
        <p className="text-6xl" aria-hidden>
          🎈
        </p>
        <h1 className="mt-4 font-display text-3xl font-bold uppercase text-maroon-700">Something went wrong</h1>
        <p className="mt-3 text-ink/75">
          Sorry about that — please try again in a moment. If the problem continues, reach us directly and we&apos;ll
          happily help plan your event.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={reset} className="btn btn-maroon">
            Try again
          </button>
          <a href={waHref()} target="_blank" rel="noreferrer" className="btn btn-sun">
            WhatsApp us
          </a>
          <a href={telHref} className="btn btn-ghost">
            Call {site.phoneDisplay}
          </a>
        </div>
        <Link href="/" className="mt-6 inline-block text-sm font-semibold text-maroon-700 underline underline-offset-4">
          ← Back to home page
        </Link>
      </div>
    </div>
  );
}
