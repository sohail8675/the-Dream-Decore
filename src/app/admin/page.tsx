"use client";

/**
 * Team dashboard — live booking management.
 *
 * Bookings arrive in real time (Firestore listener): a new booking pops onto
 * this screen instantly while the page is open, no refresh needed.
 * Only the admin account (see verified owner email in NEXT_PUBLIC_ADMIN_EMAILS) can
 * read or change bookings — enforced by firestore.rules as well as here.
 */

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  type Timestamp,
} from "firebase/firestore";
import { CalendarDays, Download, Loader2, Lock, LogIn, LogOut, MessageCircle, Phone, ShieldAlert, Trash2 } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { getFirebaseDb } from "@/lib/firebase";
import { addons, bookingStatuses, coreServices, eventTypeLabel, statusMeta } from "@/lib/catalog";
import { inr } from "@/lib/pricing";
import { site, telHref, waHref } from "@/lib/site";
import { WhatsAppIcon } from "@/components/icons";
import { Logo } from "@/components/Logo";

type BookingDoc = {
  id: string;
  bookingCode: string;
  userId?: string;
  name: string;
  phone: string;
  email?: string | null;
  eventType: string;
  eventDate: string;
  timeSlot: string | null;
  city: string | null;
  venue: string | null;
  venueType?: string;
  guests: number | null;
  level?: string;
  theme?: string | null;
  services: string[];
  addons: string[];
  estimate: number | null;
  status: string;
  adminNote: string | null;
  notes?: string | null;
  createdAt: Timestamp | null;
};

function fmtDate(d: string) {
  return new Date(`${d}T00:00:00`).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
}

function fmtCreated(t: Timestamp | null) {
  if (!t) return "Just now";
  try {
    return t.toDate().toLocaleString("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });
  } catch {
    return "";
  }
}

const csvCell = (v: unknown) => {
  const text = String(v ?? "");
  // Customer text must not become a formula when opened in a spreadsheet.
  const safe = /^[\s]*[=+@-]/.test(text) ? `'${text}` : text;
  return `"${safe.replace(/"/g, '""')}"`;
};

function BookingRow({ b, onChanged }: { b: BookingDoc; onChanged: (msg: string) => void }) {
  const [status, setStatus] = useState(b.status);
  const [note, setNote] = useState(b.adminNote ?? "");
  const [busy, setBusy] = useState(false);
  const meta = statusMeta(b.status);
  const db = getFirebaseDb();

  // Adjust local state when the live document changes underneath us
  // (React-recommended pattern instead of syncing in an effect).
  const [prevStatus, setPrevStatus] = useState(b.status);
  if (b.status !== prevStatus) {
    setPrevStatus(b.status);
    setStatus(b.status);
  }
  const [prevNote, setPrevNote] = useState(b.adminNote ?? "");
  if ((b.adminNote ?? "") !== prevNote) {
    setPrevNote(b.adminNote ?? "");
    setNote(b.adminNote ?? "");
  }

  const save = async (patch: Record<string, unknown>) => {
    if (!db) return;
    setBusy(true);
    try {
      await updateDoc(doc(db, "bookings", b.id), { ...patch, updatedAt: serverTimestamp() });
      onChanged("Booking updated ✅");
    } catch {
      onChanged("Couldn't save — please try again.");
    } finally {
      setBusy(false);
    }
  };

  const remove = async () => {
    if (!db || !window.confirm(`Delete booking ${b.bookingCode}? This cannot be undone.`)) return;
    setBusy(true);
    try {
      await deleteDoc(doc(db, "bookings", b.id));
      onChanged("Booking deleted.");
    } catch {
      onChanged("Couldn't delete — please try again.");
      setBusy(false);
    }
  };

  return (
    <article className="card overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-maroon-700 px-5 py-3.5 text-white">
        <div className="flex items-center gap-3">
          <p className="font-display text-xl font-bold tracking-wide">{b.bookingCode}</p>
          <span className="rounded-full px-3 py-1 text-xs font-bold" style={{ background: meta.color }}>
            {meta.label}
          </span>
          {b.status === "pending" && <span className="animate-pulse rounded-full bg-sun-400 px-2.5 py-1 text-xs font-bold text-ink">NEW</span>}
        </div>
        <p className="text-xs text-white/70">
          Booked: {fmtCreated(b.createdAt)}
        </p>
      </div>

      <div className="grid gap-5 p-5 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-3 text-sm">
          <p className="text-base">
            <b>{b.name}</b>
            {b.email ? <span className="text-ink/55"> · {b.email}</span> : null}
          </p>
          <div className="flex flex-wrap gap-2">
            <a href={telHref.replace(site.phoneE164, `+91${b.phone}`)} className="btn btn-ghost btn-sm">
              <Phone className="h-4 w-4" /> Call {b.phone}
            </a>
            <a href={`https://wa.me/91${b.phone.replace(/\D/g, "").slice(-10)}?text=${encodeURIComponent(`Hi ${b.name}! This is The Dream Decors about your booking ${b.bookingCode}.`)}`} target="_blank" rel="noopener noreferrer" className="btn btn-wa btn-sm">
              <WhatsAppIcon className="h-4 w-4" /> WhatsApp
            </a>
          </div>
          <dl className="grid gap-1.5 text-ink/75 sm:grid-cols-2">
            <div className="flex gap-2">
              <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-maroon-700" />
              <span>
                <b className="text-ink">{eventTypeLabel(b.eventType)}</b> · {fmtDate(b.eventDate)}
                {b.timeSlot ? ` · ${b.timeSlot}` : ""}
              </span>
            </div>
            <div>
              📍 {[b.venue, b.city].filter(Boolean).join(", ") || "—"} · {b.guests ?? "–"} guests
            </div>
          </dl>
          {(b.services.length > 0 || b.addons.length > 0) && (
            <div className="flex flex-wrap gap-1.5">
              {b.services.map((s) => (
                <span key={s} className="rounded-full bg-maroon-50 px-2.5 py-1 text-xs font-semibold text-maroon-800">
                  {coreServices.find((c) => c.slug === s)?.name ?? s}
                </span>
              ))}
              {b.addons.map((a) => (
                <span key={a} className="rounded-full bg-sun-100 px-2.5 py-1 text-xs font-semibold text-maroon-800">
                  {addons.find((x) => x.id === a)?.name ?? a}
                </span>
              ))}
            </div>
          )}
          {b.theme ? <p className="text-ink/70">Theme: {b.theme}</p> : null}
          {b.notes ? <p className="rounded-xl bg-cream p-3 text-ink/75">Customer note: “{b.notes}”</p> : null}
          {b.estimate ? (
            <p className="text-ink/70">
              Estimate: <b className="text-ink">{inr(b.estimate)}</b>
            </p>
          ) : null}
        </div>

        <div className="space-y-3 rounded-2xl bg-cream p-4 ring-1 ring-maroon-100">
          <div>
            <label className="label" htmlFor={`st-${b.id}`}>Booking status</label>
            <select
              id={`st-${b.id}`}
              className="field"
              value={status}
              disabled={busy}
              onChange={(e) => {
                setStatus(e.target.value);
                void save({ status: e.target.value });
              }}
            >
              {bookingStatuses.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="label" htmlFor={`note-${b.id}`}>Note for customer (shows in their account)</label>
            <textarea
              id={`note-${b.id}`}
              className="field resize-none"
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="e.g. Your date is locked! 🎉"
            />
          </div>
          <div className="flex gap-2">
            <button type="button" disabled={busy} onClick={() => void save({ adminNote: note.trim() || null })} className="btn btn-maroon btn-sm flex-1 disabled:opacity-60">
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <MessageCircle className="h-4 w-4" />} Save note
            </button>
            <button type="button" disabled={busy} onClick={() => void remove()} className="btn btn-ghost btn-sm text-red-600 disabled:opacity-60" aria-label={`Delete booking ${b.bookingCode}`}>
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

function Dashboard() {
  const { user, isAdmin, signOutUser } = useAuth();
  const [bookings, setBookings] = useState<BookingDoc[] | null>(null);
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");

  useEffect(() => {
    const db = getFirebaseDb();
    if (!db || !isAdmin) return;
    const q = query(collection(db, "bookings"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(
      q,
      (snap) => {
        setBookings(
          snap.docs.map((d) => {
            const data = d.data() as Omit<BookingDoc, "id">;
            return { ...data, id: d.id };
          }),
        );
      },
      () => setError("Couldn't load bookings. Please check the security rules are published (see README) and refresh."),
    );
    return unsub;
  }, [isAdmin]);

  const stats = useMemo(() => {
    const list = bookings ?? [];
    return {
      total: list.length,
      pending: list.filter((b) => b.status === "pending").length,
      confirmed: list.filter((b) => b.status === "confirmed" || b.status === "in_progress").length,
      completed: list.filter((b) => b.status === "completed").length,
      value: list.filter((b) => b.status !== "cancelled").reduce((sum, b) => sum + (b.estimate ?? 0), 0),
    };
  }, [bookings]);

  const exportCsv = () => {
    const list = bookings ?? [];
    const header = ["Booking ID", "Customer", "Phone", "Email", "Event", "Date", "Time", "Venue", "City", "Guests", "Estimate (INR)", "Status", "Booked on"];
    const rows = list.map((b) =>
      [
        b.bookingCode,
        b.name,
        b.phone,
        b.email ?? "",
        eventTypeLabel(b.eventType),
        b.eventDate,
        b.timeSlot ?? "",
        b.venue ?? "",
        b.city ?? "",
        b.guests ?? "",
        b.estimate ?? "",
        b.status,
        fmtCreated(b.createdAt),
      ]
        .map(csvCell)
        .join(","),
    );
    const blob = new Blob([[header.map(csvCell).join(","), ...rows].join("\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `dream-decors-bookings-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-cream">
      <header className="bg-maroon-800 text-white">
        <div className="container-x flex min-h-16 flex-wrap items-center justify-between gap-4 py-3">
          <Link href="/" aria-label="Back to website">
            <Logo />
          </Link>
          <div className="flex flex-wrap items-center gap-2">
            <span className="hidden text-sm text-white/70 md:inline">{user?.email}</span>
            <Link href="/admin/content" className="btn btn-sun btn-sm">Edit website</Link>
            <button type="button" onClick={exportCsv} disabled={!bookings?.length} className="btn btn-sun btn-sm disabled:opacity-50">
              <Download className="h-4 w-4" /> Excel (CSV)
            </button>
            <button type="button" onClick={() => void signOutUser()} className="btn btn-ghost btn-sm text-white ring-1 ring-white/30">
              <LogOut className="h-4 w-4" /> Logout
            </button>
          </div>
        </div>
      </header>

      <main className="container-x py-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="font-display text-3xl font-bold uppercase text-ink sm:text-4xl">Bookings Dashboard</h1>
            <p className="mt-1 flex items-center gap-2 text-sm text-ink/60">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
              </span>
              Live — new bookings appear here automatically. Keep this tab open.
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-5">
          {[
            { label: "Total bookings", value: stats.total },
            { label: "Pending (new)", value: stats.pending },
            { label: "Confirmed / ongoing", value: stats.confirmed },
            { label: "Completed", value: stats.completed },
            { label: "Pipeline value", value: inr(stats.value) },
          ].map((s) => (
            <div key={s.label} className="card p-4 text-center">
              <p className="font-display text-2xl font-bold text-maroon-700 sm:text-3xl">{s.value}</p>
              <p className="mt-1 text-xs font-bold uppercase tracking-wider text-ink/55">{s.label}</p>
            </div>
          ))}
        </div>

        {toast && (
          <p className="mt-5 rounded-2xl bg-green-50 p-3.5 text-sm font-medium text-green-800 ring-1 ring-green-200" role="status">
            {toast}
          </p>
        )}
        {error && <p className="mt-5 rounded-2xl bg-red-50 p-4 text-sm font-medium text-red-700">{error}</p>}

        <div className="mt-6 space-y-5">
          {bookings === null && !error ? (
            <p className="py-16 text-center text-ink/60">
              <Loader2 className="mr-2 inline h-5 w-5 animate-spin" /> Loading bookings…
            </p>
          ) : bookings && bookings.length === 0 ? (
            <div className="card p-12 text-center">
              <p className="text-5xl" aria-hidden>🎈</p>
              <h2 className="mt-3 font-display text-2xl font-bold uppercase text-maroon-700">No bookings yet</h2>
              <p className="mt-2 text-ink/70">Share your website link — the first booking will appear right here, live.</p>
            </div>
          ) : (
            bookings?.map((b) => <BookingRow key={b.id} b={b} onChanged={setToast} />)
          )}
        </div>

        <p className="mt-10 text-center text-sm text-ink/55">
          Customers also reach you on WhatsApp at {site.phoneDisplay}. Tip: keep this dashboard open on your phone during the day.
        </p>
      </main>
    </div>
  );
}

export default function AdminPage() {
  const { enabled, user, loading, isAdmin } = useAuth();

  if (loading) {
    return (
      <div className="grid min-h-screen place-items-center bg-cream p-6 text-center">
        <p className="text-ink/60">
          <Loader2 className="mr-2 inline h-6 w-6 animate-spin" /> Loading…
        </p>
      </div>
    );
  }

  if (!enabled) {
    return (
      <div className="grid min-h-screen place-items-center bg-cream p-6 text-center">
        <div className="card max-w-md p-8">
          <Lock className="mx-auto h-10 w-10 text-maroon-700" />
          <h1 className="mt-3 font-display text-2xl font-bold uppercase text-maroon-700">Dashboard not switched on yet</h1>
          <p className="mt-2 text-ink/70">
            The owner still needs to connect the free Firebase database (see README → Firebase setup). Until then,
            bookings arrive on WhatsApp at {site.phoneDisplay}.
          </p>
          <Link href="/" className="btn btn-maroon mt-5">Back to website</Link>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="grid min-h-screen place-items-center bg-cream p-6 text-center">
        <div className="card max-w-md p-8">
          <Lock className="mx-auto h-10 w-10 text-maroon-700" />
          <h1 className="mt-3 font-display text-2xl font-bold uppercase text-maroon-700">Admin login required</h1>
          <p className="mt-2 text-ink/70">Please login with the admin account to view bookings.</p>
          <Link href="/login?next=/admin" className="btn btn-maroon mt-5">
            <LogIn className="h-5 w-5" /> Login
          </Link>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="grid min-h-screen place-items-center bg-cream p-6 text-center">
        <div className="card max-w-md p-8">
          <ShieldAlert className="mx-auto h-10 w-10 text-red-600" />
          <h1 className="mt-3 font-display text-2xl font-bold uppercase text-maroon-700">Not authorized</h1>
          <p className="mt-2 text-ink/70">
            This account ({user.email}) is a visitor account. The dashboard is only for the team admin account.
          </p>
          <div className="mt-5 flex justify-center gap-2">
            <Link href="/account" className="btn btn-maroon btn-sm">My Bookings</Link>
            <Link href="/" className="btn btn-ghost btn-sm">Home</Link>
          </div>
        </div>
      </div>
    );
  }

  return <Dashboard />;
}
