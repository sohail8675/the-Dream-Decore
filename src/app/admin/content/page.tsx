"use client";

import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { ContentEditor } from "@/components/cms/ContentEditor";

export default function WebsiteContentPage() {
  const { enabled, loading, user, isAdmin } = useAuth();
  if (loading) return <p className="p-12 text-center">Checking admin access…</p>;
  if (!enabled || !user || !isAdmin) return <main className="grid min-h-screen place-items-center p-6"><div className="card max-w-md p-8 text-center"><h1 className="font-display text-3xl font-bold">Admin access required</h1><p className="mt-3 text-sm">Only the verified owner account can change website content.</p><Link className="btn btn-maroon mt-5" href="/login?next=/admin/content">Login with the owner account</Link></div></main>;
  return <ContentEditor />;
}
