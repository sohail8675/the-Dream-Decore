import { coreServices } from "../catalog";

export type WorkCard = { label: string; src: string; cat: string };

// Photos cropped from the two reference sheets supplied by the owner.
// Keep this list separate from the layout: only the six names/photos change.
export const workCards: WorkCard[] = [
  { label: "Birthday", src: "/images/work/birthday.webp", cat: "birthday" },
  { label: "Bridal Entry", src: "/images/work/bridal-entry.webp", cat: "grand-entry" },
  { label: "Outdoor Birthday", src: "/images/work/outdoor-birthday.webp", cat: "outdoor" },
  { label: "Indoor Birthday", src: "/images/work/indoor-birthday.webp", cat: "indoor" },
  { label: "Baby Fog Entry", src: "/images/work/baby-fog-entry.webp", cat: "grand-entry" },
  { label: "Photo Shoot", src: "/images/work/photo-shoot.webp", cat: "all" },
];

const previousDefaults: WorkCard[] = [
  { label: "Wedding", src: "/images/wedding-stage.jpg", cat: "wedding" },
  { label: "Birthday", src: coreServices[2].image, cat: "birthday" },
  { label: "Party Plot", src: "/images/party-plot.jpg", cat: "party-plot" },
  { label: "Entry", src: coreServices[4].image, cat: "entry" },
  { label: "Indoor", src: "/images/balloon-heart.jpg", cat: "indoor" },
  { label: "Outdoor", src: coreServices[7].image, cat: "outdoor" },
];

/** Upgrade an untouched older CMS copy without overwriting any custom cards. */
export function isPreviousDefaultWork(cards: WorkCard[]) {
  return cards.length === previousDefaults.length && cards.every((card, i) => {
    const old = previousDefaults[i];
    return card.label === old.label && card.src === old.src && card.cat === old.cat;
  });
}
