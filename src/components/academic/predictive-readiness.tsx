"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PremiumCard } from "@/components/ui/premium-card";
import { 
  BrainCircuit, 
  Target, 
  AlertTriangle, 
  ShieldCheck, 
  TrendingUp, 
  ChevronRight,
  Clock,
  Sparkles
} from "lucide-react";
import { cn } from "@/lib/utils";

const TIMELINE_DATA = [
  {
    dayId: -14,
    label: "Day -14",
    prediction: 62,
    confidence: "MEDIUM",
    focus: "Foundation",
    action: "Review basic vector calculus",
    risk: "Integration logic is shaky (20% accuracy)"
  },
  {
    dayId: -7,
    label: "Day -7",
    prediction: 71,
    confidence: "MEDIUM",
    focus: "Weak spots",
    action: "Drill Electromagnetism formulas",
    risk: "Time management on complex problems"
  },
  {
    dayId: -3,
    label: "Day -3",
    prediction: 78,
    confidence: "HIGH",
    focus: "Revision + rest",
    action: "Focus on Thermodynamics (4.2 more hours)",
    risk: "Your Organic Chemistry precision dropped 15% this week"
  },
  {
    dayId: -1,
    label: "Day -1",
    prediction: 82,
    confidence: "HIGH",
    focus: "Light review only",
    action: "Review saved high-yield flashcards",
    risk: "Burnout risk is elevated. Get sleep."
  }
];

export function PredictiveReadiness() {
  const [activeIndex, setActiveIndex] = useState(2); // Default to Day -3 (current state)
  const activeData = TIMELINE_DATA[activeIndex];

  return (
    <section className="space-y-4">
      <div>
        <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight text-white">
          <BrainCircuit className="h-6 w-6 text-teal-400" /> Predictive Exam Readiness
        </h2>
        <p className="mt-1 flex items-center gap-2 text-muted-foreground">
          <Sparkles className="h-4 w-4 text-amber-400" />
          The Oracle learns from every student who took this exam before you.
        </p>
      </div>

      <PremiumCard className="relative overflow-hidden border-teal-900/40 bg-gradient-to-br from-slate-950 to-slate-900 p-0 shadow-2xl">
        {/* Ambient Glow */}
        <div className="absolute -right-32 -top-32 h-64 w-64 rounded-full bg-teal-500/10 blur-[80px]" />
        
        <div className="p-6">
          <p className="text-sm font-medium text-slate-400">
            Based on your <strong className="text-slate-200">47 hours</strong> of study, <strong className="text-slate-200">12 mock tests</strong>, and <strong className="text-slate-200">203 flashcards</strong>:
          </p>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12">
            
            {/* Core Prediction Ring */}
            <div className="flex flex-col items-center justify-center md:col-span-5 lg:col-span-4">
              <div className="relative flex h-48 w-48 items-center justify-center rounded-full bg-slate-900 shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]">
                <svg className="absolute inset-0 h-full w-full -rotate-90">
                  <circle cx="96" cy="96" r="88" className="fill-none stroke-slate-800" strokeWidth="8" />
                  <motion.circle
                    cx="96"
                    cy="96"
                    r="88"
                    className="fill-none stroke-teal-400"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={2 * Math.PI * 88}
                    initial={{ strokeDashoffset: 2 * Math.PI * 88 }}
                    animate={{ strokeDashoffset: 2 * Math.PI * 88 * (1 - activeData.prediction / 100) }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                  />
                </svg>
                <div className="flex flex-col items-center text-center">
                  <span className="text-sm font-semibold uppercase tracking-wider text-teal-400/80">Predicted</span>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeData.prediction}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="text-6xl font-bold tracking-tighter text-white"
                    >
                      {activeData.prediction}<span className="text-3xl text-slate-400">%</span>
                    </motion.div>
                  </AnimatePresence>
                  <span className="mt-1 rounded-full bg-slate-800/80 px-2 py-0.5 text-xs font-medium text-slate-400">
                    ±4% Margin
                  </span>
                </div>
              </div>
            </div>

            {/* Actionable Metrics */}
            <div className="flex flex-col justify-center space-y-4 md:col-span-7 lg:col-span-8">
              
              {/* Target Focus */}
              <div className="rounded-xl border border-teal-500/20 bg-teal-500/5 p-4 transition-colors hover:bg-teal-500/10">
                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-teal-500/20 p-2 text-teal-400">
                    <Target className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-teal-50">To reach 85%:</h3>
                    <AnimatePresence mode="wait">
                      <motion.p 
                        key={activeData.action}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        className="mt-1 text-sm text-teal-200/80"
                      >
                        {activeData.action}
                      </motion.p>
                    </AnimatePresence>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {/* Risk */}
                <div className="rounded-xl border border-rose-500/20 bg-rose-500/5 p-4 transition-colors hover:bg-rose-500/10">
                  <div className="flex items-center gap-2 text-rose-400">
                    <AlertTriangle className="h-4 w-4" />
                    <h3 className="text-sm font-semibold uppercase tracking-wider">Risk Identified</h3>
                  </div>
                  <AnimatePresence mode="wait">
                    <motion.p 
                      key={activeData.risk}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="mt-2 text-sm text-rose-200/80"
                    >
                      {activeData.risk}
                    </motion.p>
                  </AnimatePresence>
                </div>

                {/* Confidence */}
                <div className="rounded-xl border border-indigo-500/20 bg-indigo-500/5 p-4 transition-colors hover:bg-indigo-500/10">
                  <div className="flex items-center gap-2 text-indigo-400">
                    <ShieldCheck className="h-4 w-4" />
                    <h3 className="text-sm font-semibold uppercase tracking-wider">Oracle Confidence</h3>
                  </div>
                  <AnimatePresence mode="wait">
                    <motion.div 
                      key={activeData.confidence}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="mt-2 flex items-center gap-2"
                    >
                      <span className={cn(
                        "text-lg font-bold",
                        activeData.confidence === "HIGH" ? "text-emerald-400" : "text-amber-400"
                      )}>
                        {activeData.confidence}
                      </span>
                      <span className="text-xs text-indigo-200/60">(You've been consistent)</span>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Timeline Scrubber */}
        <div className="border-t border-slate-800 bg-slate-950/50 p-4 sm:px-6">
          <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
            <Clock className="h-4 w-4" /> Progression Timeline
          </div>
          
          <div className="relative flex w-full items-center justify-between">
            {/* Connecting line */}
            <div className="absolute left-0 top-1/2 h-0.5 w-full -translate-y-1/2 bg-slate-800" />
            <motion.div 
              className="absolute left-0 top-1/2 h-0.5 -translate-y-1/2 bg-teal-500"
              initial={{ width: 0 }}
              animate={{ width: `${(activeIndex / (TIMELINE_DATA.length - 1)) * 100}%` }}
              transition={{ duration: 0.5 }}
            />

            {TIMELINE_DATA.map((node, i) => (
              <button
                key={node.dayId}
                onClick={() => setActiveIndex(i)}
                className="group relative z-10 flex flex-col items-center gap-2 outline-none"
              >
                <div className={cn(
                  "flex h-4 w-4 items-center justify-center rounded-full border-2 transition-all duration-300",
                  activeIndex === i 
                    ? "scale-125 border-teal-400 bg-slate-900 shadow-[0_0_10px_rgba(45,212,191,0.5)]" 
                    : i < activeIndex 
                      ? "border-teal-500 bg-teal-500" 
                      : "border-slate-700 bg-slate-900 group-hover:border-slate-500"
                )} />
                
                <div className="absolute top-6 flex w-24 flex-col items-center">
                  <span className={cn(
                    "text-xs font-bold transition-colors",
                    activeIndex === i ? "text-teal-400" : "text-slate-400 group-hover:text-slate-300"
                  )}>
                    {node.label}
                  </span>
                  <span className={cn(
                    "mt-0.5 text-[10px] font-medium transition-colors",
                    activeIndex === i ? "text-teal-200/80" : "text-slate-500"
                  )}>
                    {node.prediction}% • {node.focus}
                  </span>
                </div>
              </button>
            ))}
          </div>
          
          {/* Spacer to account for absolute positioning of labels */}
          <div className="h-10 w-full" />
        </div>
      </PremiumCard>
    </section>
  );
}
