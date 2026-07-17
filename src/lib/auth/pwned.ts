/**
 * Breach-corpus check, via HaveIBeenPwned's k-anonymity range API.
 *
 * This is the check that Supabase's "Leaked password protection" toggle would
 * perform. That toggle lives in the dashboard and is currently off, so GIAx
 * performs the check itself instead of claiming one it never ran.
 *
 * PRIVACY — the whole point of the design. The password is hashed with SHA-1
 * locally and only the FIRST FIVE hex characters of the digest are ever sent.
 * The range endpoint answers with every suffix sharing that prefix (hundreds to
 * thousands of them) and the match happens back on this side. HIBP therefore
 * cannot learn the password, and neither can GIAx's own server: the browser
 * talks to /api/pwned/<prefix>, which relays that same prefix and nothing else.
 *
 * SHA-1 here is not a security choice — it is the corpus's index. It is used to
 * look up an entry, never to protect anything.
 */

export type BreachResult =
  | { status: "unknown" }      // the check could not run — never a rejection
  | { status: "safe" }
  | { status: "breached"; count: number };

/** Hex SHA-1 of `text`, uppercased. Web Crypto exists in browsers and Node 18+. */
async function sha1Hex(text: string): Promise<string> {
  const bytes = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest("SHA-1", bytes);
  return [...new Uint8Array(digest)]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("")
    .toUpperCase();
}

/**
 * Parse a range response and find `suffix`.
 *
 * Split out from the network call so it can be tested deterministically — a
 * test that hits the live corpus would be flaky and would leak into CI.
 */
export function findSuffix(body: string, suffix: string): number | null {
  for (const line of body.split("\n")) {
    const sep = line.indexOf(":");
    if (sep === -1) continue;
    if (line.slice(0, sep).trim().toUpperCase() !== suffix) continue;
    // Padded responses carry decoy entries with a count of 0; those are not hits.
    const count = Number.parseInt(line.slice(sep + 1).trim(), 10);
    return Number.isFinite(count) && count > 0 ? count : null;
  }
  return null;
}

/**
 * Look `password` up in the breach corpus.
 *
 * Fails OPEN by design: a network error, a timeout or a bad response yields
 * "unknown", never "breached". A password that already cleared length, character
 * classes and the dictionary must not be refused because a third party was
 * unreachable. Compare public.signup_throttled, which fails closed — refusing
 * there costs a retry, refusing here would be an outage.
 */
export async function checkPwned(
  password: string,
  opts: { signal?: AbortSignal; timeoutMs?: number } = {},
): Promise<BreachResult> {
  if (!password) return { status: "unknown" };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), opts.timeoutMs ?? 3500);
  opts.signal?.addEventListener("abort", () => controller.abort(), { once: true });

  try {
    const hash = await sha1Hex(password);
    const prefix = hash.slice(0, 5);
    const suffix = hash.slice(5);

    const res = await fetch(`/api/pwned/${prefix}`, {
      signal: controller.signal,
      headers: { Accept: "text/plain" },
    });
    if (!res.ok) return { status: "unknown" };

    const count = findSuffix(await res.text(), suffix);
    return count === null ? { status: "safe" } : { status: "breached", count };
  } catch {
    return { status: "unknown" };
  } finally {
    clearTimeout(timer);
  }
}
