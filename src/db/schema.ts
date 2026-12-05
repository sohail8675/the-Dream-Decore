import { boolean, date, integer, jsonb, pgTable, serial, text, timestamp, varchar } from "drizzle-orm/pg-core";

/** Event bookings submitted through the multi-step booking wizard. */
export const bookings = pgTable("bookings", {
  id: serial("id").primaryKey(),
  code: varchar("code", { length: 16 }).notNull().unique(),
  name: varchar("name", { length: 120 }).notNull(),
  phone: varchar("phone", { length: 20 }).notNull(),
  email: varchar("email", { length: 160 }),
  eventType: varchar("event_type", { length: 60 }).notNull(),
  eventDate: date("event_date").notNull(),
  timeSlot: varchar("time_slot", { length: 60 }),
  city: varchar("city", { length: 80 }),
  venue: text("venue"),
  venueType: varchar("venue_type", { length: 20 }),
  guests: integer("guests"),
  level: varchar("level", { length: 20 }),
  budget: varchar("budget", { length: 60 }),
  theme: varchar("theme", { length: 160 }),
  services: jsonb("services").$type<string[]>().notNull().default([]),
  addons: jsonb("addons").$type<string[]>().notNull().default([]),
  referral: varchar("referral", { length: 60 }),
  notes: text("notes"),
  estimate: integer("estimate"),
  status: varchar("status", { length: 20 }).notNull().default("pending"),
  adminNote: text("admin_note"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

/** Contact form messages, callback requests and quick quotes. */
export const inquiries = pgTable("inquiries", {
  id: serial("id").primaryKey(),
  kind: varchar("kind", { length: 20 }).notNull().default("contact"),
  name: varchar("name", { length: 120 }).notNull(),
  phone: varchar("phone", { length: 20 }).notNull(),
  email: varchar("email", { length: 160 }),
  subject: varchar("subject", { length: 160 }),
  message: text("message"),
  preferredTime: varchar("preferred_time", { length: 60 }),
  status: varchar("status", { length: 20 }).notNull().default("new"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

/** Customer reviews (moderated from the admin dashboard). */
export const reviews = pgTable("reviews", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 120 }).notNull(),
  location: varchar("location", { length: 120 }),
  eventType: varchar("event_type", { length: 80 }),
  rating: integer("rating").notNull().default(5),
  message: text("message").notNull(),
  approved: boolean("approved").notNull().default(false),
  featured: boolean("featured").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

/** Portfolio of events organised by The Dream Decors. */
export const portfolioEvents = pgTable("portfolio_events", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 160 }).notNull().unique(),
  title: varchar("title", { length: 200 }).notNull(),
  category: varchar("category", { length: 60 }).notNull(),
  eventType: varchar("event_type", { length: 80 }),
  location: varchar("location", { length: 120 }),
  venue: varchar("venue", { length: 200 }),
  eventDate: date("event_date"),
  guests: integer("guests"),
  coverImage: text("cover_image").notNull(),
  gallery: jsonb("gallery").$type<string[]>().notNull().default([]),
  summary: text("summary"),
  description: text("description"),
  highlights: jsonb("highlights").$type<string[]>().notNull().default([]),
  services: jsonb("services").$type<string[]>().notNull().default([]),
  testimonial: text("testimonial"),
  clientName: varchar("client_name", { length: 120 }),
  featured: boolean("featured").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

/** Offers / newsletter subscribers. */
export const subscribers = pgTable("subscribers", {
  id: serial("id").primaryKey(),
  contact: varchar("contact", { length: 160 }).notNull().unique(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type Booking = typeof bookings.$inferSelect;
export type Inquiry = typeof inquiries.$inferSelect;
export type Review = typeof reviews.$inferSelect;
export type PortfolioEvent = typeof portfolioEvents.$inferSelect;
export type NewPortfolioEvent = typeof portfolioEvents.$inferInsert;
export type Subscriber = typeof subscribers.$inferSelect;
