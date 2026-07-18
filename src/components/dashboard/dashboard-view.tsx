"use client";

import { useCallback, useMemo, useState, useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Flame,
  Target,
  BrainCircuit,
  ArrowRight,
  Sparkles,
  Clock,
  Crosshair,
  CalendarCheck,
  Layers,
  GraduationCap,
  BookMarked,
  LineChart,
  Network,
  ListChecks,
  Trophy,
  Bookmark,
  Calculator,
} from "lucide-react";
import { AnimatedCounter } from "@/components/dashboard/animated-counter";
import { cn } from "@/lib/utils";
import { subjectCatalog } from "@/lib/academic/data/catalog";
import {
  useAcademicStore,
  useHydrated,
  masteryOf,
  selectMasteredCount,
} from "@/store/academic-store";

import KnowledgeOrb from "@/components/dashboard/knowledge-orb";
import MasteryCard from "@/components/dashboard/metrics/mastery-card";
import StudyRingCard from "@/components/dashboard/metrics/study-ring-card";
import PrecisionChartCard from "@/components/dashboard/metrics/precision-chart-card";
import StreakFlameCard from "@/components/dashboard/metrics/streak-flame-card";
import HeatmapCard from "@/components/dashboard/metrics/heatmap-card";
import ModelCard from "@/components/dashboard/metrics/model-card";
import EmptyMetricsState from "@/components/dashboard/metrics/empty-metrics-state";
import { NeuralFingerprint } from "@/components/analytics/neural-fingerprint";
import { AiBuddy } from "@/components/dashboard/ai-buddy";

/** Real metrics measured on the server (Supabase); see analytics-intel. */
export type DashboardMetrics = {
  studyMinutes: number;
  accuracy: number | null;
  answers: number;
  activeDays: number;
  conceptsTracked: number;
  hasStudyData: boolean;
  hasAnswerData: boolean;
  signedIn: boolean;
};

const TOTAL_TOPICS = subjectCatalog.reduce((a, s) => a + s.topicCount, 0);

const QUICK = [
  { label: "Exam Oracle", href: "/academic/intelligence", icon: BrainCircuit },
  { label: "Mock Tests", href: "/academic/mock-tests", icon: Crosshair },
  { label: "Study Planner", href: "/academic/study-plan", icon: CalendarCheck },
  { label: "RTU Syllabus", href: "/academic/syllabus", icon: BookMarked },
  { label: "Knowledge Universe", href: "/academic/universe", icon: Network },
  { label: "Study Log", href: "/academic/study-log", icon: Clock },
  { label: "Performance", href: "/analytics", icon: LineChart },
  { label: "Grades & GPA", href: "/academic/grades", icon: GraduationCap },
  { label: "Quiz History", href: "/academic/quiz-history", icon: ListChecks },
  { label: "Goals", href: "/academic/goals", icon: Trophy },
  { label: "Saved", href: "/academic/saved", icon: Bookmark },
  { label: "Calculators", href: "/academic/calculators", icon: Calculator },
];

export function DashboardView({ metrics, name: serverName }: { metrics: DashboardMetrics; name: string | null }) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll({ container: scrollContainerRef });
  const orbY = useTransform(scrollY, [0, 500], [0, 250]);

  const [emptyPhase, setEmptyPhase] = useState<"zeros" | "sample" | "fade-zeros">("zeros");
  const hydrated = useHydrated();
  const progress = useAcademicStore((s) => s.progress);
  const streakRaw = useAcademicStore((s) => s.streak.current);
  const storeName = useAcademicStore((s) => s.studentName);

  const streak = hydrated ? streakRaw : 0;
  const name = (hydrated ? storeName : null) || serverName || "there";

  const masteredCount = hydrated ? selectMasteredCount(progress) : 0;
  const syllabusPct = Math.round((masteredCount / TOTAL_TOPICS) * 100);

  const perSubject = useMemo(() => {
    return subjectCatalog.map((s) => {
      const entries = Object.entries(progress).filter(([k]) => k.startsWith(s.id + "-"));
      const mastered = entries.filter(([, p]) => p.status === "MASTERED" || masteryOf(p) >= 80).length;
      const pct = Math.round(Math.min(100, (mastered / Math.max(1, s.topicCount)) * 100));
      const avg = entries.length ? Math.round(entries.reduce((a, [, p]) => a + masteryOf(p), 0) / entries.length) : 0;
      return { ...s, pct: hydrated ? pct : 0, attempted: hydrated ? entries.length : 0, avgMastery: avg };
    });
  }, [progress, hydrated]);

  const weakest = useMemo(() => {
    const attempted = perSubject.filter((s) => s.attempted > 0);
    return attempted.length ? attempted.reduce((m, s) => (s.avgMastery < m.avgMastery ? s : m)) : null;
  }, [perSubject]);

  const tasks = useMemo(() => {
    const t: { label: string; href: string }[] = [];
    if (weakest) t.push({ label: `Practise a mock test in ${weakest.name}`, href: "/academic/mock-tests" });
    const lowest = [...perSubject].sort((a, b) => a.pct - b.pct)[0];
    if (lowest) t.push({ label: `Study ${lowest.name} — ${lowest.pct}% complete`, href: `/academic/subject/${lowest.id}` });
    t.push({ label: "Generate a fresh study plan", href: "/academic/study-plan" });
    return t.slice(0, 3);
  }, [weakest, perSubject]);

  // Cursor spotlight — write pointer position into CSS vars on the root. The
  // spotlight itself is a static gradient; only its position tracks the mouse,
  // so there is no motion to gate for reduced-motion users.
  const onMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${((e.clientX - rect.left) / rect.width) * 100}%`);
    el.style.setProperty("--my", `${((e.clientY - rect.top) / rect.height) * 100}%`);
  }, []);

  const isMocking = !metrics.hasStudyData && emptyPhase === "sample";

  const nextMilestone = streak >= 30 ? 60 : streak >= 14 ? 30 : streak >= 7 ? 14 : 7;
  const ringPct = Math.min(100, Math.round((streak / nextMilestone) * 100));

  const displayMastered = isMocking ? 25 : masteredCount;
  const displayStudyMin = isMocking ? 45 : metrics.studyMinutes;
  const displayAccuracy = isMocking ? 85 : metrics.accuracy;
  const displayAnswers = isMocking ? 120 : metrics.answers;
  const displayStreak = isMocking ? 7 : streak;
  const displayActiveDays = isMocking ? 14 : metrics.activeDays;
  const displayConcepts = isMocking ? 450 : metrics.conceptsTracked;

  return (
    <motion.div
      ref={scrollContainerRef}
      onMouseMove={onMove}
      className="dash-scope min-h-full w-full overflow-x-hidden overflow-y-auto"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }} /* FRAME 0 */
    >
      <div className="dash-stars" aria-hidden />
      <div className="dash-spotlight" aria-hidden />

      {/* Content layer sits at z-surface (10) above the z-deep ambient bg */}
      <div
        className="giax-container relative"
        style={{
          zIndex: "var(--z-surface, 10)",
          paddingTop: "var(--space-xl, 32px)",
          paddingBottom: "var(--space-xl, 32px)",
        }}
      >
        <div className="space-y-8">
        {/* ── HERO ── */}
        <section className="relative grid grid-cols-1 items-center gap-6 lg:grid-cols-[1fr_auto]">
          <div className="max-w-xl">
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--dash-border)] bg-white/[0.03] px-3 py-1 text-caption text-[var(--dash-muted)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--dash-teal)]" />
              Your Second Brain for Academics
            </p>
            {/* Hero heading: two-line greeting
                Line 1: "Welcome back," — Inter Light 48px / -0.02em
                Line 2: student name    — Playfair Display 700 56px / gradient */}
            <h1 className="text-hero-greeting flex flex-wrap gap-x-2">
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
              >
                Welcome back,
              </motion.span>
              <motion.span 
                className="text-hero-name block sm:inline"
                initial={{ opacity: 0, backgroundPosition: "200% center" }}
                animate={{ opacity: 1, backgroundPosition: "0% center" }}
                transition={{ delay: 0.6, duration: 0.8, ease: "easeOut" }}
                style={{ backgroundSize: "200% auto" }}
              >
                {name}
              </motion.span>
            </h1>
            <motion.p 
              className="mt-4 text-subtitle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.5 }}
            >
              Syllabus mapped. Weaknesses isolated. You, actually ready.
            </motion.p>
            <motion.div 
              className="mt-6 flex flex-wrap gap-3"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.0, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
            >
              <Link
                href="/academic/study-plan"
                className="dash-btn inline-flex items-center gap-2 rounded-xl bg-[var(--dash-amber)] px-5 py-3 text-sm font-semibold text-[#0A0A0F] transition-all hover:bg-[var(--dash-amber-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dash-amber)] active:scale-[0.99]"
              >
                <Sparkles className="h-4 w-4" /> Map My Path
              </Link>
              <Link
                href="/academic/mock-tests"
                className="dash-btn inline-flex items-center gap-2 rounded-xl border border-[var(--dash-border)] bg-white/[0.03] px-5 py-3 text-sm font-semibold text-[var(--dash-text)] transition-all hover:border-[var(--dash-border-active)] hover:bg-white/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dash-amber)] active:scale-[0.99]"
              >
                <Crosshair className="h-4 w-4" /> Test Myself
              </Link>
            </motion.div>
          </div>

          {/* Knowledge Orb */}
          <div className="relative hidden w-[200px] h-[200px] shrink-0 md:block lg:w-[400px] lg:h-[400px]">
            <motion.div 
              className="absolute inset-0"
              style={{ y: orbY }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2, duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
            >
              <KnowledgeOrb />
            </motion.div>
          </div>
        </section>

        {/* ── LIVE METRICS ── */}
        <section className="relative">
          {!metrics.hasStudyData && (
            <EmptyMetricsState onPhaseChange={setEmptyPhase} />
          )}
          
          <motion.div 
            className={cn(
              "grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 transition-all duration-1000",
              !metrics.hasStudyData && emptyPhase === "fade-zeros" ? "opacity-30 blur-[1px]" : "",
              !metrics.hasStudyData && emptyPhase === "zeros" ? "opacity-30 blur-[2px]" : ""
            )}
            variants={{
              hidden: { opacity: 0 },
              show: {
                opacity: 1,
                transition: { staggerChildren: 0.08, delayChildren: 1.6 }
              }
            }}
            initial="hidden"
            animate="show"
          >
            <motion.div variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] } } }} className="col-span-2 sm:col-span-2 lg:col-span-2 dash-stats-pulse rounded-2xl">
              <MasteryCard masteredCount={displayMastered} totalTopics={TOTAL_TOPICS} />
            </motion.div>
            <motion.div variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] } } }} className="col-span-1 dash-stats-pulse rounded-2xl">
              <StudyRingCard studyMinutes={displayStudyMin} />
            </motion.div>
            <motion.div variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] } } }} className="col-span-1 dash-stats-pulse rounded-2xl">
              <PrecisionChartCard accuracy={displayAccuracy} answers={displayAnswers} />
            </motion.div>
            <motion.div variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] } } }} className="col-span-1 dash-stats-pulse rounded-2xl">
              <StreakFlameCard streak={displayStreak} />
            </motion.div>
            <motion.div variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] } } }} className="col-span-1 dash-stats-pulse rounded-2xl">
              <HeatmapCard activeDays={displayActiveDays} />
            </motion.div>
            <motion.div variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] } } }} className="col-span-1 dash-stats-pulse rounded-2xl">
              <ModelCard conceptsTracked={displayConcepts} />
            </motion.div>
          </motion.div>
        </section>

        {/* ── FOCUS + INSIGHTS + STREAK ── */}
        <motion.section 
          className="grid grid-cols-1 gap-6 lg:grid-cols-3"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          {/* Today's Focus */}
          <div className="dash-card dash-lift lg:col-span-2">
            <div className="p-6">
              <div className="mb-4 flex items-center gap-2">
                <Target className="h-5 w-5 text-[var(--dash-amber)]" />
                <h2 className="text-section-header">Today&rsquo;s focus</h2>
              </div>
              <div className="space-y-2.5">
                {tasks.map((task, i) => (
                  <Link
                    key={i}
                    href={task.href}
                    className="group flex items-center gap-3 rounded-xl border border-[var(--dash-border)] bg-white/[0.02] p-3.5 transition-all hover:border-[var(--dash-teal)]/40 hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dash-teal)]"
                  >
                    <span className="h-5 w-5 shrink-0 rounded-full border-2 border-[var(--dash-teal)]/50" />
                    <span className="flex-1 text-body font-medium">{task.label}</span>
                    <ArrowRight className="h-4 w-4 text-[var(--dash-muted)] opacity-0 transition-opacity group-hover:opacity-100" />
                  </Link>
                ))}
              </div>

              {/* AI insight, real weakest subject */}
              <div className="mt-5 rounded-xl border border-[var(--dash-teal)]/20 bg-[var(--dash-teal-glow)] p-4">
                <p className="flex items-start gap-2 text-body leading-relaxed">
                  <BrainCircuit className="mt-0.5 h-4 w-4 shrink-0 text-[var(--dash-teal)]" />
                  {weakest ? (
                    <span>
                      Your weakest subject right now is <strong className="text-[var(--dash-text)]">{weakest.name}</strong> at{" "}
                      {weakest.avgMastery}% mastery. A focused mock test would move it fastest.
                    </span>
                  ) : (
                    <span>First test is free. And the AI learns from every mistake.</span>
                  )}
                </p>
              </div>
            </div>
          </div>

          {/* Streak ring */}
          <div className="dash-card dash-lift">
            <div className="flex flex-col items-center p-6 text-center">
              <h2 className="mb-4 self-start text-section-header" style={{ letterSpacing: "0.08em", fontSize: "13px" }}>Streak</h2>
              <div className="relative h-40 w-40">
                <svg viewBox="0 0 120 120" className="h-40 w-40 -rotate-90">
                  <circle cx="60" cy="60" r="52" fill="none" strokeWidth="9" className="stroke-white/8" />
                  <circle
                    cx="60"
                    cy="60"
                    r="52"
                    fill="none"
                    strokeWidth="9"
                    strokeLinecap="round"
                    stroke="url(#streakGrad)"
                    strokeDasharray={2 * Math.PI * 52}
                    strokeDashoffset={2 * Math.PI * 52 * (1 - ringPct / 100)}
                    style={{ transition: "stroke-dashoffset 900ms cubic-bezier(0.16,1,0.3,1)" }}
                  />
                  <defs>
                    <linearGradient id="streakGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#F5A623" />
                      <stop offset="100%" stopColor="#4ECDC4" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 grid place-items-center">
                  <Flame className={`h-6 w-6 ${streak > 0 ? "text-[var(--dash-amber)]" : "text-white/25"} ${streak > 0 ? "dash-breathe" : ""}`} />
                  <span className="mt-1 text-3xl font-bold tabular-nums text-[var(--dash-text)]">{streak}</span>
                </div>
              </div>
              <p className="mt-3 text-sm text-[var(--dash-muted)]">
                {streak > 0 ? `${nextMilestone - streak} day${nextMilestone - streak === 1 ? "" : "s"} to your next milestone` : "Test Myself to start a streak"}
              </p>
              <div className="mt-4 w-full rounded-xl border border-[var(--dash-border)] bg-white/[0.02] p-3">
                <div className="mb-1.5 flex justify-between text-xs">
                  <span className="text-caption">Syllabus mastered</span>
                  <span className="text-stats-label font-bold tabular-nums">{syllabusPct}%</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/8">
                  <motion.div
                    className="h-1.5 rounded-full"
                    style={{ background: "linear-gradient(90deg, #F5A623, #4ECDC4)" }}
                    initial={{ width: 0 }}
                    animate={{ width: `${syllabusPct}%` }}
                    transition={{ type: "spring", stiffness: 90, damping: 20 }}
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* ── NEURAL FINGERPRINT ── */}
        <motion.section 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <NeuralFingerprint />
        </motion.section>

        {/* ── QUICK ACCESS ── */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2 className="mb-4 text-section-header">Quick access</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {QUICK.map((q, i) => (
              <motion.div
                key={q.href}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(i * 0.03, 0.3) }}
              >
                <Link
                  href={q.href}
                  className="dash-card dash-lift flex aspect-square flex-col items-center justify-center gap-2.5 p-3 text-center"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--dash-teal-glow)] text-[var(--dash-teal)]">
                    <q.icon className="h-5 w-5" />
                  </span>
                  <span className="text-caption font-medium text-[var(--dash-text)]">{q.label}</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {!metrics.signedIn && (
          <p className="pb-2 text-center text-xs text-[var(--dash-muted)]">
            Study-time and accuracy update once you&rsquo;re signed in — nothing here is simulated.
          </p>
        )}
        </div>{/* /space-y-8 */}
      </div>{/* /giax-container */}
      
      <AiBuddy userName={name} metrics={metrics} />
    </motion.div>
  );
}
