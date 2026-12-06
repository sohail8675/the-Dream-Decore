/**
 * Client-side replacements for the old server actions (src/app/actions.ts).
 *
 * Why this file exists: GitHub Pages can only serve finished HTML/CSS/JS —
 * there is no server and no database. So forms now work entirely in the
 * visitor's browser:
 *  - bookings / enquiries / reviews / subscribers are saved in the visitor's
 *    own browser (localStorage) so the booking tracker works on their device;
 *  - the success screens invite the visitor to send the same details to the
 *    business on WhatsApp, which is how the owner actually receives them.
 *
 * The function signatures and result shapes are identical to the old server
 * actions, so the form components barely had to change.
 */

import { addons, budgets, coreServices, eventTypes, levels, MAX_EVENTS_PER_DAY, referralSources, timeSlots, venueTypes } from "./catalog";
import { estimateCost } from "./pricing";
import { firebaseEnabled, getFirebaseDb } from "./firebase";
import { addDoc, collection, getDocs, limit, query, serverTimestamp, where } from "firebase/firestore";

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
  const buf = new Uint32Array(6);
  (globalThis.crypto ?? window.crypto).getRandomValues(buf);
  return `DD-${Array.from(buf, (n) => A[n % A.length]).join("")}`;
}

/* ---------------- localStorage storage (this device only) ---------------- */

const K_BOOKINGS = "dd_bookings_v1";
const K_INQUIRIES = "dd_inquiries_v1";
const K_REVIEWS = "dd_reviews_pending_v1";
const K_SUBSCRIBERS = "dd_subscribers_v1";

function readList<T>(key: string): T[] {
  try {
    const raw = window.localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

function append<T>(key: string, item: T) {
  try {
    window.localStorage.setItem(key, JSON.stringify([...readList<T>(key), item]));
  } catch {
    /* storage unavailable (private mode) — the WhatsApp hand-off still works */
  }
}

export type StoredBooking = {
  code: string;
  name: string;
  phone: string;
  email: string | null;
  eventType: string;
  eventDate: string;
  timeSlot: string | null;
  city: string | null;
  venue: string | null;
  venueType: string;
  guests: number;
  level: string;
  budget: string | null;
  theme: string | null;
  services: string[];
  addons: string[];
  referral: string | null;
  notes: string | null;
  estimate: number;
  status: string;
  adminNote: string | null;
  createdAt: string;
};

const localBookings = () => readList<StoredBooking>(K_BOOKINGS);

/* ---------------- availability ---------------- */

export type Availability = { date: string; booked: number; left: number; status: "available" | "limited" | "full" };

export async function checkAvailability(date: string, userId?: string): Promise<ActionResult<Availability>> {
  if (!isDate(date)) return { ok: false, error: "Please pick a valid date." };
  if (date < todayIST()) return { ok: false, error: "That date has passed — please choose an upcoming date." };
  let booked = localBookings().filter((b) => b.eventDate === date && ["pending", "confirmed", "in_progress"].includes(b.status)).length;
  // When signed in, count this customer's bookings for the date from Firestore
  // (database rules only allow reading your own bookings — that's fine, this
  // indicator is guidance; the admin dashboard is the final authority).
  const db = getFirebaseDb();
  if (firebaseEnabled && db && userId) {
    try {
      const snap = await getDocs(
        query(collection(db, "bookings"), where("userId", "==", userId), where("eventDate", "==", date)),
      );
      booked = snap.docs.filter((d) => ["pending", "confirmed", "in_progress"].includes(String(d.data().status))).length;
    } catch {
      /* keep the local count */
    }
  }
  const left = Math.max(0, MAX_EVENTS_PER_DAY - booked);
  return { ok: true, date, booked, left, status: left === 0 ? "full" : left === 1 ? "limited" : "available" };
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
  /** Signed-in visitor account (required when Firebase is configured). */
  userId?: string;
  userEmail?: string;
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

  const code = makeCode();
  const bookingRecord = {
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
    status: "pending",
  };

  const db = getFirebaseDb();
  if (firebaseEnabled && db) {
    if (!input.userId) {
      return { ok: false, error: "Please login with your free account first (takes 10 seconds with Google) — then your booking is saved to your account instantly. In a hurry? Use the WhatsApp button instead." };
    }
    try {
      await addDoc(collection(db, "bookings"), {
        ...bookingRecord,
        bookingCode: code,
        userId: input.userId,
        userEmail: input.userEmail ?? null,
        adminNote: null,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch (err) {
      // Never lose a customer because of a config hiccup: keep the local copy
      // (WhatsApp hand-off still carries the details) and log loudly.
      console.error("[createBooking] Firestore save failed, saved locally only:", err);
    }
  }

  append<StoredBooking>(K_BOOKINGS, {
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
    status: "pending",
    adminNote: null,
    createdAt: new Date().toISOString(),
  });
  return { ok: true, code, low: est.low, high: est.high, total: est.total };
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

export async function trackBooking(code: string, phone: string, userId?: string): Promise<ActionResult<{ booking: TrackedBooking }>> {
  const c = str(code, 12).toUpperCase();
  if (!/^DD-[A-Z0-9]{6}$/.test(c)) return { ok: false, error: "Booking IDs look like DD-AB12CD." };
  const p = normPhone(str(phone, 20));
  if (!p) return { ok: false, error: "Enter the 10-digit mobile number used for booking." };
  const digitsFs = (s: unknown) => String(s ?? "").replace(/\D/g, "").slice(-10);
  const db = getFirebaseDb();
  if (firebaseEnabled && db && userId) {
    try {
      const snap = await getDocs(query(collection(db, "bookings"), where("userId", "==", userId), where("bookingCode", "==", c), limit(1)));
      const docSnap = snap.docs[0];
      if (docSnap && digitsFs(docSnap.data().phone) === digitsFs(p)) {
        const d = docSnap.data();
        const created = (d.createdAt as { toDate?: () => Date } | undefined)?.toDate?.();
        return {
          ok: true,
          booking: {
            code: String(d.bookingCode),
            name: String(d.name ?? ""),
            eventType: String(d.eventType ?? ""),
            eventDate: String(d.eventDate ?? ""),
            timeSlot: (d.timeSlot as string | null) ?? null,
            city: (d.city as string | null) ?? null,
            venue: (d.venue as string | null) ?? null,
            guests: (d.guests as number | null) ?? null,
            status: String(d.status ?? "pending"),
            estimate: (d.estimate as number | null) ?? null,
            services: (d.services as string[]) ?? [],
            addons: (d.addons as string[]) ?? [],
            adminNote: (d.adminNote as string | null) ?? null,
            createdAt: created ? created.toISOString() : new Date().toISOString(),
          },
        };
      }
    } catch {
      /* fall through to the on-device copy */
    }
  }
  const digits = (s: string) => s.replace(/\D/g, "").slice(-10);
  const b = localBookings().find((x) => x.code === c && digits(x.phone) === digits(p));
  if (!b) {
    return {
      ok: false,
      error: "We couldn't find this booking on this device. If you booked here recently, check the ID and number — or WhatsApp us on 83330 09560 and we'll find it for you.",
    };
  }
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
      createdAt: b.createdAt,
    },
  };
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
  append(K_INQUIRIES, {
    kind,
    name,
    phone,
    email: email || null,
    subject: str(input.subject, 160) || null,
    message: message || null,
    preferredTime: str(input.preferredTime, 60) || null,
    createdAt: new Date().toISOString(),
  });
  return { ok: true };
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
  append(K_REVIEWS, {
    name,
    location: str(input.location, 120) || null,
    eventType: str(input.eventType, 80) || null,
    rating,
    message,
    createdAt: new Date().toISOString(),
  });
  return { ok: true };
}

/* ---------------- newsletter ---------------- */

export async function subscribe(contact: string): Promise<ActionResult<{ message: string }>> {
  const v = str(contact, 160);
  const phone = normPhone(v);
  const value = phone ?? (isEmail(v) ? v.toLowerCase() : null);
  if (!value) return { ok: false, error: "Enter a valid email or 10-digit WhatsApp number." };
  const existing = readList<string>(K_SUBSCRIBERS);
  if (!existing.includes(value)) append<string>(K_SUBSCRIBERS, value);
  return { ok: true, message: existing.includes(value) ? "You're already subscribed — thank you!" : "You're in! Expect beautiful ideas soon." };
}
