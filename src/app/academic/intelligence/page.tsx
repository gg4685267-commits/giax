"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronRight, BrainCircuit, Cpu, Gauge, Sparkles, TrendingUp, Clock } from "lucide-react";
import { PremiumCard } from "@/components/ui/premium-card";
import { subjectCatalog } from "@/lib/academic/data/catalog";
import {
  useAcademicStore,
  useHydrated,
  masteryOf,
  selectMasteredCount,
  selectWeakTopics,
} from "@/store/academic-store";
import { predictReadiness, MODEL_INFO, type ReadinessFeatures } from "@/lib/academic/predictor";
import { KnowledgeConstellation } from "@/components/academic/knowledge-constellation";

const TOTAL_TOPICS = subjectCatalog.reduce((a, s) => a + s.topicCount, 0);

const BAND_TONE: Record<string, string> = {
  "Exam Ready": "text-emerald-500",
  "On Track": "text-sky-500",
  "Needs Work": "text-amber-500",
  "At Risk": "text-red-500",
};

export default function IntelligencePage() {
  const hydrated = useHydrated();
  const progress = useAcademicStore((s) => s.progress);
  const streak = useAcademicStore((s) => s.streak.current);
  const [days, setDays] = useState(21);
  const [dailyH, setDailyH] = useState(3);

  const masteryById = useMemo(() => {
    const map: Record<string, number> = {};
    for (const s of subjectCatalog) {
      const entries = Object.entries(progress).filter(([k]) => k.startsWith(s.id + "-"));
      map[s.id] = entries.length
        ? Math.round(entries.reduce((a, [, p]) => a + masteryOf(p), 0) / entries.length)
        : 0;
    }
    return map;
  }, [progress]);

  const features: ReadinessFeatures = useMemo(() => {
    const entries = Object.values(progress);
    const attempted = entries.filter((p) => p.quizAccuracy.length > 0);
    const allAcc = attempted.flatMap((p) => p.quizAccuracy);
    const weak = selectWeakTopics(progress, 9999).length;
    return {
      mastery: hydrated ? selectMasteredCount(progress) / TOTAL_TOPICS : 0,
      quiz_accuracy: allAcc.length ? allAcc.reduce((a, b) => a + b, 0) / allAcc.length : 0,
      coverage: hydrated ? attempted.length / TOTAL_TOPICS : 0,
      streak: hydrated ? streak : 0,
      days_to_exam: days,
      weak_ratio: attempted.length ? weak / attempted.length : 0,
      revisions: hydrated ? entries.reduce((a, p) => a + p.repetitions, 0) : 0,
      planned_hours: days * dailyH,
    };
  }, [progress, streak, days, dailyH, hydrated]);

  const result = useMemo(() => predictReadiness(features), [features]);
  const maxImpact = Math.max(...result.contributions.map((c) => Math.abs(c.impact)), 0.001);

  return (
    <div className="animate-in-slide mx-auto h-full max-w-6xl space-y-8 overflow-y-auto p-6">
      <header className="flex flex-col gap-2">
        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
          <Link href="/academic" className="transition-colors hover:text-primary">Academic OS</Link>
          <ChevronRight className="h-4 w-4" />
          <span>Exam-Readiness Intelligence</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-primary/10 p-2.5 text-primary">
            <BrainCircuit className="h-7 w-7" />
          </div>
          <div>
            <h1 className="text-4xl font-bold tracking-tight">
              Exam-Readiness <span className="gradient-text">Intelligence</span>
            </h1>
            <p className="mt-1 flex items-center gap-2 text-muted-foreground">
              <Cpu className="h-4 w-4" /> A machine-learning model runs on your real study data — in your browser.
            </p>
          </div>
        </div>
      </header>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Readiness gauge */}
        <PremiumCard gradient className="flex flex-col items-center gap-4 py-8 text-center">
          <span className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <Gauge className="h-4 w-4" /> Predicted Exam Readiness
          </span>
          <div className="relative flex h-44 w-44 items-center justify-center">
            <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
              <circle cx="60" cy="60" r="52" fill="none" stroke="currentColor" strokeWidth="10" className="text-secondary" />
              <motion.circle
                cx="60" cy="60" r="52" fill="none" stroke="url(#giax-grad)" strokeWidth="10"
                strokeLinecap="round" strokeDasharray={2 * Math.PI * 52}
                initial={{ strokeDashoffset: 2 * Math.PI * 52 }}
                animate={{ strokeDashoffset: 2 * Math.PI * 52 * (1 - result.score / 100) }}
                transition={{ type: "spring", stiffness: 60, damping: 18 }}
              />
              <defs>
                <linearGradient id="giax-grad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#6366f1" />
                  <stop offset="50%" stopColor="#8b5cf6" />
                  <stop offset="100%" stopColor="#22d3ee" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="text-5xl font-bold tabular-nums">{result.score}</span>
              <span className={`text-sm font-semibold ${BAND_TONE[result.band]}`}>{result.band}</span>
            </div>
          </div>
          <div className="grid w-full grid-cols-2 gap-3 pt-2">
            <div className="rounded-xl bg-background/40 p-3">
              <div className="text-2xl font-bold tabular-nums text-emerald-500">
                {Math.round(result.passProbability * 100)}%
              </div>
              <div className="text-xs text-muted-foreground">Pass probability</div>
            </div>
            <div className="rounded-xl bg-background/40 p-3">
              <div className="text-2xl font-bold tabular-nums">{masteryById && Object.values(masteryById).length}</div>
              <div className="text-xs text-muted-foreground">Subjects tracked</div>
            </div>
          </div>
        </PremiumCard>

        {/* Feature contributions */}
        <PremiumCard className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-semibold">What drives your score</h2>
          </div>
          <div className="space-y-3">
            {result.contributions.map((c) => {
              const pos = c.impact >= 0;
              const w = (Math.abs(c.impact) / maxImpact) * 100;
              return (
                <div key={c.feature} className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">{c.label}</span>
                    <span className="tabular-nums text-muted-foreground">
                      {(c.importance * 100).toFixed(0)}% weight
                    </span>
                  </div>
                  <div className="flex h-2 items-center">
                    <div className="flex h-2 w-1/2 justify-end">
                      {!pos && <div className="h-2 rounded-l-full bg-red-500/80" style={{ width: `${w}%` }} />}
                    </div>
                    <div className="h-4 w-px bg-border" />
                    <div className="flex h-2 w-1/2">
                      {pos && <div className="h-2 rounded-r-full bg-emerald-500/80" style={{ width: `${w}%` }} />}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <p className="mt-auto text-xs text-muted-foreground">
            Green = raising your predicted score · red = dragging it down, for the current plan.
          </p>
        </PremiumCard>
      </div>

      {/* Plan controls */}
      <PremiumCard className="grid gap-6 sm:grid-cols-2">
        <label className="space-y-2">
          <div className="flex items-center justify-between text-sm font-medium">
            <span className="flex items-center gap-2"><Clock className="h-4 w-4 text-sky-500" /> Days until exam</span>
            <span className="tabular-nums text-muted-foreground">{days} days</span>
          </div>
          <input type="range" min={1} max={45} value={days} onChange={(e) => setDays(+e.target.value)}
            className="w-full accent-primary" aria-label="Days until exam" />
        </label>
        <label className="space-y-2">
          <div className="flex items-center justify-between text-sm font-medium">
            <span className="flex items-center gap-2"><Sparkles className="h-4 w-4 text-violet-500" /> Study hours / day</span>
            <span className="tabular-nums text-muted-foreground">{dailyH} h</span>
          </div>
          <input type="range" min={1} max={10} value={dailyH} onChange={(e) => setDailyH(+e.target.value)}
            className="w-full accent-primary" aria-label="Study hours per day" />
        </label>
      </PremiumCard>

      {/* 3D constellation */}
      <div className="space-y-3">
        <h2 className="flex items-center gap-2 text-2xl font-semibold">
          <Sparkles className="h-6 w-6" /> Your Knowledge Constellation
        </h2>
        <PremiumCard className="p-2">
          {hydrated && <KnowledgeConstellation masteryById={masteryById} />}
        </PremiumCard>
      </div>

      {/* Model provenance */}
      <PremiumCard className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
        <span className="flex items-center gap-2 font-semibold"><Cpu className="h-4 w-4" /> Model v{MODEL_INFO.version}</span>
        {Object.entries(MODEL_INFO.metrics).map(([k, v]) => (
          <span key={k} className="text-muted-foreground">
            <span className="font-mono">{k}</span>: <span className="font-semibold text-foreground">{String(v)}</span>
          </span>
        ))}
        <span className="ml-auto text-xs text-muted-foreground">
          Trained with scikit-learn (Ridge + Gradient Boosting + Random Forest), inferred in-browser.
        </span>
      </PremiumCard>
    </div>
  );
}
