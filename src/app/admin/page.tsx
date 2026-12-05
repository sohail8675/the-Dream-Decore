import type { Metadata } from "next";
import Link from "next/link";
import { AdminDashboard, type AdminData } from "./AdminDashboard";
import { AdminLogin } from "./AdminLogin";
import { isAdmin, isAdminConfigured } from "@/lib/auth";
import { getAdminData } from "@/lib/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Team Dashboard",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  if (!(await isAdmin())) return <AdminLogin configured={isAdminConfigured()} />;

  let data: AdminData;
  try {
    const raw = await getAdminData();
    data = {
      bookings: raw.bookings.map((b) => ({ ...b, createdAt: b.createdAt.toISOString(), updatedAt: b.updatedAt.toISOString() })),
      inquiries: raw.inquiries.map((i) => ({ ...i, createdAt: i.createdAt.toISOString() })),
      reviews: raw.reviews.map((r) => ({ ...r, createdAt: r.createdAt.toISOString() })),
      events: raw.events.map((e) => ({ ...e, createdAt: e.createdAt.toISOString() })),
      subscribers: raw.subscribers.map((s) => ({ ...s, createdAt: s.createdAt.toISOString() })),
    };
  } catch (err) {
    console.error("[admin] failed to load data", err);
    return (
      <div className="grid min-h-screen place-items-center bg-cream p-6 text-center">
        <div>
          <h1 className="font-display text-3xl font-bold uppercase text-maroon-700">Database unavailable</h1>
          <p className="mt-2 text-ink/70">We couldn&apos;t load dashboard data. Please try again in a moment.</p>
          <Link href="/" className="btn btn-maroon mt-6">
            Back to website
          </Link>
        </div>
      </div>
    );
  }

  return <AdminDashboard data={data} />;
}
