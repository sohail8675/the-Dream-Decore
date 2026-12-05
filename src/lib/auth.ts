import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";

const COOKIE = "dd_admin";
const MAX_AGE = 60 * 60 * 24 * 7; // 7 days
const DEV_FALLBACK_PASSWORD = "dreamdecors";

/**
 * The dashboard password comes from the ADMIN_PASSWORD environment variable.
 * In development a fallback is used so the dashboard works out of the box;
 * in production the dashboard stays locked until ADMIN_PASSWORD is set.
 */
export const adminPassword = () =>
  process.env.ADMIN_PASSWORD || (process.env.NODE_ENV === "production" ? "" : DEV_FALLBACK_PASSWORD);

export const isAdminConfigured = () => adminPassword().length > 0;

const secret = () => process.env.ADMIN_SECRET || `the-dream-decors::${adminPassword()}`;
const sign = (value: string) => createHmac("sha256", secret()).update(value).digest("hex");

const safeEqual = (a: string, b: string) => {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  return ab.length === bb.length && timingSafeEqual(ab, bb);
};

export function checkPassword(pw: string) {
  const expected = adminPassword();
  return expected.length > 0 && safeEqual(pw, expected);
}

export async function isAdmin() {
  if (!isAdminConfigured()) return false;
  const value = (await cookies()).get(COOKIE)?.value;
  if (!value) return false;
  const [ts, sig] = value.split(".");
  if (!ts || !sig || !safeEqual(sig, sign(ts))) return false;
  return Date.now() - Number(ts) < MAX_AGE * 1000;
}

export async function createAdminSession() {
  const ts = String(Date.now());
  const secure = (await headers()).get("x-forwarded-proto") === "https";
  (await cookies()).set(COOKIE, `${ts}.${sign(ts)}`, {
    httpOnly: true,
    sameSite: "lax",
    secure,
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function destroyAdminSession() {
  (await cookies()).delete(COOKIE);
}
