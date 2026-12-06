import { isPreviousDefaultWork, workCards } from "./work";
import { cmsDefaults, type SiteContent } from "./defaults";

export function safeImageUrl(value: string) {
  if (value === "") return true;
  if (value.startsWith("/images/")) return /^\/images\/[a-zA-Z0-9_./-]+$/.test(value) && !value.includes("..") && !value.includes("//");
  try {
    const url = new URL(value);
    return url.protocol === "https:" && Boolean(url.hostname) && !url.username && !url.password && !/[\s<>"']/.test(value);
  } catch { return false; }
}

function validateTree(value: unknown, template: unknown, path: string): void {
  if (typeof template === "string") {
    if (typeof value !== "string" || value.length > 12000) throw new Error(`${path}: text must be under 12,000 characters.`);
    const field = path.split(".").at(-1) ?? "";
    if ((/(image|src|coverImage|logoImage|textureUrl)$/i.test(field) || (typeof template === "string" && (template.startsWith("/images/") || template.includes("images.pexels.com")))) && !safeImageUrl(value)) throw new Error(`${path}: use an HTTPS image link or a local /images/ path.`);
    if ((field === "color" || ["primary", "accent", "background"].includes(field)) && !/^#[0-9a-f]{6}$/i.test(value)) throw new Error(`${path}: choose a six-digit hex colour.`);
    if (["href", "instagramUrl", "mapLink", "mapEmbed", "url"].includes(field) && !/^(\/(?!\/)|https:\/\/|http:\/\/localhost)/.test(value)) throw new Error(`${path}: use a website-relative link or HTTPS URL.`);
  } else if (typeof template === "number") {
    if (typeof value !== "number" || !Number.isFinite(value) || value < 0 || value > 100000000) throw new Error(`${path}: enter a valid positive number.`);
  } else if (typeof template === "boolean") {
    if (typeof value !== "boolean") throw new Error(`${path}: expected an on/off value.`);
  } else if (Array.isArray(template)) {
    if (!Array.isArray(value) || value.length > 200) throw new Error(`${path}: too many items (maximum 200).`);
    value.forEach((item, i) => validateTree(item, template[i] ?? template[0], `${path}.${i}`));
    const keys = value.filter(v => v && typeof v === "object").map(v => v.slug ?? v.id ?? v.value).filter(Boolean);
    if (new Set(keys).size !== keys.length) throw new Error(`${path}: IDs must be unique.`);
  } else if (template && typeof template === "object") {
    if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error(`${path}: expected an object.`);
    const v = value as Record<string, unknown>;
    for (const [key, t] of Object.entries(template)) {
      if (!Object.hasOwn(v, key)) throw new Error(`${path}.${key}: missing field.`);
      validateTree(v[key], t, `${path}.${key}`);
    }
    if (Object.keys(v).some(k => !Object.hasOwn(template, k))) throw new Error(`${path}: unsupported field.`);
  }
}

export function validateContent(raw: unknown): SiteContent {
  const v = raw as SiteContent;
  if (!v || typeof v !== "object") throw new Error("Invalid website content.");
  if (Object.keys(v).some(k => !Object.hasOwn(cmsDefaults, k))) throw new Error("Unsupported website content field.");
  for (const [key, template] of Object.entries(cmsDefaults)) {
    if (key === "text" || key === "images" || key === "content") continue;
    validateTree(v[key as keyof SiteContent], template, key);
  }
  if (v.site.hours.length < 1) throw new Error("Keep at least one business-hours entry.");
  for (const key of ["budgets", "cities", "referralSources", "timeSlots"] as const) {
    if (v.catalog[key].length < 1) throw new Error(`${key}: keep at least one option.`);
  }
  // Per-record optional fields vary; merge their individual original shape.
  if (!v.content || typeof v.content !== "object") throw new Error("Missing content.");
  if (Object.keys(v.content).some(k => !Object.hasOwn(cmsDefaults.content, k))) throw new Error("Unsupported content group.");
  for (const [key, template] of Object.entries(cmsDefaults.content)) {
    validateTree(v.content[key as keyof SiteContent["content"]], template, `content.${key}`);
  }
  for (const group of ["coreServices", "eventTypes", "addons", "levels", "venueTypes"] as const) {
    const getId = (x: object) => { const r = x as Record<string, unknown>; return r.slug ?? r.id ?? r.value; };
    const expected = cmsDefaults.catalog[group].map(getId);
    const actual = v.catalog[group].map(getId);
    if (expected.length !== actual.length || expected.some(id => !actual.includes(id))) throw new Error(`${group}: keep existing IDs so booking links remain valid.`);
  }
  if (v.content.seedEvents.length !== cmsDefaults.content.seedEvents.length || cmsDefaults.content.seedEvents.some(e => !v.content.seedEvents.some(x => x.slug === e.slug))) throw new Error("Keep existing event page slugs so published links remain valid.");
  if (v.home.length !== cmsDefaults.home.length || cmsDefaults.home.some(s => !v.home.some(x => x.id === s.id))) throw new Error("Keep the existing homepage section IDs.");
  if (!["original", "soft", "outlined"].includes(v.design.cardStyle) || !["none", "dots", "paper"].includes(v.design.texture)) throw new Error("Choose a supported design preset.");
  if (v.design.cardRadius < 0 || v.design.cardRadius > 48) throw new Error("Card roundness must be between 0 and 48.");
  for (const name of ["text", "images"] as const) {
    if (!v[name] || typeof v[name] !== "object" || Array.isArray(v[name])) throw new Error(`Invalid ${name}.`);
    for (const [key, val] of Object.entries(v[name])) {
      if (key.length > 3000 || typeof val !== "string" || val.length > 12000 || ["__proto__", "constructor", "prototype"].includes(key)) throw new Error(`Invalid ${name} entry.`);
      if (name === "images" && !safeImageUrl(val)) throw new Error("Use HTTPS image links, not scripts or image data.");
    }
  }
  if (new TextEncoder().encode(JSON.stringify(v)).length > 750000) throw new Error("Website content is too large. Use image links, not image files.");
  // A previously published untouched default must not hide this release.
  // This changes only work cards, never the saved document or other settings.
  return isPreviousDefaultWork(v.work) ? { ...v, work: workCards.map(card => ({ ...card })) } : v;
}
