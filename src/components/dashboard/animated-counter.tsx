"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Counts up to `value` once, when scrolled into view.
 *
 * The number it lands on is real — passed in by the caller from measured data.
 * The animation is only the reveal; it never invents a value, and it honours
 * reduced-motion by snapping straight to the final number.
 */
export function AnimatedCounter({
  value,
  decimals = 0,
  suffix = "",
  durationMs = 1500,
}: {
  value: number;
  decimals?: number;
  suffix?: string;
  durationMs?: number;
}) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced || value === 0) {
      // Snap to the real value with no animation. matchMedia is client-only, so
      // this cannot be a lazy initializer without risking a hydration mismatch;
      // it is a one-shot set, not a render cascade.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setDisplay(value);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || started.current) return;
        started.current = true;

        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / durationMs);
          // easeOutCubic — fast then settle.
          const eased = 1 - Math.pow(1 - t, 3);
          setDisplay(value * eased);
          if (t < 1) requestAnimationFrame(tick);
          else setDisplay(value);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(node);
    return () => io.disconnect();
  }, [value, durationMs]);

  if (value === 0) {
    return (
      <span className="dash-breathe opacity-50 tabular-nums">
        --{suffix}
      </span>
    );
  }

  return (
    <span ref={ref} className="tabular-nums">
      {display.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  );
}
