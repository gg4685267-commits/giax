# Security Hardening — Applied Changes

Implemented from the multi-agent audit (see `SECURITY.md` for the full threat model).
Each item maps to an audit finding id. Verified: `tsc --noEmit` clean, `next build` green,
boundary test passing, runtime CSP header confirmed (per-request nonce).

## Present risks fixed

| Finding | Fix | Files |
|---|---|---|
| `csp-missing` (A05) | Nonce-based **Content-Security-Policy** via Next 16 `proxy.ts`: strict `script-src` (`nonce` + `strict-dynamic`), `style-src 'unsafe-inline'` (Framer/R3F/Recharts need inline styles), `connect-src` allowlist, `frame-ancestors 'none'`, `object-src 'none'`, `worker-src blob:`. Root layout forced dynamic so nonces mint per request. | `src/proxy.ts`, `src/app/layout.tsx` (removed no-op `src/middleware.ts`) |
| `unthrottled-compute-actions-dos` (A04) | zod validation + hard clamps + `enforceRateLimit("compute")` on all 3 public server actions (query ≤100 chars, subjectIds ≤20 deduped, count 1–50, days 1–60, minutes 15–600). | `src/lib/academic/actions.ts`, `src/lib/academic/search.ts` |
| `ratelimit-fails-open-unwired` (A04) | New **fail-safe** limiter: Upstash when configured **plus** an always-on in-memory bound (never fails open); keyed per-caller (x-forwarded-for). Dead `lib/rate-limit.ts` + `safe-action.ts` deleted. | `src/server/ratelimit.ts` |
| `llm-injection-and-unbounded-cost` (LLM01/04) | Prompt-injection guard: untrusted input sanitised (control/bidi stripped), fenced in `<<<UNTRUSTED_INPUT>>>` delimiters under a hardened system prompt; hard length caps; `maxTokens` set on the call. | `src/server/ai/guard.ts`, `career-service.ts` |
| `gemini-api-key-in-url` (A09) | Key moved from URL query string to `x-goog-api-key` header. | `src/lib/ai/providers/gemini.ts` |
| `gemini-system-prompt-as-user-role` (LLM01) | System prompt now uses Gemini's real top-level `systemInstruction` (no `user` role), keeping the system/user trust boundary. | `src/lib/ai/providers/gemini.ts` |
| `upstream-error-leak-to-client` (A09) | Providers no longer throw the raw upstream body; `providerError()` logs server-side and returns a generic `"<provider> request failed (status)"`. Router returns `"AI request failed"` only. | `src/lib/ai/providers/http.ts`, all 5 providers, `src/server/ai/router.ts` |
| `ai-no-timeout-retry-amplify` (A04) | Every provider fetch now uses `aiFetch` with `AbortSignal.timeout(30s)`. | `src/lib/ai/providers/http.ts`, all 5 providers |
| `pii-and-silent-provider-fallback` (LLM06) | `OLLAMA_BASE_URL` validated against SSRF (http/https only; rejects `169.254.*`, metadata hosts, `0.0.0.0`; falls back to localhost). | `src/lib/ai/providers/ollama.ts` |
| `ai-client-server-boundary-confusion` | Client components no longer import the AI service directly. New `"use server"` `career-actions.ts` (zod + rate-limited) is the only entry; `career-service` is `server-only`; a **vitest test fails the build** if the boundary is broken again. | `career-actions.ts`, `career-types.ts`, `career-service.ts`, `resume-builder.tsx`, `mock-interview.tsx`, `tests/unit/server-boundary.test.ts` |
| `no-dep-scanning-and-postinstall` (A06) | Added Dependabot (weekly, grouped) + CI (`npm ci --ignore-scripts`, typecheck, lint, tests, `npm audit --audit-level=high`). | `.github/dependabot.yml`, `.github/workflows/ci.yml` |
| `unused-clerk-dep` (A06) | `@clerk/nextjs` uninstalled; `CLERK_*` dropped from `env.mjs`. | `package.json`, `src/env.mjs` |
| `xss-protection-deprecated` (A05) | `X-XSS-Protection` set to `0` (legacy auditor disabled; CSP is the defense). | `next.config.ts` |
| `updateProfile-unauth-write` (A01, conditional) | Strict zod schema (length caps, year/gpa range checks) + rate limit before the DB write. | `src/app/settings/profile/actions.ts` |

## Deliberately deferred (documented, not silently dropped)
- **`no-auth-gate-public-deploy` / auth** — being addressed next as the real multi-user auth flow (Supabase). Until then, single-user deploy protection is recommended.
- **`prisma-null-cast`** — low; cosmetic type-honesty. Left as-is to avoid churn at call sites.
- **`dependency-bloat`** (dup chart libs, 3D cluster) — perf/surface; not a live vuln.
- **`ad-hoc-patch-scripts-ts-nocheck`** — root `patch*.js` are not wired into install; recommend moving to a reviewed tooling folder.

> Residual risk remains (third-party LLMs, zero-days, supply chain). This raises the bar substantially but no system is unhackable — keep patching and re-review before each major change.
