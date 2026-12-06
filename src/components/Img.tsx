"use client";
/* eslint-disable @next/next/no-img-element */
import { resolveImage } from "@/lib/cms/images";
import { useSiteContent } from "@/lib/cms/context";
import type { ImgHTMLAttributes } from "react";

/**
 * Thin <img> wrapper. Remote photos load straight from the CDN in the visitor's
 * browser (no server-side optimiser dependency) and are lazy-loaded by default.
 *
 * Local paths ("/images/…") are prefixed with NEXT_PUBLIC_BASE_PATH when set —
 * needed on GitHub Pages project sites, which live under
 * https://<user>.github.io/<repo>/ instead of the domain root.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

function withBase(src?: string | Blob) {
  if (typeof src === "string" && basePath && src.startsWith("/")) return `${basePath}${src}`;
  return src;
}

export function Img({ alt, loading = "lazy", decoding = "async", src, ...rest }: ImgHTMLAttributes<HTMLImageElement> & { alt: string }) {
  const { data } = useSiteContent();
  const resolved = typeof src === "string" ? resolveImage(src, data.images) : src;
  return <img alt={alt} loading={loading} decoding={decoding} src={withBase(resolved)} {...rest} />;
}
