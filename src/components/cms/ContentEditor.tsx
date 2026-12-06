"use client";
/* eslint-disable @next/next/no-img-element -- editor previews must not apply published image overrides */

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { doc, getDoc, runTransaction, serverTimestamp } from "firebase/firestore";
import { ArrowDown, ArrowUp, ExternalLink, Loader2, Save, Search } from "lucide-react";
import { getFirebaseDb } from "@/lib/firebase";
import { cmsDefaults, CONTENT_SCHEMA, type JsonValue, type SiteContent } from "@/lib/cms/defaults";
import { safeImageUrl, validateContent } from "@/lib/cms/validation";
import imageDefaults from "@/lib/cms/image-defaults.json";
import textDefaults from "@/lib/cms/text-defaults.json";
import { useSiteContent } from "@/lib/cms/context";

const clone = <T,>(v: T): T => JSON.parse(JSON.stringify(v));
const title = (s: string) => /^\d+$/.test(s) ? `Item ${Number(s)+1}` : s.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/[-_]/g, " ").replace(/^./, s => s.toUpperCase());
const identity = new Set(["id", "slug", "value", "group", "eventType", "level", "icon", "key"]);

function Fold({ label, children }: { label: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return <section className="rounded-2xl border border-maroon-100 bg-white">
    <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex w-full items-center justify-between gap-3 p-4 text-left font-bold text-maroon-800">{label}<span>{open ? "−" : "+"}</span></button>
    {open && <div className="space-y-4 border-t border-maroon-50 p-4">{children}</div>}
  </section>;
}

function TreeEditor({ value, path, onChange }: { value: JsonValue; path: string; onChange: (value: JsonValue) => void }) {
  const name = path.split(".").at(-1)!;
  if (typeof value === "boolean") return <label className="flex items-center gap-3 text-sm font-semibold"><input type="checkbox" checked={value} onChange={e => onChange(e.target.checked)} className="h-5 w-5 accent-maroon-700" />{title(name)}</label>;
  if (typeof value === "number") return <label className="block text-sm font-semibold">{title(name)}{path.startsWith("content.grandEntries") && name === "from" ? <p className="mt-1 text-xs font-normal text-ink/60">Edit the matching entry price under Prices & booking → Add-ons. It updates this card too.</p> : null}<input type="number" min="0" max="100000000" step="any" disabled={path.startsWith("content.grandEntries") && name === "from"} value={value} onChange={e => onChange(Number(e.target.value))} className="field mt-1 disabled:bg-gray-100" /></label>;
  if (typeof value === "string") {
    const locked = identity.has(name);
    const image = /image|src|cover|logoImage/i.test(name) || value.startsWith("/images/") || /images\.pexels\.com/.test(value);
    return <label className="block text-sm font-semibold">{title(name)}{locked && <span className="ml-2 text-xs font-normal text-ink/50">System ID — kept stable for links and bookings</span>}
      {value.length > 120 || /description|short|desc|message|subtitle|tagline|notes/i.test(name) ? <textarea disabled={locked} rows={3} maxLength={12000} className="field mt-1 min-h-24" value={value} onChange={e => onChange(e.target.value)} /> : <input disabled={locked} maxLength={12000} className="field mt-1 disabled:bg-gray-100 disabled:text-ink/50" value={value} onChange={e => onChange(e.target.value)} type={/color|primary|accent|^background$/.test(name) ? "color" : "text"} />}
      {image && <small className="mt-1 block font-normal text-ink/55">Use a direct HTTPS image link—not a Google search/share page.</small>}
    </label>;
  }
  if (Array.isArray(value)) {
    const strings = value.every(v => typeof v === "string");
    return <div className="space-y-3">{value.map((item, i) => {
      const change = (next: JsonValue) => onChange(value.map((v, j) => i === j ? next : v));
      if (strings) return <div key={i} className="flex items-start gap-2"><div className="min-w-0 flex-1"><TreeEditor value={item} path={`${path}.${i}`} onChange={change} /></div><button type="button" className="mt-6 rounded-xl border p-2 text-sm" aria-label={`Remove item ${i + 1}`} onClick={() => onChange(value.filter((_, j) => i !== j))}>Remove</button></div>;
      const record = item as Record<string, JsonValue>;
      const label = String(record.name ?? record.title ?? record.label ?? record.id ?? record.slug ?? `Item ${i + 1}`);
      return <Fold key={i} label={`${i + 1}. ${label}`}><TreeEditor value={item} path={`${path}.${i}`} onChange={change} /></Fold>;
    })}
      {strings && <button type="button" className="btn btn-ghost btn-sm" onClick={() => onChange([...value, ""])}>+ Add line / image link</button>}
      {!strings && <p className="text-xs leading-relaxed text-ink/55">Edit these existing records freely. Adding new page addresses or changing system IDs needs a code release so links and old bookings stay safe.</p>}
    </div>;
  }
  if (value && typeof value === "object") return <div className="space-y-4">{Object.entries(value).map(([key, item]) => {
    const nested = item && typeof item === "object";
    const field = <TreeEditor value={item} path={`${path}.${key}`} onChange={next => onChange({ ...value, [key]: next })} />;
    return nested ? <Fold key={key} label={title(key)}>{field}</Fold> : <div key={key}>{field}</div>;
  })}</div>;
  return null;
}

function imageInventory(value: unknown, set = new Set<string>()) {
  if (typeof value === "string" && (value.startsWith("/images/") || /^https:.*\.(webp|png|jpg|jpeg)(\?|$)/i.test(value) || value.includes("images.pexels.com"))) set.add(value);
  else if (Array.isArray(value)) value.forEach(v => imageInventory(v, set));
  else if (value && typeof value === "object") Object.values(value).forEach(v => imageInventory(v, set));
  return [...set];
}

const sections = [
  ["home", "Homepage"], ["business", "Business & menu"], ["services", "Services"],
  ["prices", "Prices & booking"], ["entries", "Grand Entries"], ["content", "Other content"],
  ["text", "Headings & text"], ["images", "Images & banners"], ["design", "Design"],
] as const;

export function ContentEditor() {
  const { error: publicError } = useSiteContent();
  const [data, setData] = useState<SiteContent>(() => clone(cmsDefaults));
  const [tab, setTab] = useState<string>("home");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [busy, setBusy] = useState(true);
  const [dirty, setDirty] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const revision = useRef(0);
  const draftRevision = useRef(0);
  const importInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let active = true;
    const load = async () => {
      const db = getFirebaseDb();
      if (!db) { setBusy(false); return; }
      try {
        const [draft, published] = await Promise.all([getDoc(doc(db, "siteContent", "draft")), getDoc(doc(db, "siteContent", "published"))]);
        if (!active) return;
        revision.current = Number(published.data()?.revision ?? 0);
        draftRevision.current = Number(draft.data()?.revision ?? 0);
        const source = draft.exists() ? draft : published;
        if (source.exists()) setData(clone(validateContent(source.data()!.data)));
      } catch {
        if (active) setError("Cannot load website editing. Publish the updated firestore.rules first (keep your admin email). Your existing bookings are not affected. Do not use test-mode rules.");
      } finally { if (active) setBusy(false); }
    };
    void load();
    return () => { active = false; };
  }, []);

  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => { if (dirty) { e.preventDefault(); e.returnValue = ""; } };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const change = (path: string, value: JsonValue) => {
    setData(previous => {
      const next = clone(previous);
      const parts = path.split(".");
      let target = next as unknown as Record<string, JsonValue>;
      for (const part of parts.slice(0, -1)) target = target[part] as Record<string, JsonValue>;
      target[parts.at(-1)!] = value;
      return next;
    });
    setDirty(true); setNotice("");
  };
  const textList = Object.entries(textDefaults).filter(([id, e]) => `${e.text} ${e.locations.join(" ")} ${data.text[id] ?? ""}`.toLowerCase().includes(search.toLowerCase()));
  const images = useMemo(() => imageInventory({ ...data, images: {}, staticImages: imageDefaults }), [data]);
  const filteredImages = () => images.filter(src => src.toLowerCase().includes(search.toLowerCase()));
  const field = (path: string, value: unknown) => <TreeEditor value={value as JsonValue} path={path} onChange={next => change(path, next)} />;

  const persist = async (publish: boolean) => {
    const db = getFirebaseDb();
    if (!db) return;
    setBusy(true); setError(""); setNotice("");
    try {
      const valid = validateContent(clone(data));
      // One authoritative price for each entry, shared with the booking estimator.
      valid.content.grandEntries = valid.content.grandEntries.map(g => ({ ...g, from: valid.catalog.addons.find(a => a.id === g.id)?.price ?? g.from }));
      await runTransaction(db, async tx => {
        const pubRef = doc(db, "siteContent", "published");
        const draftRef = doc(db, "siteContent", "draft");
        const [current, currentDraft] = await Promise.all([tx.get(pubRef), tx.get(draftRef)]);
        if (Number(current.data()?.revision ?? 0) !== revision.current || Number(currentDraft.data()?.revision ?? 0) !== draftRevision.current) throw new Error("Content changed in another tab. Reload this page before saving; export your edits first if needed.");
        const nextDraft = draftRevision.current + 1;
        const envelope = { schemaVersion: CONTENT_SCHEMA, data: valid, revision: nextDraft, updatedAt: serverTimestamp() };
        tx.set(draftRef, envelope);
        if (publish) {
          if (current.exists()) tx.set(doc(db, "siteContent", "previous"), current.data()!);
          tx.set(pubRef, { ...envelope, revision: revision.current + 1 });
        }
      });
      draftRevision.current += 1;
      if (publish) revision.current += 1;
      setData(clone(valid)); setDirty(false);
      setNotice(publish ? "Published! Visitors now receive these changes without a GitHub rebuild." : "Draft saved. Open Preview draft to review it; the public website is unchanged.");
    } catch (err) {
      const code = (err as { code?: string }).code;
      setError(code === "permission-denied" ? "Save denied. Publish the updated Firestore rules using your verified admin email, then try again. Nothing was published." : err instanceof Error ? err.message : "Could not save. Please try again.");
    } finally { setBusy(false); }
  };
  const exportContent = () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify({ schemaVersion: CONTENT_SCHEMA, data }, null, 2)], { type: "application/json" }));
    const a = document.createElement("a"); a.href = url; a.download = `dream-decors-content-${new Date().toISOString().slice(0, 10)}.json`; a.click(); URL.revokeObjectURL(url);
  };
  const restorePrevious = async () => {
    const db = getFirebaseDb();
    if (!db || !window.confirm("Load the previous published version into this editor? Unsaved edits will be replaced. You must Publish to make it live.")) return;
    setBusy(true);
    try {
      const snap = await getDoc(doc(db, "siteContent", "previous"));
      if (!snap.exists()) throw new Error("No previous published version is available yet.");
      setData(clone(validateContent(snap.data().data))); setDirty(true); setNotice("Previous version loaded locally. Review, then Publish to restore it.");
    } catch (e) { setError(e instanceof Error ? e.message : "Could not restore."); }
    finally { setBusy(false); }
  };

  return <div className="min-h-screen bg-cream">
    <header className="border-b border-maroon-100 bg-white"><div className="container-x flex flex-wrap items-center justify-between gap-3 py-5">
      <div><Link href="/admin" onClick={e=>{if(dirty&&!window.confirm("Leave without saving your draft?"))e.preventDefault();}} className="text-sm font-semibold text-maroon-700">← Bookings dashboard</Link><h1 className="mt-1 font-display text-3xl font-bold uppercase">Website editor</h1><p className="mt-1 text-sm text-ink/60">Save draft → Preview → Publish. Save before opening the preview.</p></div>
      <a href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/?contentPreview=1`} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm"><ExternalLink className="h-4 w-4" /> Preview draft</a>
    </div></header>
    <main className="container-x py-6">
      <div className="sticky top-0 z-30 flex flex-wrap items-center gap-2 rounded-2xl border border-maroon-100 bg-white/95 p-3 shadow-sm backdrop-blur">
        <button disabled={busy} type="button" onClick={() => void persist(false)} className="btn btn-ghost btn-sm disabled:opacity-50"><Save className="h-4 w-4" /> Save draft</button>
        <button disabled={busy} type="button" onClick={() => { if (window.confirm("Publish these changes for all visitors?")) void persist(true); }} className="btn btn-maroon btn-sm disabled:opacity-50">{busy ? <Loader2 className="h-4 w-4 animate-spin" /> : null} Publish website</button>
        <span className="text-xs font-semibold text-ink/60">{dirty ? "Unsaved edits" : "No unsaved edits"}</span>
        <button type="button" onClick={exportContent} className="ml-auto text-xs font-semibold underline">Export backup</button>
      </div>
      {(publicError || error) && <p role="alert" className="mt-4 rounded-xl bg-red-50 p-4 text-sm text-red-800">{error || publicError}</p>}
      {notice && <p role="status" className="mt-4 rounded-xl bg-green-50 p-4 text-sm text-green-800">{notice}</p>}
      <fieldset disabled={busy} className="mt-6 grid min-w-0 gap-6 disabled:opacity-60 lg:grid-cols-[220px_minmax(0,1fr)]">
        <nav aria-label="Editor sections" className="flex gap-2 overflow-x-auto pb-2 lg:flex-col">{sections.map(([key,label]) => <button key={key} type="button" onClick={() => { setTab(key); setSearch(""); setPage(0); }} aria-pressed={tab === key} className={`shrink-0 rounded-xl px-4 py-3 text-left text-sm font-semibold ${tab === key ? "bg-maroon-700 text-white" : "bg-white text-ink"}`}>{label}</button>)}</nav>
        <div className="min-w-0 space-y-5">
          {tab === "home" && <><h2 className="font-display text-2xl font-bold">Homepage sections</h2><p className="text-sm text-ink/65">Show, hide or reorder sections. The removed eight-service icon/card block is not included.</p>{data.home.map((section,i) => <div key={section.id} className="flex items-center gap-3 rounded-2xl bg-white p-4"><input type="checkbox" aria-label={`Show ${section.label}`} checked={section.visible} onChange={e => change(`home.${i}.visible`,e.target.checked)} className="h-5 w-5 accent-maroon-700" /><span className="min-w-0 flex-1 text-sm font-semibold">{section.label}</span>{[-1,1].map(delta => <button type="button" key={delta} aria-label={`Move ${section.label} ${delta < 0 ? "up" : "down"}`} disabled={i+delta<0 || i+delta>=data.home.length} onClick={() => { const next=[...data.home]; [next[i],next[i+delta]]=[next[i+delta],next[i]]; change("home",next); }} className="rounded-lg border p-2 disabled:opacity-25">{delta<0?<ArrowUp className="h-4 w-4" />:<ArrowDown className="h-4 w-4" />}</button>)}</div>)}<Fold label="A Peek at Our Work — photos, labels & gallery categories">{field("work",data.work)}</Fold></>}
          {tab === "business" && <><Fold label="Business name, phone, WhatsApp, address, logo & social links">{field("site",data.site)}</Fold><Fold label="Navigation menu">{field("navigation",data.navigation)}</Fold><p className="text-sm text-ink/60">Use the same phone number consistently in Phone, Phone display, Phone E164 and WhatsApp. Logo image can be empty to keep your existing logo.</p></>}
          {tab === "services" && <><Fold label="Service cards — names, descriptions, colours, images & starting prices">{field("catalog.coreServices",data.catalog.coreServices)}</Fold><Fold label="Detailed service pages — descriptions, inclusions, gallery & FAQs">{field("content.serviceDetails",data.content.serviceDetails)}</Fold></>}
          {tab === "prices" && <><p className="rounded-xl bg-blue-50 p-4 text-sm text-blue-900">Service and add-on prices feed the estimate calculator and new bookings. Existing booking estimates never change. Package starting prices are advertised package prices, not a fixed checkout total; customised bookings still use the calculator.</p>{["addons","eventTypes","levels","budgets","cities","timeSlots","themes","referralSources"].map(key => <Fold key={key} label={title(key)}>{field(`catalog.${key}`, data.catalog[key as keyof SiteContent["catalog"]])}</Fold>)}<Fold label="Package cards — names, prices, features & descriptions">{field("content.packageGroups",data.content.packageGroups)}</Fold></>}
          {tab === "entries" && <><p className="text-sm text-ink/65">Entry titles, details, images, features and numbers are editable here. Entry prices are managed once under Prices & booking → Add-ons.</p><Fold label="Signature Grand Entries">{field("content.grandEntries",data.content.grandEntries)}</Fold><Fold label="More entry options">{field("content.moreEntries",data.content.moreEntries)}</Fold><Fold label="Business numbers / statistics">{field("content.stats",data.content.stats)}</Fold></>}
          {tab === "content" && <>{["eventCategories","whyUs","processSteps","faqs","galleryItems","seedEvents","seedReviews"].map(key=><Fold key={key} label={title(key)}>{field(`content.${key}`,data.content[key as keyof SiteContent["content"]])}</Fold>)}<p className="text-sm text-ink/60">Seed events and reviews are the public showcase content, not private customer bookings. Keep testimonials accurate and use only images you have permission to display.</p></>}
          {tab === "text" && <><h2 className="font-display text-2xl font-bold">Website headings & text</h2><label className="flex items-center gap-2 rounded-xl bg-white p-3"><Search className="h-5 w-5 text-ink/40" /><input className="min-w-0 flex-1 outline-none" value={search} onChange={e=>{setSearch(e.target.value);setPage(0);}} placeholder="Search the current heading, phrase, or page name…" /></label><p className="text-xs text-ink/60">Matching phrases are updated everywhere they are shared. Service descriptions and card lists have their own editor tabs. Search to narrow down, or use the page buttons below.</p>{textList.slice(page*60,(page+1)*60).map(([id,entry])=><label key={id} className="block rounded-2xl bg-white p-4"><span className="block text-sm font-bold">{entry.text}</span><span className="mt-1 block break-all text-[11px] text-ink/45">{entry.locations.map(p=>p.replace("src/","")).join(" · ")}</span><textarea rows={entry.text.length>120?3:2} maxLength={12000} className="field mt-3" value={data.text[id] ?? entry.text} onChange={e=>change(`text.${id}`,e.target.value)} /></label>)}</>}
          {tab === "images" && <><h2 className="font-display text-2xl font-bold">Images & banners</h2><p className="text-sm text-ink/65">Replace an image everywhere it is used. For just one service or gallery item, change its image link in that item&apos;s editor. Empty replacement keeps the original. No uploads or extra storage subscription.</p><input className="field" value={search} onChange={e=>{setSearch(e.target.value);setPage(0);}} placeholder="Filter image URLs…" />{filteredImages().slice(page*40,(page+1)*40).map(src=><ImageField key={src} src={src} value={data.images[src] ?? ""} onChange={value=>{setData(d=>({...d,images:{...d.images,[src]:value}}));setDirty(true);}} />)}</>}
          {tab === "design" && <><h2 className="font-display text-2xl font-bold">Safe design presets</h2><p className="text-sm text-ink/65">These settings keep responsive layouts intact. Card styling applies to marked service, package, event and entry cards. Arbitrary HTML, JavaScript and CSS are deliberately not accepted.</p>{["primary","accent","background","cardRadius"].map(key=><div key={key}>{field(`design.${key}`,data.design[key as keyof SiteContent["design"]])}</div>)}{["cardStyle","texture"].map(key=><label key={key} className="block text-sm font-semibold">{title(key)}<select className="field mt-2" value={data.design[key as "cardStyle"|"texture"]} onChange={e=>change(`design.${key}`,e.target.value)}>{(key==="cardStyle"?["original","soft","outlined"]:["none","dots","paper"]).map(v=><option key={v}>{v}</option>)}</select></label>)}</>}
          {(tab === "text" || tab === "images") && <div className="flex items-center justify-between gap-3 rounded-xl bg-white p-3 text-sm"><button type="button" className="btn btn-ghost btn-sm" disabled={page===0} onClick={()=>setPage(p=>p-1)}>Previous</button><span>Page {page+1} · {tab === "text" ? textList.length : filteredImages().length} matches</span><button type="button" className="btn btn-ghost btn-sm" disabled={(page+1)*(tab==="text"?60:40)>=(tab==="text"?textList.length:filteredImages().length)} onClick={()=>setPage(p=>p+1)}>Next</button></div>}
          <details className="rounded-2xl border border-maroon-100 p-4 text-sm"><summary className="cursor-pointer font-bold">Backup & recovery</summary><div className="mt-4 flex flex-wrap gap-3"><button type="button" className="btn btn-ghost btn-sm" onClick={()=>void restorePrevious()} disabled={busy}>Load previous published version</button><button type="button" className="btn btn-ghost btn-sm" onClick={()=>importInput.current?.click()}>Import content backup</button><input ref={importInput} type="file" accept="application/json,.json" className="hidden" onChange={async e=>{const f=e.target.files?.[0];if(!f)return;try{if(f.size>800000)throw new Error("Backup file is too large.");const parsed=JSON.parse(await f.text());setData(clone(validateContent(parsed.data)));setDirty(true);setNotice("Backup loaded into this editor only. Review, then Publish when ready.");}catch(err){setError(err instanceof Error?err.message:"Invalid backup.");}finally{e.target.value="";}}} /></div><p className="mt-3 text-ink/60">Website backups contain public content only—not customer bookings. Page addresses, security rules, login logic, SEO metadata and new layout types still require a code release. Do not put secrets or customer information in website content.</p></details>
        </div>
      </fieldset>
    </main>
  </div>;
}

function ImageField({ src, value, onChange }: { src: string; value: string; onChange: (v: string) => void }) {
  const [failed, setFailed] = useState(false);
  const preview = value || src;
  const url = preview.startsWith("/images/") ? `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${preview}` : preview;
  return <div className="grid gap-4 rounded-2xl bg-white p-4 sm:grid-cols-[120px_minmax(0,1fr)]">
    <div className="flex h-28 items-center justify-center overflow-hidden rounded-xl bg-gray-100">{safeImageUrl(preview)&&!failed ? <img key={url} src={url} alt="Image preview" className="h-full w-full object-contain" onError={()=>setFailed(true)} /> : <span className="p-2 text-xs text-red-700">Cannot preview. Check the direct image URL.</span>}</div>
    <label className="min-w-0 text-sm font-semibold">Replacement image link<small className="my-2 block break-all font-normal text-ink/50">Original: {src}</small><input className="field" value={value} placeholder="https://… (leave empty to keep original)" onChange={e=>{setFailed(false);onChange(e.target.value);}} /></label>
  </div>;
}
