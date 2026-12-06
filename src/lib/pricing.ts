import { addons, coreServices, eventTypes, levels } from "./catalog";

export type EstimateInput = {
  eventType: string;
  guests: number;
  venueType: string;
  level: string;
  services: string[];
  addons: string[];
};

export type Estimate = {
  decor: number;
  extras: number;
  total: number;
  low: number;
  high: number;
  lines: { label: string; amount: number }[];
};

const round500 = (n: number) => Math.round(n / 500) * 500;

export function guestFactor(g: number) {
  if (!g || g <= 50) return 0.85;
  if (g <= 150) return 1;
  if (g <= 300) return 1.25;
  if (g <= 600) return 1.55;
  return 1.9;
}

/** Transparent, rule-based estimate shared by the estimator, the booking wizard and the server. */
export type PricingCatalog = { addons: typeof addons; coreServices: typeof coreServices; eventTypes: typeof eventTypes; levels: typeof levels };
export function estimateCost(input: EstimateInput, pricing: PricingCatalog = { addons, coreServices, eventTypes, levels }): Estimate {
  const { addons, coreServices, eventTypes, levels } = pricing;
  const et = eventTypes.find((e) => e.value === input.eventType) ?? eventTypes[eventTypes.length - 1];
  const lvl = levels.find((l) => l.value === input.level) ?? levels[0];
  const venueMult = input.venueType === "outdoor" ? 1.15 : input.venueType === "both" ? 1.3 : 1;
  const base = round500(et.base * guestFactor(input.guests) * venueMult * lvl.mult);

  const lines: { label: string; amount: number }[] = [{ label: `${et.label} – base décor (${lvl.label})`, amount: base }];

  let servicesTotal = 0;
  for (const slug of input.services) {
    const s = coreServices.find((c) => c.slug === slug);
    if (!s) continue;
    const amount = round500(s.from * 0.4 * lvl.mult);
    servicesTotal += amount;
    lines.push({ label: s.name, amount });
  }

  let extras = 0;
  for (const id of input.addons) {
    const a = addons.find((x) => x.id === id);
    if (!a || a.price <= 0) continue;
    extras += a.price;
    lines.push({ label: a.name, amount: a.price });
  }

  const decor = base + servicesTotal;
  const total = decor + extras;
  return { decor, extras, total, low: round500(total * 0.9), high: round500(total * 1.15), lines };
}

export const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
