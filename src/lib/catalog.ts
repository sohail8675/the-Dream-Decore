import { px } from "./img";

/* Client-safe catalogue data (kept lightweight so it can ship to the browser). */

export type IconKey =
  | "rings" | "flower" | "cake" | "partyHat" | "arch" | "stage" | "house" | "balloons"
  | "fog" | "pyro" | "car" | "petals" | "bubbles" | "confetti" | "drum" | "camera" | "video"
  | "neon" | "lights" | "music" | "gift" | "magic" | "mic" | "board" | "tent" | "food"
  | "heart" | "baby" | "briefcase" | "store" | "school" | "diya" | "moon" | "crown"
  | "sparkles" | "users" | "cradle" | "home" | "palette" | "shield" | "clock" | "rupee"
  | "award" | "truck" | "star";

export type CoreService = {
  slug: string;
  name: string;
  label: string;
  short: string;
  color: string;
  icon: IconKey;
  from: number;
  image: string;
};

/** The 8 services printed on the visiting card — same order, colours and icons. */
export const coreServices: CoreService[] = [
  {
    slug: "wedding-decorations",
    name: "Wedding Decorations",
    label: "Wedding",
    short: "Mandaps, reception stages, floral walkways and royal backdrops for your big day.",
    color: "#E5487D",
    icon: "rings",
    from: 25000,
    image: "/images/wedding-stage.jpg",
  },
  {
    slug: "flowers-decorations",
    name: "Flowers Decorations",
    label: "Flowers",
    short: "Fresh roses, marigold, jasmine & orchids — garlands, flower walls, arches and showers.",
    color: "#F28C28",
    icon: "flower",
    from: 5000,
    image: px(35591621),
  },
  {
    slug: "birthday-decoration",
    name: "Birthday Decoration",
    label: "Birthday",
    short: "Balloon arches, theme backdrops, cake tables and name boards for every age.",
    color: "#8E44C9",
    icon: "cake",
    from: 3499,
    image: px(14457430),
  },
  {
    slug: "party-plot-decoration",
    name: "Party Plot Decoration",
    label: "Party Plot",
    short: "Open-ground layouts with drapes, canopies, lighting, seating and stage.",
    color: "#5DBB46",
    icon: "partyHat",
    from: 20000,
    image: "/images/party-plot.jpg",
  },
  {
    slug: "entry-decoration",
    name: "Entry Decoration",
    label: "Entry",
    short: "Grand gates, floral arches, welcome boards and walkways that wow every guest.",
    color: "#2B4FC9",
    icon: "arch",
    from: 4000,
    image: px(33508474),
  },
  {
    slug: "stage-decoration",
    name: "Stage Decoration",
    label: "Stage",
    short: "Engagement, reception & event stages with drapes, florals and lighting.",
    color: "#E53935",
    icon: "stage",
    from: 8000,
    image: px(37975405),
  },
  {
    slug: "indoor-decoration",
    name: "Indoor Decoration",
    label: "Indoor",
    short: "Homes, halls, hotel rooms and banquet spaces — beautifully styled from ceiling to floor.",
    color: "#1E9E5A",
    icon: "house",
    from: 2999,
    image: "/images/balloon-heart.jpg",
  },
  {
    slug: "outdoor-decoration",
    name: "Outdoor Decoration",
    label: "Outdoor",
    short: "Lawns, terraces, gardens and farmhouses with lights, canopies, balloons & florals.",
    color: "#F26B2A",
    icon: "balloons",
    from: 9999,
    image: px(9703891),
  },
];

export type Addon = {
  id: string;
  name: string;
  price: number;
  icon: IconKey;
  group: "entry" | "extra";
  desc: string;
};

export const addons: Addon[] = [
  { id: "fog-entry", name: "Fog Entry", price: 4999, icon: "fog", group: "entry", desc: "Low-lying dry-ice fog that lets you walk on clouds." },
  { id: "pyro-entry", name: "Pyro Entry", price: 5999, icon: "pyro", group: "entry", desc: "Cold-pyro spark fountains — safe, smokeless & spectacular." },
  { id: "car-entry", name: "Car Entry", price: 7999, icon: "car", group: "entry", desc: "Decorated car arrival with fog, sparks and a flower welcome." },
  { id: "flower-shower", name: "Flower Shower Entry", price: 2999, icon: "petals", group: "entry", desc: "A gentle rose-petal shower as you walk in." },
  { id: "bubble-entry", name: "Bubble Entry", price: 2499, icon: "bubbles", group: "entry", desc: "Magical bubble machines — kids absolutely love it." },
  { id: "confetti-blast", name: "Confetti / CO₂ Blast", price: 3499, icon: "confetti", group: "entry", desc: "Confetti cannons & CO₂ jets for the big reveal." },
  { id: "dhol-entry", name: "Dhol & Band Entry", price: 6999, icon: "drum", group: "entry", desc: "Traditional beats for a royal baraat-style arrival." },
  { id: "photo-booth", name: "Photo Booth & Selfie Frame", price: 3999, icon: "camera", group: "extra", desc: "Themed selfie corner with props, frames & ring light." },
  { id: "neon-sign", name: "LED / Neon Name Board", price: 1999, icon: "neon", group: "extra", desc: "Custom glowing names, hashtags & quotes." },
  { id: "lighting", name: "Fairy & Ambient Lighting", price: 4999, icon: "lights", group: "extra", desc: "Fairy lights, par-cans, chandeliers & warm uplighting." },
  { id: "dj-sound", name: "DJ & Sound System", price: 8999, icon: "music", group: "extra", desc: "Professional DJ, speakers, mics & dance-floor lights." },
  { id: "photography", name: "Photography & Video", price: 14999, icon: "video", group: "extra", desc: "Candid photos, cinematic video & reels coordination." },
  { id: "theme-cake", name: "Theme Cake Coordination", price: 2499, icon: "cake", group: "extra", desc: "Designer cakes matched to your décor theme." },
  { id: "return-gifts", name: "Return Gifts & Hampers", price: 2999, icon: "gift", group: "extra", desc: "Curated return gifts, hampers & thank-you tags." },
  { id: "kids-games", name: "Kids Games & Magic Show", price: 5999, icon: "magic", group: "extra", desc: "Magician, tattoo artist, games host & mascots." },
  { id: "anchor", name: "Anchor / Emcee", price: 4999, icon: "mic", group: "extra", desc: "Bilingual anchor to host games & ceremonies." },
  { id: "car-decoration", name: "Wedding Car Decoration", price: 3499, icon: "car", group: "extra", desc: "Fresh-flower & ribbon décor for the couple's car." },
  { id: "welcome-board", name: "Custom Welcome Board", price: 1499, icon: "board", group: "extra", desc: "Personalised welcome signage on an easel." },
  { id: "tent-seating", name: "Tent, Seating & Shamiana", price: 9999, icon: "tent", group: "extra", desc: "Shamiana, chairs, tables & covers for outdoor events." },
  { id: "catering", name: "Catering Coordination", price: 0, icon: "food", group: "extra", desc: "Trusted caterers for every menu & budget (quoted separately)." },
];

export type EventType = { value: string; label: string; icon: IconKey; base: number };

export const eventTypes: EventType[] = [
  { value: "wedding", label: "Wedding", icon: "rings", base: 45000 },
  { value: "engagement", label: "Engagement", icon: "heart", base: 22000 },
  { value: "reception", label: "Reception", icon: "stage", base: 35000 },
  { value: "haldi-mehendi", label: "Haldi / Mehendi / Sangeet", icon: "flower", base: 12000 },
  { value: "nikah-walima", label: "Nikah / Walima", icon: "moon", base: 30000 },
  { value: "birthday", label: "Birthday Party", icon: "cake", base: 6000 },
  { value: "first-birthday", label: "1st Birthday / Kids Theme", icon: "balloons", base: 9000 },
  { value: "baby-shower", label: "Baby Shower / Seemantham", icon: "baby", base: 9000 },
  { value: "naming-ceremony", label: "Naming / Cradle Ceremony", icon: "cradle", base: 8000 },
  { value: "half-saree", label: "Half Saree / Dhoti Function", icon: "crown", base: 18000 },
  { value: "anniversary", label: "Anniversary", icon: "heart", base: 7000 },
  { value: "housewarming", label: "Housewarming / Gruhapravesam", icon: "home", base: 10000 },
  { value: "corporate", label: "Corporate Event", icon: "briefcase", base: 25000 },
  { value: "grand-opening", label: "Grand Opening / Inauguration", icon: "store", base: 12000 },
  { value: "school-college", label: "School / College Event", icon: "school", base: 15000 },
  { value: "festival", label: "Festival Decoration", icon: "diya", base: 8000 },
  { value: "proposal-surprise", label: "Proposal / Surprise", icon: "sparkles", base: 4999 },
  { value: "other", label: "Other Celebration", icon: "partyHat", base: 8000 },
];

export const eventTypeLabel = (v: string) => eventTypes.find((e) => e.value === v)?.label ?? v;

export const levels = [
  { value: "simple", label: "Simple & Elegant", mult: 1, note: "Beautiful, budget-friendly décor" },
  { value: "premium", label: "Premium", mult: 1.6, note: "Richer florals, lighting & props" },
  { value: "luxury", label: "Luxury / Royal", mult: 2.5, note: "Statement installations & grand effects" },
];

export const venueTypes = [
  { value: "indoor", label: "Indoor" },
  { value: "outdoor", label: "Outdoor" },
  { value: "both", label: "Indoor + Outdoor" },
];

export const timeSlots = [
  "Morning (6 AM – 12 PM)",
  "Afternoon (12 – 4 PM)",
  "Evening (4 – 8 PM)",
  "Night (8 PM onwards)",
];

export const budgets = [
  "Under ₹10,000",
  "₹10,000 – ₹25,000",
  "₹25,000 – ₹50,000",
  "₹50,000 – ₹1,00,000",
  "₹1,00,000 – ₹2,50,000",
  "Above ₹2,50,000",
  "Not sure yet",
];

export const cities = [
  "Kadapa", "Proddatur", "Rajampet", "Rayachoti", "Pulivendula", "Badvel", "Jammalamadugu",
  "Mydukur", "Kamalapuram", "Yerraguntla", "Siddavatam", "Vempalli", "Tirupati", "Kurnool",
  "Anantapur", "Nellore", "Other",
];

export const referralSources = [
  "Instagram", "Friends & Family", "Google", "Saw our work at an event", "Visiting card / Flyer", "Other",
];

export const bookingStatuses = [
  { value: "pending", label: "Request received", color: "#F59E0B" },
  { value: "confirmed", label: "Confirmed", color: "#2563EB" },
  { value: "in_progress", label: "Décor in progress", color: "#8E44C9" },
  { value: "completed", label: "Completed", color: "#16A34A" },
  { value: "cancelled", label: "Cancelled", color: "#DC2626" },
];

export const statusMeta = (v: string) => bookingStatuses.find((s) => s.value === v) ?? bookingStatuses[0];

export const MAX_EVENTS_PER_DAY = 4;

export const portfolioCategories = ["Wedding", "Birthday", "Party Plot", "Entry", "Indoor", "Outdoor", "Corporate", "Ceremony"];

export const galleryCategories = [
  { value: "wedding", label: "Wedding" },
  { value: "birthday", label: "Birthday" },
  { value: "party-plot", label: "Party Plot" },
  { value: "entry", label: "Entry" },
  { value: "indoor", label: "Indoor" },
  { value: "outdoor", label: "Outdoor" },
  { value: "grand-entry", label: "Grand Entries" },
  { value: "ceremony", label: "Ceremonies" },
  { value: "corporate", label: "Corporate" },
];

export const themes = [
  { name: "Royal Floral", tone: "Blush pink · Gold · Ivory", image: "/images/wedding-stage.jpg", best: "Weddings & receptions" },
  { name: "Jungle Safari", tone: "Leaf green · Gold · Brown", image: "/images/jungle-birthday.jpg", best: "1st birthdays & kids" },
  { name: "Traditional Marigold", tone: "Marigold · Mango leaf · Red", image: px(33508474, 900), best: "Haldi, Gruhapravesam, poojas" },
  { name: "Moroccan Nights", tone: "White · Gold · Lantern glow", image: "/images/nikah-stage.jpg", best: "Nikah, Walima & Eid" },
  { name: "Pastel Balloon Dream", tone: "Baby pink · Lilac · White", image: px(8652621, 900), best: "Birthdays & baby showers" },
  { name: "Fairy-light Garden", tone: "Warm lights · Greens · Florals", image: px(9703891, 900), best: "Outdoor parties & sangeet" },
  { name: "Red Heart Romance", tone: "Red · Rose · Candle light", image: "/images/balloon-heart.jpg", best: "Anniversaries & proposals" },
  { name: "Teddy & Clouds", tone: "Gold · White · Beige", image: px(33542467, 900), best: "Baby shower & naming" },
  { name: "Golden Glam", tone: "Champagne · Crystal · Gold", image: px(30311728, 900), best: "Corporate galas & receptions" },
];
