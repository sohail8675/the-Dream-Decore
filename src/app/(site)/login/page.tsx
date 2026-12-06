"use client";

import { Suspense, useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Loader2, Lock, Mail, UserRound } from "lucide-react";
import { friendlyAuthError, useAuth } from "@/lib/auth-context";
import { site, waHref } from "@/lib/site";
import { WhatsAppIcon } from "@/components/icons";
import { PageHero } from "@/components/decor";

function LoginInner() {
  const { enabled, user, loading, signInGoogle, signInEmail, signUpEmail } = useAuth();
  const router = useRouter();
  const sp = useSearchParams();
  const requestedNext = sp.get("next");
  const next = ["/account", "/book", "/admin", "/admin/content"].includes(requestedNext ?? "") ? requestedNext! : "/account";
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  if (loading) return <p className="py-20 text-center text-ink/60">Loading…</p>;

  if (!enabled) {
    return (
      <div className="card mx-auto max-w-md p-8 text-center">
        <p className="text-5xl" aria-hidden>🎈</p>
        <h2 className="mt-4 font-display text-2xl font-bold uppercase text-maroon-700">Accounts coming soon</h2>
        <p className="mt-2 text-ink/70">
          Online accounts are being switched on. Meanwhile, you can book instantly on WhatsApp — it takes less than a
          minute!
        </p>
        <a href={waHref("Hi The Dream Decors! I want to book an event decoration.")} target="_blank" rel="noopener noreferrer" className="btn btn-wa mt-5">
          <WhatsAppIcon className="h-5 w-5" /> Book on WhatsApp
        </a>
      </div>
    );
  }

  if (user) {
    return (
      <div className="card mx-auto max-w-md p-8 text-center">
        <p className="text-5xl" aria-hidden>✅</p>
        <h2 className="mt-4 font-display text-2xl font-bold uppercase text-maroon-700">You&apos;re logged in</h2>
        <p className="mt-2 text-ink/70">Welcome{user.displayName ? `, ${user.displayName.split(" ")[0]}` : ""}! Your bookings are waiting for you.</p>
        <button type="button" onClick={() => router.push(next)} className="btn btn-maroon mt-5">
          Continue →
        </button>
      </div>
    );
  }

  const run = async (fn: () => Promise<void>) => {
    setBusy(true);
    setError("");
    try {
      await fn();
      router.push(next);
    } catch (err) {
      setError(friendlyAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void run(() => (mode === "signup" ? signUpEmail(name, email, password) : signInEmail(email, password)));
  };

  return (
    <div className="card mx-auto max-w-md p-6 sm:p-8">
      <div className="grid grid-cols-2 gap-2 rounded-full bg-cream p-1.5 ring-1 ring-maroon-100" role="tablist" aria-label="Login or sign up">
        {(["login", "signup"] as const).map((m) => (
          <button
            key={m}
            type="button"
            role="tab"
            aria-selected={mode === m}
            onClick={() => setMode(m)}
            className={`rounded-full py-2.5 text-sm font-bold transition ${mode === m ? "bg-maroon-700 text-white shadow" : "text-ink/60 hover:text-ink"}`}
          >
            {m === "login" ? "Login" : "Sign up"}
          </button>
        ))}
      </div>

      <button
        type="button"
        disabled={busy}
        onClick={() => void run(signInGoogle)}
        className="mt-6 flex w-full items-center justify-center gap-3 rounded-full bg-white py-3 font-bold text-ink shadow-sm ring-1 ring-ink/15 transition hover:shadow disabled:opacity-60"
      >
        <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden>
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z" />
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z" />
          <path fill="#FBBC05" d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88l3.66-2.84z" />
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15A11 11 0 0 0 12 1 11 11 0 0 0 2.18 7.06l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z" />
        </svg>
        Continue with Google
      </button>

      <div className="my-5 flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-ink/40">
        <span className="h-px flex-1 bg-ink/10" /> or with email <span className="h-px flex-1 bg-ink/10" />
      </div>

      <form onSubmit={onSubmit} className="space-y-4" noValidate>
        {mode === "signup" && (
          <div>
            <label className="label" htmlFor="li-name">Your name</label>
            <div className="relative">
              <UserRound className="pointer-events-none absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-ink/40" />
              <input id="li-name" className="field pl-10" placeholder="e.g. Sravani Reddy" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
            </div>
          </div>
        )}
        <div>
          <label className="label" htmlFor="li-email">Email</label>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-ink/40" />
            <input id="li-email" type="email" className="field pl-10" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required />
          </div>
        </div>
        <div>
          <label className="label" htmlFor="li-password">Password</label>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-ink/40" />
            <input id="li-password" type="password" className="field pl-10" placeholder={mode === "signup" ? "At least 6 characters" : "Your password"} value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={mode === "signup" ? "new-password" : "current-password"} required />
          </div>
        </div>
        {error && <p className="rounded-2xl bg-red-50 p-3 text-sm font-medium text-red-700">{error}</p>}
        <button type="submit" disabled={busy || !email || !password} className="btn btn-maroon w-full disabled:opacity-60">
          {busy ? <Loader2 className="h-5 w-5 animate-spin" /> : null}
          {mode === "signup" ? "Create my free account" : "Login"}
        </button>
      </form>

      <p className="mt-5 text-center text-xs leading-relaxed text-ink/55">
        Your account keeps your bookings safe and lets you track their status anytime.
        <br />
        Trouble logging in? WhatsApp us on {site.phoneDisplay}.
      </p>
    </div>
  );
}

export default function LoginPage() {
  return (
    <>
      <PageHero
        title="Login / Sign up"
        script="Welcome to Dream Decors"
        subtitle="One free account — book events, track your bookings and see live status updates."
        crumbs={[{ label: "Login" }]}
      />
      <section className="py-14 sm:py-16">
        <div className="container-x">
          <Suspense fallback={<p className="py-16 text-center text-ink/60">Loading…</p>}>
            <LoginInner />
          </Suspense>
        </div>
      </section>
    </>
  );
}
