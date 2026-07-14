/**
 * Central place for the (public) Supabase connection values and a guard that
 * tells the rest of the app whether auth is wired. Both values are the URL and
 * the *publishable* key — safe to expose to the browser; all data access is
 * still gated by Row-Level Security on the server.
 *
 * When these are absent (e.g. a preview env without the vars set), auth is
 * treated as "not configured" and the app falls back to its local-first mode
 * instead of locking everyone out.
 */
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const SUPABASE_PUBLISHABLE_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "";

export function isSupabaseConfigured(): boolean {
  return SUPABASE_URL.length > 0 && SUPABASE_PUBLISHABLE_KEY.length > 0;
}

/** Only allow same-origin relative redirect targets (open-redirect defense). */
export function safeNextPath(value: string | undefined | null, fallback = "/academic"): string {
  if (!value) return fallback;
  return value.startsWith("/") && !value.startsWith("//") ? value : fallback;
}
