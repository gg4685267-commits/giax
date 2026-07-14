import Link from "next/link";
import { Trophy, Target, ListChecks } from "lucide-react";
import { listQuizAttempts } from "@/server/services/academic-data";
import { getSessionUser } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { subjectCatalog } from "@/lib/academic/data/catalog";
import { PremiumCard } from "@/components/ui/premium-card";

export const metadata = { title: "Quiz History · GIAx" };

const shortName = (id: string) => subjectCatalog.find((s) => s.id === id)?.shortName ?? id.toUpperCase();

export default async function QuizHistoryPage() {
  const user = isSupabaseConfigured() ? await getSessionUser() : null;

  if (!user) {
    return (
      <div className="mx-auto max-w-4xl space-y-8 p-2">
        <header>
          <h1 className="text-4xl font-bold tracking-tight">Quiz History</h1>
          <p className="mt-1 text-muted-foreground">Every attempt, with trends over time.</p>
        </header>
        <div className="mx-auto max-w-md rounded-2xl border border-dashed border-border/60 p-10 text-center text-muted-foreground">
          <ListChecks className="mx-auto mb-3 h-8 w-8 opacity-50" />
          <p>
            <Link href="/login" className="font-medium text-primary hover:underline">Sign in</Link> to see your quiz
            history.
          </p>
        </div>
      </div>
    );
  }

  const attempts = await listQuizAttempts(100);
  const withPct = attempts.map((a) => ({ ...a, pct: a.total > 0 ? Math.round((a.score / a.total) * 100) : 0 }));
  const avg = withPct.length ? Math.round(withPct.reduce((s, a) => s + a.pct, 0) / withPct.length) : 0;
  const best = withPct.reduce((m, a) => Math.max(m, a.pct), 0);

  const cards = [
    { label: "Attempts", value: `${attempts.length}`, icon: ListChecks },
    { label: "Average", value: `${avg}%`, icon: Target },
    { label: "Best", value: `${best}%`, icon: Trophy },
  ];

  return (
    <div className="mx-auto max-w-4xl space-y-8 p-2">
      <header>
        <h1 className="text-4xl font-bold tracking-tight">Quiz History</h1>
        <p className="mt-1 text-muted-foreground">Every attempt syncs to your account.</p>
      </header>

      <div className="grid gap-4 sm:grid-cols-3">
        {cards.map((c) => (
          <PremiumCard key={c.label} className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary">
              <c.icon className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs text-muted-foreground">{c.label}</p>
              <p className="text-2xl font-bold tabular-nums">{c.value}</p>
            </div>
          </PremiumCard>
        ))}
      </div>

      {attempts.length === 0 ? (
        <p className="rounded-xl border border-dashed border-border/60 p-6 text-center text-sm text-muted-foreground">
          No quiz attempts recorded yet. Take a mock test to start your history.
        </p>
      ) : (
        <div className="overflow-hidden rounded-xl border border-border/60">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-left text-xs uppercase text-muted-foreground">
              <tr>
                <th className="px-4 py-2.5">Subject</th>
                <th className="px-4 py-2.5 text-right">Score</th>
                <th className="px-4 py-2.5 text-right">%</th>
                <th className="px-4 py-2.5 text-right">When</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {withPct.map((a) => (
                <tr key={a.id}>
                  <td className="px-4 py-2.5 font-medium">{shortName(a.subject_id)}</td>
                  <td className="px-4 py-2.5 text-right tabular-nums">{a.score}/{a.total}</td>
                  <td className="px-4 py-2.5 text-right tabular-nums">
                    <span className={a.pct >= 40 ? "text-primary" : "text-destructive"}>{a.pct}%</span>
                  </td>
                  <td className="px-4 py-2.5 text-right text-muted-foreground">
                    {new Date(a.created_at).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
