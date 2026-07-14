import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { env } from "../env.mjs";

// Ensure Redis is only initialized if environment variables are present
// This acts as a fallback to a mock/noop if env vars are intentionally omitted in local dev
const redis = env.UPSTASH_REDIS_REST_URL && env.UPSTASH_REDIS_REST_TOKEN
  ? new Redis({
      url: env.UPSTASH_REDIS_REST_URL,
      token: env.UPSTASH_REDIS_REST_TOKEN,
    })
  : null;

// Cache instances to avoid recreating
const ratelimiters = new Map<string, Ratelimit>();

export async function rateLimit(identifier: string, limit: number, windowMs: number) {
  if (!redis) {
    // Fallback: If Redis isn't configured, we allow the request (or we could use the old memory fallback)
    // For extreme security, if Redis is down/unconfigured in production, we should probably fail.
    // However, to keep local dev easy, we mock success if no redis URL is provided.
    console.warn("Redis is not configured. Rate limiting is disabled.");
    return {
      success: true,
      limit,
      remaining: limit,
      reset: Date.now() + windowMs,
    };
  }

  const windowSecs = Math.max(1, Math.floor(windowMs / 1000));
  const key = `${limit}-${windowSecs}s`;
  
  let ratelimiter = ratelimiters.get(key);
  if (!ratelimiter) {
    ratelimiter = new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(limit, `${windowSecs} s`),
      analytics: true,
      prefix: "@upstash/ratelimit",
    });
    ratelimiters.set(key, ratelimiter);
  }

  const { success, pending, limit: resultLimit, remaining, reset } = await ratelimiter.limit(identifier);
  
  return {
    success,
    limit: resultLimit,
    remaining,
    reset,
  };
}
