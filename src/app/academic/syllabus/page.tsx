"use client";

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  ChevronRight, ChevronDown, BookOpenCheck, CheckCircle2, Circle,
  Lightbulb, Target, Clock, FlaskConical, FileText, ExternalLink,
} from "lucide-react";
import { PremiumCard } from "@/components/ui/premium-card";
import { RTU_SEM3 } from "@/lib/academic/data/rtu-sem3";
import { getPyqPapers } from "@/lib/academic/data/pyq-papers";
import { getRealPyqs, realPyqUnitFrequency } from "@/lib/academic/data/pyq-real";
import { getKimiPyqs } from "@/lib/academic/data/kimi-pyqs";
import { useAcademicStore, useHydrated } from "@/store/academic-store";

const key = (sid: string, u: number, t: number) => `${sid}-u${u}-t${t}`;

export default function SyllabusPage() {
  const hydrated = useHydrated();
  const checked = useAcademicStore((s) => s.syllabusChecked);
  const toggle = useAcademicStore((s) => s.toggleSyllabus);
  const [openSubject, setOpenSubject] = useState<string | null>(RTU_SEM3[0]?.subjectId ?? null);
  const [openUnit, setOpenUnit] = useState<string | null>(null);

  const totals = useMemo(() => {
    let total = 0, done = 0;
    for (const s of RTU_SEM3)
      for (const u of s.units)
        u.topics.forEach((_, ti) => { total++; if (hydrated && checked[key(s.subjectId, u.n, ti)]) done++; });
    return { total, done, pct: total ? Math.round((done / total) * 100) : 0 };
  }, [checked, hydrated]);

  const subjectProgress = (sid: string) => {
    const subj = RTU_SEM3.find((s) => s.subjectId === sid)!;
    let total = 0, done = 0;
    for (const u of subj.units) u.topics.forEach((_, ti) => { total++; if (hydrated && checked[key(sid, u.n, ti)]) done++; });
    return { total, done, pct: total ? Math.round((done / total) * 100) : 0 };
  };

  return (
    <div className="animate-in-slide mx-auto h-full max-w-5xl space-y-6 overflow-y-auto p-6">
      <header className="flex flex-col gap-2">
        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
          <Link href="/academic" className="transition-colors hover:text-primary">Academic OS</Link>
          <ChevronRight className="h-4 w-4" /> <span>RTU Syllabus (III Sem)</span>
        </div>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-4xl font-bold tracking-tight">RTU <span className="gradient-text">Syllabus Tracker</span></h1>
            <p className="mt-1 text-muted-foreground">B.Tech CSE (AI) · II Year · III Semester — official RTU Kota curriculum (2021-22).</p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold tabular-nums text-primary">{totals.pct}%</div>
            <div className="text-xs text-muted-foreground">{totals.done}/{totals.total} topics done</div>
          </div>
        </div>
      </header>

      <div className="space-y-4">
        {RTU_SEM3.map((subj) => {
          const sp = subjectProgress(subj.subjectId);
          const open = openSubject === subj.subjectId;
          return (
            <PremiumCard key={subj.subjectId} className="overflow-hidden p-0">
              <button
                onClick={() => setOpenSubject(open ? null : subj.subjectId)}
                aria-expanded={open}
                className="flex w-full items-center gap-4 p-5 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <ChevronDown className={`h-5 w-5 shrink-0 transition-transform ${open ? "" : "-rotate-90"}`} />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded bg-primary/10 px-2 py-0.5 font-mono text-xs font-bold text-primary">{subj.code}</span>
                    <h2 className="truncate text-lg font-bold">{subj.name}</h2>
                    {subj.hasLab && <FlaskConical className="h-4 w-4 text-muted-foreground" aria-label="Has lab" />}
                  </div>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {subj.credits} credits · {subj.totalHours}h · {subj.scheme} · {subj.units.length} units
                  </p>
                </div>
                <div className="w-28 shrink-0">
                  <div className="mb-1 flex justify-between text-[11px] font-medium"><span>{sp.pct}%</span></div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                    <div className="h-1.5 rounded-full bg-primary transition-all" style={{ width: `${sp.pct}%` }} />
                  </div>
                </div>
              </button>

              <AnimatePresence initial={false}>
                {open && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                    <div className="space-y-2 border-t border-border/50 p-4">
                      {subj.units.map((u) => {
                        const uKey = `${subj.subjectId}-u${u.n}`;
                        const uOpen = openUnit === uKey;
                        const uDone = u.topics.filter((_, ti) => hydrated && checked[key(subj.subjectId, u.n, ti)]).length;
                        return (
                          <div key={u.n} className="rounded-xl border border-border/50 bg-background/30">
                            <button
                              onClick={() => setOpenUnit(uOpen ? null : uKey)}
                              aria-expanded={uOpen}
                              className="flex w-full items-center gap-3 p-3 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            >
                              <ChevronDown className={`h-4 w-4 shrink-0 transition-transform ${uOpen ? "" : "-rotate-90"}`} />
                              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">{u.n}</span>
                              <span className="flex-1 font-semibold">{u.title}</span>
                              <span className="flex items-center gap-1 text-xs text-muted-foreground"><Clock className="h-3.5 w-3.5" /> {u.hours}h</span>
                              <span className="text-xs tabular-nums text-muted-foreground">{uDone}/{u.topics.length}</span>
                            </button>

                            <AnimatePresence initial={false}>
                              {uOpen && (
                                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                                  <div className="space-y-3 px-3 pb-3">
                                    {/* Official checkable topics */}
                                    <ul className="space-y-1">
                                      {u.topics.map((t, ti) => {
                                        const k = key(subj.subjectId, u.n, ti);
                                        const on = hydrated && !!checked[k];
                                        return (
                                          <li key={ti}>
                                            <button
                                              onClick={() => toggle(k)}
                                              className="flex w-full items-start gap-2 rounded-lg px-2 py-1.5 text-left text-sm transition-colors hover:bg-secondary/50"
                                            >
                                              {on ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" /> : <Circle className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />}
                                              <span className={on ? "text-muted-foreground line-through" : ""}>{t}</span>
                                            </button>
                                          </li>
                                        );
                                      })}
                                    </ul>

                                    {/* Deep-dive knowledge */}
                                    <div className="rounded-lg border border-blue-500/20 bg-blue-500/5 p-3">
                                      <p className="mb-1 flex items-center gap-1.5 text-xs font-bold text-blue-500"><Lightbulb className="h-3.5 w-3.5" /> Deep dive</p>
                                      <ul className="ml-1 list-disc space-y-1 pl-4 text-xs text-muted-foreground marker:text-blue-500">
                                        {u.deepDive.map((d, di) => <li key={di}>{d}</li>)}
                                      </ul>
                                    </div>

                                    {/* Exam tips */}
                                    <div className="rounded-lg border border-orange-500/20 bg-orange-500/5 p-3">
                                      <p className="mb-1 flex items-center gap-1.5 text-xs font-bold text-orange-500"><Target className="h-3.5 w-3.5" /> Exam tips</p>
                                      <ul className="ml-1 list-disc space-y-1 pl-4 text-xs text-muted-foreground marker:text-orange-500">
                                        {u.examTips.map((e, ei) => <li key={ei}>{e}</li>)}
                                      </ul>
                                    </div>

                                    <Link href={`/academic/subject/${subj.subjectId}`} className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline">
                                      <BookOpenCheck className="h-3.5 w-3.5" /> Open full subject
                                    </Link>
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        );
                      })}
                    </div>
                    {getKimiPyqs(subj.subjectId).length > 0 && (
                      <div className="border-t border-border/50 p-4">
                        <p className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-violet-500">
                          <Lightbulb className="h-3.5 w-3.5" /> Kimi Question Bank — {getKimiPyqs(subj.subjectId).length} real RTU questions (2020–2026)
                        </p>
                        <ul className="space-y-1">
                          {getKimiPyqs(subj.subjectId).map((q) => (
                            <li key={q.id} className="flex items-start gap-2 text-xs">
                              <span className="mt-0.5 shrink-0 rounded bg-secondary px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                                Part {q.part} · {q.marks}m
                              </span>
                              <span>{q.question}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {getPyqPapers(subj.subjectId).length > 0 && (
                      <div className="border-t border-border/50 p-4">
                        <p className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                          <FileText className="h-3.5 w-3.5" /> Real RTU Past Papers
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {getPyqPapers(subj.subjectId).map((p) => (
                            <a
                              key={p.url}
                              href={p.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-full border border-border/60 px-3 py-1 text-xs font-medium transition-colors hover:border-primary/40 hover:text-primary"
                            >
                              {p.session} <span className="text-muted-foreground">· {p.code}</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          ))}
                        </div>
                        {getRealPyqs(subj.subjectId).length > 0 ? (
                          <div className="mt-3 space-y-1.5">
                            <p className="text-xs font-bold text-emerald-500">
                              {getRealPyqs(subj.subjectId).length} real questions — OCR-extracted from the papers above
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {Object.entries(realPyqUnitFrequency(subj.subjectId))
                                .sort((a, b) => b[1] - a[1])
                                .map(([u, c]) => (
                                  <span key={u} className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
                                    Unit {u}: {c}× most-tested
                                  </span>
                                ))}
                            </div>
                            <ul className="space-y-1">
                              {getRealPyqs(subj.subjectId).map((q) => (
                                <li key={q.id} className="flex items-start gap-2 text-xs">
                                  <span className="mt-0.5 shrink-0 rounded bg-secondary px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                                    {q.year} · {q.marks}m · U{q.unitNumber}
                                  </span>
                                  <span>{q.question}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ) : (
                          <p className="mt-2 text-[11px] text-muted-foreground">
                            Opens the genuine RTU Online papers (scanned PDFs). Questions not yet transcribed for this subject.
                          </p>
                        )}
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </PremiumCard>
          );
        })}
      </div>
    </div>
  );
}
