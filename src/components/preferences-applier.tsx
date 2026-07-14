"use client";

import { useEffect } from "react";

/**
 * Applies device-level UI preferences (reduce-motion, compact density) to the
 * document root on load, so the choices made in Settings > Appearance persist
 * across reloads. Renders nothing.
 */
export function PreferencesApplier() {
  useEffect(() => {
    try {
      const motion = localStorage.getItem("giax-reduce-motion");
      if (motion != null && JSON.parse(motion)) {
        document.documentElement.dataset.motion = "reduced";
      }
      const compact = localStorage.getItem("giax-compact");
      if (compact != null && JSON.parse(compact)) {
        document.documentElement.dataset.density = "compact";
      }
    } catch {
      /* ignore */
    }
  }, []);

  return null;
}
