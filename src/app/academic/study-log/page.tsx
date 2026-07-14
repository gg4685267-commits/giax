import Link from "next/link";
import { Clock, Flame, CalendarDays, BookOpen } from "lucide-react";
import { getStudyStats, listStudySessions, getStudyPreferences } from "@/server/services/academic-data";
import { getSessionUser } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { StudyTimer } from "@/components/academic/study-timer";
import { subjectCatalog } from "@/lib/academic/data/catalog";
import { PremiumCard } from "@/components/ui/premium-card";

export const metadata = { title: "Study Log · GIAx" };

const shortName = (id: string) => subjectCatalog.find((s) => s.id === id)?.shortName ?? id.toUpperCase();

function SignInPrompt() {
  return (
    <div className="mx-auto max-w-md rounded-2xl border border-dashed border-border/60 p-10 text-center text-muted-foreground">
      <Clock className="mx-auto mb-3 h-8 w-8 opacity-50" />
      <p>
        <Link href="/login" className="font-medium text-primary hover:underline">Sign in</Link> to track study
        sessions — they sync to your account.
      </p>
    </div>
  );
}

export default async function StudyLogPage() {
  const user = isSupabaseConfigured() ? await getSessionUser() : null;

  if (!user) {
    return (
      <div className="mx-auto max-w-5xl space-y-8 p-2">
        <header>
          <h1 className="text-4xl font-bold tracking-tight">Study Log</h1>
          <p className="mt-1 text-muted-foreground">Track focused study time and build a streak.</p>
        </header>
        <SignInPrompt />
      </div>
    );
  }

  const [stats, sessions, prefs] = await Promise.all([
    getStudyStats(),
    listStudySessions(30),
    getStudyPreferences(),
  ]);

  const goal = prefs?.dailyGoalMinutes ?? 120;
  const pct = Math.min(100, Math.round((stats.todayMinutes / Math.max(1, goal)) * 100));
  const hrs = (m: number) => (m >= 60 ? `${(m / 60).toFixed(1)}h` : `${m}m`);

  const cards = [
    { label: "Today", value: hrs(stats.todayMinutes), icon: Clock },
    { label: "This week", value: hrs(stats.weekMinutes), icon: CalendarDays },
    { label: "Day streak", value: `${stats.dayStreak}`, icon: Flame },
    { label: "Total sessions", value: `${stats.sessions}`, icon: BookOpen },
  ];

  return (
    <div className="mx-auto max-w-5xl space-y-8 p-2">
      <header>
        <h1 className="text-4xl font-bold tracking-tight">Study Log</h1>
        <p className="mt-1 text-muted-foreground">Track focused study time — it syncs to your account.</p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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

      <PremiumCard className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium">Daily goal</span>
          <span className="tabular-nums text-muted-foreground">{stats.todayMinutes} / {goal} min</span>
        </div>
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-secondary">
          <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${pct}%` }} />
        </div>
      </PremiumCard>

      <StudyTimer />

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Recent sessions</h2>
        {sessions.length === 0 ? (
          <p className="rounded-xl border border-dashed border-border/60 p-6 text-center text-sm text-muted-foreground">
            No sessions yet — start the timer above.
          </p>
        ) : (
          <div className="overflow-hidden rounded-xl border border-border/60">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-left text-xs uppercase text-muted-foreground">
                <tr>
                  <th className="px-4 py-2.5">Subject</th>
                  <th className="px-4 py-2.5">Topic</th>
                  <th className="px-4 py-2.5 text-right">Minutes</th>
                  <th className="px-4 py-2.5 text-right">When</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                {sessions.map((s) => (
                  <tr key={s.id}>
                    <td className="px-4 py-2.5 font-medium">{shortName(s.subject_id)}</td>
                    <td className="px-4 py-2.5 text-muted-foreground">{s.topic || "—"}</td>
                    <td className="px-4 py-2.5 text-right tabular-nums">{s.minutes}</td>
                    <td className="px-4 py-2.5 text-right text-muted-foreground">
                      {new Date(s.created_at).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
