/**
 * Shared hardening for outbound AI provider HTTP calls.
 *
 * - `aiFetch` attaches an abort timeout so a slow/hung upstream cannot pin a
 *   connection open indefinitely (OWASP A04 amplification / resource abuse).
 * - `assertModel` allowlists the model identifier before it is interpolated
 *   into a provider URL path (defends the latent path-injection / SSRF vector
 *   flagged for Gemini).
 * - `providerError` reads and DISCARDS the upstream body (logging only a short,
 *   server-side snippet) and returns a fixed, generic Error so raw provider
 *   responses — which can contain quota/account detail or key fragments — never
 *   propagate to the client or into a thrown message (OWASP A09).
 */

export const AI_FETCH_TIMEOUT_MS = 30_000;

const MODEL_RE = /^[a-zA-Z0-9._:-]+$/;

export function assertModel(model: string): string {
  if (!MODEL_RE.test(model)) {
    throw new Error("Invalid model identifier");
  }
  return model;
}

export function aiFetch(
  url: string,
  init: RequestInit,
  timeoutMs = AI_FETCH_TIMEOUT_MS,
): Promise<Response> {
  return fetch(url, { ...init, signal: AbortSignal.timeout(timeoutMs) });
}

export async function providerError(name: string, res: Response): Promise<Error> {
  let snippet = "";
  try {
    snippet = (await res.text()).slice(0, 300);
  } catch {
    /* ignore body read errors */
  }
  // Server-side only; never returned to the client.
  console.error(`[ai:${name}] upstream error ${res.status}: ${snippet}`);
  return new Error(`${name} request failed (${res.status})`);
}
