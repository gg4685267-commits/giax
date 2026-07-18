"use client";

import { useEffect, useState } from "react";
import { Network } from "lucide-react";
import { cn } from "@/lib/utils";
import { AnimatedCounter } from "@/components/dashboard/animated-counter";

interface ModelCardProps {
  conceptsTracked: number;
}

export default function ModelCard({ conceptsTracked }: ModelCardProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="dash-card p-4 flex flex-col justify-between h-full relative group overflow-hidden">
      {/* Subtle brain/network background SVG */}
      <div className="absolute -right-4 -bottom-4 opacity-10 pointer-events-none transition-transform duration-700 group-hover:scale-110">
        <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#9B59B6" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3a7 7 0 0 0-7 7c0 2.5 1.5 4.5 3 6l2 3h4l2-3c1.5-1.5 3-3.5 3-6a7 7 0 0 0-7-7Z" />
          <path d="M9 13a3 3 0 1 0 6 0 3 3 0 1 0-6 0Z" />
          <path d="M12 16v5" />
          <path d="M9 19h6" />
        </svg>
      </div>

      <div className="flex items-center gap-2 mb-2 relative z-10">
        <Network size={16} className="text-[var(--dash-violet)]" />
        <span className="text-xs font-semibold uppercase tracking-wider text-[var(--dash-text-muted)]">Model</span>
      </div>

      <div className="mt-auto relative z-10">
        <div className="text-2xl font-bold tabular-nums text-[var(--dash-text-hero)]">
          {mounted ? <AnimatedCounter value={conceptsTracked} /> : conceptsTracked}
        </div>
        <div className="text-[11px] text-[var(--dash-text-muted)] mt-0.5">
          concepts tracked
        </div>
      </div>
    </div>
  );
}
