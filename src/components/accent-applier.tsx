"use client";

import { useEffect } from "react";
import { getSavedAccent, applyAccent } from "@/lib/theme-accent";

/** Applies the saved accent colour on every page load (mounted in the layout). */
export function AccentApplier() {
  useEffect(() => {
    const saved = getSavedAccent();
    if (saved) applyAccent(saved);
  }, []);
  return null;
}
