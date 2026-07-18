import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import {
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY,
  isSupabaseConfigured,
} from "@/lib/supabase/config";

/**
 * GIAx security + auth proxy (Next.js 16 renamed `middleware` -> `proxy`).
 *
 * Responsibilities, in order:
 *  1. Mint a per-request nonce and build a strict Content-Security-Policy.
 *  2. Refresh the Supabase auth session cookie (so server components see a
 *     valid session) using @supabase/ssr.
 *  3. Gate the app: unauthenticated users are redirected to /login for any
 *     non-public route. If Supabase is not configured, auth is skipped and the
 *     app runs in local-first mode (no lock-out).
 *  4. Attach the CSP to whatever response we return.
 *
 * Runtime: Next 16 `proxy` runs on the Node.js runtime.
 */

/** Routes reachable without a session. */
const PUBLIC_PREFIXES = [
  "/login",
  "/register",
  "/forgot-password",
  "/reset-password",
  "/auth", // /auth/callback, /auth/signout, /auth/confirm
  "/error",
  // The password breach check runs while choosing a password — i.e. before any
  // session exists. Gating it would redirect the check to /login and silently
  // turn every verdict into "unknown". It only ever receives a 5-hex-character
  // SHA-1 prefix (see src/app/api/pwned/[prefix]/route.ts).
  "/api/pwned",
  // The reminder dispatcher is called by pg_cron, which has no session. It is
  // not unguarded: it forwards an x-dispatch-secret header that Postgres checks
  // against Vault, so an unauthenticated POST simply gets nothing back.
  "/api/notifications/dispatch",
];

function isPublicPath(pathname: string): boolean {
  return PUBLIC_PREFIXES.some((p) => pathname === p || pathname.startsWith(p + "/"));
}

function buildCsp(nonce: string, isDev: boolean): string {
  // The browser talks to our origin AND directly to Supabase (auth + data +
  // realtime), so Supabase hosts must be allowed in connect-src.
  const connectSrc = [
    "'self'",
    "https://*.supabase.co",
    "wss://*.supabase.co",
    "https://*.posthog.com",
    "https://api.openai.com",
    "https://api.anthropic.com",
    "https://generativelanguage.googleapis.com",
    "https://openrouter.ai",
    ...(isDev ? ["ws:", "http://localhost:*"] : []),
  ].join(" ");

  return `
    default-src 'self';
    script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${isDev ? " 'unsafe-eval'" : ""};
    style-src 'self' 'unsafe-inline';
    style-src-attr 'unsafe-inline';
    img-src 'self' blob: data: https://*.supabase.co https://avatars.githubusercontent.com https://lh3.googleusercontent.com;
    font-src 'self' data:;
    connect-src ${connectSrc};
    worker-src 'self' blob:;
    manifest-src 'self';
    media-src 'self' blob: data:;
    object-src 'none';
    base-uri 'self';
    form-action 'self';
    frame-src 'none';
    frame-ancestors 'none';
    upgrade-insecure-requests;
  `
    .replace(/\s{2,}/g, " ")
    .trim();
}

export async function proxy(request: NextRequest) {
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  const isDev = process.env.NODE_ENV === "development";
  const csp = buildCsp(nonce, isDev);

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("Content-Security-Policy", csp);

  let response = NextResponse.next({ request: { headers: requestHeaders } });

  // ---- Auth (only when Supabase is configured) ----
  if (isSupabaseConfigured()) {
    const supabase = createServerClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request: { headers: requestHeaders } });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options),
          );
        },
      },
    });

    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user && !isPublicPath(request.nextUrl.pathname)) {
        const url = request.nextUrl.clone();
        url.pathname = "/login";
        url.searchParams.set("redirectedFrom", request.nextUrl.pathname);
        const redirect = NextResponse.redirect(url);
        // Preserve any refreshed auth cookies on the redirect.
        response.cookies.getAll().forEach((c) => redirect.cookies.set(c));
        redirect.headers.set("Content-Security-Policy", csp);
        return redirect;
      }

      // Signed-in users shouldn't sit on the login/register screens.
      if (user && (request.nextUrl.pathname === "/login" || request.nextUrl.pathname === "/register")) {
        const url = request.nextUrl.clone();
        url.pathname = "/academic";
        url.search = "";
        const redirect = NextResponse.redirect(url);
        response.cookies.getAll().forEach((c) => redirect.cookies.set(c));
        redirect.headers.set("Content-Security-Policy", csp);
        return redirect;
      }
    } catch {
      // Auth server transient failure: fail open (let the request through) so a
      // network blip never takes the whole app down. Page-level checks re-verify.
    }
  }

  response.headers.set("Content-Security-Policy", csp);
  return response;
}

export const config = {
  matcher: [
    {
      // sw.js MUST be excluded. The auth gate would answer the service-worker
      // fetch with a 307 to /login, registration would fail against an HTML
      // body, and push would be dead while every build stayed green.
      source:
        "/((?!_next/static|_next/image|favicon.ico|manifest.webmanifest|robots.txt|sitemap.xml|sw.js|icon-192.png|earth-hologram).*)",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
  ],
};
