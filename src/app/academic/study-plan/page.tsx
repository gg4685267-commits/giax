"use client";

import React, { useCallback, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  CalendarDays, ChevronRight, Clock, Flame, Loader2, Sparkles, Target,
  BookMarked, Coffee, Dumbbell, RotateCcw, GraduationCap, Info,
} from "lucide-react";
import { PremiumCard } from "@/components/ui/premium-card";
import { Button } from "@/components/ui/button";
import { subjectCatalog } from "@/lib/academic/data/catalog";
import { generateAdaptivePlanAction } from "@/app/academic/data-actions";
import type { AdaptivePlan, SessionKind } from "@/server/services/adaptive-planner";

const DEFAULT_SELECTED = ["dsa", "os", "dbms", "daa"];

const KIND: Record<SessionKind, { label: string; icon: typeof Clock; tone: string }> = {
  learn: { label: "Learn", icon: BookMarked, tone: "bg-sky-500/15 text-sky-500" },
  drill: { label: "Drill", icon: Dumbbell, tone: "bg-red-500/15 text-red-500" },
  review: { label: "Review", icon: RotateCcw, tone: "bg-emerald-500/15 text-emerald-500" },
  break: { label: "Break", icon: Coffee, tone: "bg-secondary text-muted-foreground" },
};

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
}

export default function StudyPlanPage() {
  const [selected, setSelected] = useState<string[]>(DEFAULT_SELECTED);
  const [days, setDays] = useState(14);
  const [minutes, setMinutes] = useState(120);
  const [plan, setPlan] = useState<AdaptivePlan | null>(null);
  const [loading, setLoading] = useState(false);

  const toggle = (id: string) =>
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const generate = useCallback(async () => {
    if (!selected.length) return;
    setLoading(true);
    try {
      setPlan(await generateAdaptivePlanAction(selected, days, minutes));
    } finally {
      setLoading(false);
    }
  }, [selected, days, minutes]);

  return (
    <div className="animate-in-slide mx-auto h-full max-w-6xl space-y-8 overflow-y-auto p-6">
      <header className="flex flex-col gap-2">
        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
          <Link href="/academic" className="transition-colors hover:text-primary">Academic OS</Link>
          <ChevronRight className="h-4 w-4" />
          <span>Adaptive Study Plan</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-primary/10 p-2.5 text-primary">
            <CalendarDays className="h-7 w-7" />
          </div>
          <div>
            <h1 className="text-4xl font-bold tracking-tight">Adaptive Study Plan</h1>
            <p className="mt-1 text-muted-foreground">
              Scheduled from your measured mastery, forgetting curves, real paper weightage and your sharpest hours.
            </p>
          </div>
        </div>
      </header>

      <PremiumCard className="space-y-6">
        <div className="space-y-3">
          <h2 className="flex items-center gap-2 text-lg font-semibold">
            <BookMarked className="h-5 w-5" /> Subjects to cover
          </h2>
          <div className="flex flex-wrap gap-2">
            {subjectCatalog.map((s) => {
              const on = selected.includes(s.id);
              return (
                <button
                  key={s.id}
                  onClick={() => toggle(s.id)}
                  aria-pressed={on}
                  className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    on
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border/60 text-muted-foreground hover:border-primary/40 hover:text-foreground"
                  }`}
                >
                  {s.shortName}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <label className="space-y-2">
            <div className="flex items-center justify-between text-sm font-medium">
              <span className="flex items-center gap-2"><Flame className="h-4 w-4 text-orange-500" /> Days until exam</span>
              <span className="tabular-nums text-muted-foreground">{days} days</span>
            </div>
            <input type="range" min={1} max={60} value={days} onChange={(e) => setDays(Number(e.target.value))}
              className="w-full accent-primary" aria-label="Days until exam" />
          </label>
          <label className="space-y-2">
            <div className="flex items-center justify-between text-sm font-medium">
              <span className="flex items-center gap-2"><Clock className="h-4 w-4 text-sky-500" /> Study time / day</span>
              <span className="tabular-nums text-muted-foreground">{minutes} min</span>
            </div>
            <input type="range" min={30} max={480} step={15} value={minutes} onChange={(e) => setMinutes(Number(e.target.value))}
              className="w-full accent-primary" aria-label="Study minutes per day" />
          </label>
        </div>

        <div className="flex items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            {selected.length} subject{selected.length === 1 ? "" : "s"} · ~{Math.round((days * minutes) / 60)} study hours available
          </p>
          <Button onClick={generate} disabled={!selected.length || loading} size="lg" className="gap-2">
            {loading ? (<><Loader2 className="h-4 w-4 animate-spin" /> Optimising…</>) : (<><Sparkles className="h-4 w-4" /> Generate Plan</>)}
          </Button>
        </div>
      </PremiumCard>

      {!plan && !loading && (
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border/60 py-16 text-center text-muted-foreground">
          <Target className="h-10 w-10 opacity-40" />
          <p className="font-medium">No path? No problem. I'll build one in 30 seconds.</p>
          <p className="text-sm">Pick subjects and hit “Generate Plan”.</p>
        </div>
      )}

      {plan && (
        <div className="space-y-5">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[
              { label: "Readiness now", value: `${plan.readinessNow}%`, icon: GraduationCap },
              { label: "Projected at exam", value: `${plan.readinessProjected}%`, icon: Target },
              { label: "At risk", value: `${plan.atRiskCount}`, icon: Flame },
              { label: "Syllabus covered", value: `${Math.round(plan.coverage * 100)}%`, icon: BookMarked },
            ].map((s) => (
              <PremiumCard key={s.label} className="flex flex-col items-center gap-1 py-5 text-center">
                <s.icon className="h-5 w-5 text-primary" />
                <div className="text-3xl font-bold tabular-nums">{s.value}</div>
                <div className="text-xs text-muted-foreground">{s.label}</div>
              </PremiumCard>
            ))}
          </div>

          {plan.notes.length > 0 && (
            <PremiumCard className="space-y-2">
              <p className="flex items-center gap-2 text-sm font-semibold"><Info className="h-4 w-4" /> How this plan was built</p>
              <ul className="space-y-1">
                {plan.notes.map((n) => (
                  <li key={n} className="text-sm text-muted-foreground">• {n}</li>
                ))}
              </ul>
            </PremiumCard>
          )}

          <div className="space-y-4">
            {plan.days.map((day, idx) => (
              <motion.div key={day.date} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(idx * 0.04, 0.4) }}>
                <PremiumCard className="space-y-3">
                  <div className="flex items-center justify-between border-b border-border/50 pb-2">
                    <h3 className="flex items-center gap-2 font-bold">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                        {idx + 1}
                      </span>
                      {formatDate(day.date)}
                    </h3>
                    <span className="flex items-center gap-3 text-xs text-muted-foreground">
                      {day.suggestedWindow && (
                        <span className="rounded-full bg-primary/10 px-2.5 py-1 font-medium text-primary">
                          best at {day.suggestedWindow}
                        </span>
                      )}
                      <span className="rounded-full bg-secondary px-3 py-1 font-semibold">{day.totalMinutes} min</span>
                    </span>
                  </div>
                  <ul className="space-y-2">
                    {day.items.map((t, i) => {
                      const k = KIND[t.kind];
                      const Icon = k.icon;
                      return (
                        <li key={`${t.topicId}-${i}`} className="flex items-start justify-between gap-3 rounded-lg bg-background px-3 py-2">
                          <div className="flex flex-1 items-start gap-2.5">
                            <span className={`mt-0.5 flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase ${k.tone}`}>
                              <Icon className="h-3 w-3" /> {k.label}
                            </span>
                            <div>
                              <p className={`font-medium ${t.kind === "break" ? "text-muted-foreground" : ""}`}>{t.title}</p>
                              <p className="text-xs text-muted-foreground">{t.reason}</p>
                            </div>
                          </div>
                          <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{t.minutes}m</span>
                        </li>
                      );
                    })}
                  </ul>
                </PremiumCard>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
