"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { subjectCatalog } from "@/lib/academic/data/catalog";

/** Tailwind accent token → real colour for the orb glow. */
const HEX: Record<string, string> = {
  "sky-500": "#0ea5e9",
  "red-500": "#ef4444",
  "red-600": "#dc2626",
  "blue-500": "#3b82f6",
  "blue-600": "#2563eb",
  "violet-500": "#8b5cf6",
  "amber-500": "#f59e0b",
  "cyan-500": "#06b6d4",
  "emerald-500": "#10b981",
  "orange-600": "#ea580c",
  "indigo-500": "#6366f1",
  "pink-500": "#ec4899",
  "yellow-500": "#eab308",
};
const hexFor = (token: string) => HEX[token.replace("text-", "")] ?? "#8b5cf6";

interface Props {
  /** subjectId → mastery 0..100, sizes/brightens the orbs. */
  masteryById?: Record<string, number>;
  radius?: number;
}

/**
 * A genuine 3D constellation of the curriculum. Subjects are distributed on a
 * sphere (Fibonacci lattice), the whole scene rotates in 3D (CSS perspective +
 * translate3d), you can drag to orbit it, and each orb billboards its label
 * toward the camera so it stays readable. Orb size/brightness encodes mastery.
 */
export function KnowledgeConstellation({ masteryById = {}, radius = 150 }: Props) {
  const router = useRouter();
  const [rot, setRot] = useState({ x: -12, y: 0 });
  const dragging = useRef(false);
  const last = useRef({ x: 0, y: 0 });
  const spin = useRef(true);
  const reduce = useRef(false);

  useEffect(() => {
    reduce.current =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  }, []);

  // Auto-orbit until the user grabs it.
  useEffect(() => {
    if (reduce.current) return;
    let raf = 0;
    const tick = () => {
      if (spin.current && !dragging.current) {
        setRot((r) => ({ ...r, y: (r.y + 0.18) % 360 }));
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const nodes = useMemo(() => {
    const n = subjectCatalog.length;
    const golden = Math.PI * (3 - Math.sqrt(5));
    return subjectCatalog.map((s, i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      return {
        ...s,
        color: hexFor(s.color),
        x: Math.cos(theta) * r * radius,
        y: y * radius,
        z: Math.sin(theta) * r * radius,
        mastery: masteryById[s.id] ?? 0,
      };
    });
  }, [masteryById, radius]);

  const onDown = (e: React.PointerEvent) => {
    dragging.current = true;
    spin.current = false;
    last.current = { x: e.clientX, y: e.clientY };
    (e.target as Element).setPointerCapture?.(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    const dx = e.clientX - last.current.x;
    const dy = e.clientY - last.current.y;
    last.current = { x: e.clientX, y: e.clientY };
    setRot((r) => ({ x: Math.max(-88, Math.min(88, r.x - dy * 0.4)), y: r.y + dx * 0.4 }));
  };
  const onUp = useCallback(() => {
    dragging.current = false;
    window.setTimeout(() => (spin.current = true), 2500);
  }, []);

  return (
    <div
      className="relative flex h-[420px] w-full touch-none select-none items-center justify-center overflow-hidden rounded-2xl"
      style={{ perspective: "1100px" }}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerLeave={onUp}
      role="group"
      aria-label="3D knowledge constellation — drag to rotate"
    >
      {/* soft depth halo */}
      <div
        className="pointer-events-none absolute h-72 w-72 rounded-full opacity-40 blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(139,92,246,0.5), transparent 70%)" }}
      />
      <div
        className="relative"
        style={{
          transformStyle: "preserve-3d",
          transform: `rotateX(${rot.x}deg) rotateY(${rot.y}deg)`,
        }}
      >
        {/* central core = "you" */}
        <div
          className="absolute left-0 top-0 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-xl font-bold text-white"
          style={{
            transform: `translate(-50%,-50%) rotateY(${-rot.y}deg) rotateX(${-rot.x}deg)`,
            background: "radial-gradient(circle at 35% 30%, #a78bfa, #6366f1 60%, #4338ca)",
            boxShadow: "0 0 40px 6px rgba(99,102,241,0.6)",
          }}
        >
          G
        </div>

        {nodes.map((n) => {
          const size = 22 + (n.mastery / 100) * 26;
          const glow = 0.35 + (n.mastery / 100) * 0.55;
          return (
            <button
              key={n.id}
              onClick={() => router.push(`/academic/subject/${n.id}`)}
              title={`${n.name} — ${Math.round(n.mastery)}% mastered`}
              aria-label={`${n.name}, ${Math.round(n.mastery)} percent mastered`}
              className="absolute left-0 top-0 grid place-items-center rounded-full outline-none transition-transform focus-visible:ring-2 focus-visible:ring-white/70"
              style={{
                width: size,
                height: size,
                transform: `translate3d(${n.x - size / 2}px, ${n.y - size / 2}px, ${n.z}px)`,
                background: `radial-gradient(circle at 35% 30%, ${n.color}, ${n.color}99 55%, ${n.color}44)`,
                boxShadow: `0 0 ${10 + n.mastery * 0.4}px ${1 + n.mastery * 0.04}px ${n.color}${Math.round(glow * 255).toString(16).padStart(2, "0")}`,
              }}
            >
              <span
                className="pointer-events-none whitespace-nowrap text-[9px] font-bold text-white/95"
                style={{ transform: `rotateY(${-rot.y}deg) rotateX(${-rot.x}deg)` }}
              >
                {n.shortName}
              </span>
            </button>
          );
        })}
      </div>

      <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-background/60 px-3 py-1 text-[11px] font-medium text-muted-foreground backdrop-blur">
        Drag to orbit · click an orb to open the subject
      </div>
    </div>
  );
}
