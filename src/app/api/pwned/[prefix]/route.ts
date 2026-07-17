import { NextResponse } from "next/server";

/**
 * Relay for HaveIBeenPwned's k-anonymity range API.
 *
 * Why a relay rather than calling HIBP straight from the browser: the nonce CSP
 * in src/proxy.ts pins connect-src to this origin plus Supabase. A direct
 * browser fetch to api.pwnedpasswords.com would be refused at runtime — and
 * widening connect-src for it would hand any injected script a second permitted
 * destination. Routing through this origin keeps the CSP as tight as it is.
 *
 * This endpoint cannot learn a password. It receives FIVE HEX CHARACTERS — the
 * head of a SHA-1 digest, shared by thousands of passwords — and returns every
 * suffix under that prefix. The digest is computed in the browser and the match
 * happens there too (see src/lib/auth/pwned.ts).
 *
 * Public by necessity: registration happens while signed out, so /api/pwned is
 * listed in PUBLIC_PREFIXES. The 5-hex validation below is what keeps that
 * safe — the path is the ONLY caller-controlled input and it cannot express
 * anything but a prefix, so this is not an open proxy.
 */

const PREFIX_RE = /^[0-9A-F]{5}$/;

export async function GET(_request: Request, ctx: { params: Promise<{ prefix: string }> }) {
  const { prefix: raw } = await ctx.params;
  const prefix = (raw ?? "").toUpperCase();

  if (!PREFIX_RE.test(prefix)) {
    return NextResponse.json({ error: "Expected a 5-character hex prefix." }, { status: 400 });
  }

  try {
    const res = await fetch(`https://api.pwnedpasswords.com/range/${prefix}`, {
      headers: {
        // Pads the response with decoys so its SIZE cannot betray how many real
        // hits a prefix has. Entries with a count of 0 are the padding and are
        // discarded client-side.
        "Add-Padding": "true",
        "User-Agent": "GIAx",
      },
      // The corpus changes rarely and a prefix covers thousands of passwords, so
      // caching at the edge is safe and spares HIBP the repeat traffic.
      next: { revalidate: 86_400 },
    });

    if (!res.ok) {
      // Fail open: the caller treats a non-200 as "unknown", never as breached.
      return NextResponse.json({ error: "Breach check unavailable." }, { status: 502 });
    }

    return new NextResponse(await res.text(), {
      status: 200,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "public, max-age=86400",
      },
    });
  } catch {
    return NextResponse.json({ error: "Breach check unavailable." }, { status: 502 });
  }
}
