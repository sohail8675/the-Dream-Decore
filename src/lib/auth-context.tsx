"use client";

/**
 * Visitor + admin accounts (Firebase Auth).
 *
 * - Visitors sign in with Google (one click) or email/password.
 * - A profile document is kept in Firestore `users/{uid}` with a role:
 *   "visitor" by default, "admin" for the owner (matched by the
 *   NEXT_PUBLIC_ADMIN_EMAILS list, or by setting role=admin in the console).
 * - When Firebase is not configured yet, `enabled` is false and the whole
 *   site keeps working in WhatsApp-only mode.
 */

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type User,
} from "firebase/auth";
import { doc, getDoc, onSnapshot, serverTimestamp, setDoc } from "firebase/firestore";
import { adminEmails, firebaseEnabled, getFirebaseAuth, getFirebaseDb } from "./firebase";

export type AuthContextValue = {
  user: User | null;
  loading: boolean;
  enabled: boolean;
  isAdmin: boolean;
  signInGoogle: () => Promise<void>;
  signInEmail: (email: string, password: string) => Promise<void>;
  signUpEmail: (name: string, email: string, password: string) => Promise<void>;
  signOutUser: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue>({
  user: null,
  loading: !firebaseEnabled ? false : true,
  enabled: firebaseEnabled,
  isAdmin: false,
  signInGoogle: async () => {},
  signInEmail: async () => {},
  signUpEmail: async () => {},
  signOutUser: async () => {},
});

export const useAuth = () => useContext(AuthContext);

function friendlyAuthError(err: unknown): string {
  const code = (err as { code?: string })?.code ?? "";
  switch (code) {
    case "auth/popup-closed-by-user":
      return "Login window was closed. Please try again.";
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "Email or password is wrong. Please check and try again.";
    case "auth/email-already-in-use":
      return "An account with this email already exists — please login instead.";
    case "auth/weak-password":
      return "Password is too short — please use at least 6 characters.";
    case "auth/operation-not-allowed":
      return "This login method is not switched on yet. Please contact us on WhatsApp.";
    case "auth/too-many-requests":
      return "Too many tries. Please wait a minute and try again.";
    default:
      return "Login failed. Please check your internet and try again.";
  }
}

export { friendlyAuthError };

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(firebaseEnabled);
  const [role, setRole] = useState<string | null>(null);

  useEffect(() => {
    const auth = getFirebaseAuth();
    if (!auth) {
      const t = window.setTimeout(() => setLoading(false), 0);
      return () => window.clearTimeout(t);
    }
    let unsubRole: (() => void) | undefined;
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
      unsubRole?.();
      unsubRole = undefined;
      setRole(null);
      if (u) {
        const db = getFirebaseDb();
        if (db) {
          unsubRole = onSnapshot(
            doc(db, "users", u.uid),
            (snap) => setRole((snap.data()?.role as string) ?? null),
            () => setRole(null),
          );
        }
      }
    });
    return () => {
      unsub();
      unsubRole?.();
    };
  }, []);

  const ensureProfile = useCallback(async (u: User, name?: string) => {
    const db = getFirebaseDb();
    if (!db) return;
    const email = (u.email ?? "").toLowerCase();
    const isAdminEmail = adminEmails.includes(email);
    try {
      const ref = doc(db, "users", u.uid);
      const snap = await getDoc(ref);
      if (snap.exists()) {
        // Never overwrite an existing role (protects a manually-set admin).
        await setDoc(ref, { email, displayName: name || u.displayName || "", updatedAt: serverTimestamp() }, { merge: true });
      } else {
        await setDoc(ref, {
          email,
          displayName: name || u.displayName || "",
          role: isAdminEmail ? "admin" : "visitor",
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
    } catch {
      /* rules may not be published yet — login itself still works */
    }
  }, []);

  const signInGoogle = useCallback(async () => {
    const auth = getFirebaseAuth();
    if (!auth) throw new Error("Accounts are not switched on yet.");
    const cred = await signInWithPopup(auth, new GoogleAuthProvider());
    await ensureProfile(cred.user);
  }, [ensureProfile]);

  const signInEmail = useCallback(
    async (email: string, password: string) => {
      const auth = getFirebaseAuth();
      if (!auth) throw new Error("Accounts are not switched on yet.");
      const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
      await ensureProfile(cred.user);
    },
    [ensureProfile],
  );

  const signUpEmail = useCallback(
    async (name: string, email: string, password: string) => {
      const auth = getFirebaseAuth();
      if (!auth) throw new Error("Accounts are not switched on yet.");
      const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
      if (name.trim()) {
        try {
          await updateProfile(cred.user, { displayName: name.trim() });
        } catch {
          /* non-fatal */
        }
      }
      await ensureProfile(cred.user, name.trim());
    },
    [ensureProfile],
  );

  const signOutUser = useCallback(async () => {
    const auth = getFirebaseAuth();
    if (auth) await signOut(auth);
  }, []);

  const emailIsAdmin = Boolean(user?.email && adminEmails.includes(user.email.toLowerCase()));
  const isAdmin = emailIsAdmin || role === "admin";

  return (
    <AuthContext.Provider value={{ user, loading, enabled: firebaseEnabled, isAdmin, signInGoogle, signInEmail, signUpEmail, signOutUser }}>
      {children}
    </AuthContext.Provider>
  );
}
