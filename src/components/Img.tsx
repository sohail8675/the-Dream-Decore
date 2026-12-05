/* eslint-disable @next/next/no-img-element */
import type { ImgHTMLAttributes } from "react";

/**
 * Thin <img> wrapper. Remote photos load straight from the CDN in the visitor's
 * browser (no server-side optimiser dependency) and are lazy-loaded by default.
 */
export function Img({ alt, loading = "lazy", decoding = "async", ...rest }: ImgHTMLAttributes<HTMLImageElement> & { alt: string }) {
  return <img alt={alt} loading={loading} decoding={decoding} {...rest} />;
}
