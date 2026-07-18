"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BrainCircuit, X, Sparkles, Zap, MessageSquare } from "lucide-react";
import type { DashboardMetrics } from "@/components/dashboard/dashboard-view";
import { cn } from "@/lib/utils";

export function AiBuddy({ userName, metrics }: { userName: string; metrics: DashboardMetrics }) {
  const [isOpen, setIsOpen] = useState(false);
  
  // Basic intelligence logic based on metrics
  const streak = metrics.activeDays || 0;
  
  const getInsight = () => {
    if (!metrics.signedIn) return "Sign in so I can start analyzing your cognitive patterns. We have work to do.";
    if (streak === 0) return `Ready to begin, ${userName}? Your first test sets the baseline. Let's map your mind.`;
    if (streak < 3) return `Good start, ${userName}. You're building the neural pathways. Keep pushing.`;
    if (streak >= 7) return `A 7-day streak. You're achieving flow state. Want a challenge to test your limits?`;
    return `Your consistency is weaponized. Let's isolate the remaining weaknesses.`;
  };

  return (
    <>
      {/* Floating Action Button */}
      <motion.button
        className={cn(
          "fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full shadow-2xl transition-all",
          "bg-[var(--dash-teal)] text-[#0A0A0F] hover:bg-[var(--dash-teal-hover)] hover:scale-105 active:scale-95",
          "dash-stats-pulse border border-[var(--dash-teal)]/50"
        )}
        onClick={() => setIsOpen(true)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, type: "spring", stiffness: 200, damping: 20 }}
      >
        <BrainCircuit className="h-6 w-6" />
        {/* Unread indicator */}
        <span className="absolute right-0 top-0 flex h-3.5 w-3.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--dash-amber)] opacity-75"></span>
          <span className="relative inline-flex h-3.5 w-3.5 rounded-full bg-[var(--dash-amber)] border-2 border-[#0A0A0F]"></span>
        </span>
      </motion.button>

      {/* AI Interface Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed bottom-24 right-6 z-50 w-[360px] origin-bottom-right rounded-2xl border border-[var(--dash-border)] bg-black/80 p-5 shadow-2xl backdrop-blur-xl sm:w-[400px]"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
          >
            {/* Header */}
            <div className="mb-4 flex items-center justify-between border-b border-[var(--dash-border)] pb-3">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--dash-teal-glow)] text-[var(--dash-teal)]">
                  <BrainCircuit className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[var(--dash-text)] font-sans">GIAx Intel</h3>
                  <p className="text-[10px] text-[var(--dash-teal)] uppercase tracking-wider font-mono">System Online</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="rounded-full p-1.5 text-[var(--dash-muted)] hover:bg-white/5 hover:text-white transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Content */}
            <div className="space-y-4">
              {/* Insight Bubble */}
              <div className="rounded-xl border border-[var(--dash-border-active)] bg-[var(--dash-surface)] p-4 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-2 opacity-10">
                  <Sparkles className="h-12 w-12 text-[var(--dash-teal)]" />
                </div>
                <p className="text-sm text-[var(--dash-primary-text)] leading-relaxed relative z-10">
                  {getInsight()}
                </p>
              </div>

              {/* Action Suggestions */}
              <div className="space-y-2">
                <h4 className="text-xs uppercase tracking-widest text-[var(--dash-muted)] font-semibold mb-2 ml-1">Suggested Actions</h4>
                
                <button className="w-full group flex items-center gap-3 rounded-xl border border-[var(--dash-border)] bg-white/[0.02] p-3 text-left transition-all hover:border-[var(--dash-amber)]/50 hover:bg-[var(--dash-amber-glow)]">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--dash-amber)]/20 text-[var(--dash-amber)] group-hover:scale-110 transition-transform">
                    <Zap className="h-4 w-4" />
                  </div>
                  <span className="text-sm text-[var(--dash-text)] group-hover:text-[var(--dash-amber)] transition-colors">Start a rapid-fire review</span>
                </button>
                
                <button className="w-full group flex items-center gap-3 rounded-xl border border-[var(--dash-border)] bg-white/[0.02] p-3 text-left transition-all hover:border-[var(--dash-violet)]/50 hover:bg-[var(--dash-violet-soft)]">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--dash-violet)]/20 text-[var(--dash-violet)] group-hover:scale-110 transition-transform">
                    <MessageSquare className="h-4 w-4" />
                  </div>
                  <span className="text-sm text-[var(--dash-text)] group-hover:text-[var(--dash-violet)] transition-colors">Ask a concept question</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
