import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "@fontsource/oswald/500.css";
import "@fontsource/oswald/600.css";
import "@fontsource/oswald/700.css";
import "@fontsource/lobster/400.css";
import "@fontsource/kaushan-script/400.css";
import "@fontsource/luckiest-guy/400.css";
import "./globals.css";
import { RevealObserver } from "@/components/RevealObserver";
import { ContentProvider } from "@/lib/cms/context";
import { AuthProvider } from "@/lib/auth-context";
import { coreServices } from "@/lib/catalog";
import { site } from "@/lib/site";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const ogImage = `${basePath}/og-image.jpg`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "The Dream Decors | Event Management & Balloon Decoration in Kadapa",
    template: "%s | The Dream Decors",
  },
  description:
    "The Dream Decors — Event Management in Kadapa. Wedding, flower, birthday, party plot, entry, stage, indoor & outdoor decorations plus Fog, Pyro & Car grand entries. Call 83330 09560.",
  keywords: [
    "event management Kadapa",
    "balloon decoration Kadapa",
    "wedding decoration Kadapa",
    "birthday decoration Kadapa",
    "stage decoration",
    "fog entry",
    "pyro entry",
    "car entry",
    "The Dream Decors",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    title: "The Dream Decors | Event Management",
    description: site.promise,
    images: [{ url: ogImage, width: 1200, height: 630, alt: "The Dream Decors – Event Management" }],
  },
  twitter: { card: "summary_large_image", images: [ogImage] },
};

export const viewport: Viewport = {
  themeColor: "#FFD21F",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.name,
  slogan: site.tagline,
  description: site.promise,
  telephone: site.phoneE164,
  image: `${site.url}/og-image.jpg`,
  url: site.url,
  priceRange: "₹₹",
  address: { "@type": "PostalAddress", addressLocality: site.city, addressRegion: site.state, addressCountry: "IN" },
  areaServed: ["Kadapa", "Proddatur", "Rajampet", "Rayachoti", "Pulivendula", "Tirupati"],
  sameAs: [site.instagramUrl],
  makesOffer: coreServices.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.name } })),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="min-h-screen bg-cream font-sans text-ink antialiased">
        <AuthProvider><ContentProvider>{children}</ContentProvider></AuthProvider>
        <RevealObserver />
      </body>
    </html>
  );
}
