"use client";
import { CmsText } from "@/lib/cms/context";

import { resolveImage } from "@/lib/cms/images";
import { useSiteContent } from "@/lib/cms/context";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { Img } from "./Img";

export type GalleryItemData = { src: string; title: string; category: string };

const aspects = ["aspect-[4/5]", "aspect-square", "aspect-[3/4]", "aspect-[4/3]", "aspect-[5/6]", "aspect-[3/4]"];
const hiRes = (src: string) => src.replace(/([?&])w=\d+/, "$1w=1800");

export function GalleryGrid({
  items,
  categories = [],
  initial = "all",
  showFilters = true,
}: {
  items: GalleryItemData[];
  categories?: { value: string; label: string }[];
  initial?: string;
  showFilters?: boolean;
}) {
  const { data } = useSiteContent();
  const imageSource = (src: string) => resolveImage(src, data.images);
  const [cat, setCat] = useState(initial);
  const [open, setOpen] = useState<number | null>(null);

  const list = useMemo(() => (cat === "all" ? items : items.filter((i) => i.category === cat)), [items, cat]);
  const counts = useMemo(() => {
    const m: Record<string, number> = {};
    for (const i of items) m[i.category] = (m[i.category] ?? 0) + 1;
    return m;
  }, [items]);

  const close = useCallback(() => setOpen(null), []);
  const go = useCallback((d: number) => setOpen((o) => (o === null ? o : (o + d + list.length) % list.length)), [list.length]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close, go]);

  const current = open !== null ? list[open] : null;
  const label = (v: string) => categories.find((c) => c.value === v)?.label ?? v;

  return (
    <div>
      {showFilters && (
        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
          {[{ value: "all", label: "All" }, ...categories.filter((c) => counts[c.value])].map((c) => (
            <button
              key={c.value}
              type="button"
              onClick={() => setCat(c.value)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${
                cat === c.value ? "bg-maroon-700 text-white shadow-[0_3px_0_#430f13]" : "bg-white text-ink ring-1 ring-maroon-100 hover:bg-sun-50"
              }`}
            >
              <CmsText>{c.label}</CmsText>
              <span className={`ml-1.5 text-xs ${cat === c.value ? "text-sun-300" : "text-ink/40"}`}>{c.value === "all" ? items.length : counts[c.value]}</span>
            </button>
          ))}
        </div>
      )}

      <div className={`${showFilters ? "mt-8" : ""} columns-2 gap-4 md:columns-3 lg:columns-4`}>
        {list.map((it, i) => (
          <button
            key={`${cat}-${it.src}`}
            type="button"
            onClick={() => setOpen(i)}
            className="group relative mb-4 block w-full animate-pop break-inside-avoid overflow-hidden rounded-2xl shadow-md"
            style={{ animationDelay: `${Math.min(i, 12) * 40}ms` }}
          >
            <Img src={it.src} alt={it.title} className={`w-full object-cover transition duration-700 group-hover:scale-110 ${aspects[i % aspects.length]}`} />
            <span className="absolute inset-0 flex items-end justify-between gap-2 bg-gradient-to-t from-black/75 via-black/0 to-transparent p-3 text-left opacity-0 transition group-hover:opacity-100">
              <span>
                <span className="block text-[10px] font-bold uppercase tracking-widest text-sun-300">{label(it.category)}</span>
                <span className="block text-sm font-semibold text-white"><CmsText>{it.title}</CmsText></span>
              </span>
              <Expand className="h-5 w-5 shrink-0 text-white" />
            </span>
          </button>
        ))}
      </div>

      {current && open !== null && (
        <div className="fixed inset-0 z-[70] flex flex-col bg-ink/95 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label={current.title} onClick={close}>
          <div className="flex items-center justify-between gap-4 p-4 text-white">
            <p className="text-sm">
              <span className="font-bold text-sun-300">
                {open + 1} / <CmsText>{list.length}</CmsText>
              </span>{" "}
              · <CmsText>{current.title}</CmsText>
            </p>
            <button type="button" onClick={close} className="grid h-11 w-11 place-items-center rounded-full bg-white/10 hover:bg-white/20" aria-label="Close">
              <X className="h-6 w-6" />
            </button>
          </div>
          <div className="relative flex flex-1 items-center justify-center px-4 pb-8">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                go(-1);
              }}
              className="absolute left-2 z-10 grid h-12 w-12 place-items-center rounded-full bg-white/15 text-white hover:bg-white/30 sm:left-6"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-7 w-7" />
            </button>
            <Img
              key={current.src}
              src={hiRes(imageSource(current.src))}
              alt={current.title}
              loading="eager"
              onClick={(e) => e.stopPropagation()}
              className="max-h-[78vh] max-w-full animate-pop rounded-2xl object-contain shadow-2xl"
            />
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                go(1);
              }}
              className="absolute right-2 z-10 grid h-12 w-12 place-items-center rounded-full bg-white/15 text-white hover:bg-white/30 sm:right-6"
              aria-label="Next image"
            >
              <ChevronRight className="h-7 w-7" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
