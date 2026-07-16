"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Plus, Trash2, Target } from "lucide-react";
import { subjectCatalog } from "@/lib/academic/data/catalog";
import { upsertResultAction, deleteResultAction, solveTargetAction } from "@/app/academic/records-actions";
import { PremiumCard } from "@/components/ui/premium-card";
import type { ResultRow } from "@/server/services/gpa-intel";
import type { TargetPlan } from "@/server/services/gpa-intel";

export function GpaManager({ rows, semester = 3 }: { rows: ResultRow[]; semester?: number }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  const [subjectId, setSubjectId] = useState(
    subjectCatalog.find((s) => s.semester === semester)?.id ?? "dsa",
  );
  const [internal, setInternal] = useState<string>("");
  const [external, setExternal] = useState<string>("");
  const [msg, setMsg] = useState<string | null>(null);

  const [target, setTarget] = useState(8.5);
  const [plan, setPlan] = useState<TargetPlan | null>(null);

  function save() {
    const meta = subjectCatalog.find((s) => s.id === subjectId);
    startTransition(async () => {
      const res = await upsertResultAction({
        semester,
        subjectId,
        credits: meta?.credits ?? 3,
        internalMarks: internal === "" ? null : Number(internal),
        internalMax: 20,
        externalMarks: external === "" ? null : Number(external),
        externalMax: 80,
      });
      setMsg(res.ok ? "Saved ✓" : res.error ?? "Failed");
      if (res.ok) {
        setInternal("");
        setExternal("");
        router.refresh();
      }
    });
  }

  function remove(id: string) {
    startTransition(async () => {
      await deleteResultAction(id);
      router.refresh();
    });
  }

  function solve() {
    startTransition(async () => setPlan(await solveTargetAction(semester, target)));
  }

  return (
    <div className="space-y-6">
      <PremiumCard className="space-y-4">
        <h2 className="text-lg font-semibold">Add / update a subject</h2>
        <div className="grid gap-3 sm:grid-cols-[1fr_120px_120px_auto]">
          <select
            value={subjectId}
            onChange={(e) => setSubjectId(e.target.value)}
            className="rounded-lg border border-border/70 bg-background px-3 py-2.5 text-sm outline-none focus:border-primary"
          >
            {subjectCatalog
              .filter((s) => s.semester === semester)
              .map((s) => (
                <option key={s.id} value={s.id}>{s.shortName} ({s.credits}cr)</option>
              ))}
          </select>
          <input
            type="number" min={0} max={20} placeholder="Internal /20" value={internal}
            onChange={(e) => setInternal(e.target.value)}
            className="rounded-lg border border-border/70 bg-background px-3 py-2.5 text-sm outline-none focus:border-primary"
          />
          <input
            type="number" min={0} max={80} placeholder="External /80" value={external}
            onChange={(e) => setExternal(e.target.value)}
            className="rounded-lg border border-border/70 bg-background px-3 py-2.5 text-sm outline-none focus:border-primary"
          />
          <button
            onClick={save} disabled={pending}
            className="flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:brightness-110 disabled:opacity-50"
          >
            {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />} Save
          </button>
        </div>
        <p className="text-xs text-muted-foreground">
          Leave the external blank while the exam is pending — the target planner then tells you what you need in it.
        </p>
        {msg && <p className="text-sm text-primary">{msg}</p>}
      </PremiumCard>

      {rows.length > 0 && (
        <div className="overflow-hidden rounded-xl border border-border/60">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-left text-xs uppercase text-muted-foreground">
              <tr>
                <th className="px-4 py-2.5">Subject</th>
                <th className="px-4 py-2.5 text-right">Cr</th>
                <th className="px-4 py-2.5 text-right">Int</th>
                <th className="px-4 py-2.5 text-right">Ext</th>
                <th className="px-4 py-2.5 text-right">Total</th>
                <th className="px-4 py-2.5 text-right">Grade</th>
                <th className="px-4 py-2.5" />
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {rows.map((r) => (
                <tr key={r.id}>
                  <td className="px-4 py-2.5 font-medium">{r.subjectName}</td>
                  <td className="px-4 py-2.5 text-right tabular-nums text-muted-foreground">{r.credits}</td>
                  <td className="px-4 py-2.5 text-right tabular-nums">{r.internalMarks ?? "—"}</td>
                  <td className="px-4 py-2.5 text-right tabular-nums">{r.externalMarks ?? "—"}</td>
                  <td className="px-4 py-2.5 text-right tabular-nums">
                    {r.percent !== null ? `${r.percent.toFixed(1)}%` : "pending"}
                  </td>
                  <td className="px-4 py-2.5 text-right font-bold">
                    <span className={r.points === 0 ? "text-red-500" : "text-foreground"}>
                      {r.grade ?? "—"}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-right">
                    <button onClick={() => remove(r.id)} aria-label="Delete" className="text-muted-foreground hover:text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* ---- the reverse solve ---- */}
      <PremiumCard className="space-y-4">
        <h2 className="flex items-center gap-2 text-lg font-semibold">
          <Target className="h-5 w-5" /> What do I need to hit my target?
        </h2>
        <div className="flex flex-wrap items-end gap-3">
          <label className="space-y-1">
            <span className="text-xs text-muted-foreground">Target SGPA</span>
            <input
              type="number" step={0.1} min={0} max={10} value={target}
              onChange={(e) => setTarget(Number(e.target.value))}
              className="w-28 rounded-lg border border-border/70 bg-background px-3 py-2 text-sm outline-none focus:border-primary"
            />
          </label>
          <button
            onClick={solve} disabled={pending}
            className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:brightness-110 disabled:opacity-50"
          >
            {pending && <Loader2 className="h-4 w-4 animate-spin" />} Solve
          </button>
        </div>

        {plan && (
          <div className="space-y-3 border-t border-border pt-3">
            <p className={`text-sm font-medium ${plan.achievable ? "text-primary" : "text-red-500"}`}>
              {plan.note}
            </p>
            {plan.requirements.map((r) => (
              <div key={r.subjectId} className="rounded-lg bg-background px-3 py-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-medium">{r.subjectName}</span>
                  {r.externalNeeded !== null && (
                    <span className={`text-sm font-bold tabular-nums ${r.feasible ? "text-primary" : "text-red-500"}`}>
                      {r.externalNeeded}/{r.externalMax}
                      {r.neededPercentOfPaper !== null && (
                        <span className="ml-1 text-xs font-normal text-muted-foreground">
                          ({r.neededPercentOfPaper}% of the paper)
                        </span>
                      )}
                    </span>
                  )}
                </div>
                <p className="text-xs text-muted-foreground">{r.note}</p>
              </div>
            ))}
          </div>
        )}
      </PremiumCard>
    </div>
  );
}
