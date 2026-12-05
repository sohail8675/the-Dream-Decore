"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { bookings, inquiries, portfolioEvents, reviews, subscribers } from "@/db/schema";
import { checkPassword, createAdminSession, destroyAdminSession, isAdmin, isAdminConfigured } from "@/lib/auth";
import { bookingStatuses, coreServices, portfolioCategories } from "@/lib/catalog";

type Res = { ok: boolean; error?: string };

async function guard() {
  if (!(await isAdmin())) throw new Error("Unauthorized");
}

function refresh(...extra: string[]) {
  revalidatePath("/admin");
  for (const p of extra) revalidatePath(p);
}

export async function login(_prev: { error?: string } | null, formData: FormData): Promise<{ error?: string } | null> {
  if (!isAdminConfigured()) return { error: "Admin login is disabled until ADMIN_PASSWORD is set on the server." };
  const pw = String(formData.get("password") ?? "");
  if (!checkPassword(pw)) return { error: "Incorrect password. Please try again." };
  await createAdminSession();
  redirect("/admin");
}

export async function logout() {
  await destroyAdminSession();
  redirect("/admin");
}

/* ---------------- bookings ---------------- */

export async function updateBooking(id: number, data: { status?: string; adminNote?: string }): Promise<Res> {
  await guard();
  const patch: Partial<typeof bookings.$inferInsert> = { updatedAt: new Date() };
  if (data.status && bookingStatuses.some((s) => s.value === data.status)) patch.status = data.status;
  if (typeof data.adminNote === "string") patch.adminNote = data.adminNote.trim().slice(0, 1000) || null;
  await db.update(bookings).set(patch).where(eq(bookings.id, id));
  refresh();
  return { ok: true };
}

export async function deleteBooking(id: number): Promise<Res> {
  await guard();
  await db.delete(bookings).where(eq(bookings.id, id));
  refresh();
  return { ok: true };
}

/* ---------------- inquiries ---------------- */

export async function setInquiryStatus(id: number, status: string): Promise<Res> {
  await guard();
  if (!["new", "read", "replied"].includes(status)) return { ok: false, error: "Invalid status" };
  await db.update(inquiries).set({ status }).where(eq(inquiries.id, id));
  refresh();
  return { ok: true };
}

export async function deleteInquiry(id: number): Promise<Res> {
  await guard();
  await db.delete(inquiries).where(eq(inquiries.id, id));
  refresh();
  return { ok: true };
}

/* ---------------- reviews ---------------- */

export async function setReviewFlags(id: number, flags: { approved?: boolean; featured?: boolean }): Promise<Res> {
  await guard();
  const patch: Partial<typeof reviews.$inferInsert> = {};
  if (typeof flags.approved === "boolean") patch.approved = flags.approved;
  if (typeof flags.featured === "boolean") patch.featured = flags.featured;
  await db.update(reviews).set(patch).where(eq(reviews.id, id));
  refresh("/", "/reviews");
  return { ok: true };
}

export async function deleteReview(id: number): Promise<Res> {
  await guard();
  await db.delete(reviews).where(eq(reviews.id, id));
  refresh("/", "/reviews");
  return { ok: true };
}

/* ---------------- portfolio ---------------- */

export type PortfolioInput = {
  title: string;
  category: string;
  eventType?: string;
  location?: string;
  venue?: string;
  eventDate?: string;
  guests?: string;
  coverImage: string;
  gallery?: string;
  summary?: string;
  description?: string;
  highlights?: string;
  testimonial?: string;
  clientName?: string;
  services?: string[];
  featured?: boolean;
};

export async function createPortfolioEvent(input: PortfolioInput): Promise<Res> {
  await guard();
  const s = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
  const lines = (v?: string) =>
    (v ?? "")
      .split("\n")
      .map((x) => x.trim())
      .filter(Boolean);
  const isUrl = (u: string) => /^(https?:\/\/|\/)/.test(u);

  const title = s(input.title, 200);
  if (title.length < 3) return { ok: false, error: "Please enter a title." };
  const cover = s(input.coverImage, 1000);
  if (!isUrl(cover)) return { ok: false, error: "Cover image must be a full URL (https://…) or a /images/… path." };
  const category = portfolioCategories.includes(input.category) ? input.category : "Wedding";
  const date = s(input.eventDate, 10);
  const guests = Number.parseInt(s(input.guests, 6), 10);
  const gallery = lines(input.gallery).filter(isUrl).slice(0, 24);
  const base =
    title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")
      .slice(0, 80) || "event";

  try {
    await db.insert(portfolioEvents).values({
      slug: `${base}-${Date.now().toString(36).slice(-4)}`,
      title,
      category,
      eventType: s(input.eventType, 80) || null,
      location: s(input.location, 120) || null,
      venue: s(input.venue, 200) || null,
      eventDate: /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : null,
      guests: Number.isFinite(guests) && guests > 0 ? guests : null,
      coverImage: cover,
      gallery: gallery.length ? gallery : [cover],
      summary: s(input.summary, 600) || null,
      description: s(input.description, 4000) || null,
      highlights: lines(input.highlights).slice(0, 12),
      services: (input.services ?? []).filter((x) => coreServices.some((c) => c.slug === x)),
      testimonial: s(input.testimonial, 600) || null,
      clientName: s(input.clientName, 120) || null,
      featured: Boolean(input.featured),
    });
  } catch (err) {
    console.error("[createPortfolioEvent]", err);
    return { ok: false, error: "Could not save the event. Please try again." };
  }
  refresh("/", "/events");
  return { ok: true };
}

export async function setPortfolioFeatured(id: number, featured: boolean): Promise<Res> {
  await guard();
  await db.update(portfolioEvents).set({ featured }).where(eq(portfolioEvents.id, id));
  refresh("/", "/events");
  return { ok: true };
}

export async function deletePortfolioEvent(id: number): Promise<Res> {
  await guard();
  await db.delete(portfolioEvents).where(eq(portfolioEvents.id, id));
  refresh("/", "/events");
  return { ok: true };
}

/* ---------------- subscribers ---------------- */

export async function deleteSubscriber(id: number): Promise<Res> {
  await guard();
  await db.delete(subscribers).where(eq(subscribers.id, id));
  refresh();
  return { ok: true };
}
