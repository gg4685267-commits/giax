"use client";

import React, { useMemo } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  BookOpen,
  Target,
  Flame,
  BrainCircuit,
  Trophy,
  Sparkles,
  ArrowRight,
  GraduationCap,
} from "lucide-react";
import { PremiumCard } from "@/components/ui/premium-card";
import { subjectCatalog } from "@/lib/academic/data/catalog";
import {
  useAcademicStore,
  useHydrated,
  masteryOf,
  selectMasteredCount,
} from "@/store/academic-store";

const TOTAL_TOPICS = subjectCatalog.reduce((a, s) => a + s.topicCount, 0);

function milestoneFor(streak: number, xp: number): { icon: string; title: string; note: string } {
  if (streak >= 30) return { icon: "🏆", title: "Legendary Focus", note: `${streak}-day streak — unstoppable!` };
  if (streak >= 14) return { icon: "👑", title: "Consistency King", note: `${streak}-day study streak!` };
  if (streak >= 7) return { icon: "🔥", title: "On Fire", note: `${streak} days in a row — keep going!` };
  if (streak >= 3) return { icon: "⚡", title: "Building Momentum", note: `${streak}-day streak forming.` };
  if (xp > 0) return { icon: "🌱", title: "Getting Started", note: `${xp} XP earned so far.` };
  return { icon: "✨", title: "Fresh Start", note: "Take a mock test to begin your streak." };
}

export default function AcademicDashboard() {
  const hydrated = useHydrated();
  const progress = useAcademicStore((s) => s.progress);
  const streakRaw = useAcademicStore((s) => s.streak.current);
  const xpRaw = useAcademicStore((s) => s.xp);
  const name = useAcademicStore((s) => s.studentName);

  // Gate persisted values behind hydration to avoid SSR mismatch.
  const streak = hydrated ? streakRaw : 0;
  const xp = hydrated ? xpRaw : 0;

  const perSubject = useMemo(() => {
    return subjectCatalog.map((s) => {
      const entries = Object.entries(progress).filter(([k]) => k.startsWith(s.id + "-"));
      const mastered = entries.filter(
        ([, p]) => p.status === "MASTERED" || masteryOf(p) >= 80,
      ).length;
      const pct = Math.round(Math.min(100, (mastered / Math.max(1, s.topicCount)) * 100));
      const avgMastery = entries.length
        ? Math.round(entries.reduce((a, [, p]) => a + masteryOf(p), 0) / entries.length)
        : 0;
      return { ...s, pct: hydrated ? pct : 0, attempted: hydrated ? entries.length : 0, avgMastery };
    });
  }, [progress, hydrated]);

  const syllabusPct = hydrated
    ? Math.round((selectMasteredCount(progress) / TOTAL_TOPICS) * 100)
    : 0;

  const weakest = useMemo(() => {
    const attempted = perSubject.filter((s) => s.attempted > 0);
    if (!attempted.length) return null;
    return attempted.reduce((min, s) => (s.avgMastery < min.avgMastery ? s : min));
  }, [perSubject]);

  const topSubjects = useMemo(
    () => [...perSubject].sort((a, b) => a.pct - b.pct).slice(0, 6),
    [perSubject],
  );

  const milestone = milestoneFor(streak, xp);

  // Dynamic, state-derived "today's plan".
  const tasks = useMemo(() => {
    const t: { label: string; href: string }[] = [];
    if (weakest) t.push({ label: `Practice a mock test in ${weakest.name}`, href: "/academic/mock-tests" });
    const lowest = topSubjects[0];
    if (lowest) t.push({ label: `Study ${lowest.name} — ${lowest.pct}% complete`, href: `/academic/subject/${lowest.id}` });
    t.push({ label: "Generate a fresh study plan", href: "/academic/study-plan" });
    if (t.length < 3) t.push({ label: "Explore Data Structures", href: "/academic/subject/dsa" });
    return t.slice(0, 3);
  }, [weakest, topSubjects]);

  return (
    <div className="animate-in-slide mx-auto h-full max-w-6xl space-y-8 overflow-y-auto p-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <p className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <GraduationCap className="h-4 w-4" /> Academic Operating System
          </p>
          <h1 className="text-4xl font-bold tracking-tight">
            Welcome back, <span className="gradient-text">{name}</span>
          </h1>
          <p className="mt-1 text-muted-foreground">
            Your personal learning workspace — master concepts and ace every exam.
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-full border border-orange-500/20 bg-orange-500/10 px-4 py-2 text-orange-600">
          <Flame className={`h-5 w-5 ${streak > 0 ? "fill-current" : ""}`} />
          <span className="font-bold tabular-nums">{streak} Day Streak</span>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Today's Plan */}
        <PremiumCard gradient className="flex flex-col gap-4 md:col-span-2">
          <div className="flex items-center gap-2">
            <Target className="h-6 w-6 text-primary" />
            <h2 className="text-xl font-semibold">Today&apos;s Focus</h2>
          </div>
          <div className="mt-2 space-y-3">
            {tasks.map((task, i) => (
              <Link
                key={i}
                href={task.href}
                className="group flex items-center gap-3 rounded-lg border border-border/50 bg-background/50 p-3 transition-colors hover:border-primary/40 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                <div className="h-5 w-5 flex-shrink-0 rounded-full border-2 border-primary/50" />
                <span className="flex-1 font-medium">{task.label}</span>
                <ArrowRight className="h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
              </Link>
            ))}
          </div>
          <Link
            href="/academic/study-plan"
            className="mt-4 inline-flex w-full items-center justify-center gap-2 self-start rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:w-auto"
          >
            <Sparkles className="h-4 w-4" /> Build Smart Study Plan
          </Link>
        </PremiumCard>

        {/* Insights + Milestone */}
        <div className="flex flex-col gap-6">
          <PremiumCard className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <BrainCircuit className="h-6 w-6 text-blue-500" />
              <h2 className="text-xl font-semibold">AI Insights</h2>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {weakest ? (
                <>
                  Your weakest subject right now is <strong>{weakest.name}</strong> ({weakest.avgMastery}% mastery).
                  A focused mock test could raise your retention fast.
                </>
              ) : (
                <>Take your first mock test to unlock personalised insights and weak-topic detection.</>
              )}
            </p>
            <div className="mt-auto space-y-2 pt-4">
              <div className="flex justify-between text-sm">
                <span>Syllabus Mastered</span>
                <span className="font-bold tabular-nums">{syllabusPct}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                <motion.div
                  className="h-2 rounded-full bg-blue-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${syllabusPct}%` }}
                  transition={{ type: "spring", stiffness: 90, damping: 20 }}
                />
              </div>
            </div>
          </PremiumCard>

          <PremiumCard className="flex flex-col gap-4 border-purple-500/20 bg-purple-500/5">
            <div className="flex items-center gap-2">
              <Trophy className="h-6 w-6 text-purple-500" />
              <h2 className="text-xl font-semibold">Latest Milestone</h2>
            </div>
            <div className="p-4 text-center">
              <div className="mb-2 inline-flex h-16 w-16 items-center justify-center rounded-full bg-purple-500/20 text-3xl">
                {milestone.icon}
              </div>
              <h3 className="text-lg font-bold text-purple-400">{milestone.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{milestone.note}</p>
            </div>
          </PremiumCard>
        </div>
      </div>

      {/* Subjects */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <BookOpen className="h-6 w-6" />
          <h2 className="text-2xl font-semibold">Continue Learning</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {topSubjects.map((sub, idx) => (
            <motion.div
              key={sub.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(idx * 0.05, 0.3) }}
            >
              <Link href={`/academic/subject/${sub.id}`}>
                <PremiumCard className="group flex h-full cursor-pointer flex-col transition-colors hover:border-primary/50">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold transition-colors group-hover:text-primary">
                      {sub.name}
                    </h3>
                    <span className={`text-xs font-bold uppercase ${sub.color}`}>{sub.shortName}</span>
                  </div>
                  <p className="mb-4 mt-2 text-sm text-muted-foreground">
                    {sub.attempted > 0 ? "In progress" : "Not started yet"} · {sub.code}
                  </p>

                  <div className="mt-auto space-y-2">
                    <div className="flex justify-between text-xs font-medium">
                      <span>Progress</span>
                      <span className="tabular-nums">{sub.pct}%</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                      <div
                        className="h-1.5 rounded-full bg-primary transition-all"
                        style={{ width: `${sub.pct}%` }}
                      />
                    </div>
                  </div>
                </PremiumCard>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
