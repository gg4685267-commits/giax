"use client";

import { useCallback, useEffect, useState } from "react";

/**
 * A small localStorage-backed preference. SSR-safe: starts from `fallback`
 * during render, then hydrates from storage on mount so the markup matches on
 * the server and client (no hydration mismatch).
 */
export function useLocalPreference<T extends string | boolean | number>(
  key: string,
  fallback: T,
): [T, (value: T) => void, boolean] {
  const [value, setValue] = useState<T>(fallback);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw != null) setValue(JSON.parse(raw) as T);
    } catch {
      /* ignore */
    }
    setHydrated(true);
  }, [key]);

  const set = useCallback(
    (next: T) => {
      setValue(next);
      try {
        localStorage.setItem(key, JSON.stringify(next));
      } catch {
        /* ignore */
      }
    },
    [key],
  );

  return [value, set, hydrated];
}
