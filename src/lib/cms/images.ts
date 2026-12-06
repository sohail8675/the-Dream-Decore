import { safeImageUrl } from "./validation";

/** Match resized versions of the same remote photo too (gallery / lightbox). */
export function resolveImage(src: string, replacements: Record<string, string>): string {
  if (replacements[src] && safeImageUrl(replacements[src])) return replacements[src];
  if (!src.startsWith("https://")) return src;
  try {
    const url = new URL(src);
    for (const [original, replacement] of Object.entries(replacements)) {
      if (!replacement || !original.startsWith("https://") || !safeImageUrl(replacement)) continue;
      const other = new URL(original);
      if (url.origin === other.origin && url.pathname === other.pathname) return replacement;
    }
  } catch { /* malformed URLs keep their original fallback */ }
  return src;
}
