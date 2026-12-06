export function textKey(text: string) {
  let h = 2166136261;
  for (const c of text.trim().replace(/\s+/g, " ")) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return `t${(h >>> 0).toString(36)}`;
}
