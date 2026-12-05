"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState, useTransition, type FormEvent, type ReactNode } from "react";
import {
  CalendarDays, ClipboardList, Copy, Download, ExternalLink, Eye, EyeOff, Image as ImageIcon, Inbox, IndianRupee,
  LayoutDashboard, Loader2, LogOut, Mail, MapPin, Phone, Plus, Search, Star, Trash2, Users,
} from "lucide-react";
import * as A from "./actions";
import { HiBadge } from "@/components/decor";
import { Img } from "@/components/Img";
import { LogoMark } from "@/components/Logo";
import { WhatsAppIcon } from "@/components/icons";
import type { Booking, Inquiry, PortfolioEvent, Review, Subscriber } from "@/db/schema";
import { addons, bookingStatuses, coreServices, eventTypeLabel, portfolioCategories, statusMeta } from "@/lib/catalog";
import { inr } from "@/lib/pricing";

type Ser<T> = { [K in keyof T]: T[K] extends Date ? string : T[K] };
export type AdminData = {
  bookings: Ser<Booking>[];
  inquiries: Ser<Inquiry>[];
  reviews: Ser<Review>[];
  events: Ser<PortfolioEvent>[];
  subscribers: Ser<Subscriber>[];
};

type Tab = "overview" | "bookings" | "inquiries" | "reviews" | "portfolio" | "subscribers";

const todayIST = () => new Date(Date.now() + 330 * 60 * 1000).toISOString().slice(0, 10);
const fmtDate = (d: string) => new Date(d.length === 10 ? `${d}T00:00:00` : d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
const fmtDateTime = (d: string) => new Date(d).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
const wa = (phone: string, text: string) => `https://wa.me/91${phone.replace(/\D/g, "").slice(-10)}?text=${encodeURIComponent(text)}`;

function StatCard({ label, value, icon, tone }: { label: string; value: ReactNode; icon: ReactNode; tone: string }) {
  return (
    <div className="flex items-center gap-4 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-maroon-100">
      <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl ${tone}`}>{icon}</span>
      <div>
        <p className="font-display text-3xl font-bold leading-none text-ink">{value}</p>
        <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-ink/50">{label}</p>
      </div>
    </div>
  );
}

export function AdminDashboard({ data }: { data: AdminData }) {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("overview");
  const [pending, start] = useTransition();
  const [busyId, setBusyId] = useState<string | null>(null);

  const run = (key: string, fn: () => Promise<unknown>) => {
    setBusyId(key);
    start(async () => {
      await fn();
      router.refresh();
      setBusyId(null);
    });
  };
  const confirmRun = (msg: string, key: string, fn: () => Promise<unknown>) => {
    if (window.confirm(msg)) run(key, fn);
  };

  const today = todayIST();
  const active = data.bookings.filter((b) => ["pending", "confirmed", "in_progress"].includes(b.status));
  const upcoming = active.filter((b) => b.eventDate >= today).sort((a, b) => a.eventDate.localeCompare(b.eventDate));
  const pipeline = active.reduce((a, b) => a + (b.estimate ?? 0), 0);
  const newInquiries = data.inquiries.filter((i) => i.status === "new").length;
  const pendingReviews = data.reviews.filter((r) => !r.approved).length;

  const byType = useMemo(() => {
    const m: Record<string, number> = {};
    for (const b of data.bookings) m[b.eventType] = (m[b.eventType] ?? 0) + 1;
    return Object.entries(m).sort((a, b) => b[1] - a[1]).slice(0, 6);
  }, [data.bookings]);
  const byStatus = bookingStatuses.map((s) => ({ ...s, count: data.bookings.filter((b) => b.status === s.value).length }));

  const tabs: { id: Tab; label: string; icon: ReactNode; badge?: number }[] = [
    { id: "overview", label: "Overview", icon: <LayoutDashboard className="h-5 w-5" /> },
    { id: "bookings", label: "Bookings", icon: <CalendarDays className="h-5 w-5" />, badge: data.bookings.filter((b) => b.status === "pending").length },
    { id: "inquiries", label: "Inquiries", icon: <Inbox className="h-5 w-5" />, badge: newInquiries },
    { id: "reviews", label: "Reviews", icon: <Star className="h-5 w-5" />, badge: pendingReviews },
    { id: "portfolio", label: "Portfolio", icon: <ImageIcon className="h-5 w-5" /> },
    { id: "subscribers", label: "Subscribers", icon: <Users className="h-5 w-5" /> },
  ];

  return (
    <div className="min-h-screen bg-cream">
      <header className="sticky top-0 z-30 border-b border-maroon-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4">
          <Link href="/" className="flex items-center gap-2">
            <LogoMark className="h-10 w-auto" />
            <span className="leading-none">
              <span className="block font-brand text-xl text-ink">The Dream Decors</span>
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-maroon-700">Team Dashboard</span>
            </span>
          </Link>
          <div className="flex items-center gap-2">
            {pending && <Loader2 className="h-5 w-5 animate-spin text-maroon-700" />}
            <Link href="/" target="_blank" className="btn btn-ghost btn-sm hidden sm:inline-flex">
              <ExternalLink className="h-4 w-4" /> View site
            </Link>
            <form action={A.logout}>
              <button type="submit" className="btn btn-maroon btn-sm">
                <LogOut className="h-4 w-4" /> Logout
              </button>
            </form>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-6">
        {/* welcome banner with the two faces from the card */}
        <section className="relative overflow-hidden rounded-[2rem] bg-sunburst px-6 pt-6 shadow-lg sm:px-10">
          <div className="grid items-end gap-4 md:grid-cols-[1fr_auto]">
            <div className="pb-6 sm:pb-8">
              <p className="font-fun text-4xl text-ink sm:text-5xl">Hi! Welcome back</p>
              <p className="mt-1 font-script text-2xl text-maroon-700">Team Dream Decors</p>
              <p className="mt-3 max-w-xl text-sm text-ink/75">
                {new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })} · You have{" "}
                <b>{upcoming.length}</b> upcoming events, <b>{newInquiries}</b> new inquiries and <b>{pendingReviews}</b> reviews awaiting approval.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <button type="button" onClick={() => setTab("bookings")} className="btn btn-maroon btn-sm">
                  Manage bookings
                </button>
                <button type="button" onClick={() => setTab("portfolio")} className="btn btn-ghost btn-sm">
                  <Plus className="h-4 w-4" /> Add event
                </button>
              </div>
            </div>
            <div className="relative hidden w-56 md:block">
              <HiBadge className="absolute -left-10 top-2 z-10" size="text-4xl" arrow={false} />
              <Img src="/images/founders-sm.webp" alt="The Dream Decors founders" className="relative w-full" loading="eager" />
            </div>
          </div>
        </section>

        <div className="mt-6 grid gap-6 lg:grid-cols-[220px_1fr]">
          <nav className="no-scrollbar flex gap-2 overflow-x-auto lg:flex-col" aria-label="Dashboard sections">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`flex shrink-0 items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition ${tab === t.id ? "bg-maroon-700 text-white shadow-[0_3px_0_#430f13]" : "bg-white text-ink ring-1 ring-maroon-100 hover:bg-sun-50"}`}
              >
                {t.icon}
                {t.label}
                {t.badge ? <span className={`ml-auto rounded-full px-2 py-0.5 text-xs ${tab === t.id ? "bg-sun text-maroon-900" : "bg-maroon-700 text-white"}`}>{t.badge}</span> : null}
              </button>
            ))}
          </nav>

          <main className="min-w-0">
            {tab === "overview" && (
              <div className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  <StatCard label="Total bookings" value={data.bookings.length} icon={<ClipboardList className="h-6 w-6" />} tone="bg-maroon-700 text-sun-300" />
                  <StatCard label="Upcoming events" value={upcoming.length} icon={<CalendarDays className="h-6 w-6" />} tone="bg-blue-100 text-blue-700" />
                  <StatCard label="Pipeline value" value={inr(pipeline)} icon={<IndianRupee className="h-6 w-6" />} tone="bg-green-100 text-green-700" />
                  <StatCard label="New inquiries" value={newInquiries} icon={<Inbox className="h-6 w-6" />} tone="bg-sun text-maroon-800" />
                </div>
                <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
                  <div className="rounded-3xl bg-white p-6 ring-1 ring-maroon-100">
                    <h2 className="font-display text-xl font-bold uppercase text-ink">Upcoming events</h2>
                    {upcoming.length ? (
                      <ul className="mt-4 divide-y divide-maroon-50">
                        {upcoming.slice(0, 8).map((b) => (
                          <li key={b.id} className="flex items-center gap-4 py-3">
                            <div className="w-14 shrink-0 rounded-xl bg-sun-100 py-1.5 text-center">
                              <p className="font-display text-xl font-bold leading-none text-maroon-800">{b.eventDate.slice(8, 10)}</p>
                              <p className="text-[10px] font-bold uppercase text-maroon-700">{new Date(`${b.eventDate}T00:00:00`).toLocaleDateString("en-IN", { month: "short" })}</p>
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="truncate font-semibold text-ink">
                                {b.name} · {eventTypeLabel(b.eventType)}
                              </p>
                              <p className="truncate text-xs text-ink/55">
                                {[b.venue, b.city].filter(Boolean).join(", ") || "Venue TBC"} · {b.guests ?? "–"} guests
                              </p>
                            </div>
                            <span className="rounded-full px-2.5 py-1 text-[11px] font-bold text-white" style={{ background: statusMeta(b.status).color }}>
                              {statusMeta(b.status).label}
                            </span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-4 text-sm text-ink/60">No upcoming events yet — new online bookings will appear here.</p>
                    )}
                  </div>
                  <div className="space-y-6">
                    <div className="rounded-3xl bg-white p-6 ring-1 ring-maroon-100">
                      <h2 className="font-display text-xl font-bold uppercase text-ink">Bookings by status</h2>
                      <ul className="mt-4 space-y-3">
                        {byStatus.map((s) => (
                          <li key={s.value} className="text-sm">
                            <div className="flex justify-between">
                              <span className="font-medium text-ink/80">{s.label}</span>
                              <span className="font-bold">{s.count}</span>
                            </div>
                            <div className="mt-1 h-2 overflow-hidden rounded-full bg-maroon-50">
                              <div className="h-full rounded-full" style={{ width: `${data.bookings.length ? (s.count / data.bookings.length) * 100 : 0}%`, background: s.color }} />
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-3xl bg-white p-6 ring-1 ring-maroon-100">
                      <h2 className="font-display text-xl font-bold uppercase text-ink">Top event types</h2>
                      {byType.length ? (
                        <ul className="mt-4 space-y-2 text-sm">
                          {byType.map(([t, c]) => (
                            <li key={t} className="flex items-center justify-between rounded-xl bg-cream px-3 py-2">
                              <span>{eventTypeLabel(t)}</span>
                              <b>{c}</b>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="mt-3 text-sm text-ink/60">No data yet.</p>
                      )}
                    </div>
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-3">
                  <StatCard label="Reviews pending" value={pendingReviews} icon={<Star className="h-6 w-6" />} tone="bg-amber-100 text-amber-700" />
                  <StatCard label="Portfolio events" value={data.events.length} icon={<ImageIcon className="h-6 w-6" />} tone="bg-purple-100 text-purple-700" />
                  <StatCard label="Subscribers" value={data.subscribers.length} icon={<Mail className="h-6 w-6" />} tone="bg-pink-100 text-pink-700" />
                </div>
              </div>
            )}

            {tab === "bookings" && <BookingsPanel bookings={data.bookings} run={run} confirmRun={confirmRun} busyId={busyId} />}

            {tab === "inquiries" && (
              <div className="space-y-4">
                <h2 className="font-display text-2xl font-bold uppercase text-ink">Inquiries & callbacks</h2>
                {data.inquiries.length === 0 && <Empty text="No inquiries yet." />}
                {data.inquiries.map((q) => (
                  <div key={q.id} className={`rounded-3xl bg-white p-5 ring-1 ${q.status === "new" ? "ring-2 ring-sun-500" : "ring-maroon-100"}`}>
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase ${q.kind === "callback" ? "bg-blue-100 text-blue-700" : "bg-maroon-50 text-maroon-700"}`}>{q.kind}</span>
                          <p className="font-semibold text-ink">{q.name}</p>
                          <span className="text-xs text-ink/50">{fmtDateTime(q.createdAt)}</span>
                        </div>
                        <p className="mt-1 text-sm text-ink/60">
                          {q.phone}
                          {q.email ? ` · ${q.email}` : ""}
                          {q.subject ? ` · ${q.subject}` : ""}
                          {q.preferredTime ? ` · Prefers: ${q.preferredTime}` : ""}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <select value={q.status} onChange={(e) => run(`iq-${q.id}`, () => A.setInquiryStatus(q.id, e.target.value))} className="rounded-xl border-2 border-maroon-100 px-2 py-1.5 text-sm">
                          <option value="new">New</option>
                          <option value="read">Read</option>
                          <option value="replied">Replied</option>
                        </select>
                        <a href={`tel:+91${q.phone}`} className="grid h-9 w-9 place-items-center rounded-full bg-maroon-700 text-white" aria-label="Call">
                          <Phone className="h-4 w-4" />
                        </a>
                        <a href={wa(q.phone, `Hi ${q.name}! This is The Dream Decors, replying to your enquiry.`)} target="_blank" rel="noopener noreferrer" className="grid h-9 w-9 place-items-center rounded-full bg-wa text-white" aria-label="WhatsApp">
                          <WhatsAppIcon className="h-4 w-4" />
                        </a>
                        <button type="button" onClick={() => confirmRun("Delete this inquiry?", `iqd-${q.id}`, () => A.deleteInquiry(q.id))} className="grid h-9 w-9 place-items-center rounded-full bg-red-50 text-red-600" aria-label="Delete">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    {q.message && <p className="mt-3 rounded-2xl bg-cream p-3 text-sm text-ink/80">{q.message}</p>}
                  </div>
                ))}
              </div>
            )}

            {tab === "reviews" && (
              <div className="space-y-4">
                <h2 className="font-display text-2xl font-bold uppercase text-ink">Review moderation</h2>
                {data.reviews.length === 0 && <Empty text="No reviews yet." />}
                {[...data.reviews].sort((a, b) => Number(a.approved) - Number(b.approved)).map((r) => (
                  <div key={r.id} className={`rounded-3xl bg-white p-5 ring-1 ${r.approved ? "ring-maroon-100" : "ring-2 ring-amber-400"}`}>
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-semibold text-ink">{r.name}</p>
                          <span className="text-sun-500">{"★".repeat(r.rating)}</span>
                          {!r.approved && <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-bold uppercase text-amber-700">Pending</span>}
                          {r.featured && <span className="rounded-full bg-maroon-700 px-2 py-0.5 text-[11px] font-bold uppercase text-white">Featured</span>}
                        </div>
                        <p className="text-xs text-ink/50">
                          {[r.eventType, r.location].filter(Boolean).join(" · ")} · {fmtDate(r.createdAt)}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <button type="button" onClick={() => run(`rv-${r.id}`, () => A.setReviewFlags(r.id, { approved: !r.approved }))} className={`btn btn-sm ${r.approved ? "btn-ghost" : "btn-wa"}`}>
                          {r.approved ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />} {r.approved ? "Hide" : "Approve"}
                        </button>
                        <button type="button" onClick={() => run(`rf-${r.id}`, () => A.setReviewFlags(r.id, { featured: !r.featured }))} className="btn btn-ghost btn-sm">
                          <Star className="h-4 w-4" /> {r.featured ? "Unfeature" : "Feature"}
                        </button>
                        <button type="button" onClick={() => confirmRun("Delete this review?", `rd-${r.id}`, () => A.deleteReview(r.id))} className="grid h-9 w-9 place-items-center rounded-full bg-red-50 text-red-600" aria-label="Delete">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    <p className="mt-3 text-sm text-ink/80">“{r.message}”</p>
                  </div>
                ))}
              </div>
            )}

            {tab === "portfolio" && <PortfolioPanel events={data.events} run={run} confirmRun={confirmRun} />}

            {tab === "subscribers" && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="font-display text-2xl font-bold uppercase text-ink">Subscribers ({data.subscribers.length})</h2>
                  {data.subscribers.length > 0 && (
                    <button type="button" onClick={() => navigator.clipboard.writeText(data.subscribers.map((s) => s.contact).join("\n"))} className="btn btn-ghost btn-sm">
                      <Copy className="h-4 w-4" /> Copy all
                    </button>
                  )}
                </div>
                {data.subscribers.length === 0 && <Empty text="No subscribers yet." />}
                <div className="grid gap-3 sm:grid-cols-2">
                  {data.subscribers.map((s) => (
                    <div key={s.id} className="flex items-center justify-between rounded-2xl bg-white p-4 ring-1 ring-maroon-100">
                      <div>
                        <p className="font-semibold text-ink">{s.contact}</p>
                        <p className="text-xs text-ink/50">{fmtDate(s.createdAt)}</p>
                      </div>
                      <button type="button" onClick={() => confirmRun("Remove subscriber?", `sd-${s.id}`, () => A.deleteSubscriber(s.id))} className="grid h-9 w-9 place-items-center rounded-full bg-red-50 text-red-600" aria-label="Remove">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

function Empty({ text }: { text: string }) {
  return <p className="rounded-3xl bg-white p-8 text-center text-ink/60 ring-1 ring-maroon-100">{text}</p>;
}

/* ---------------- bookings panel ---------------- */

function BookingsPanel({
  bookings,
  run,
  confirmRun,
  busyId,
}: {
  bookings: Ser<Booking>[];
  run: (key: string, fn: () => Promise<unknown>) => void;
  confirmRun: (msg: string, key: string, fn: () => Promise<unknown>) => void;
  busyId: string | null;
}) {
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("all");
  const [openId, setOpenId] = useState<number | null>(null);
  const [notes, setNotes] = useState<Record<number, string>>({});

  const list = bookings.filter((b) => {
    if (status !== "all" && b.status !== status) return false;
    const s = q.trim().toLowerCase();
    return !s || [b.code, b.name, b.phone, b.city, b.venue, b.eventType].filter(Boolean).join(" ").toLowerCase().includes(s);
  });

  const exportCsv = () => {
    const head = ["Code", "Name", "Phone", "Email", "Event", "Date", "Time", "City", "Venue", "Venue type", "Guests", "Level", "Budget", "Theme", "Services", "Add-ons", "Estimate", "Status", "Notes", "Created"];
    const rows = list.map((b) => [
      b.code, b.name, b.phone, b.email, eventTypeLabel(b.eventType), b.eventDate, b.timeSlot, b.city, b.venue, b.venueType, b.guests, b.level, b.budget, b.theme,
      b.services.map((s) => coreServices.find((c) => c.slug === s)?.name ?? s).join("; "),
      b.addons.map((a) => addons.find((x) => x.id === a)?.name ?? a).join("; "),
      b.estimate, statusMeta(b.status).label, b.notes, b.createdAt,
    ]);
    const csv = [head, ...rows].map((r) => r.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `dream-decors-bookings-${todayIST()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-2xl font-bold uppercase text-ink">Bookings ({bookings.length})</h2>
        <button type="button" onClick={exportCsv} className="btn btn-ghost btn-sm" disabled={!list.length}>
          <Download className="h-4 w-4" /> Export CSV
        </button>
      </div>
      <div className="flex flex-col gap-2 rounded-3xl bg-white p-3 ring-1 ring-maroon-100 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" />
          <input value={q} onChange={(e) => setQ(e.target.value)} className="field !py-2.5 !pl-10" placeholder="Search name, phone, booking ID, venue…" />
        </div>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="field !w-auto !py-2.5">
          <option value="all">All statuses</option>
          {bookingStatuses.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
      </div>

      {list.length === 0 && <Empty text={bookings.length ? "No bookings match your filters." : "No bookings yet — share your website link to start receiving bookings!"} />}

      {list.map((b) => {
        const meta = statusMeta(b.status);
        const isOpen = openId === b.id;
        return (
          <div key={b.id} className="overflow-hidden rounded-3xl bg-white ring-1 ring-maroon-100">
            <div className="flex flex-wrap items-center gap-4 p-4">
              <button type="button" onClick={() => setOpenId(isOpen ? null : b.id)} className="flex min-w-0 flex-1 items-center gap-4 text-left">
                <span className="h-12 w-1.5 shrink-0 rounded-full" style={{ background: meta.color }} />
                <div className="min-w-0">
                  <p className="truncate font-semibold text-ink">
                    {b.name} <span className="font-mono text-xs text-ink/45">{b.code}</span>
                  </p>
                  <p className="truncate text-xs text-ink/55">
                    {eventTypeLabel(b.eventType)} · {fmtDate(b.eventDate)} · {b.city ?? "—"} · {b.guests ?? "–"} guests
                    {b.estimate ? ` · ${inr(b.estimate)}` : ""}
                  </p>
                </div>
              </button>
              <div className="flex items-center gap-2">
                {busyId?.endsWith(`-${b.id}`) && <Loader2 className="h-4 w-4 animate-spin text-maroon-700" />}
                <select
                  value={b.status}
                  onChange={(e) => run(`bs-${b.id}`, () => A.updateBooking(b.id, { status: e.target.value }))}
                  className="rounded-xl border-2 px-2 py-1.5 text-sm font-semibold"
                  style={{ borderColor: meta.color, color: meta.color }}
                >
                  {bookingStatuses.map((s) => (
                    <option key={s.value} value={s.value}>
                      {s.label}
                    </option>
                  ))}
                </select>
                <a href={`tel:+91${b.phone}`} className="grid h-9 w-9 place-items-center rounded-full bg-maroon-700 text-white" aria-label="Call">
                  <Phone className="h-4 w-4" />
                </a>
                <a
                  href={wa(b.phone, `Hi ${b.name}! This is The Dream Decors regarding your booking ${b.code} for ${fmtDate(b.eventDate)}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid h-9 w-9 place-items-center rounded-full bg-wa text-white"
                  aria-label="WhatsApp"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                </a>
              </div>
            </div>
            {isOpen && (
              <div className="grid gap-5 border-t border-maroon-50 bg-cream/60 p-5 md:grid-cols-2">
                <dl className="grid gap-2 text-sm">
                  {[
                    ["Phone", b.phone],
                    ["Email", b.email],
                    ["Time", b.timeSlot],
                    ["Venue", [b.venue, b.city].filter(Boolean).join(", ")],
                    ["Venue type", b.venueType],
                    ["Décor level", b.level],
                    ["Budget", b.budget],
                    ["Theme", b.theme],
                    ["Found us via", b.referral],
                    ["Requested", fmtDateTime(b.createdAt)],
                  ]
                    .filter(([, v]) => v)
                    .map(([k, v]) => (
                      <div key={k} className="flex gap-3">
                        <dt className="w-28 shrink-0 text-ink/50">{k}</dt>
                        <dd className="font-medium text-ink">{v}</dd>
                      </div>
                    ))}
                </dl>
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {b.services.map((s) => (
                      <span key={s} className="rounded-full bg-maroon-50 px-2.5 py-1 text-xs font-semibold text-maroon-800">{coreServices.find((c) => c.slug === s)?.name ?? s}</span>
                    ))}
                    {b.addons.map((a) => (
                      <span key={a} className="rounded-full bg-sun-100 px-2.5 py-1 text-xs font-semibold text-maroon-800">{addons.find((x) => x.id === a)?.name ?? a}</span>
                    ))}
                  </div>
                  {b.notes && <p className="rounded-2xl bg-white p-3 text-sm text-ink/80 ring-1 ring-maroon-100">“{b.notes}”</p>}
                  <div>
                    <label className="label" htmlFor={`note-${b.id}`}>Note to customer (shown on tracking page)</label>
                    <textarea
                      id={`note-${b.id}`}
                      rows={2}
                      className="field resize-none text-sm"
                      value={notes[b.id] ?? b.adminNote ?? ""}
                      onChange={(e) => setNotes((n) => ({ ...n, [b.id]: e.target.value }))}
                      placeholder="e.g. Advance received. Setup starts at 2 PM."
                    />
                    <div className="mt-2 flex justify-between gap-2">
                      <button type="button" onClick={() => run(`bn-${b.id}`, () => A.updateBooking(b.id, { adminNote: notes[b.id] ?? b.adminNote ?? "" }))} className="btn btn-maroon btn-sm">
                        Save note
                      </button>
                      <button type="button" onClick={() => confirmRun(`Delete booking ${b.code}?`, `bd-${b.id}`, () => A.deleteBooking(b.id))} className="btn btn-sm bg-red-50 text-red-600 hover:bg-red-100">
                        <Trash2 className="h-4 w-4" /> Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ---------------- portfolio panel ---------------- */

function PortfolioPanel({
  events,
  run,
  confirmRun,
}: {
  events: Ser<PortfolioEvent>[];
  run: (key: string, fn: () => Promise<unknown>) => void;
  confirmRun: (msg: string, key: string, fn: () => Promise<unknown>) => void;
}) {
  const router = useRouter();
  const [showForm, setShowForm] = useState(false);
  const [services, setServices] = useState<string[]>([]);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [saving, startSave] = useTransition();

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const d = Object.fromEntries(new FormData(form)) as Record<string, string>;
    startSave(async () => {
      const res = await A.createPortfolioEvent({
        title: d.title,
        category: d.category,
        eventType: d.eventType,
        location: d.location,
        venue: d.venue,
        eventDate: d.eventDate,
        guests: d.guests,
        coverImage: d.coverImage,
        gallery: d.gallery,
        summary: d.summary,
        description: d.description,
        highlights: d.highlights,
        testimonial: d.testimonial,
        clientName: d.clientName,
        services,
        featured: d.featured === "on",
      });
      if (res.ok) {
        form.reset();
        setServices([]);
        setMsg({ ok: true, text: "Event published to the portfolio!" });
        setShowForm(false);
        router.refresh();
      } else setMsg({ ok: false, text: res.error ?? "Could not save." });
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-2xl font-bold uppercase text-ink">Portfolio ({events.length})</h2>
        <button type="button" onClick={() => setShowForm((v) => !v)} className="btn btn-maroon btn-sm">
          <Plus className="h-4 w-4" /> {showForm ? "Close form" : "Add new event"}
        </button>
      </div>
      {msg && <p className={`rounded-2xl p-3 text-sm font-medium ${msg.ok ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>{msg.text}</p>}

      {showForm && (
        <form onSubmit={onSubmit} className="grid gap-4 rounded-3xl bg-white p-5 ring-1 ring-maroon-100 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="label">Title *</label>
            <input name="title" required className="field" placeholder="e.g. Pastel Floral Engagement" />
          </div>
          <div>
            <label className="label">Category *</label>
            <select name="category" className="field" defaultValue="Wedding">
              {portfolioCategories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">Event type</label>
            <input name="eventType" className="field" placeholder="Engagement, 1st Birthday…" />
          </div>
          <div>
            <label className="label">Location</label>
            <input name="location" className="field" placeholder="Kadapa" />
          </div>
          <div>
            <label className="label">Venue</label>
            <input name="venue" className="field" placeholder="Function hall name" />
          </div>
          <div>
            <label className="label">Date</label>
            <input name="eventDate" type="date" className="field" />
          </div>
          <div>
            <label className="label">Guests</label>
            <input name="guests" type="number" min={1} className="field" />
          </div>
          <div className="sm:col-span-2">
            <label className="label">Cover image URL *</label>
            <input name="coverImage" required className="field" placeholder="https://… or /images/wedding-stage.jpg" />
          </div>
          <div className="sm:col-span-2">
            <label className="label">Gallery image URLs (one per line)</label>
            <textarea name="gallery" rows={3} className="field resize-none" />
          </div>
          <div className="sm:col-span-2">
            <label className="label">Short summary</label>
            <input name="summary" className="field" />
          </div>
          <div className="sm:col-span-2">
            <label className="label">Full story</label>
            <textarea name="description" rows={4} className="field resize-none" />
          </div>
          <div>
            <label className="label">Highlights (one per line)</label>
            <textarea name="highlights" rows={4} className="field resize-none" />
          </div>
          <div className="space-y-4">
            <div>
              <label className="label">Client testimonial</label>
              <input name="testimonial" className="field" />
            </div>
            <div>
              <label className="label">Client name</label>
              <input name="clientName" className="field" />
            </div>
          </div>
          <div className="sm:col-span-2">
            <span className="label">Services used</span>
            <div className="flex flex-wrap gap-2">
              {coreServices.map((s) => {
                const on = services.includes(s.slug);
                return (
                  <button
                    key={s.slug}
                    type="button"
                    onClick={() => setServices((l) => (on ? l.filter((x) => x !== s.slug) : [...l, s.slug]))}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold ${on ? "bg-maroon-700 text-white" : "bg-maroon-50 text-maroon-800"}`}
                  >
                    {s.name}
                  </button>
                );
              })}
            </div>
          </div>
          <label className="flex items-center gap-2 text-sm font-semibold text-ink sm:col-span-2">
            <input type="checkbox" name="featured" className="h-4 w-4 accent-maroon-700" /> Feature on home page
          </label>
          <div className="sm:col-span-2">
            <button type="submit" disabled={saving} className="btn btn-maroon">
              {saving ? <Loader2 className="h-5 w-5 animate-spin" /> : <Plus className="h-5 w-5" />} Publish event
            </button>
          </div>
        </form>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {events.map((e) => (
          <div key={e.id} className="overflow-hidden rounded-3xl bg-white ring-1 ring-maroon-100">
            <div className="relative aspect-[16/10]">
              <Img src={e.coverImage} alt={e.title} className="h-full w-full object-cover" />
              {e.featured && <span className="absolute left-3 top-3 rounded-full bg-sun px-2.5 py-1 text-[11px] font-bold uppercase text-maroon-900">Featured</span>}
            </div>
            <div className="p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-maroon-700">{e.category}</p>
              <p className="font-semibold text-ink">{e.title}</p>
              <p className="flex items-center gap-1 text-xs text-ink/55">
                <MapPin className="h-3 w-3" /> {e.location ?? "—"} {e.eventDate ? `· ${fmtDate(e.eventDate)}` : ""}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Link href={`/events/${e.slug}`} target="_blank" className="btn btn-ghost btn-sm">
                  <ExternalLink className="h-4 w-4" /> View
                </Link>
                <button type="button" onClick={() => run(`pf-${e.id}`, () => A.setPortfolioFeatured(e.id, !e.featured))} className="btn btn-ghost btn-sm">
                  <Star className="h-4 w-4" /> {e.featured ? "Unfeature" : "Feature"}
                </button>
                <button type="button" onClick={() => confirmRun(`Delete "${e.title}"?`, `pd-${e.id}`, () => A.deletePortfolioEvent(e.id))} className="grid h-9 w-9 place-items-center rounded-full bg-red-50 text-red-600" aria-label="Delete">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
