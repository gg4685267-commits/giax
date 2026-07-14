"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  ChevronRight, LayoutGrid, ArrowUpRight, BookOpen, FlaskConical,
  Gauge, ShieldAlert, Layers, GraduationCap,
} from "lucide-react";
import { subjectCatalog } from "@/lib/academic/data/catalog";
import {
  useAcademicStore, useHydrated, masteryOf, selectMasteredCount,
} from "@/store/academic-store";

/** Muted accent per subject (thin border / dot only — no glow). */
const ACCENT: Record<string, string> = {
  "sky-500": "#38bdf8", "red-500": "#f87171", "red-600": "#ef4444",
  "blue-500": "#60a5fa", "blue-600": "#3b82f6", "violet-500": "#a78bfa",
  "amber-500": "#fbbf24", "cyan-500": "#22d3ee", "emerald-500": "#34d399",
  "orange-600": "#fb923c", "indigo-500": "#818cf8", "pink-500": "#f472b6",
  "yellow-500": "#facc15",
};
const accentFor = (t: string) => ACCENT[t.replace("text-", "")] ?? "#818cf8";

const TABS = [
  { id: 3 as const, label: "Third Sem" },
  { id: 4 as const, label: "Fourth Sem" },
  { id: 0 as const, label: "All" },
];

function readinessOf(m: number) {
  if (m >= 80) return { label: "Exam-Ready", tone: "text-emerald-400" };
  if (m >= 60) return { label: "On Track", tone: "text-sky-400" };
  if (m >= 40) return { label: "Developing", tone: "text-amber-400" };
  return { label: "Foundational", tone: "text-zinc-400" };
}
function revisionOf(m: number) {
  if (m < 40) return { label: "High", tone: "text-amber-400" };
  if (m < 70) return { label: "Medium", tone: "text-sky-400" };
  return { label: "Low", tone: "text-emerald-400" };
}
function difficultyOf(s: (typeof subjectCatalog)[number]) {
  return Math.max(1, Math.min(5,
    (s.credits >= 4 ? 3 : 2) + (s.hasLab ? 1 : 0) +
    (s.tags.some((t) => ["numerical-heavy", "placement-critical", "theory"].includes(t)) ? 1 : 0)));
}

export default function KnowledgeConsolePage() {
  const hydrated = useHydrated();
  const progress = useAcademicStore((s) => s.progress);
  const [tab, setTab] = useState<0 | 3 | 4>(3);

  const rows = useMemo(() => {
    return subjectCatalog
      .filter((s) => tab === 0 || s.semester === tab)
      .map((s) => {
        const entries = Object.entries(progress).filter(([k]) => k.startsWith(s.id + "-"));
        const mastery = hydrated && entries.length
          ? Math.round(entries.reduce((a, [, p]) => a + masteryOf(p), 0) / entries.length)
          : 0;
        return { ...s, accent: accentFor(s.color), mastery };
      })
      .sort((a, b) => a.mastery - b.mastery);
  }, [tab, progress, hydrated]);

  const kpis = useMemo(() => {
    const total = rows.length;
    const avg = total ? Math.round(rows.reduce((a, r) => a + r.mastery, 0) / total) : 0;
    const mastered = hydrated ? selectMasteredCount(progress) : 0;
    const needsRevision = rows.filter((r) => r.mastery < 40).length;
    return { total, avg, mastered, needsRevision };
  }, [rows, progress, hydrated]);

  return (
    <div className="animate-in-slide mx-auto h-full max-w-6xl space-y-8 overflow-y-auto p-6">
      {/* header */}
      <header className="flex flex-col gap-2">
        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
          <Link href="/academic" className="transition-colors hover:text-primary">Academic OS</Link>
          <ChevronRight className="h-4 w-4" /> <span>Subject Console</span>
        </div>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-primary/10 p-2.5 text-primary"><LayoutGrid className="h-7 w-7" /></div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Subject Console</h1>
              <p className="mt-0.5 text-sm text-muted-foreground">Your RTU B.Tech CSE curriculum — mastery, readiness and revision at a glance.</p>
            </div>
          </div>
          {/* semester segmented control */}
          <div className="inline-flex rounded-lg border border-border/60 bg-secondary/40 p-0.5 text-sm">
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                aria-pressed={tab === t.id}
                className={`rounded-md px-3.5 py-1.5 font-medium transition-colors ${
                  tab === t.id ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* KPI row */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "Subjects", value: kpis.total, icon: BookOpen },
          { label: "Avg mastery", value: `${kpis.avg}%`, icon: Gauge },
          { label: "Topics mastered", value: kpis.mastered, icon: GraduationCap },
          { label: "Need revision", value: kpis.needsRevision, icon: ShieldAlert },
        ].map((k) => (
          <div key={k.label} className="rounded-xl border border-border/60 bg-card/40 p-4">
            <div className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              <k.icon className="h-3.5 w-3.5" /> {k.label}
            </div>
            <div className="mt-1.5 text-2xl font-bold tabular-nums">{k.value}</div>
          </div>
        ))}
      </div>

      {/* enterprise subject grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {rows.map((s, i) => {
          const r = readinessOf(s.mastery);
          const rev = revisionOf(s.mastery);
          const diff = difficultyOf(s);
          return (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(i * 0.03, 0.3) }}
            >
              <Link href={`/academic/subject/${s.id}`}>
                <div
                  className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-border/60 bg-card/50 p-4 transition-all hover:-translate-y-0.5 hover:border-border hover:bg-card/70"
                  style={{ borderLeft: `2px solid ${s.accent}` }}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="truncate font-semibold leading-tight">{s.name}</h3>
                      <p className="mt-0.5 text-xs text-muted-foreground">{s.code} · {s.credits} cr · Sem {s.semester}</p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                  </div>

                  {/* mastery bar */}
                  <div className="mt-3">
                    <div className="flex justify-between text-[11px] text-muted-foreground">
                      <span>Mastery</span><span className="tabular-nums">{s.mastery}%</span>
                    </div>
                    <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                      <div className="h-1.5 rounded-full" style={{ width: `${s.mastery}%`, background: s.accent }} />
                    </div>
                  </div>

                  {/* metrics */}
                  <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                    <div className="rounded-lg bg-secondary/40 py-1.5">
                      <div className="text-[9px] uppercase tracking-wider text-muted-foreground">Readiness</div>
                      <div className={`text-[11px] font-semibold ${r.tone}`}>{r.label}</div>
                    </div>
                    <div className="rounded-lg bg-secondary/40 py-1.5">
                      <div className="text-[9px] uppercase tracking-wider text-muted-foreground">Revision</div>
                      <div className={`text-[11px] font-semibold ${rev.tone}`}>{rev.label}</div>
                    </div>
                    <div className="rounded-lg bg-secondary/40 py-1.5">
                      <div className="text-[9px] uppercase tracking-wider text-muted-foreground">Difficulty</div>
                      <div className="text-[11px] font-semibold">{diff}/5</div>
                    </div>
                  </div>

                  {/* footer */}
                  <div className="mt-3 flex items-center gap-3 border-t border-border/40 pt-2.5 text-[11px] text-muted-foreground">
                    <span className="flex items-center gap-1"><Layers className="h-3.5 w-3.5" /> {s.topicCount} topics</span>
                    <span className="flex items-center gap-1"><BookOpen className="h-3.5 w-3.5" /> {s.unitCount} units</span>
                    {s.hasLab && <span className="flex items-center gap-1"><FlaskConical className="h-3.5 w-3.5" /> Lab</span>}
                  </div>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
