import { and, count, desc, eq, inArray, sql } from "drizzle-orm";
import { db } from "@/db";
import {
  bookings,
  inquiries,
  portfolioEvents,
  reviews,
  subscribers,
  type PortfolioEvent,
  type Review,
} from "@/db/schema";
import { MAX_EVENTS_PER_DAY } from "./catalog";
import { seedEvents, seedReviews } from "./content";

/* ---------- offline fallbacks (used if the database is unreachable) ---------- */

const epoch = new Date("2025-01-01T00:00:00Z");

const fallbackEvents: PortfolioEvent[] = seedEvents.map((e, i) => ({
  id: i + 1,
  slug: e.slug,
  title: e.title,
  category: e.category,
  eventType: e.eventType,
  location: e.location,
  venue: e.venue,
  eventDate: e.eventDate,
  guests: e.guests,
  coverImage: e.coverImage,
  gallery: e.gallery,
  summary: e.summary,
  description: e.description,
  highlights: e.highlights,
  services: e.services,
  testimonial: e.testimonial ?? null,
  clientName: e.clientName ?? null,
  featured: e.featured,
  createdAt: epoch,
}));

const fallbackReviews: Review[] = seedReviews.map((r, i) => ({
  id: i + 1,
  name: r.name,
  location: r.location,
  eventType: r.eventType,
  rating: r.rating,
  message: r.message,
  approved: r.approved,
  featured: r.featured,
  createdAt: epoch,
}));

/* ---------- first-run seeding ---------- */

let seeding: Promise<void> | null = null;

export function ensureSeed() {
  if (!seeding) {
    seeding = (async () => {
      const database = db;
      if (!database) throw new Error("DATABASE_URL is not set — using built-in sample content.");
      const [ev] = await database.select({ value: count() }).from(portfolioEvents);
      if (Number(ev?.value ?? 0) === 0) {
        await database.insert(portfolioEvents).values(seedEvents).onConflictDoNothing();
      }
      const [rv] = await database.select({ value: count() }).from(reviews);
      if (Number(rv?.value ?? 0) === 0) {
        await database.insert(reviews).values(seedReviews);
      }
    })().catch((err) => {
      seeding = null;
      throw err;
    });
  }
  return seeding;
}

/* ---------- public queries ---------- */

export async function getPortfolioEvents(opts: { featured?: boolean; limit?: number } = {}) {
  const limit = opts.limit ?? 200;
  const database = db;
  if (!database) return (opts.featured ? fallbackEvents.filter((e) => e.featured) : fallbackEvents).slice(0, limit);
  try {
    await ensureSeed();
    return await database
      .select()
      .from(portfolioEvents)
      .where(opts.featured ? eq(portfolioEvents.featured, true) : undefined)
      .orderBy(sql`${portfolioEvents.eventDate} desc nulls last`, desc(portfolioEvents.id))
      .limit(limit);
  } catch (err) {
    console.error("[queries] getPortfolioEvents fallback:", err);
    return (opts.featured ? fallbackEvents.filter((e) => e.featured) : fallbackEvents).slice(0, limit);
  }
}

export async function getPortfolioEvent(slug: string) {
  const database = db;
  if (!database) return fallbackEvents.find((e) => e.slug === slug) ?? null;
  try {
    await ensureSeed();
    const [row] = await database.select().from(portfolioEvents).where(eq(portfolioEvents.slug, slug)).limit(1);
    return row ?? null;
  } catch (err) {
    console.error("[queries] getPortfolioEvent fallback:", err);
    return fallbackEvents.find((e) => e.slug === slug) ?? null;
  }
}

export async function getApprovedReviews(limit = 60) {
  const database = db;
  if (!database) return fallbackReviews.slice(0, limit);
  try {
    await ensureSeed();
    return await database
      .select()
      .from(reviews)
      .where(eq(reviews.approved, true))
      .orderBy(desc(reviews.featured), desc(reviews.createdAt))
      .limit(limit);
  } catch (err) {
    console.error("[queries] getApprovedReviews fallback:", err);
    return fallbackReviews.slice(0, limit);
  }
}

export type ReviewStats = { average: number; total: number; distribution: { stars: number; count: number }[] };

export async function getReviewStats(): Promise<ReviewStats> {
  let list: { rating: number }[];
  const database = db;
  if (!database) {
    list = fallbackReviews;
  } else {
    try {
      await ensureSeed();
      list = await database.select({ rating: reviews.rating }).from(reviews).where(eq(reviews.approved, true));
    } catch {
      list = fallbackReviews;
    }
  }
  const total = list.length;
  const sum = list.reduce((a, r) => a + r.rating, 0);
  return {
    average: total ? Math.round((sum / total) * 10) / 10 : 5,
    total,
    distribution: [5, 4, 3, 2, 1].map((stars) => ({ stars, count: list.filter((r) => r.rating === stars).length })),
  };
}

export type Availability = { date: string; booked: number; left: number; status: "available" | "limited" | "full" };

export async function getAvailability(date: string): Promise<Availability> {
  const database = db;
  if (!database) return { date, booked: 0, left: MAX_EVENTS_PER_DAY, status: "available" };
  try {
    const [row] = await database
      .select({ value: count() })
      .from(bookings)
      .where(and(eq(bookings.eventDate, date), inArray(bookings.status, ["pending", "confirmed", "in_progress"])));
    const booked = Number(row?.value ?? 0);
    const left = Math.max(0, MAX_EVENTS_PER_DAY - booked);
    return { date, booked, left, status: left === 0 ? "full" : left === 1 ? "limited" : "available" };
  } catch {
    return { date, booked: 0, left: MAX_EVENTS_PER_DAY, status: "available" };
  }
}

export async function findBooking(code: string, phone: string) {
  const database = db;
  // Callers (trackBooking) catch this and show a friendly "call us" message.
  if (!database) throw new Error("DATABASE_URL is not set — booking lookup is unavailable.");
  const [row] = await database.select().from(bookings).where(eq(bookings.code, code.trim().toUpperCase())).limit(1);
  if (!row) return null;
  const digits = (s: string) => s.replace(/\D/g, "").slice(-10);
  return digits(row.phone) === digits(phone) ? row : null;
}

/* ---------- admin ---------- */

export async function getAdminData() {
  const database = db;
  // The /admin page catches this and shows its "Database unavailable" screen.
  if (!database) throw new Error("DATABASE_URL is not set — the dashboard needs a database (see README).");
  await ensureSeed().catch(() => undefined);
  const [b, i, r, e, s] = await Promise.all([
    database.select().from(bookings).orderBy(desc(bookings.createdAt)),
    database.select().from(inquiries).orderBy(desc(inquiries.createdAt)),
    database.select().from(reviews).orderBy(desc(reviews.createdAt)),
    database.select().from(portfolioEvents).orderBy(sql`${portfolioEvents.eventDate} desc nulls last`, desc(portfolioEvents.id)),
    database.select().from(subscribers).orderBy(desc(subscribers.createdAt)),
  ]);
  return { bookings: b, inquiries: i, reviews: r, events: e, subscribers: s };
}
