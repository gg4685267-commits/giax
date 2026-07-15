"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { Check, AlertTriangle } from "lucide-react";
import { resolveMisconceptionAction } from "@/app/academic/pkm-actions";
import { PremiumCard } from "@/components/ui/premium-card";

export interface MisconceptionItem {
  id: string;
  label: string;
  explanation: string;
  repairHint: string;
  subjectId: string;
  hits: number;
}

/**
 * Your ranked wrong mental models (Feature 1). Marking one "fixed" is always a
 * deliberate student action — the system never silently decides you've learned
 * something.
 */
export function MisconceptionPanel({ items }: { items: MisconceptionItem[] }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function resolve(id: string) {
    startTransition(async () => {
      await resolveMisconceptionAction(id);
      router.refresh();
    });
  }

  if (items.length === 0) {
    return (
      <PremiumCard className="py-8 text-center text-muted-foreground">
        <AlertTriangle className="mx-auto mb-3 h-7 w-7 opacity-40" />
        <p className="text-sm">
          No misconceptions traced yet. Take a mock test — every wrong answer gets diagnosed here.
        </p>
      </PremiumCard>
    );
  }

  return (
    <div className="space-y-2" aria-busy={pending}>
      {items.map((m) => (
        <PremiumCard key={m.id} className="space-y-2">
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1">
              <div className="mb-1 flex items-center gap-2">
                <span className="rounded-full bg-secondary px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                  {m.subjectId}
                </span>
                <span className="rounded-full bg-red-500/10 px-2 py-0.5 text-[10px] font-semibold text-red-500">
                  hit {m.hits}×
                </span>
              </div>
              <p className="font-semibold">{m.label}</p>
              <p className="mt-0.5 text-sm text-muted-foreground">{m.explanation}</p>
              <p className="mt-2 rounded-lg border border-primary/20 bg-primary/5 p-2.5 text-sm">
                <strong className="text-primary">Fix:</strong> {m.repairHint}
              </p>
            </div>
            <button
              onClick={() => resolve(m.id)}
              disabled={pending}
              title="I've fixed this"
              className="flex shrink-0 items-center gap-1.5 rounded-lg border border-border px-2.5 py-1.5 text-xs font-medium transition-colors hover:border-primary/50 hover:text-primary disabled:opacity-50"
            >
              <Check className="h-3.5 w-3.5" /> Fixed
            </button>
          </div>
        </PremiumCard>
      ))}
    </div>
  );
}
