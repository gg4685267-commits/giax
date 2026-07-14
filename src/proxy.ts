import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * GIAx security proxy (Next.js 16 renamed `middleware` → `proxy`).
 *
 * Injects a per-request, nonce-based Content-Security-Policy — the single
 * biggest defence-in-depth control this app was missing. Scripts are locked to
 * a fresh random nonce + `strict-dynamic` (so an injected inline/3rd-party
 * <script> cannot execute even if an XSS sink ever appeared); styles allow
 * `unsafe-inline` because Framer Motion, react-three-fiber, Recharts/ECharts
 * and Tailwind arbitrary values all set inline `style` attributes (style
 * injection is a far weaker vector than script injection).
 *
 * Because a fresh nonce is generated per request, every page must render
 * dynamically — the root layout sets `export const dynamic = "force-dynamic"`.
 *
 * Runtime note: Next 16 `proxy` runs on the Node.js runtime (edge is not
 * supported here), so `crypto.randomUUID()` / `Buffer` are available natively.
 */
export function proxy(request: NextRequest) {
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  const isDev = process.env.NODE_ENV === "development";

  // The browser itself only talks to our own origin (all AI provider calls
  // happen server-side); provider hosts are listed as belt-and-suspenders and
  // PostHog is only ever contacted when analytics is explicitly enabled.
  const connectSrc = [
    "'self'",
    "https://*.posthog.com",
    "https://api.openai.com",
    "https://api.anthropic.com",
    "https://generativelanguage.googleapis.com",
    "https://openrouter.ai",
    ...(isDev ? ["ws:", "http://localhost:*"] : []),
  ].join(" ");

  const cspHeader = `
    default-src 'self';
    script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${isDev ? " 'unsafe-eval'" : ""};
    style-src 'self' 'unsafe-inline';
    style-src-attr 'unsafe-inline';
    img-src 'self' blob: data:;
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

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("Content-Security-Policy", cspHeader);

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set("Content-Security-Policy", cspHeader);
  return response;
}

export const config = {
  matcher: [
    /*
     * Run on all paths EXCEPT static assets & image optimizer, and skip
     * link-prefetch requests (they don't need the CSP header). Keeping the
     * proxy off static assets preserves their CDN cacheability.
     */
    {
      source: "/((?!_next/static|_next/image|favicon.ico|manifest.webmanifest|robots.txt|sitemap.xml).*)",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
  ],
};
