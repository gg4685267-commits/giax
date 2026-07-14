"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Plus, Check, Trash2, Target, Loader2 } from "lucide-react";
import { createGoalAction, toggleGoalAction, deleteGoalAction } from "@/app/academic/data-actions";
import { PremiumCard } from "@/components/ui/premium-card";

export interface Goal {
  id: string;
  title: string;
  target_minutes: number;
  due_date: string | null;
  completed: boolean;
}

export function GoalsManager({ initialGoals }: { initialGoals: Goal[] }) {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [minutes, setMinutes] = useState(60);
  const [due, setDue] = useState("");
  const [pending, startTransition] = useTransition();

  function create() {
    if (!title.trim()) return;
    startTransition(async () => {
      await createGoalAction(title.trim(), minutes, undefined, due || undefined);
      setTitle("");
      setMinutes(60);
      setDue("");
      router.refresh();
    });
  }

  function toggle(id: string, completed: boolean) {
    startTransition(async () => {
      await toggleGoalAction(id, completed);
      router.refresh();
    });
  }

  function remove(id: string) {
    startTransition(async () => {
      await deleteGoalAction(id);
      router.refresh();
    });
  }

  return (
    <div className="space-y-6">
      <PremiumCard className="space-y-4">
        <h2 className="flex items-center gap-2 text-lg font-semibold">
          <Target className="h-5 w-5" /> New goal
        </h2>
        <div className="grid gap-3 sm:grid-cols-[1fr_120px_160px_auto]">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Finish DSA Unit 3"
            className="rounded-lg border border-border/70 bg-background/60 px-3 py-2.5 text-sm outline-none focus:border-primary"
          />
          <input
            type="number"
            min={0}
            value={minutes}
            onChange={(e) => setMinutes(Number(e.target.value))}
            title="Target minutes"
            className="rounded-lg border border-border/70 bg-background/60 px-3 py-2.5 text-sm outline-none focus:border-primary"
          />
          <input
            type="date"
            value={due}
            onChange={(e) => setDue(e.target.value)}
            className="rounded-lg border border-border/70 bg-background/60 px-3 py-2.5 text-sm outline-none focus:border-primary"
          />
          <button
            onClick={create}
            disabled={pending || !title.trim()}
            className="flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:brightness-110 disabled:opacity-50"
          >
            {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />} Add
          </button>
        </div>
      </PremiumCard>

      {initialGoals.length === 0 ? (
        <p className="rounded-xl border border-dashed border-border/60 p-6 text-center text-sm text-muted-foreground">
          No goals yet. Add one above to start tracking.
        </p>
      ) : (
        <div className="space-y-2">
          {initialGoals.map((g) => (
            <div
              key={g.id}
              className="flex items-center gap-3 rounded-xl border border-border/60 bg-card/50 p-4"
            >
              <button
                onClick={() => toggle(g.id, !g.completed)}
                aria-label={g.completed ? "Mark incomplete" : "Mark complete"}
                className={`grid h-6 w-6 place-items-center rounded-md border transition-colors ${
                  g.completed ? "border-primary bg-primary text-primary-foreground" : "border-border"
                }`}
              >
                {g.completed && <Check className="h-4 w-4" />}
              </button>
              <div className="flex-1">
                <p className={`font-medium ${g.completed ? "text-muted-foreground line-through" : ""}`}>{g.title}</p>
                <p className="text-xs text-muted-foreground">
                  {g.target_minutes} min{g.due_date ? ` · due ${new Date(g.due_date).toLocaleDateString()}` : ""}
                </p>
              </div>
              <button
                onClick={() => remove(g.id)}
                aria-label="Delete goal"
                className="text-muted-foreground transition-colors hover:text-destructive"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
