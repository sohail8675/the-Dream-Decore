"use client";
import { CmsText } from "@/lib/cms/context";

import Link from "next/link";
import { CalendarDays, LayoutDashboard, LogIn, LogOut, UserRound } from "lucide-react";
import { useAuth } from "@/lib/auth-context";

/**
 * Login / My Bookings / Admin buttons in the header.
 * Renders nothing until Firebase is configured, so the site looks unchanged
 * in WhatsApp-only mode.
 */
export function HeaderAuth({ onNavigate }: { onNavigate?: () => void }) {
  const { user, loading, enabled, isAdmin, signOutUser } = useAuth();

  if (!enabled || loading) return null;

  if (!user) {
    return (
      <Link href="/login" onClick={onNavigate} className="btn btn-ghost btn-sm hidden sm:inline-flex" aria-label="Login or sign up">
        <LogIn className="h-4 w-4" /> <CmsText id="tnubope">{"Login"}</CmsText></Link>
    );
  }

  return (
    <div className="hidden items-center gap-1 sm:flex">
      <Link href="/account" onClick={onNavigate} className="btn btn-ghost btn-sm" aria-label="My bookings">
        <CalendarDays className="h-4 w-4" /> <CmsText id="t2ec1v1">{"My Bookings"}</CmsText></Link>
      {isAdmin && (
        <Link href="/admin" onClick={onNavigate} className="btn btn-sun btn-sm" aria-label="Admin dashboard">
          <LayoutDashboard className="h-4 w-4" /> <CmsText id="t1pbhrck">{"Admin"}</CmsText></Link>
      )}
      <button
        type="button"
        onClick={() => void signOutUser()}
        className="grid h-10 w-10 place-items-center rounded-full bg-white/80 text-maroon-700 shadow-sm transition hover:scale-105"
        aria-label={`Logout (${user.email ?? ""})`}
        title={`Logged in as ${user.email ?? ""}`}
      >
        <LogOut className="h-4 w-4" />
      </button>
    </div>
  );
}

/** Mobile-menu version: a simple list of account links. */
export function MobileAuthLinks({ onNavigate }: { onNavigate?: () => void }) {
  const { user, loading, enabled, isAdmin, signOutUser } = useAuth();

  if (!enabled || loading) return null;

  const cls = "flex items-center gap-2 rounded-xl px-3 py-3 text-lg font-semibold";

  if (!user) {
    return (
      <Link href="/login" onClick={onNavigate} className={cls}>
        <LogIn className="h-5 w-5 text-sun-300" /> <CmsText id="tdr1w9p">{"Login / Sign up"}</CmsText></Link>
    );
  }

  return (
    <>
      <Link href="/account" onClick={onNavigate} className={cls}>
        <UserRound className="h-5 w-5 text-sun-300" /> <CmsText id="t2ec1v1">{"My Bookings"}</CmsText></Link>
      {isAdmin && (
        <Link href="/admin" onClick={onNavigate} className={cls}>
          <LayoutDashboard className="h-5 w-5 text-sun-300" /> <CmsText id="tm4cs00">{"Admin Dashboard"}</CmsText></Link>
      )}
      <button
        type="button"
        onClick={() => void signOutUser()}
        className={`${cls} w-full text-left`}
      >
        <LogOut className="h-5 w-5 text-sun-300" /> <CmsText id="t11l94wb">{"Logout"}</CmsText></button>
    </>
  );
}
