import type { NextConfig } from "next";

/**
 * Static export build — the whole site is pre-built into plain HTML/CSS/JS
 * files in `out/`, so it can be hosted anywhere static, including GitHub
 * Pages (see .github/workflows/deploy-pages.yml). No Node.js server and no
 * database are involved at runtime.
 *
 * NEXT_BASE_PATH / NEXT_PUBLIC_BASE_PATH are set automatically by the
 * GitHub Pages workflow (project sites live under /<repo>/). Leave them
 * unset when building for a custom domain or a <user>.github.io site.
 */
const basePath = process.env.NEXT_BASE_PATH || process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  ...(basePath ? { basePath } : {}),
  images: { unoptimized: true },
};

export default nextConfig;
