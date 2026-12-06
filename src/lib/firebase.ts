/**
 * Firebase connection (Auth + Firestore) — optional at build time.
 *
 * The website works perfectly WITHOUT Firebase configured (bookings then go
 * to WhatsApp + the visitor's browser storage, as before). Once the owner
 * adds the free Firebase project settings as GitHub repo variables
 * (NEXT_PUBLIC_FIREBASE_*), accounts + the live admin dashboard switch on
 * automatically. See README → "Firebase setup".
 *
 * These config values are NOT secret (they identify the project; the
 * Firestore security rules in firestore.rules are what protect the data).
 */

import { getApps, initializeApp, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";
import { getFirestore, type Firestore } from "firebase/firestore";

const config = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY ?? "",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN ?? "",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ?? "",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET ?? "",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID ?? "",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID ?? "",
};

/** True when a Firebase project has been configured (build-time env vars). */
export const firebaseEnabled = Boolean(config.apiKey && config.projectId && config.appId);

/** Comma-separated admin emails (set as a GitHub repo variable). */
export const adminEmails = (process.env.NEXT_PUBLIC_ADMIN_EMAILS ?? "")
  .split(",")
  .map((e) => e.trim().toLowerCase())
  .filter(Boolean);

let app: FirebaseApp | null = null;

function ensureApp(): FirebaseApp | null {
  if (!firebaseEnabled) return null;
  if (!app) {
    try {
      app = getApps()[0] ?? initializeApp(config);
    } catch {
      return null;
    }
  }
  return app;
}

/** Firebase Auth instance (client-side only), or null when not configured. */
export function getFirebaseAuth(): Auth | null {
  const a = ensureApp();
  if (!a) return null;
  try {
    return getAuth(a);
  } catch {
    return null;
  }
}

/** Firestore instance (client-side only), or null when not configured. */
export function getFirebaseDb(): Firestore | null {
  const a = ensureApp();
  if (!a) return null;
  try {
    return getFirestore(a);
  } catch {
    return null;
  }
}
