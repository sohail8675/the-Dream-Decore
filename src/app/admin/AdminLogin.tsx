"use client";

import Link from "next/link";
import { useActionState } from "react";
import { Loader2, Lock } from "lucide-react";
import { login } from "./actions";
import { Confetti, HiBadge } from "@/components/decor";
import { Img } from "@/components/Img";
import { Logo } from "@/components/Logo";

export function AdminLogin({ configured = true }: { configured?: boolean }) {
  const [state, action, pending] = useActionState(login, null);
  return (
    <div className="relative grid min-h-screen place-items-center overflow-hidden bg-sunburst p-4">
      <Confetti />
      <div className="relative w-full max-w-md overflow-hidden rounded-[2rem] bg-white shadow-2xl">
        <div className="relative flex items-end justify-between bg-maroon-700 px-6 pt-6">
          <div className="pb-6">
            <div className="inline-block rounded-2xl bg-sun px-3 py-2">
              <Logo />
            </div>
            <p className="mt-4 font-display text-2xl font-bold uppercase text-white">Team Dashboard</p>
            <p className="text-sm text-white/70">Bookings · Inquiries · Reviews · Portfolio</p>
          </div>
          <div className="relative w-32 shrink-0">
            <HiBadge className="absolute -left-6 top-0 z-10" size="text-3xl" arrow={false} />
            <Img src="/images/founders-sm.webp" alt="" className="relative w-full" loading="eager" />
          </div>
        </div>
        <form action={action} className="space-y-4 p-7">
          {!configured && (
            <p className="rounded-xl bg-amber-50 p-3 text-sm font-medium text-amber-800 ring-1 ring-amber-200">
              Admin login is disabled. Set the <code className="font-bold">ADMIN_PASSWORD</code> environment variable on the server and restart the app.
            </p>
          )}
          <div>
            <label className="label" htmlFor="pw">
              Password
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" />
              <input id="pw" type="password" name="password" required autoFocus disabled={!configured} className="field !pl-10" placeholder="Enter team password" />
            </div>
          </div>
          {state?.error && <p className="rounded-xl bg-red-50 p-3 text-sm font-medium text-red-700">{state.error}</p>}
          <button type="submit" disabled={pending || !configured} className="btn btn-maroon w-full">
            {pending ? <Loader2 className="h-5 w-5 animate-spin" /> : <Lock className="h-5 w-5" />} Sign in
          </button>
          <p className="text-center text-xs text-ink/50">The password is set with the ADMIN_PASSWORD environment variable.</p>
          <Link href="/" className="block text-center text-sm font-semibold text-maroon-700 hover:underline">
            ← Back to website
          </Link>
        </form>
      </div>
    </div>
  );
}
