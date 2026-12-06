import { ManagedSite } from "@/lib/cms/context";
import type { ReactNode } from "react";
import { FloatingActions } from "@/components/FloatingActions";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <ManagedSite>
      <Header />
      <main id="main" className="overflow-x-clip">
        {children}
      </main>
      <Footer />
      <FloatingActions />
      <div className="h-16 md:hidden" aria-hidden />
    </ManagedSite>
  );
}
