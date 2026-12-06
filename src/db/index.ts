import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

/**
 * Database connection.
 *
 * The database is OPTIONAL for viewing the website: if DATABASE_URL is not
 * set, `db` is null and the public pages fall back to the built-in sample
 * content (see src/lib/queries.ts), so `npm run dev` works with zero setup.
 * Set DATABASE_URL in `.env` (copy `.env.example`) to save bookings,
 * enquiries and reviews for real.
 */

const databaseUrl = process.env.DATABASE_URL?.trim();

/** True when a DATABASE_URL is available and the real database will be used. */
export const isDatabaseConfigured = Boolean(databaseUrl);

const globalForDb = globalThis as typeof globalThis & {
  __arenaNextJsPostgresqlPool?: Pool;
};

let pool: Pool | null = null;
let dbInstance: ReturnType<typeof drizzle> | null = null;

if (databaseUrl) {
  pool =
    globalForDb.__arenaNextJsPostgresqlPool ??
    new Pool({
      connectionString: databaseUrl,
      // Fail fast instead of hanging a page load when the DB is unreachable.
      connectionTimeoutMillis: 5000,
    });

  if (process.env.NODE_ENV !== "production") {
    globalForDb.__arenaNextJsPostgresqlPool = pool;
  }

  dbInstance = drizzle(pool);
} else if (process.env.NODE_ENV !== "production") {
  console.warn(
    "[db] DATABASE_URL is not set — showing the website with built-in sample content. " +
      "Booking/contact forms won't save until you copy .env.example to .env and set DATABASE_URL (see README).",
  );
}

/** Drizzle database client, or null when no DATABASE_URL is configured. */
export const db = dbInstance;

export { pool };
