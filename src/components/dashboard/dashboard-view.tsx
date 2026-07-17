"use client";

import { useCallback, useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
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
import { subjectCatalog } from "@/lib/academic/data/catalog";
import {
  useAcademicStore,
  useHydrated,
  masteryOf,
  selectMasteredCount,
} from "@/store/academic-store";

import Globe from "@/components/dashboard/globe";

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
  { label: "Readiness AI", href: "/academic/intelligence", icon: BrainCircuit },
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

  const studyHours = metrics.studyMinutes / 60;
  const nextMilestone = streak >= 30 ? 60 : streak >= 14 ? 30 : streak >= 7 ? 14 : 7;
  const ringPct = Math.min(100, Math.round((streak / nextMilestone) * 100));

  const tiles: { label: string; icon: typeof Clock; node: React.ReactNode; sub: string }[] = [
    { label: "Topics mastered", icon: Layers, node: <AnimatedCounter value={masteredCount} />, sub: `of ${TOTAL_TOPICS}` },
    {
      label: "Study time",
      icon: Clock,
      node: metrics.hasStudyData ? <AnimatedCounter value={studyHours} decimals={1} suffix=" h" /> : "—",
      sub: "last 14 days",
    },
    {
      label: "Answer accuracy",
      icon: Target,
      node: metrics.accuracy !== null ? <AnimatedCounter value={metrics.accuracy} decimals={0} suffix="%" /> : "—",
      sub: `${metrics.answers} answered`,
    },
    { label: "Current streak", icon: Flame, node: <AnimatedCounter value={streak} />, sub: streak === 1 ? "day" : "days" },
    {
      label: "Active days",
      icon: CalendarCheck,
      node: <AnimatedCounter value={metrics.activeDays} />,
      sub: "of 14",
    },
    {
      label: "Concepts tracked",
      icon: BrainCircuit,
      node: <AnimatedCounter value={metrics.conceptsTracked} />,
      sub: "in your model",
    },
  ];

  return (
    <div
      onMouseMove={onMove}
      className="dash-scope min-h-full w-full overflow-x-hidden overflow-y-auto"
    >
      <div className="dash-stars" aria-hidden />
      <div className="dash-spotlight" aria-hidden />

      <div className="relative z-[1] mx-auto max-w-[1400px] space-y-8 px-6 py-8 md:px-10">
        {/* ── HERO ── */}
        <section className="relative grid grid-cols-1 items-center gap-6 lg:grid-cols-[1fr_auto]">
          <div className="max-w-xl">
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--dash-border)] bg-white/[0.03] px-3 py-1 text-xs font-medium text-[var(--dash-muted)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--dash-violet)]" />
              Academic Intelligence Operating System
            </p>
            <h1 className="text-[40px] font-semibold leading-[1.05] tracking-tight text-white md:text-[56px]">
              Welcome back,{" "}
              <span
                style={{
                  background: "linear-gradient(100deg,#a78bfa,#7c5cff 55%,#ff9b3d)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                }}
              >
                {name}
              </span>
            </h1>
            <p className="mt-3 text-[15px] leading-relaxed text-[var(--dash-muted)]">
              One workspace for your syllabus, your practice, and an honest read on how ready you actually are.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/academic/study-plan"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--dash-violet)] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgba(124,92,255,0.8)] transition-all hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dash-violet)] active:scale-[0.99]"
              >
                <Sparkles className="h-4 w-4" /> Build a study plan
              </Link>
              <Link
                href="/academic/mock-tests"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--dash-border)] bg-white/[0.03] px-5 py-3 text-sm font-semibold text-white transition-all hover:border-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dash-violet)] active:scale-[0.99]"
              >
                <Crosshair className="h-4 w-4" /> Take a mock test
              </Link>
            </div>
          </div>

          {/* globe + warm bloom */}
          <div className="relative hidden h-[320px] w-[320px] shrink-0 lg:block xl:h-[380px] xl:w-[380px]">
            <div className="dash-bloom absolute inset-0" style={{ transform: "translate(12%, 14%) scale(1.15)" }} aria-hidden />
            <div className="absolute inset-0">
              <Globe />
            </div>
          </div>
        </section>

        {/* ── LIVE METRICS ── */}
        <section className="dash-card p-2">
          <div className="grid grid-cols-2 divide-x divide-y divide-[var(--dash-border)] sm:grid-cols-3 lg:grid-cols-6 lg:divide-y-0">
            {tiles.map((t) => (
              <div key={t.label} className="p-5">
                <div className="mb-2 flex items-center gap-1.5 text-[var(--dash-muted)]">
                  <t.icon className="h-3.5 w-3.5" aria-hidden />
                  <span className="text-[11px] font-medium">{t.label}</span>
                </div>
                <p className="text-2xl font-bold text-white">{t.node}</p>
                <p className="mt-0.5 text-[11px] text-[var(--dash-muted)]">{t.sub}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── FOCUS + INSIGHTS + STREAK ── */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Today's Focus */}
          <div className="dash-card dash-lift lg:col-span-2">
            <div className="p-6">
              <div className="mb-4 flex items-center gap-2">
                <Target className="h-5 w-5 text-[var(--dash-violet)]" />
                <h2 className="text-lg font-semibold text-white">Today&rsquo;s focus</h2>
              </div>
              <div className="space-y-2.5">
                {tasks.map((task, i) => (
                  <Link
                    key={i}
                    href={task.href}
                    className="group flex items-center gap-3 rounded-xl border border-[var(--dash-border)] bg-white/[0.02] p-3.5 transition-all hover:border-[var(--dash-violet)]/40 hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dash-violet)]"
                  >
                    <span className="h-5 w-5 shrink-0 rounded-full border-2 border-[var(--dash-violet)]/50" />
                    <span className="flex-1 text-sm font-medium text-white">{task.label}</span>
                    <ArrowRight className="h-4 w-4 text-[var(--dash-muted)] opacity-0 transition-opacity group-hover:opacity-100" />
                  </Link>
                ))}
              </div>

              {/* AI insight, real weakest subject */}
              <div className="mt-5 rounded-xl border border-[var(--dash-border)] bg-[var(--dash-violet-soft)] p-4">
                <p className="flex items-start gap-2 text-sm leading-relaxed text-[#d9d4ec]">
                  <BrainCircuit className="mt-0.5 h-4 w-4 shrink-0 text-[var(--dash-violet)]" />
                  {weakest ? (
                    <span>
                      Your weakest subject right now is <strong className="text-white">{weakest.name}</strong> at{" "}
                      {weakest.avgMastery}% mastery. A focused mock test would move it fastest.
                    </span>
                  ) : (
                    <span>Take your first mock test to unlock weak-topic detection — this stays blank until there&rsquo;s real data.</span>
                  )}
                </p>
              </div>
            </div>
          </div>

          {/* Streak ring */}
          <div className="dash-card dash-lift">
            <div className="flex flex-col items-center p-6 text-center">
              <h2 className="mb-4 self-start text-lg font-semibold text-white">Streak</h2>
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
                      <stop offset="0%" stopColor="#7c5cff" />
                      <stop offset="100%" stopColor="#ff9b3d" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 grid place-items-center">
                  <Flame className={`h-6 w-6 ${streak > 0 ? "text-[var(--dash-amber)]" : "text-white/25"} ${streak > 0 ? "dash-breathe" : ""}`} />
                  <span className="mt-1 text-3xl font-bold tabular-nums text-white">{streak}</span>
                </div>
              </div>
              <p className="mt-3 text-sm text-[var(--dash-muted)]">
                {streak > 0 ? `${nextMilestone - streak} day${nextMilestone - streak === 1 ? "" : "s"} to your next milestone` : "Take a mock test to start a streak"}
              </p>
              <div className="mt-4 w-full rounded-xl border border-[var(--dash-border)] bg-white/[0.02] p-3">
                <div className="mb-1.5 flex justify-between text-xs">
                  <span className="text-[var(--dash-muted)]">Syllabus mastered</span>
                  <span className="font-bold tabular-nums text-white">{syllabusPct}%</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/8">
                  <motion.div
                    className="h-1.5 rounded-full"
                    style={{ background: "linear-gradient(90deg,#7c5cff,#ff9b3d)" }}
                    initial={{ width: 0 }}
                    animate={{ width: `${syllabusPct}%` }}
                    transition={{ type: "spring", stiffness: 90, damping: 20 }}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── QUICK ACCESS ── */}
        <section>
          <h2 className="mb-4 text-lg font-semibold text-white">Quick access</h2>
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
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--dash-violet-soft)] text-[var(--dash-violet)]">
                    <q.icon className="h-5 w-5" />
                  </span>
                  <span className="text-xs font-medium text-white">{q.label}</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

        {!metrics.signedIn && (
          <p className="pb-2 text-center text-xs text-[var(--dash-muted)]">
            Study-time and accuracy update once you&rsquo;re signed in — nothing here is simulated.
          </p>
        )}
      </div>

      {/* Readiness AI — a real link to the intelligence page, not a chatbot (no AI
          keys are configured, so a chat would be fake). */}
      <Link
        href="/academic/intelligence"
        aria-label="Open Readiness AI"
        className="group fixed bottom-6 right-6 z-20 flex items-center gap-2 rounded-full border border-[var(--dash-border)] bg-[var(--dash-violet)] px-4 py-3 text-sm font-semibold text-white shadow-[0_12px_40px_-8px_rgba(124,92,255,0.7)] transition-all hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 active:scale-95"
      >
        <span className="grid h-5 w-5 place-items-center dash-breathe">
          <BrainCircuit className="h-5 w-5" />
        </span>
        <span className="hidden sm:inline">Readiness AI</span>
      </Link>
    </div>
  );
}
