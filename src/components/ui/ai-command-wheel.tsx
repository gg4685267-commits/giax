"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
} from "framer-motion";
import {
  Gauge, BarChart3, Sparkles, Settings, Command, X, Search,
  BrainCircuit, Timer, Globe, BookOpenCheck, ClipboardCheck, Award,
  type LucideIcon,
} from "lucide-react";

interface Feature {
  id: string;
  name: string;
  desc: string;
  href: string;
  icon: LucideIcon;
  color: string; // neon accent
  keywords: string;
}

const FEATURES: Feature[] = [
  { id: "readiness", name: "Readiness AI", desc: "Honest readiness, calibration and root-cause tracing.", href: "/academic/intelligence", icon: Gauge, color: "#c084fc", keywords: "readiness calibration misconceptions forecast chronotype" },
  { id: "mock", name: "Mock Tests", desc: "Exam-style MCQs with confidence tracking and autopsy.", href: "/academic/mock-tests", icon: BrainCircuit, color: "#6366f1", keywords: "mock test exam mcq quiz practice autopsy" },
  { id: "syllabus", name: "RTU Syllabus", desc: "Weightage, predicted questions and SGPA forecast.", href: "/academic/syllabus", icon: BookOpenCheck, color: "#f59e0b", keywords: "syllabus rtu weightage predicted questions revision" },
  { id: "plan", name: "Study Plan", desc: "Adaptive plan from your decay curves and sharp hours.", href: "/academic/study-plan", icon: Sparkles, color: "#22d3ee", keywords: "study plan adaptive schedule spaced repetition" },
  { id: "log", name: "Study Log", desc: "Track focused time and build a streak.", href: "/academic/study-log", icon: Timer, color: "#34d399", keywords: "study log timer session streak hours" },
  { id: "universe", name: "Knowledge Universe", desc: "A real graph of 11k+ academic concepts.", href: "/academic/universe", icon: Globe, color: "#38bdf8", keywords: "knowledge universe graph concepts research openalex wikidata" },
  { id: "attendance", name: "Attendance", desc: "Eligibility, bunk budget and recovery maths.", href: "/academic/attendance", icon: ClipboardCheck, color: "#f472b6", keywords: "attendance bunk eligibility 75 percent classes" },
  { id: "grades", name: "Grades & GPA", desc: "SGPA, CGPA and what you need in the finals.", href: "/academic/grades", icon: Award, color: "#a78bfa", keywords: "grades gpa sgpa cgpa marks target" },
  { id: "analytics", name: "Analytics", desc: "Progress, mastery and momentum.", href: "/analytics", icon: BarChart3, color: "#10b981", keywords: "analytics dashboard stats charts" },
  { id: "settings", name: "Settings", desc: "Personalise your Academic OS.", href: "/settings", icon: Settings, color: "#94a3b8", keywords: "settings preferences profile appearance" },
];

const usePrefersReduced = () => {
  const [r, setR] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setR(mq.matches);
    const on = () => setR(mq.matches);
    mq.addEventListener?.("change", on);
    return () => mq.removeEventListener?.("change", on);
  }, []);
  return r;
};

/* ---- one radial icon: magnetic cursor-follow + hover ring + particles ---- */
function WheelItem({
  feature, x, y, delay, dimmed, active, reduced, onHover, onSelect,
}: {
  feature: Feature; x: number; y: number; delay: number;
  dimmed: boolean; active: boolean; reduced: boolean;
  onHover: (id: string | null) => void; onSelect: (f: Feature) => void;
}) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 260, damping: 18, mass: 0.4 });
  const sy = useSpring(my, { stiffness: 260, damping: 18, mass: 0.4 });
  const Icon = feature.icon;

  const onMove = (e: React.PointerEvent) => {
    if (reduced) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - (r.left + r.width / 2)) * 0.4);
    my.set((e.clientY - (r.top + r.height / 2)) * 0.4);
  };
  const reset = () => { mx.set(0); my.set(0); onHover(null); };

  return (
    <motion.div
      className="absolute left-1/2 top-1/2"
      style={{ marginLeft: -32, marginTop: -32 }}
      initial={reduced ? { opacity: 0, x, y } : { opacity: 0, scale: 0.2, x: 0, y: 0 }}
      animate={{ opacity: dimmed ? 0.35 : 1, scale: 1, x, y }}
      exit={{ opacity: 0, scale: 0.2 }}
      transition={reduced ? { duration: 0.12 } : { type: "spring", stiffness: 220, damping: 20, delay }}
    >
      {/* magnetic cursor-follow layer nested inside the circular slot */}
      <motion.button
        onPointerMove={onMove}
        onPointerEnter={() => onHover(feature.id)}
        onPointerLeave={reset}
        onFocus={() => onHover(feature.id)}
        onClick={() => onSelect(feature)}
        aria-label={feature.name}
        style={{ x: sx, y: sy }}
        whileHover={reduced ? undefined : { scale: 1.18 }}
        whileTap={{ scale: 0.94 }}
        className="group relative grid h-16 w-16 place-items-center rounded-[1.4rem] outline-none focus-visible:ring-2 focus-visible:ring-white/70 sm:h-[4.5rem] sm:w-[4.5rem]"
      >
        {/* glowing ring on hover */}
        <span
          className={`absolute inset-0 rounded-[1.4rem] transition-opacity duration-300 ${active ? "opacity-100" : "opacity-0"}`}
          style={{ boxShadow: `0 0 0 2px ${feature.color}, 0 0 28px 4px ${feature.color}aa` }}
        />
        {/* frosted glass body */}
        <span
          className="absolute inset-0 rounded-[1.4rem] border border-white/15"
          style={{
            background: `radial-gradient(120% 120% at 30% 20%, ${feature.color}33, rgba(255,255,255,0.05) 60%, rgba(0,0,0,0.25))`,
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.25), 0 12px 30px -12px rgba(0,0,0,0.6)",
          }}
        />
        <Icon className="relative h-6 w-6 text-white drop-shadow" style={{ color: "#fff" }} />

        {/* micro-particles on hover */}
        {active && !reduced && (
          <span className="pointer-events-none absolute inset-0">
            {Array.from({ length: 7 }).map((_, i) => {
              const a = (i / 7) * Math.PI * 2;
              return (
                <motion.span
                  key={i}
                  className="absolute left-1/2 top-1/2 h-1 w-1 rounded-full"
                  style={{ background: feature.color }}
                  initial={{ opacity: 0.9, x: 0, y: 0, scale: 1 }}
                  animate={{ opacity: 0, x: Math.cos(a) * 34, y: Math.sin(a) * 34, scale: 0 }}
                  transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.05, ease: "easeOut" }}
                />
              );
            })}
          </span>
        )}
      </motion.button>
    </motion.div>
  );
}

export function AICommandWheel() {
  const router = useRouter();
  const reduced = usePrefersReduced();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [hovered, setHovered] = useState<string | null>(null);
  const [radius, setRadius] = useState(210);
  const [rot, setRot] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const wheelRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ startAngle: 0, startRot: 0, active: false });

  // responsive radius
  useEffect(() => {
    const calc = () => {
      const m = Math.min(window.innerWidth, window.innerHeight);
      setRadius(Math.max(120, Math.min(230, m / 2 - 110)));
    };
    calc();
    window.addEventListener("resize", calc);
    return () => window.removeEventListener("resize", calc);
  }, []);

  // esc + focus search on open
  useEffect(() => {
    if (!open) { setQuery(""); setHovered(null); setRot(0); return; }
    const t = setTimeout(() => inputRef.current?.focus(), 120);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => { clearTimeout(t); window.removeEventListener("keydown", onKey); };
  }, [open]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return FEATURES;
    return FEATURES.filter((f) => (f.name + " " + f.keywords).toLowerCase().includes(q));
  }, [query]);

  const select = useCallback((f: Feature) => {
    setOpen(false);
    setTimeout(() => router.push(f.href), reduced ? 0 : 180);
  }, [router, reduced]);

  // drag-to-rotate the whole ring
  const angleAt = (e: React.PointerEvent) => {
    const el = wheelRef.current;
    if (!el) return 0;
    const r = el.getBoundingClientRect();
    return Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2));
  };
  const onRotDown = (e: React.PointerEvent) => {
    drag.current = { startAngle: angleAt(e), startRot: rot, active: true };
  };
  const onRotMove = (e: React.PointerEvent) => {
    if (drag.current.active) setRot(drag.current.startRot + (angleAt(e) - drag.current.startAngle));
  };
  const onRotEnd = () => { drag.current.active = false; };

  const hoveredFeature = FEATURES.find((f) => f.id === hovered) ?? null;

  return (
    <>
      {/* floating launcher (hidden while the wheel is open) */}
      {!open && (
        <div className="fixed bottom-6 left-1/2 z-[60] h-14 w-14 -translate-x-1/2">
          {/* attention pulse to make it discoverable */}
          {!reduced && (
            <motion.span
              aria-hidden
              className="absolute inset-0 rounded-full"
              style={{ background: "radial-gradient(circle, rgba(99,102,241,0.55), transparent 70%)" }}
              animate={{ scale: [1, 1.9], opacity: [0.55, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
            />
          )}
          <motion.button
            onClick={() => setOpen(true)}
            aria-label="Open AI Command Wheel"
            className="group relative grid h-14 w-14 place-items-center rounded-full border border-white/15 text-white outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            style={{
              background: "radial-gradient(120% 120% at 30% 20%, #6366f1, #4338ca 70%)",
              boxShadow: "0 0 30px -4px rgba(99,102,241,0.7), inset 0 1px 0 rgba(255,255,255,0.3)",
            }}
            animate={reduced ? undefined : { y: [0, -5, 0] }}
            transition={reduced ? undefined : { duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.92 }}
          >
            <Command className="h-6 w-6" />
            <span className="pointer-events-none absolute bottom-full mb-2 whitespace-nowrap rounded-full bg-black/75 px-3 py-1 text-xs font-medium text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              AI Command Wheel
            </span>
          </motion.button>
        </div>
      )}

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[70] flex flex-col items-center justify-center overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
          >
            {/* backdrop */}
            <button
              aria-label="Close"
              onClick={() => setOpen(false)}
              className="absolute inset-0 cursor-default"
              style={{ background: "radial-gradient(60% 60% at 50% 45%, rgba(30,27,75,0.55), rgba(2,6,23,0.85))" }}
            />

            {/* search */}
            <motion.div
              className="relative mb-2 flex w-[min(90vw,420px)] items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2.5"
              initial={{ y: -16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -16, opacity: 0 }}
              transition={{ delay: 0.05 }}
            >
              <Search className="h-4 w-4 text-white/60" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type to filter features…"
                className="w-full bg-transparent text-sm text-white placeholder:text-white/40 outline-none"
                aria-label="Filter features"
              />
              <kbd className="rounded bg-white/10 px-1.5 text-[10px] text-white/50">ESC</kbd>
            </motion.div>

            {/* wheel */}
            <div
              ref={wheelRef}
              className="relative cursor-grab touch-none select-none active:cursor-grabbing"
              style={{ width: radius * 2 + 90, height: radius * 2 + 90 }}
              onPointerDown={onRotDown}
              onPointerMove={onRotMove}
              onPointerUp={onRotEnd}
              onPointerLeave={() => { onRotEnd(); setHovered(null); }}
              onWheel={(e) => setRot((r) => r + (e.deltaY > 0 ? 0.12 : -0.12))}
            >
              {/* rotating aura ring */}
              <motion.div
                className="absolute inset-8 rounded-full border border-white/10"
                style={{ boxShadow: "inset 0 0 60px rgba(99,102,241,0.25)" }}
                animate={reduced ? undefined : { rotate: 360 }}
                transition={reduced ? undefined : { duration: 40, repeat: Infinity, ease: "linear" }}
              />

              {/* center hub */}
              <div className="absolute left-1/2 top-1/2 flex h-40 w-40 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-white/10 bg-white/5 p-4 text-center">
                <AnimatePresence mode="wait">
                  {hoveredFeature ? (
                    <motion.div
                      key={hoveredFeature.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="flex flex-col items-center"
                    >
                      <hoveredFeature.icon className="mb-1 h-6 w-6" style={{ color: hoveredFeature.color }} />
                      <div className="text-sm font-bold leading-tight text-white">{hoveredFeature.name}</div>
                      <div className="mt-1 text-[11px] leading-snug text-white/60">{hoveredFeature.desc}</div>
                    </motion.div>
                  ) : (
                    <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center">
                      <motion.div
                        className="mb-1 h-8 w-8 rounded-full"
                        style={{ background: "radial-gradient(circle at 35% 30%, #a78bfa, #6366f1 60%)", boxShadow: "0 0 26px 4px rgba(99,102,241,0.6)" }}
                        animate={reduced ? undefined : { scale: [1, 1.12, 1] }}
                        transition={reduced ? undefined : { duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                      />
                      <div className="text-sm font-bold text-white">AI Command</div>
                      <div className="text-[11px] text-white/50">Hover · click to launch</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* icons */}
              <AnimatePresence>
                {filtered.map((f, i) => {
                  const n = filtered.length;
                  const angle = -Math.PI / 2 + (i / n) * Math.PI * 2 + rot;
                  const cx = Math.cos(angle) * radius;
                  const cy = Math.sin(angle) * radius;
                  return (
                    <WheelItem
                      key={f.id}
                      feature={f}
                      x={cx}
                      y={cy}
                      delay={reduced ? 0 : 0.04 * i}
                      dimmed={hovered !== null && hovered !== f.id}
                      active={hovered === f.id}
                      reduced={reduced}
                      onHover={setHovered}
                      onSelect={select}
                    />
                  );
                })}
              </AnimatePresence>

              {filtered.length === 0 && (
                <div className="absolute left-1/2 top-[80%] -translate-x-1/2 text-sm text-white/50">No features match “{query}”.</div>
              )}
            </div>

            {/* close + hint */}
            <div className="relative mt-2 flex items-center gap-3 text-xs text-white/50">
              <span>drag to spin · scroll to rotate · click to launch</span>
              <button
                onClick={() => setOpen(false)}
                className="flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-white/70 transition-colors hover:bg-white/10"
              >
                <X className="h-3.5 w-3.5" /> Close
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
