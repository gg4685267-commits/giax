"use client";

import { useEffect, useState } from "react";
import { checkPwned, type BreachResult } from "@/lib/auth/pwned";

/**
 * Debounced breach lookup for a password field.
 *
 * The result is stored WITH the password it describes, and the verdict is then
 * derived by comparing that against the current value. Two things fall out of
 * that:
 *
 *   - No state is set synchronously inside the effect (the only setState lives
 *     in the debounce callback), so this cannot cascade renders.
 *   - A stale verdict can never be shown. Type one more character and the stored
 *     password stops matching, so the result reverts to "unknown" instantly
 *     rather than briefly showing the previous password's answer.
 *
 * `enabled` lets the caller skip the network entirely for a password that is
 * already refused on its own merits.
 */
export function usePwnedCheck(password: string, enabled: boolean) {
  const [entry, setEntry] = useState<{ pw: string; result: BreachResult } | null>(null);

  useEffect(() => {
    if (!enabled || !password) return;

    const ac = new AbortController();
    const t = setTimeout(async () => {
      const result = await checkPwned(password, { signal: ac.signal });
      if (!ac.signal.aborted) setEntry({ pw: password, result });
    }, 600);

    return () => {
      ac.abort();
      clearTimeout(t);
    };
  }, [password, enabled]);

  const fresh = entry?.pw === password;
  const result: BreachResult = fresh ? entry.result : { status: "unknown" };
  const checking = enabled && Boolean(password) && !fresh;

  return { result, checking };
}
