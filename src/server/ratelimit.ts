import "server-only";
import { headers } from "next/headers";

/**
 * Rate limiting for expensive/abusable server work — primarily AI provider
 * calls (OWASP LLM04 model-DoS / cost abuse, OWASP A04 insecure design).
 *
 * Uses Upstash Redis when `UPSTASH_REDIS_REST_URL` / `_TOKEN` are configured
 * (durable across serverless instances). Falls back to an in-process
 * fixed-window counter so the limit still applies in local / single-instance
 * mode. Fail-closed only for the AI path would harm UX, so the limiter
 * fails-open on infrastructure errors but always enforces the in-memory bound.
 */

type LimitResult = { success: boolean; remaining: number; reset: number };

const WINDOW_MS = 60_000; // 1 minute
const DEFAULT_MAX = 20; // requests per window per identifier

// ---- in-memory fallback (per server instance) ----------------------------
const buckets = new Map<string, { count: number; resetAt: number }>();

function memoryLimit(id: string, max: number): LimitResult {
  const now = Date.now();
  const b = buckets.get(id);
  if (!b || now >= b.resetAt) {
    buckets.set(id, { count: 1, resetAt: now + WINDOW_MS });
    return { success: true, remaining: max - 1, reset: now + WINDOW_MS };
  }
  b.count += 1;
  const success = b.count <= max;
  return { success, remaining: Math.max(0, max - b.count), reset: b.resetAt };
}

// Opportunistically prune stale buckets so the map cannot grow unbounded.
function prune() {
  if (buckets.size < 512) return;
  const now = Date.now();
  for (const [k, v] of buckets) if (now >= v.resetAt) buckets.delete(k);
}

// ---- Upstash (optional, durable) -----------------------------------------
let upstash: { limit: (id: string) => Promise<LimitResult> } | null | undefined;

async function getUpstash() {
  if (upstash !== undefined) return upstash;
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) {
    upstash = null;
    return upstash;
  }
  try {
    const [{ Ratelimit }, { Redis }] = await Promise.all([
      import("@upstash/ratelimit"),
      import("@upstash/redis"),
    ]);
    const rl = new Ratelimit({
      redis: new Redis({ url, token }),
      limiter: Ratelimit.fixedWindow(DEFAULT_MAX, "60 s"),
      prefix: "giax:ai",
    });
    upstash = {
      limit: async (id: string) => {
        const r = await rl.limit(id);
        return { success: r.success, remaining: r.remaining, reset: r.reset };
      },
    };
  } catch {
    upstash = null; // dependency/network issue -> use in-memory only
  }
  return upstash;
}

/** Best-effort stable identifier for the caller (single-user app: usually one). */
async function callerId(): Promise<string> {
  try {
    const h = await headers();
    const fwd = h.get("x-forwarded-for");
    const ip = fwd?.split(",")[0]?.trim() || h.get("x-real-ip") || "local";
    return ip;
  } catch {
    return "local"; // outside a request scope (build/test)
  }
}

/**
 * Enforce a per-caller rate limit for the given bucket. Throws a user-safe
 * error when the limit is exceeded. Combines the durable Upstash window (when
 * present) with the always-on in-memory bound, so a limit ALWAYS applies —
 * unlike the legacy `src/lib/rate-limit.ts`, which failed open when Redis was
 * unset.
 */
export async function enforceRateLimit(bucket: string, max = DEFAULT_MAX): Promise<void> {
  prune();
  const id = await callerId();
  const key = `${bucket}:${id}`;

  const mem = memoryLimit(key, max);
  let ok = mem.success;

  const u = await getUpstash();
  if (u) {
    try {
      const r = await u.limit(key);
      ok = ok && r.success;
    } catch {
      /* fail-open on Upstash errors; in-memory bound still applies */
    }
  }

  if (!ok) {
    throw new Error("Rate limit exceeded. Please wait a moment and try again.");
  }
}

/** Rate limit for AI-backed operations (cost/DoS sensitive). */
export async function enforceAiRateLimit(max = DEFAULT_MAX): Promise<void> {
  return enforceRateLimit("ai", max);
}
