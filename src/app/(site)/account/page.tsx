"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { collection, onSnapshot, query, where, type Timestamp } from "firebase/firestore";
import { CalendarCheck, CalendarDays, Loader2, LogIn, LogOut, MapPin, Users } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { getFirebaseDb } from "@/lib/firebase";
import { bookingStatuses, coreServices, addons, eventTypeLabel, statusMeta } from "@/lib/catalog";
import { inr } from "@/lib/pricing";
import { site, telHref, waHref } from "@/lib/site";
import { PageHero } from "@/components/decor";
import { WhatsAppIcon } from "@/components/icons";

type BookingDoc = {
  id: string;
  bookingCode: string;
  name: string;
  phone: string;
  eventType: string;
  eventDate: string;
  timeSlot: string | null;
  city: string | null;
  venue: string | null;
  guests: number | null;
  status: string;
  estimate: number | null;
  services: string[];
  addons: string[];
  adminNote: string | null;
  createdAt: Timestamp | null;
};

function BookingCard({ b }: { b: BookingDoc }) {
  const meta = statusMeta(b.status);
  const flow = bookingStatuses.filter((s) => s.value !== "cancelled");
  const idx = flow.findIndex((s) => s.value === b.status);
  const pretty = (d: string) => new Date(`${d}T00:00:00`).toLocaleDateString("en-IN", { dateStyle: "medium" });

  return (
    <article className="card animate-pop overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-maroon-700 px-5 py-4 text-white">
        <div>
          <p className="text-[11px] uppercase tracking-widest text-white/70">Booking</p>
          <p className="font-display text-2xl font-bold tracking-wide">{b.bookingCode}</p>
        </div>
        <span className="rounded-full px-3.5 py-1.5 text-sm font-bold" style={{ background: meta.color }}>
          {meta.label}
        </span>
      </div>
      <div className="p-5">
        {b.status === "cancelled" ? (
          <p className="rounded-2xl bg-red-50 p-4 text-red-700">This booking was cancelled. Please contact us if this is unexpected.</p>
        ) : (
          <ol className="grid gap-3 sm:grid-cols-4">
            {flow.map((s, i) => (
              <li key={s.value} className="flex items-center gap-2.5 sm:flex-col sm:text-center">
                <span
                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm font-bold ${i <= idx ? "text-white" : "bg-maroon-50 text-maroon-300"}`}
                  style={i <= idx ? { background: s.color } : undefined}
                >
                  {i < idx ? "✓" : i + 1}
                </span>
                <span className={`text-sm font-semibold ${i <= idx ? "text-ink" : "text-ink/40"}`}>{s.label}</span>
              </li>
            ))}
          </ol>
        )}
        {b.adminNote && (
          <div className="mt-4 rounded-2xl bg-sun-50 p-4 ring-1 ring-sun-200">
            <p className="text-xs font-bold uppercase tracking-wider text-maroon-700">Message from our team</p>
            <p className="mt-1 text-ink/80">{b.adminNote}</p>
          </div>
        )}
        <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
          <div className="flex items-center gap-2">
            <CalendarDays className="h-4 w-4 shrink-0 text-maroon-700" />
            <dd>
              <b>{eventTypeLabel(b.eventType)}</b> · {pretty(b.eventDate)}
            </dd>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0 text-maroon-700" />
            <dd>{[b.venue, b.city].filter(Boolean).join(", ") || "Venue to be confirmed"}</dd>
          </div>
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 shrink-0 text-maroon-700" />
            <dd>
              {b.guests ?? "–"} guests{b.timeSlot ? ` · ${b.timeSlot}` : ""}
            </dd>
          </div>
        </dl>
        {(b.services.length > 0 || b.addons.length > 0) && (
          <div className="mt-3 flex flex-wrap gap-2">
            {b.services.map((s) => (
              <span key={s} className="rounded-full bg-maroon-50 px-3 py-1 text-xs font-semibold text-maroon-800">
                {coreServices.find((c) => c.slug === s)?.name ?? s}
              </span>
            ))}
            {b.addons.map((a) => (
              <span key={a} className="rounded-full bg-sun-100 px-3 py-1 text-xs font-semibold text-maroon-800">
                {addons.find((x) => x.id === a)?.name ?? a}
              </span>
            ))}
          </div>
        )}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          {b.estimate ? (
            <p className="text-sm text-ink/70">
              Estimated budget: <b className="text-ink">{inr(b.estimate)}</b> (final quote shared by our team)
            </p>
          ) : (
            <span />
          )}
          <a href={waHref(`Hi! I'm checking on my booking ${b.bookingCode}.`)} target="_blank" rel="noopener noreferrer" className="btn btn-wa btn-sm">
            <WhatsAppIcon className="h-4 w-4" /> Ask on WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}

function AccountInner() {
  const { enabled, user, loading, signOutUser } = useAuth();
  const [bookings, setBookings] = useState<BookingDoc[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const db = getFirebaseDb();
    if (!enabled || !user || !db) return;
    const q = query(collection(db, "bookings"), where("userId", "==", user.uid));
    const unsub = onSnapshot(
      q,
      (snap) =>
        setBookings(
          snap.docs.map((d) => {
            const data = d.data() as Omit<BookingDoc, "id">;
            return { ...data, id: d.id };
          }).sort((a, b) => (b.createdAt?.toMillis() ?? 0) - (a.createdAt?.toMillis() ?? 0)),
        ),
      () => setError("Couldn't load your bookings right now. Please try again in a moment."),
    );
    return unsub;
  }, [enabled, user]);

  if (loading) {
    return (
      <p className="py-20 text-center text-ink/60">
        <Loader2 className="mr-2 inline h-5 w-5 animate-spin" /> Loading your account…
      </p>
    );
  }

  if (!enabled) {
    return (
      <div className="card mx-auto max-w-md p-8 text-center">
        <p className="text-5xl" aria-hidden>🎈</p>
        <h2 className="mt-4 font-display text-2xl font-bold uppercase text-maroon-700">Accounts coming soon</h2>
        <p className="mt-2 text-ink/70">Online accounts are being switched on. You can still book instantly on WhatsApp:</p>
        <a href={waHref("Hi The Dream Decors! I want to book an event decoration.")} target="_blank" rel="noopener noreferrer" className="btn btn-wa mt-5">
          <WhatsAppIcon className="h-5 w-5" /> Book on WhatsApp
        </a>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="card mx-auto max-w-md p-8 text-center">
        <h2 className="font-display text-2xl font-bold uppercase text-maroon-700">Please login first</h2>
        <p className="mt-2 text-ink/70">Login with your free account to see your bookings and their live status.</p>
        <Link href="/login?next=/account" className="btn btn-maroon mt-5">
          <LogIn className="h-5 w-5" /> Login / Sign up
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm text-ink/60">
            Logged in as <b className="text-ink">{user.displayName || user.email}</b>
          </p>
          <h2 className="font-display text-3xl font-bold uppercase text-ink">My Bookings</h2>
          <p className="mt-1 break-all text-xs text-ink/50">Your account ID: {user.uid}</p>
        </div>
        <div className="flex gap-2">
          <Link href="/book" className="btn btn-maroon btn-sm">
            <CalendarCheck className="h-4 w-4" /> New booking
          </Link>
          <button type="button" onClick={() => void signOutUser()} className="btn btn-ghost btn-sm">
            <LogOut className="h-4 w-4" /> Logout
          </button>
        </div>
      </div>

      {error && <p className="mb-6 rounded-2xl bg-red-50 p-4 text-sm font-medium text-red-700">{error}</p>}

      {bookings === null && !error ? (
        <p className="py-14 text-center text-ink/60">
          <Loader2 className="mr-2 inline h-5 w-5 animate-spin" /> Loading your bookings…
        </p>
      ) : bookings && bookings.length === 0 ? (
        <div className="card p-10 text-center">
          <p className="text-5xl" aria-hidden>🎈</p>
          <h3 className="mt-3 font-display text-2xl font-bold uppercase text-maroon-700">No bookings yet</h3>
          <p className="mt-2 text-ink/70">When you book an event, it will appear here with live status updates.</p>
          <Link href="/book" className="btn btn-maroon mt-5">
            <CalendarCheck className="h-5 w-5" /> Book your event
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {bookings?.map((b) => (
            <BookingCard key={b.id} b={b} />
          ))}
        </div>
      )}

      <p className="mt-8 text-center text-sm text-ink/60">
        Questions about a booking? Call <a href={telHref} className="font-bold text-maroon-700 underline underline-offset-4">{site.phoneDisplay}</a> or WhatsApp us anytime.
      </p>
    </div>
  );
}

export default function AccountPage() {
  const { user } = useAuth();
  return (
    <>
      <PageHero
        title="My Account"
        script="Your celebrations, all in one place"
        subtitle="See every booking you've made with us and follow its status live — from request to celebration day."
        crumbs={[{ label: "My Account" }]}
      />
      <section className="py-14 sm:py-16">
        <div className="container-x">
          <AccountInner key={user?.uid ?? "anon"} />
        </div>
      </section>
    </>
  );
}
