"use client";

import { useEffect, useState } from "react";
import { Target } from "lucide-react";
import { cn } from "@/lib/utils";
import { AnimatedCounter } from "@/components/dashboard/animated-counter";

interface PrecisionChartCardProps {
  accuracy: number | null;
  answers: number;
  history?: number[]; // Last 5 test scores (0-100)
}

export default function PrecisionChartCard({ accuracy, answers, history = [75, 82, 60, 91, 88] }: PrecisionChartCardProps) {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    // Stagger animation slightly
    const timer = setTimeout(() => setMounted(true), 200);
    return () => clearTimeout(timer);
  }, []);

  const displayAcc = accuracy ?? 0;

  const getColor = (score: number) => {
    if (score >= 80) return "bg-[var(--dash-success)]"; // Green
    if (score >= 60) return "bg-[var(--dash-warning)]"; // Orange
    return "bg-[var(--dash-danger)]"; // Red
  };

  return (
    <div className="dash-card p-4 flex flex-col justify-between h-full relative group">
      <div className="flex items-center gap-2 mb-2">
        <Target size={16} className="text-[var(--dash-teal)]" />
        <span className="text-xs font-semibold uppercase tracking-wider text-[var(--dash-text-muted)]">Precision</span>
      </div>

      <div className="flex items-end justify-between mt-auto gap-4">
        <div className="flex-shrink-0">
          <div className="flex items-baseline gap-1 text-[var(--dash-text-hero)]">
            <span className="text-2xl font-bold tabular-nums">
              {accuracy !== null ? <AnimatedCounter value={displayAcc} /> : "—"}
            </span>
            <span className="text-xs text-[var(--dash-text-muted)] font-medium">%</span>
          </div>
          <div className="text-[11px] text-[var(--dash-text-muted)] mt-0.5">
            {answers} answered
          </div>
        </div>

        {/* Horizontal Bar Chart (Last 5) */}
        <div className="flex flex-col gap-1 w-full max-w-[70px]">
          {history.map((score, i) => (
            <div key={i} className="h-1.5 w-full bg-[rgba(255,255,255,0.05)] rounded-full overflow-hidden">
              <div 
                className={cn("h-full rounded-full transition-all duration-700 ease-out", getColor(score))}
                style={{ width: mounted ? `${score}%` : '0%', transitionDelay: `${i * 100}ms` }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
