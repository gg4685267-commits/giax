"use client";

import { useMemo } from "react";
import Link from "next/link";
import {
  Flame,
  Target,
  BrainCircuit,
  ArrowRight,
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
import { subjectCatalog } from "@/lib/academic/data/catalog";
import {
  useAcademicStore,
  useHydrated,
  masteryOf,
  selectMasteredCount,
} from "@/store/academic-store";

/**
 * Clean, professional dashboard.
 *
 * Deliberately restrained: it uses the app's semantic theme tokens (background,
 * card, border, muted-foreground, primary) so it follows the system light/dark
 * setting and shares ONE accent with the rest of the app — no forced-dark scope,
 * no hologram, no gradient text, no glow, no decorative motion. Hierarchy comes
 * from type and whitespace, not effects.
 *
 * Every number is real. Study time, accuracy, active days and concepts are
 * measured on the server (analytics-intel); mastery and streak come from the
 * client store after hydration. A fresh account shows 0 / "—" everywhere.
 */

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

const num = (n: number) => n.toLocaleString();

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

  const studyHours = metrics.studyMinutes / 60;

  const tiles: { label: string; icon: typeof Clock; value: string; sub: string }[] = [
    { label: "Topics mastered", icon: Layers, value: num(masteredCount), sub: `of ${TOTAL_TOPICS}` },
    {
      label: "Study time",
      icon: Clock,
      value: metrics.hasStudyData ? `${studyHours.toFixed(1)} h` : "—",
      sub: "last 14 days",
    },
    {
      label: "Answer accuracy",
      icon: Target,
      value: metrics.accuracy !== null ? `${Math.round(metrics.accuracy)}%` : "—",
      sub: `${metrics.answers} answered`,
    },
    { label: "Current streak", icon: Flame, value: num(streak), sub: streak === 1 ? "day" : "days" },
    { label: "Active days", icon: CalendarCheck, value: num(metrics.activeDays), sub: "of 14" },
    { label: "Concepts tracked", icon: BrainCircuit, value: num(metrics.conceptsTracked), sub: "in your model" },
  ];

  const primaryBtn =
    "inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";
  const secondaryBtn =
    "inline-flex items-center gap-2 rounded-lg border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

  return (
    <div className="mx-auto w-full max-w-6xl space-y-8 p-6 md:p-8">
      {/* Header */}
      <header>
        <p className="text-sm font-medium text-muted-foreground">Dashboard</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
          Welcome back, {name}
        </h1>
        <p className="mt-1.5 max-w-xl text-sm text-muted-foreground">
          One workspace for your syllabus, your practice, and an honest read on how ready you actually are.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/academic/study-plan" className={primaryBtn}>
            Build a study plan
          </Link>
          <Link href="/academic/mock-tests" className={secondaryBtn}>
            Take a mock test
          </Link>
        </div>
      </header>

      {/* Metrics */}
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {tiles.map((t) => (
          <div key={t.label} className="rounded-xl border border-border bg-card p-4">
            <div className="mb-2 flex items-center gap-1.5 text-muted-foreground">
              <t.icon className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="text-[11px] font-medium">{t.label}</span>
            </div>
            <p className="text-2xl font-semibold tabular-nums text-foreground">{t.value}</p>
            <p className="mt-0.5 text-[11px] text-muted-foreground">{t.sub}</p>
          </div>
        ))}
      </section>

      {/* Focus + streak */}
      <section className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-xl border border-border bg-card p-5 lg:col-span-2">
          <h2 className="text-sm font-semibold text-foreground">Today&rsquo;s focus</h2>
          <ul className="mt-3 space-y-2">
            {tasks.map((task, i) => (
              <li key={i}>
                <Link
                  href={task.href}
                  className="group flex items-center gap-3 rounded-lg border border-border bg-background p-3 transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="h-4 w-4 shrink-0 rounded-full border-2 border-muted-foreground/40" />
                  <span className="flex-1 text-sm text-foreground">{task.label}</span>
                  <ArrowRight className="h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 rounded-lg border border-border bg-muted/40 p-3">
            <p className="text-sm text-muted-foreground">
              {weakest ? (
                <>
                  Your weakest subject right now is{" "}
                  <span className="font-medium text-foreground">{weakest.name}</span> at {weakest.avgMastery}%
                  mastery. A focused mock test would move it fastest.
                </>
              ) : (
                <>Take your first mock test to unlock weak-topic detection — this stays blank until there&rsquo;s real data.</>
              )}
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <h2 className="text-sm font-semibold text-foreground">Streak</h2>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-4xl font-semibold tabular-nums text-foreground">{streak}</span>
            <span className="text-sm text-muted-foreground">{streak === 1 ? "day" : "days"}</span>
            {streak > 0 && <Flame className="h-5 w-5 text-primary" aria-hidden="true" />}
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            {streak > 0 ? "Keep it going — take a mock test today." : "Take a mock test to start a streak."}
          </p>

          <div className="mt-5">
            <div className="mb-1.5 flex justify-between text-xs">
              <span className="text-muted-foreground">Syllabus mastered</span>
              <span className="font-medium tabular-nums text-foreground">{syllabusPct}%</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
              <div className="h-full rounded-full bg-primary" style={{ width: `${syllabusPct}%` }} />
            </div>
          </div>
        </div>
      </section>

      {/* Quick access */}
      <section>
        <h2 className="mb-3 text-sm font-semibold text-foreground">Quick access</h2>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
          {QUICK.map((q) => (
            <Link
              key={q.href}
              href={q.href}
              className="flex items-center gap-3 rounded-lg border border-border bg-card p-3.5 transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <q.icon className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
              <span className="text-sm font-medium text-foreground">{q.label}</span>
            </Link>
          ))}
        </div>
      </section>

      {!metrics.signedIn && (
        <p className="text-center text-xs text-muted-foreground">
          Study-time and accuracy update once you&rsquo;re signed in — nothing here is simulated.
        </p>
      )}
    </div>
  );
}
