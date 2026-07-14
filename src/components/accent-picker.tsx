"use client";

import React, { useEffect, useState } from "react";
import { Check } from "lucide-react";
import {
  ACCENT_PRESETS, applyAccent, saveAccent, getSavedAccent, DEFAULT_ACCENT,
} from "@/lib/theme-accent";

export function AccentPicker() {
  const [selected, setSelected] = useState<string>(DEFAULT_ACCENT);

  useEffect(() => {
    setSelected(getSavedAccent() ?? DEFAULT_ACCENT);
  }, []);

  const pick = (hex: string) => {
    setSelected(hex);
    applyAccent(hex);
    saveAccent(hex);
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-3">
        {ACCENT_PRESETS.map((p) => {
          const active = selected.toLowerCase() === p.hex.toLowerCase();
          return (
            <button
              key={p.id}
              onClick={() => pick(p.hex)}
              title={p.name}
              aria-label={`${p.name} accent`}
              aria-pressed={active}
              className="grid h-10 w-10 place-items-center rounded-full outline-none transition-transform hover:scale-110 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              style={{
                background: p.hex,
                boxShadow: active ? `0 0 0 2px var(--background), 0 0 0 4px ${p.hex}` : "none",
              }}
            >
              {active && <Check className="h-4 w-4 text-white drop-shadow" />}
            </button>
          );
        })}
      </div>
      <p className="text-xs text-muted-foreground">
        Applied instantly across buttons, active navigation, the brand icon and links. Saved to this device.
      </p>
    </div>
  );
}
