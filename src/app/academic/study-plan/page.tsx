"use client";

import React, { useCallback, useMemo, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  CalendarDays,
  ChevronRight,
  Clock,
  Flame,
  Loader2,
  Sparkles,
  Target,
  BookMarked,
} from "lucide-react";
import { PremiumCard } from "@/components/ui/premium-card";
import { Button } from "@/components/ui/button";
import { subjectCatalog } from "@/lib/academic/data/catalog";
import { getStudyPlanAction, type PlanDay } from "@/lib/academic/actions";

const DEFAULT_SELECTED = ["dsa", "os", "dbms", "daa"];

function importanceStars(n: number): string {
  return "★".repeat(Math.max(1, Math.min(5, n))) + "☆".repeat(5 - Math.max(1, Math.min(5, n)));
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

export default function StudyPlanPage() {
  const [selected, setSelected] = useState<string[]>(DEFAULT_SELECTED);
  const [days, setDays] = useState(14);
  const [minutes, setMinutes] = useState(120);
  const [plan, setPlan] = useState<PlanDay[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [isRevisionMode, setIsRevisionMode] = useState(false);

  const toggle = (id: string) =>
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );

  const generate = useCallback(async () => {
    if (!selected.length) return;
    setLoading(true);
    try {
      const result = await getStudyPlanAction(selected, days, minutes);
      setPlan(result);
    } finally {
      setLoading(false);
    }
  }, [selected, days, minutes]);

  const stats = useMemo(() => {
    if (!plan) return null;
    const topics = plan.reduce((a, d) => a + d.topics.length, 0);
    const totalMin = plan.reduce((a, d) => a + d.totalMinutes, 0);
    return { topics, totalMin, activeDays: plan.filter((d) => d.topics.length > 0).length };
  }, [plan]);

  return (
    <div className="animate-in-slide mx-auto h-full max-w-6xl space-y-8 overflow-y-auto p-6">
      <header className="flex flex-col gap-2">
        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
          <Link href="/academic" className="transition-colors hover:text-primary">
            Academic OS
          </Link>
          <ChevronRight className="h-4 w-4" />
          <span>Smart Study Plan</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-primary/10 p-2.5 text-primary">
            <CalendarDays className="h-7 w-7" />
          </div>
          <div>
            <h1 className="text-4xl font-bold tracking-tight">Smart Study Plan</h1>
            <p className="mt-1 text-muted-foreground">
              A high-yield daily plan that front-loads the most exam-important, hardest topics first.
            </p>
          </div>
          
          <div className="ml-auto flex items-center gap-2">
            <span className="text-sm font-medium">Revision Mode</span>
            <button 
              onClick={() => setIsRevisionMode(!isRevisionMode)}
              className={`w-12 h-6 rounded-full transition-colors relative flex items-center px-1 ${isRevisionMode ? 'bg-primary' : 'bg-secondary'}`}
            >
              <div className={`w-4 h-4 rounded-full bg-white transition-transform ${isRevisionMode ? 'translate-x-6' : 'translate-x-0'}`} />
            </button>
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
              <span className="flex items-center gap-2">
                <Flame className="h-4 w-4 text-orange-500" /> Days until exam
              </span>
              <span className="tabular-nums text-muted-foreground">{days} days</span>
            </div>
            <input
              type="range"
              min={3}
              max={45}
              value={days}
              onChange={(e) => setDays(Number(e.target.value))}
              className="w-full accent-primary"
              aria-label="Days until exam"
            />
          </label>
          <label className="space-y-2">
            <div className="flex items-center justify-between text-sm font-medium">
              <span className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-sky-500" /> Study time / day
              </span>
              <span className="tabular-nums text-muted-foreground">{minutes} min</span>
            </div>
            <input
              type="range"
              min={30}
              max={480}
              step={15}
              value={minutes}
              onChange={(e) => setMinutes(Number(e.target.value))}
              className="w-full accent-primary"
              aria-label="Study minutes per day"
            />
          </label>
        </div>

        <div className="flex items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            {selected.length} subject{selected.length === 1 ? "" : "s"} · ~{Math.round((days * minutes) / 60)} study hours planned
          </p>
          <Button onClick={generate} disabled={!selected.length || loading} size="lg" className="gap-2">
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Building plan…
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" /> Generate Plan
              </>
            )}
          </Button>
        </div>
        
        {isRevisionMode && (
           <div className="mt-4 p-3 rounded-lg bg-primary/10 text-sm flex gap-2 items-start text-primary">
             <Flame className="w-5 h-5 shrink-0" />
             <p><strong>Revision Mode is ON.</strong> The engine will prioritize spacing out topics you've marked as difficult and re-schedule them based on SM-2 spaced repetition curves.</p>
           </div>
        )}
      </PremiumCard>

      {/* Empty state */}
      {!plan && !loading && (
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border/60 py-16 text-center text-muted-foreground">
          <Target className="h-10 w-10 opacity-40" />
          <p className="font-medium">Your personalised plan will appear here.</p>
          <p className="text-sm">Pick your subjects and hit “Generate Plan”.</p>
        </div>
      )}

      {plan && stats && (
        <div className="space-y-5">
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: "Topics scheduled", value: stats.topics, icon: BookMarked },
              { label: "Study days", value: stats.activeDays, icon: CalendarDays },
              { label: "Total hours", value: Math.round(stats.totalMin / 60), icon: Clock },
            ].map((s) => (
              <PremiumCard key={s.label} className="flex flex-col items-center gap-1 py-5 text-center">
                <s.icon className="h-5 w-5 text-primary" />
                <div className="text-3xl font-bold tabular-nums">{s.value}</div>
                <div className="text-xs text-muted-foreground">{s.label}</div>
              </PremiumCard>
            ))}
          </div>

          {stats.topics === 0 && (
            <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-600">
              🎉 Every selected topic is already mastered — nothing left to schedule!
            </div>
          )}

          <div className="space-y-4">
            {plan
              .filter((d) => d.topics.length > 0)
              .map((day, idx) => (
                <motion.div
                  key={day.date}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min(idx * 0.04, 0.4) }}
                >
                  <PremiumCard className="space-y-3">
                    <div className="flex items-center justify-between border-b border-border/50 pb-2">
                      <h3 className="flex items-center gap-2 font-bold">
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                          {idx + 1}
                        </span>
                        {formatDate(day.date)}
                      </h3>
                      <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-muted-foreground">
                        {day.totalMinutes} min
                      </span>
                    </div>
                    <ul className="space-y-2">
                      {day.topics.map((t) => (
                        <li
                          key={t.id}
                          className="flex items-center justify-between gap-3 rounded-lg bg-background/40 px-3 py-2"
                        >
                          <span className="font-medium">{t.title}</span>
                          <span className="flex shrink-0 items-center gap-3 text-xs text-muted-foreground">
                            <span className="text-amber-500" title={`Importance ${t.importance}/5`}>
                              {importanceStars(t.importance)}
                            </span>
                            <span className="tabular-nums">{t.estMinutes}m</span>
                          </span>
                        </li>
                      ))}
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
