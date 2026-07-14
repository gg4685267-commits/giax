"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight, CheckCircle2, AlertCircle, Minus, Plus } from "lucide-react";
import { PremiumCard } from "@/components/ui/premium-card";
import { subjectCatalog } from "@/lib/academic/data/catalog";
import { useAcademicStore, useHydrated } from "@/store/academic-store";

const GOAL = 75;

export default function AttendancePage() {
  const hydrated = useHydrated();
  const attendance = useAcademicStore((s) => s.attendance);
  const setAttendance = useAcademicStore((s) => s.setAttendance);

  const overall = (() => {
    let a = 0, h = 0;
    for (const s of subjectCatalog) {
      const r = attendance[s.id];
      if (r) { a += r.attended; h += r.held; }
    }
    return h ? Math.round((a / h) * 100) : 0;
  })();

  return (
    <div className="animate-in-slide mx-auto h-full max-w-6xl space-y-8 overflow-y-auto p-6">
      <header className="flex flex-col gap-2">
        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
          <Link href="/academic" className="transition-colors hover:text-primary">Academic OS</Link>
          <ChevronRight className="h-4 w-4" /> <span>Attendance</span>
        </div>
        <div className="flex items-end justify-between">
          <div>
            <h1 className="text-4xl font-bold tracking-tight">Attendance Tracker</h1>
            <p className="mt-1 text-muted-foreground">Log every class — stay above the {GOAL}% university minimum.</p>
          </div>
          <div className="text-right">
            <div className={`text-3xl font-bold tabular-nums ${hydrated && overall < GOAL ? "text-red-500" : "text-emerald-500"}`}>
              {hydrated ? overall : 0}%
            </div>
            <div className="text-xs text-muted-foreground">Overall</div>
          </div>
        </div>
      </header>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {subjectCatalog.map((s) => {
          const rec = (hydrated && attendance[s.id]) || { attended: 0, held: 0 };
          const pct = rec.held ? (rec.attended / rec.held) * 100 : 100;
          const atRisk = rec.held > 0 && pct < GOAL;
          const needed = atRisk ? Math.ceil((GOAL * rec.held - 100 * rec.attended) / (100 - GOAL)) : 0;
          const present = () => setAttendance(s.id, rec.attended + 1, rec.held + 1);
          const absent = () => setAttendance(s.id, rec.attended, rec.held + 1);
          const undo = () => rec.held > 0 && setAttendance(s.id, Math.max(0, Math.min(rec.attended, rec.held - 1)), rec.held - 1);
          return (
            <PremiumCard key={s.id} className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold leading-tight">{s.name}</h3>
                  <p className="text-xs text-muted-foreground">{s.code}</p>
                </div>
                <span className={`text-2xl font-bold tabular-nums ${atRisk ? "text-red-500" : "text-foreground"}`}>
                  {pct.toFixed(0)}%
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                <div className={`h-2 rounded-full transition-all ${atRisk ? "bg-red-500" : "bg-emerald-500"}`} style={{ width: `${Math.min(100, pct)}%` }} />
              </div>
              <p className="text-xs text-muted-foreground">{rec.attended} / {rec.held} classes attended</p>
              {rec.held > 0 && (atRisk ? (
                <div className="flex items-center gap-2 rounded bg-red-500/10 p-2 text-xs font-medium text-red-500">
                  <AlertCircle className="h-4 w-4" /> Attend the next {needed} class{needed === 1 ? "" : "es"} to reach {GOAL}%
                </div>
              ) : (
                <div className="flex items-center gap-2 rounded bg-emerald-500/10 p-2 text-xs font-medium text-emerald-500">
                  <CheckCircle2 className="h-4 w-4" /> Safely above your goal
                </div>
              ))}
              <div className="mt-auto flex gap-2 pt-1">
                <button onClick={present} className="flex-1 rounded-lg bg-emerald-600 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 focus-visible:ring-2 focus-visible:ring-ring">Present</button>
                <button onClick={absent} className="flex-1 rounded-lg bg-red-600 py-2 text-sm font-semibold text-white transition-colors hover:bg-red-700 focus-visible:ring-2 focus-visible:ring-ring">Absent</button>
                <button onClick={undo} aria-label="Undo last" className="rounded-lg border border-border px-2 transition-colors hover:bg-secondary"><Minus className="h-4 w-4" /></button>
              </div>
            </PremiumCard>
          );
        })}
      </div>
    </div>
  );
}
