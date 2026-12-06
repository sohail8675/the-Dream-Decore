import * as catalog from "../catalog";
import * as content from "../content";
import { navLinks, site } from "../site";

export const homeSections = [
  { id: "hero", label: "Welcome / main portrait", visible: true },
  { id: "availability", label: "Request an event date", visible: true },
  { id: "ticker", label: "Scrolling service names", visible: true },
  { id: "work", label: "A Peek at Our Work", visible: true },
  { id: "entries", label: "Grand Entries", visible: true },
  { id: "stats", label: "Business numbers", visible: true },
  { id: "occasions", label: "Event / occasion cards", visible: true },
  { id: "why", label: "Why choose us", visible: true },
  { id: "portfolio", label: "Featured event stories", visible: true },
  { id: "process", label: "How it works", visible: true },
  { id: "packages", label: "Packages", visible: true },
  { id: "themes", label: "Themes", visible: true },
  { id: "reviews", label: "Testimonials", visible: true },
  { id: "instagram", label: "Instagram", visible: true },
  { id: "faq", label: "FAQs", visible: true },
  { id: "cta", label: "Bottom character / booking banner", visible: true },
  { id: "call", label: "Call banner", visible: true },
];

// Plain serializable content only. Never store customer data or credentials here.
export const cmsDefaults = {
  site: { ...site, logoImage: "", familiesServed: 350 },
  navigation: navLinks,
  catalog: {
    coreServices: catalog.coreServices, addons: catalog.addons,
    eventTypes: catalog.eventTypes, levels: catalog.levels,
    venueTypes: catalog.venueTypes, timeSlots: catalog.timeSlots,
    budgets: catalog.budgets, cities: catalog.cities,
    referralSources: catalog.referralSources, themes: catalog.themes,
    portfolioCategories: catalog.portfolioCategories,
    galleryCategories: catalog.galleryCategories,
  },
  content: { ...content },
  work: [
    { label: "Wedding", src: "/images/wedding-stage.jpg", cat: "wedding" },
    { label: "Birthday", src: catalog.coreServices[2].image, cat: "birthday" },
    { label: "Party Plot", src: "/images/party-plot.jpg", cat: "party-plot" },
    { label: "Entry", src: catalog.coreServices[4].image, cat: "entry" },
    { label: "Indoor", src: "/images/balloon-heart.jpg", cat: "indoor" },
    { label: "Outdoor", src: catalog.coreServices[7].image, cat: "outdoor" },
  ],
  home: homeSections,
  design: {
    primary: "#7a1e24", accent: "#ffd21f", background: "#fff9ec",
    cardRadius: 28, cardStyle: "original", texture: "none",
  },
  text: {} as Record<string, string>,
  images: {} as Record<string, string>,
};

export type SiteContent = typeof cmsDefaults;
export type JsonValue = null | string | number | boolean | JsonValue[] | { [key: string]: JsonValue };
export const CONTENT_SCHEMA = 1;
