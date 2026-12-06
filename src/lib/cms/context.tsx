"use client";

import { createContext, useContext, useEffect, useMemo, useState, type CSSProperties, type ReactNode } from "react";
import { doc, onSnapshot } from "firebase/firestore";
import { getFirebaseDb, firebaseEnabled } from "../firebase";
import { useAuth } from "../auth-context";
import { cmsDefaults, type SiteContent } from "./defaults";
import { textKey } from "./text-key";
import { validateContent } from "./validation";

export const SiteContentContext = createContext({ data: cmsDefaults, loading: firebaseEnabled, error: "", preview: false });
export const useSiteContent = () => useContext(SiteContentContext);

export function ContentProvider({ children }: { children: ReactNode }) {
  const { isAdmin, loading: authLoading } = useAuth();
  const [state, setState] = useState({ data: cmsDefaults, loading: firebaseEnabled, error: "", preview: false });
  useEffect(() => {
    const db = getFirebaseDb();
    if (!db) return;
    const preview = isAdmin && !authLoading && new URLSearchParams(window.location.search).get("contentPreview") === "1";
    return onSnapshot(doc(db, "siteContent", preview ? "draft" : "published"), snap => {
      try {
        const data = snap.exists() ? validateContent(snap.data().data) : cmsDefaults;
        setState({ data, loading: false, error: "", preview });
      } catch {
        setState({ data: cmsDefaults, loading: false, error: "Published content is invalid; safe defaults are being shown.", preview });
      }
    }, () => setState({ data: cmsDefaults, loading: false, error: "Website editing needs the updated Firestore rules. Existing website defaults are still available.", preview }));
  }, [isAdmin, authLoading]);
  const value = useMemo(() => state, [state]);
  return <SiteContentContext.Provider value={value}>{children}</SiteContentContext.Provider>;
}

export function CmsText({ id, children }: { id?: string; children: ReactNode }) {
  const { data } = useSiteContent();
  if (typeof children !== "string") return <>{children}</>;
  const replacement = data.text[id ?? textKey(children)];
  if (replacement === undefined) return <>{children}</>;
  return <>{children.match(/^\s*/)?.[0]}{replacement}{children.match(/\s*$/)?.[0]}</>;
}

// Used by component string props (headings, labels, placeholders).
export function useCmsText() {
  const { data } = useSiteContent();
  return (id: string, fallback: string) => data.text[id] ?? fallback;
}

export function ManagedSite({ children }: { children: ReactNode }) {
  const { data, preview } = useSiteContent();
  const d = data.design;
  const style = {
    "--color-maroon-700": d.primary, "--color-maroon": d.primary,
    "--color-sun": d.accent, "--color-sun-400": d.accent,
    "--color-cream": d.background, "--cms-radius": `${d.cardRadius}px`,
  } as CSSProperties;
  return <div data-managed-site data-card-style={d.cardStyle} data-texture={d.texture} style={style}>
    {preview && <div className="sticky top-0 z-[100] bg-blue-900 p-2 text-center text-sm font-bold text-white">ADMIN DRAFT PREVIEW — visitors still see the published website.</div>}
    {children}
  </div>;
}

export function ManagedHome({ sections }: { sections: Record<string, ReactNode> }) {
  const { data } = useSiteContent();
  return <>{data.home.filter(s => s.visible).map(s => <div key={s.id} data-home-section={s.id}>{sections[s.id]}</div>)}</>;
}
