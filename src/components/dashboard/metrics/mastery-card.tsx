"use client";

import { useEffect, useState } from "react";
import { BrainCircuit } from "lucide-react";
import { cn } from "@/lib/utils";
import { AnimatedCounter } from "@/components/dashboard/animated-counter";

interface MasteryCardProps {
  masteredCount: number;
  totalTopics: number;
  history?: number[]; // 7 days of mastery counts
}

export default function MasteryCard({ masteredCount, totalTopics, history = [10, 15, 22, 28, 35, 42, 50] }: MasteryCardProps) {
  const [mounted, setMounted] = useState(false);
  const percentage = totalTopics > 0 ? (masteredCount / totalTopics) * 100 : 0;
  const isMastered = percentage > 50;

  useEffect(() => {
    setMounted(true);
  }, []);

  // Simple SVG sparkline generation
  const maxVal = Math.max(...history, 1);
  const minVal = Math.min(...history, 0);
  const range = maxVal - minVal;
  
  const points = history.map((val, i) => {
    const x = (i / (history.length - 1)) * 100;
    const y = 100 - ((val - minVal) / range) * 100;
    return `${x},${y}`;
  }).join(" L ");

  return (
    <div className={cn(
      "dash-card p-5 flex flex-col justify-between h-full relative overflow-hidden group transition-colors duration-500",
      isMastered ? "border-[var(--dash-amber)] shadow-[0_0_20px_rgba(245,166,35,0.15)]" : ""
    )}>
      {/* Background glow if mastered */}
      {isMastered && (
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,166,35,0.1),transparent_70%)] pointer-events-none" />
      )}
      
      <div className="flex items-center justify-between z-10 relative">
        <div className="flex items-center gap-2">
          <BrainCircuit size={16} className={cn("transition-colors", isMastered ? "text-[var(--dash-amber)]" : "text-[var(--dash-text-muted)]")} />
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--dash-text-muted)]">Mastery</span>
        </div>
        {isMastered && <span className="text-[10px] uppercase font-bold text-[var(--dash-amber)] px-2 py-0.5 rounded-full bg-[rgba(245,166,35,0.1)]">On Track</span>}
      </div>

      <div className="mt-4 flex items-end justify-between z-10 relative">
        <div>
          <div className="flex items-baseline gap-1">
            <span className="text-4xl font-bold tabular-nums tracking-tight text-[var(--dash-text-hero)]">
              {mounted ? <AnimatedCounter value={masteredCount} /> : masteredCount}
            </span>
            <span className="text-sm text-[var(--dash-text-muted)]">/ {totalTopics}</span>
          </div>
          <div className="text-[13px] text-[var(--dash-text-muted)] mt-1">
            {percentage.toFixed(0)}% concept mastery
          </div>
        </div>

        {/* Sparkline */}
        <div className="w-24 h-12 relative flex-shrink-0">
          <svg viewBox="0 -10 100 120" className="w-full h-full overflow-visible" preserveAspectRatio="none">
            <defs>
              <linearGradient id="sparklineGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={isMastered ? "#F5A623" : "#4ECDC4"} stopOpacity="0.4" />
                <stop offset="100%" stopColor={isMastered ? "#F5A623" : "#4ECDC4"} stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d={`M 0,100 L 0,${100 - ((history[0] - minVal) / range) * 100} L ${points} L 100,100 Z`}
              fill="url(#sparklineGrad)"
            />
            <path
              d={`M 0,${100 - ((history[0] - minVal) / range) * 100} L ${points}`}
              fill="none"
              stroke={isMastered ? "#F5A623" : "#4ECDC4"}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
