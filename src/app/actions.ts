"use server";

import { randomInt } from "node:crypto";
import { revalidatePath } from "next/cache";
import { db } from "@/db";
import { bookings, inquiries, reviews, subscribers } from "@/db/schema";
import { addons, budgets, coreServices, eventTypes, levels, referralSources, timeSlots, venueTypes } from "@/lib/catalog";
import { estimateCost } from "@/lib/pricing";
import { findBooking, getAvailability, type Availability } from "@/lib/queries";

export type ActionResult<T = unknown> = ({ ok: true } & T) | { ok: false; error: string; fields?: Record<string, string> };

const str = (v: unknown, max = 500) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const pick = (v: unknown, list: string[]) => (typeof v === "string" && list.includes(v) ? v : null);
const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const isDate = (v: string) => /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(`${v}T00:00:00Z`));
const todayIST = () => new Date(Date.now() + 330 * 60 * 1000).toISOString().slice(0, 10);

function normPhone(v: string) {
  const d = v.replace(/\D/g, "");
  const t = d.length > 10 ? d.slice(-10) : d;
  return /^[6-9]\d{9}$/.test(t) ? t : null;
}

function makeCode() {
  const A = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let s = "";
  for (let i = 0; i < 6; i++) s += A[randomInt(A.length)];
  return `DD-${s}`;
}

function isUniqueViolation(e: unknown) {
  const err = e as { code?: string; cause?: { code?: string } } | null;
  return err?.code === "23505" || err?.cause?.code === "23505";
}

/* ---------------- availability ---------------- */

export async function checkAvailability(date: string): Promise<ActionResult<Availability>> {
  if (!isDate(date)) return { ok: false, error: "Please pick a valid date." };
  if (date < todayIST()) return { ok: false, error: "That date has passed — please choose an upcoming date." };
  const a = await getAvailability(date);
  return { ok: true, ...a };
}

/* ---------------- bookings ---------------- */

export type BookingInput = {
  name: string;
  phone: string;
  email?: string;
  eventType: string;
  eventDate: string;
  timeSlot?: string;
  city?: string;
  venue?: string;
  venueType?: string;
  guests?: number;
  level?: string;
  budget?: string;
  theme?: string;
  services?: string[];
  addons?: string[];
  referral?: string;
  notes?: string;
};

export async function createBooking(input: BookingInput): Promise<ActionResult<{ code: string; low: number; high: number; total: number }>> {
  const fields: Record<string, string> = {};
  const name = str(input.name, 120);
  if (name.length < 2) fields.name = "Please enter your name.";
  const phone = normPhone(str(input.phone, 20));
  if (!phone) fields.phone = "Enter a valid 10-digit mobile number.";
  const email = str(input.email, 160);
  if (email && !isEmail(email)) fields.email = "Enter a valid email or leave it empty.";
  const eventType = eventTypes.some((e) => e.value === input.eventType) ? input.eventType : "";
  if (!eventType) fields.eventType = "Choose an event type.";
  const eventDate = str(input.eventDate, 10);
  if (!isDate(eventDate)) fields.eventDate = "Choose your event date.";
  else if (eventDate < todayIST()) fields.eventDate = "Please choose an upcoming date.";
  if (Object.keys(fields).length || !phone) return { ok: false, error: "Please check the highlighted fields.", fields };

  const services = (input.services ?? []).filter((s) => coreServices.some((c) => c.slug === s)).slice(0, 8);
  const addonIds = (input.addons ?? []).filter((a) => addons.some((x) => x.id === a)).slice(0, 20);
  const level = pick(input.level, levels.map((l) => l.value)) ?? "simple";
  const venueType = pick(input.venueType, venueTypes.map((v) => v.value)) ?? "indoor";
  const guests = Math.max(1, Math.min(10000, Math.round(Number(input.guests) || 100)));
  const est = estimateCost({ eventType, guests, venueType, level, services, addons: addonIds });

  for (let attempt = 0; attempt < 4; attempt++) {
    const code = makeCode();
    try {
      await db.insert(bookings).values({
        code,
        name,
        phone,
        email: email || null,
        eventType,
        eventDate,
        timeSlot: pick(input.timeSlot, timeSlots),
        city: str(input.city, 80) || null,
        venue: str(input.venue, 300) || null,
        venueType,
        guests,
        level,
        budget: pick(input.budget, budgets),
        theme: str(input.theme, 160) || null,
        services,
        addons: addonIds,
        referral: pick(input.referral, referralSources),
        notes: str(input.notes, 2000) || null,
        estimate: est.total,
      });
      revalidatePath("/admin");
      return { ok: true, code, low: est.low, high: est.high, total: est.total };
    } catch (err) {
      if (isUniqueViolation(err) && attempt < 3) continue;
      console.error("[createBooking]", err);
      return { ok: false, error: "We couldn't save your booking right now. Please call or WhatsApp us on 83330 09560." };
    }
  }
  return { ok: false, error: "Please try again in a moment." };
}

export type TrackedBooking = {
  code: string;
  name: string;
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
  createdAt: string;
};

export async function trackBooking(code: string, phone: string): Promise<ActionResult<{ booking: TrackedBooking }>> {
  const c = str(code, 12).toUpperCase();
  if (!/^DD-[A-Z0-9]{6}$/.test(c)) return { ok: false, error: "Booking IDs look like DD-AB12CD." };
  const p = normPhone(str(phone, 20));
  if (!p) return { ok: false, error: "Enter the 10-digit mobile number used for booking." };
  try {
    const b = await findBooking(c, p);
    if (!b) return { ok: false, error: "No booking found for that ID and phone number." };
    return {
      ok: true,
      booking: {
        code: b.code,
        name: b.name,
        eventType: b.eventType,
        eventDate: b.eventDate,
        timeSlot: b.timeSlot,
        city: b.city,
        venue: b.venue,
        guests: b.guests,
        status: b.status,
        estimate: b.estimate,
        services: b.services,
        addons: b.addons,
        adminNote: b.adminNote,
        createdAt: b.createdAt.toISOString(),
      },
    };
  } catch (err) {
    console.error("[trackBooking]", err);
    return { ok: false, error: "We couldn't look that up right now. Please call 83330 09560." };
  }
}

/* ---------------- inquiries / callbacks ---------------- */

export type InquiryInput = {
  kind?: "contact" | "callback" | "quote";
  name: string;
  phone: string;
  email?: string;
  subject?: string;
  message?: string;
  preferredTime?: string;
};

export async function submitInquiry(input: InquiryInput): Promise<ActionResult> {
  const fields: Record<string, string> = {};
  const kind = input.kind === "callback" || input.kind === "quote" ? input.kind : "contact";
  const name = str(input.name, 120);
  if (name.length < 2) fields.name = "Please enter your name.";
  const phone = normPhone(str(input.phone, 20));
  if (!phone) fields.phone = "Enter a valid 10-digit mobile number.";
  const email = str(input.email, 160);
  if (email && !isEmail(email)) fields.email = "Enter a valid email or leave it empty.";
  const message = str(input.message, 3000);
  if (kind === "contact" && message.length < 5) fields.message = "Tell us a little about your event.";
  if (Object.keys(fields).length || !phone) return { ok: false, error: "Please check the highlighted fields.", fields };
  try {
    await db.insert(inquiries).values({
      kind,
      name,
      phone,
      email: email || null,
      subject: str(input.subject, 160) || null,
      message: message || null,
      preferredTime: str(input.preferredTime, 60) || null,
    });
    revalidatePath("/admin");
    return { ok: true };
  } catch (err) {
    console.error("[submitInquiry]", err);
    return { ok: false, error: "Something went wrong. Please WhatsApp us on 83330 09560." };
  }
}

/* ---------------- reviews ---------------- */

export type ReviewInput = { name: string; location?: string; eventType?: string; rating: number; message: string };

export async function submitReview(input: ReviewInput): Promise<ActionResult> {
  const fields: Record<string, string> = {};
  const name = str(input.name, 120);
  if (name.length < 2) fields.name = "Please enter your name.";
  const rating = Math.round(Number(input.rating));
  if (!(rating >= 1 && rating <= 5)) fields.rating = "Please choose a rating.";
  const message = str(input.message, 1200);
  if (message.length < 10) fields.message = "Please write at least a sentence about your experience.";
  if (Object.keys(fields).length) return { ok: false, error: "Please check the highlighted fields.", fields };
  try {
    await db.insert(reviews).values({
      name,
      location: str(input.location, 120) || null,
      eventType: str(input.eventType, 80) || null,
      rating,
      message,
      approved: false,
    });
    revalidatePath("/admin");
    return { ok: true };
  } catch (err) {
    console.error("[submitReview]", err);
    return { ok: false, error: "Couldn't submit your review right now. Please try again." };
  }
}

/* ---------------- newsletter ---------------- */

export async function subscribe(contact: string): Promise<ActionResult<{ message: string }>> {
  const v = str(contact, 160);
  const phone = normPhone(v);
  const value = phone ?? (isEmail(v) ? v.toLowerCase() : null);
  if (!value) return { ok: false, error: "Enter a valid email or 10-digit WhatsApp number." };
  try {
    const rows = await db.insert(subscribers).values({ contact: value }).onConflictDoNothing().returning({ id: subscribers.id });
    revalidatePath("/admin");
    return { ok: true, message: rows.length ? "You're in! Expect beautiful ideas soon." : "You're already subscribed — thank you!" };
  } catch (err) {
    console.error("[subscribe]", err);
    return { ok: false, error: "Couldn't subscribe right now. Please try again." };
  }
}
