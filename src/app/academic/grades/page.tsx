"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronRight, GraduationCap, Plus, Trash2, Award } from "lucide-react";
import { PremiumCard } from "@/components/ui/premium-card";
import { subjectCatalog } from "@/lib/academic/data/catalog";
import { useAcademicStore, useHydrated } from "@/store/academic-store";

const BANDS = [
  { grade: "O", point: 10, min: 90, tone: "text-emerald-500" },
  { grade: "A+", point: 9, min: 80, tone: "text-green-500" },
  { grade: "A", point: 8, min: 70, tone: "text-sky-500" },
  { grade: "B+", point: 7, min: 60, tone: "text-blue-500" },
  { grade: "B", point: 6, min: 50, tone: "text-amber-500" },
  { grade: "C", point: 5, min: 45, tone: "text-orange-500" },
  { grade: "P", point: 4, min: 40, tone: "text-orange-600" },
  { grade: "F", point: 0, min: 0, tone: "text-red-500" },
];
const bandFor = (pct: number) => BANDS.find((b) => pct >= b.min) ?? BANDS[BANDS.length - 1];
const rid = () => (typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `m-${Date.now()}-${Math.random()}`);

export default function GradesPage() {
  const hydrated = useHydrated();
  const marks = useAcademicStore((s) => s.marks);
  const upsertMark = useAcademicStore((s) => s.upsertMark);
  const removeMark = useAcademicStore((s) => s.removeMark);
  const [pastCgpa, setPastCgpa] = useState<string>("");

  const perSubject = useMemo(() => {
    return subjectCatalog.map((s) => {
      const list = hydrated ? marks.filter((m) => m.subjectId === s.id) : [];
      const scored = list.reduce((a, m) => a + m.scored, 0);
      const max = list.reduce((a, m) => a + m.max, 0);
      const pct = max ? (scored / max) * 100 : null;
      return { ...s, list, pct, band: pct != null ? bandFor(pct) : null };
    });
  }, [marks, hydrated]);

  const graded = perSubject.filter((s) => s.pct != null);
  const sgpa = useMemo(() => {
    const totCred = graded.reduce((a, s) => a + s.credits, 0);
    if (!totCred) return 0;
    return graded.reduce((a, s) => a + (s.band!.point * s.credits), 0) / totCred;
  }, [graded]);

  const cgpa = useMemo(() => {
    const past = parseFloat(pastCgpa);
    if (!graded.length) return Number.isFinite(past) ? past : 0;
    if (!Number.isFinite(past)) return sgpa;
    return (sgpa + past) / 2;
  }, [sgpa, pastCgpa, graded.length]);

  return (
    <div className="animate-in-slide mx-auto h-full max-w-6xl space-y-8 overflow-y-auto p-6">
      <header className="flex flex-col gap-2">
        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
          <Link href="/academic" className="transition-colors hover:text-primary">Academic OS</Link>
          <ChevronRight className="h-4 w-4" /> <span>Grades & GPA</span>
        </div>
        <h1 className="text-4xl font-bold tracking-tight">Grades &amp; <span className="gradient-text">GPA Estimator</span></h1>
        <p className="text-muted-foreground">Enter your marks — SGPA and CGPA compute live on the RTU 10-point scale.</p>
      </header>

      <div className="grid gap-5 sm:grid-cols-3">
        <PremiumCard gradient className="flex flex-col items-center py-6 text-center">
          <Award className="mb-1 h-6 w-6 text-primary" />
          <div className="text-4xl font-bold tabular-nums">{sgpa.toFixed(2)}</div>
          <div className="text-xs text-muted-foreground">Current SGPA ({graded.length} subject{graded.length === 1 ? "" : "s"})</div>
        </PremiumCard>
        <PremiumCard className="flex flex-col items-center py-6 text-center">
          <div className="text-4xl font-bold tabular-nums">{cgpa.toFixed(2)}</div>
          <div className="text-xs text-muted-foreground">Projected CGPA</div>
        </PremiumCard>
        <PremiumCard className="flex flex-col justify-center gap-2">
          <label className="text-sm font-medium">Previous CGPA (optional)</label>
          <input value={pastCgpa} onChange={(e) => setPastCgpa(e.target.value)} inputMode="decimal" placeholder="e.g. 8.4"
            className="rounded-lg border border-input bg-transparent px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring" />
        </PremiumCard>
      </div>

      <div className="space-y-4">
        {perSubject.map((s) => (
          <PremiumCard key={s.id} className="space-y-3">
            <div className="flex items-center justify-between border-b border-border/50 pb-2">
              <div>
                <h3 className="font-bold">{s.name}</h3>
                <p className="text-xs text-muted-foreground">{s.code} · {s.credits} credits</p>
              </div>
              {s.pct != null && (
                <div className="text-right">
                  <span className={`text-xl font-bold ${s.band!.tone}`}>{s.band!.grade}</span>
                  <span className="ml-2 text-sm tabular-nums text-muted-foreground">{s.pct.toFixed(1)}%</span>
                </div>
              )}
            </div>
            {s.list.map((m) => (
              <div key={m.id} className="flex items-center gap-3 text-sm">
                <span className="flex-1 font-medium">{m.label}</span>
                <span className="tabular-nums text-muted-foreground">{m.scored} / {m.max}</span>
                <button onClick={() => removeMark(m.id)} aria-label="Delete" className="text-muted-foreground hover:text-red-500"><Trash2 className="h-4 w-4" /></button>
              </div>
            ))}
            <MarkAdder onAdd={(label, scored, max) => upsertMark({ id: rid(), subjectId: s.id, label, scored, max })} />
          </PremiumCard>
        ))}
      </div>
    </div>
  );
}

function MarkAdder({ onAdd }: { onAdd: (label: string, scored: number, max: number) => void }) {
  const [label, setLabel] = useState("");
  const [scored, setScored] = useState("");
  const [max, setMax] = useState("");
  const valid = label.trim() && Number(scored) >= 0 && Number(max) > 0 && Number(scored) <= Number(max);
  return (
    <div className="flex flex-wrap items-center gap-2 pt-1">
      <input value={label} onChange={(e) => setLabel(e.target.value)} placeholder="Assessment (e.g. Mid-Term 1)"
        className="min-w-40 flex-1 rounded-lg border border-input bg-transparent px-3 py-1.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring" />
      <input value={scored} onChange={(e) => setScored(e.target.value)} inputMode="numeric" placeholder="Scored"
        className="w-20 rounded-lg border border-input bg-transparent px-3 py-1.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring" />
      <span className="text-muted-foreground">/</span>
      <input value={max} onChange={(e) => setMax(e.target.value)} inputMode="numeric" placeholder="Max"
        className="w-20 rounded-lg border border-input bg-transparent px-3 py-1.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring" />
      <button disabled={!valid} onClick={() => { onAdd(label.trim(), Number(scored), Number(max)); setLabel(""); setScored(""); setMax(""); }}
        className="inline-flex items-center gap-1 rounded-lg bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground disabled:opacity-40">
        <Plus className="h-4 w-4" /> Add
      </button>
    </div>
  );
}
