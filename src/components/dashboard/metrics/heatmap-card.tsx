"use client";

import { useEffect, useState } from "react";
import { CalendarCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { AnimatedCounter } from "@/components/dashboard/animated-counter";

interface HeatmapCardProps {
  activeDays: number;
  totalDays?: number;
  history?: number[]; // Array of 14 activity levels (0: none, 1: light, 2: heavy)
}

export default function HeatmapCard({ 
  activeDays, 
  totalDays = 14,
  history = [0, 1, 0, 2, 1, 1, 0, 2, 2, 1, 0, 1, 2, 1] 
}: HeatmapCardProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Delay animation stagger
    const timer = setTimeout(() => setMounted(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const getColor = (level: number) => {
    if (level === 2) return "bg-[var(--dash-amber)] shadow-[0_0_8px_rgba(245,166,35,0.4)]";
    if (level === 1) return "bg-[var(--dash-teal)] opacity-80";
    return "bg-[rgba(255,255,255,0.05)]"; // None
  };

  return (
    <div className="dash-card p-4 flex flex-col justify-between h-full relative group">
      <div className="flex items-center gap-2 mb-2">
        <CalendarCheck size={16} className="text-[var(--dash-teal)]" />
        <span className="text-xs font-semibold uppercase tracking-wider text-[var(--dash-text-muted)]">Active Days</span>
      </div>

      <div className="flex items-end justify-between mt-auto gap-2">
        <div>
          <div className="flex items-baseline gap-1 text-[var(--dash-text-hero)]">
            <span className="text-2xl font-bold tabular-nums">
              {mounted ? <AnimatedCounter value={activeDays} /> : activeDays}
            </span>
          </div>
          <div className="text-[11px] text-[var(--dash-text-muted)] mt-0.5">
            of {totalDays} days
          </div>
        </div>

        {/* 7x2 Heatmap */}
        <div className="grid grid-cols-7 gap-1 flex-shrink-0">
          {history.map((level, i) => (
            <div 
              key={i} 
              className={cn(
                "w-2.5 h-2.5 rounded-[2px] transition-all duration-700 ease-out",
                mounted ? getColor(level) : "bg-[rgba(255,255,255,0.05)]"
              )}
              style={{ transitionDelay: `${i * 50}ms` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
