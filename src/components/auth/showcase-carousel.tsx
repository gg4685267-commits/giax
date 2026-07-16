"use client";

import { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  Brain,
  Target,
  LineChart,
  CalendarCheck,
  type LucideIcon,
} from "lucide-react";

/**
 * The signed-out showcase.
 *
 * Every claim here describes a capability that exists in this codebase, and the
 * two figures are counted from the shipped corpus (810 entries across 13 subject
 * banks in src/lib/academic/data/misconceptions.ts). Nothing on this panel is
 * aspirational copy — a login screen that oversells is the first lie a product
 * tells.
 */
type Slide = {
  icon: LucideIcon;
  eyebrow: string;
  title: string;
  body: string;
  stat: { value: string; label: string };
};

const SLIDES: Slide[] = [
  {
    icon: BookOpen,
    eyebrow: "Syllabus",
    title: "RTU Sem-3, unit by unit",
    body: "The real syllabus — not a summary of it. Every unit, topic, formula and lab, structured the way the university examines you.",
    stat: { value: "13", label: "subject banks" },
  },
  {
    icon: Brain,
    eyebrow: "Diagnosis",
    title: "A wrong answer is a diagnosis",
    body: "Each distractor is mapped to the specific wrong mental model it represents, so you learn why you missed it — not just that you did.",
    stat: { value: "810", label: "misconceptions mapped" },
  },
  {
    icon: Target,
    eyebrow: "Calibration",
    title: "Knowing what you don't know",
    body: "Your confidence is scored against your accuracy. The dangerous quadrant — confidently wrong — is surfaced first, because it is what fails you.",
    stat: { value: "4", label: "confidence quadrants" },
  },
  {
    icon: CalendarCheck,
    eyebrow: "Retention",
    title: "Revision timed to your forgetting",
    body: "Memory decay is modelled per concept, so revision lands when a topic is about to slip — not on a fixed schedule that ignores you.",
    stat: { value: "Per-concept", label: "decay & stability" },
  },
  {
    icon: LineChart,
    eyebrow: "Honesty",
    title: "Readiness you can argue with",
    body: "Every readiness figure traces back to the attempts that produced it. If there is no evidence, it says so rather than inventing a number.",
    stat: { value: "0", label: "fabricated metrics" },
  },
];

const INTERVAL_MS = 6_000;

export function ShowcaseCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    // Respect the OS-level motion preference: auto-advancing is motion the user
    // did not ask for, so it is disabled outright rather than merely shortened.
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced || paused) return;

    timer.current = setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), INTERVAL_MS);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [paused]);

  const slide = SLIDES[index]!;
  const Icon = slide.icon;

  return (
    <div
      className="relative flex h-full flex-col justify-between"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="flex items-center gap-2.5">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-medium tracking-wide text-[var(--auth-violet-lit)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--auth-violet)]" />
          {slide.eyebrow}
        </span>
      </div>

      {/* aria-live announces each panel to screen readers as it advances. */}
      <div className="py-10" aria-live="polite" aria-atomic="true">
        <div key={index} className="auth-slide-enter space-y-5">
          <span className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/[0.04] text-[var(--auth-violet-lit)]">
            <Icon className="h-6 w-6" aria-hidden="true" />
          </span>

          <h2 className="max-w-md text-3xl font-semibold leading-tight tracking-tight text-white">
            {slide.title}
          </h2>
          <p className="max-w-md text-[15px] leading-relaxed text-[#a29db4]">{slide.body}</p>

          <div className="flex items-baseline gap-2.5 pt-2">
            <span className="text-2xl font-semibold tabular-nums text-[var(--auth-violet-lit)]">
              {slide.stat.value}
            </span>
            <span className="text-sm text-[#a29db4]">{slide.stat.label}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2" role="tablist" aria-label="Showcase panels">
        {SLIDES.map((s, i) => (
          <button
            key={s.title}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={s.title}
            onClick={() => setIndex(i)}
            className="group py-2 focus-visible:outline-none"
          >
            <span
              className={`block h-[3px] rounded-full transition-all duration-300 ${
                i === index
                  ? "w-8 bg-[var(--auth-violet)]"
                  : "w-4 bg-white/15 group-hover:bg-white/30 group-focus-visible:bg-white/40"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
