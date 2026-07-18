"use client";

import { useEffect, useState } from "react";
import { Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { AnimatedCounter } from "@/components/dashboard/animated-counter";

interface StudyRingCardProps {
  studyMinutes: number;
  dailyGoalMinutes?: number;
}

export default function StudyRingCard({ studyMinutes, dailyGoalMinutes = 60 }: StudyRingCardProps) {
  const [mounted, setMounted] = useState(false);
  
  const percentage = Math.min(100, (studyMinutes / dailyGoalMinutes) * 100);
  const isGoalExceeded = studyMinutes >= dailyGoalMinutes;
  
  // Color shifts: gray (low) -> teal (progress) -> amber (exceeded)
  let ringColor = "#6B7280"; // muted
  let ringGradient = "url(#ringTeal)";
  if (studyMinutes > 0) {
    if (isGoalExceeded) {
      ringColor = "#F5A623"; // amber
      ringGradient = "url(#ringAmber)";
    } else {
      ringColor = "#4ECDC4"; // teal
    }
  }

  const radius = 24;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = mounted ? circumference - (percentage / 100) * circumference : circumference;

  useEffect(() => {
    // Delay slightly to trigger the animation on mount
    const timer = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const hours = Math.floor(studyMinutes / 60);
  const minutes = studyMinutes % 60;

  return (
    <div className="dash-card p-4 flex flex-col justify-between h-full relative group">
      <div className="flex items-center gap-2 mb-2">
        <Clock size={16} className="text-[var(--dash-teal)]" />
        <span className="text-xs font-semibold uppercase tracking-wider text-[var(--dash-text-muted)]">Study Time</span>
      </div>

      <div className="flex items-center justify-between mt-auto">
        <div>
          <div className="flex items-baseline gap-1 text-[var(--dash-text-hero)]">
            {hours > 0 ? (
              <>
                <span className="text-2xl font-bold tabular-nums"><AnimatedCounter value={hours} /></span>
                <span className="text-xs text-[var(--dash-text-muted)] font-medium">h</span>
              </>
            ) : null}
            <span className="text-2xl font-bold tabular-nums"><AnimatedCounter value={minutes} /></span>
            <span className="text-xs text-[var(--dash-text-muted)] font-medium">m</span>
          </div>
          <div className="text-[11px] text-[var(--dash-text-muted)] mt-0.5">
            / {dailyGoalMinutes}m goal
          </div>
        </div>

        {/* Circular Progress */}
        <div className="relative w-14 h-14 flex-shrink-0">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 60 60">
            <defs>
              <linearGradient id="ringTeal" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#4ECDC4" />
                <stop offset="100%" stopColor="#2AB8AF" />
              </linearGradient>
              <linearGradient id="ringAmber" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F5A623" />
                <stop offset="100%" stopColor="#E67E22" />
              </linearGradient>
            </defs>
            {/* Background track */}
            <circle
              cx="30"
              cy="30"
              r={radius}
              fill="none"
              stroke="rgba(255,255,255,0.05)"
              strokeWidth="5"
            />
            {/* Progress ring */}
            <circle
              cx="30"
              cy="30"
              r={radius}
              fill="none"
              stroke={studyMinutes > 0 ? ringGradient : "transparent"}
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="transition-all duration-1000 ease-out"
            />
          </svg>
          {isGoalExceeded && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
               <span className="text-[10px] text-[var(--dash-amber)] font-bold animate-pulse">✓</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
