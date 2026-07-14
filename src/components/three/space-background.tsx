"use client";

import dynamic from "next/dynamic";

// WebGL must never run on the server — load the scene client-only.
const SpaceScene = dynamic(() => import("./space-scene"), { ssr: false });

/**
 * Fixed, click-through deep-space layer that sits behind all content and
 * blends with the CSS aurora. Subtle (70% opacity) so the UI stays legible.
 */
export function SpaceBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 opacity-70">
      <SpaceScene />
    </div>
  );
}
