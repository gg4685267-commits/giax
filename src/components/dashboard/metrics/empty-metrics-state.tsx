"use client";

import { useEffect, useState } from "react";
import { BookOpen } from "lucide-react";

interface EmptyMetricsStateProps {
  onPhaseChange: (phase: "zeros" | "sample" | "fade-zeros") => void;
}

export default function EmptyMetricsState({ onPhaseChange }: EmptyMetricsStateProps) {
  const [phase, setPhase] = useState<"zeros" | "sample" | "fade-zeros">("zeros");

  useEffect(() => {
    // Animation orchestration
    // 0-2s: Zeros
    // 2-6s: Sample Data fades in
    // 6s+: Fades back to zeros with text "Start now to make it real"
    
    const t1 = setTimeout(() => {
      setPhase("sample");
      onPhaseChange("sample");
    }, 2000);

    const t2 = setTimeout(() => {
      setPhase("fade-zeros");
      onPhaseChange("fade-zeros");
    }, 6000);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [onPhaseChange]);

  return (
    <div className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none overflow-hidden rounded-2xl">
      {/* Ghosting overlay backdrop */}
      <div className="absolute inset-0 bg-[#0A0A0F]/60 backdrop-blur-[2px] transition-all duration-1000" />

      <div className="relative z-10 flex flex-col items-center justify-center text-center p-6">
        
        {/* Ghosted Book Illustration */}
        <div className="relative mb-6">
          <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(245,166,35,0.4)_0%,transparent_70%)] blur-xl animate-pulse" />
          <BookOpen size={64} className="text-[var(--dash-amber)] opacity-80 drop-shadow-[0_0_15px_rgba(245,166,35,0.6)] relative z-10" />
        </div>

        <h3 className="text-2xl font-bold text-[var(--dash-text-hero)] mb-2 tracking-tight">
          Your brain is a blank canvas. Let's paint.
        </h3>
        
        <div className="h-6 relative w-full mb-8">
          <p className={`text-sm text-[var(--dash-text-muted)] absolute inset-0 transition-opacity duration-1000 ${phase === 'sample' ? 'opacity-100' : 'opacity-0'}`}>
            This could be you in 7 days...
          </p>
          <p className={`text-sm text-[var(--dash-amber)] absolute inset-0 transition-opacity duration-1000 ${phase === 'fade-zeros' ? 'opacity-100' : 'opacity-0'}`}>
            Start now to make it real.
          </p>
        </div>

        {/* CTA Button */}
        <button className="pointer-events-auto relative group px-6 py-3 bg-[var(--dash-surface)] border border-[var(--dash-border)] rounded-full hover:border-[var(--dash-amber)] transition-all duration-300">
          <div className="absolute inset-[-4px] rounded-full border border-[var(--dash-amber)] opacity-0 group-hover:opacity-40 animate-ping transition-opacity" />
          <span className="relative z-10 font-semibold text-[var(--dash-text-primary)] group-hover:text-[var(--dash-amber)] transition-colors">
            Take Your First Assessment
          </span>
        </button>

      </div>
    </div>
  );
}
