"use client";

import { useEffect, useState } from "react";
import { Flame } from "lucide-react";
import { cn } from "@/lib/utils";
import { AnimatedCounter } from "@/components/dashboard/animated-counter";

interface StreakFlameCardProps {
  streak: number;
}

export default function StreakFlameCard({ streak }: StreakFlameCardProps) {
  const [mounted, setMounted] = useState(false);
  const isActive = streak > 0;
  
  const milestones = [7, 14, 30, 100];
  const isMilestone = milestones.includes(streak);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className={cn(
      "dash-card p-4 flex flex-col justify-between h-full relative group overflow-hidden transition-colors duration-500",
      isActive ? "border-[rgba(245,166,35,0.3)] shadow-[0_0_15px_rgba(245,166,35,0.1)]" : ""
    )}>
      {/* Warm background gradient if active */}
      {isActive && (
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(245,166,35,0.05)] to-transparent pointer-events-none" />
      )}

      <div className="flex items-center gap-2 mb-2 relative z-10">
        <Flame 
          size={16} 
          className={cn(
            "transition-colors",
            isActive ? "text-[var(--dash-amber)] animate-flicker" : "text-[var(--dash-text-muted)]"
          )} 
        />
        <span className="text-xs font-semibold uppercase tracking-wider text-[var(--dash-text-muted)]">Streak</span>
      </div>

      <div className="flex items-end mt-auto relative z-10">
        <div>
          <div className="flex items-baseline gap-1 text-[var(--dash-text-hero)]">
            <span className={cn(
              "text-2xl font-bold tabular-nums relative",
              isMilestone ? "text-transparent bg-clip-text bg-gradient-to-t from-[#E67E22] to-[#F5A623] drop-shadow-[0_0_8px_rgba(245,166,35,0.8)]" : ""
            )}>
              {mounted ? <AnimatedCounter value={streak} /> : streak}
              
              {/* Fire Emoji Effect for milestones */}
              {isMilestone && mounted && (
                <span className="absolute -top-4 -right-6 text-lg animate-bounce drop-shadow-none">🔥</span>
              )}
            </span>
            <span className="text-xs text-[var(--dash-text-muted)] font-medium ml-1">
              {streak === 1 ? "day" : "days"}
            </span>
          </div>
          <div className="text-[11px] text-[var(--dash-text-muted)] mt-0.5">
            {isActive ? "Keep the fire alive!" : "Streaks break. Comebacks don't. Day 1 starts now."}
          </div>
        </div>
      </div>
    </div>
  );
}
