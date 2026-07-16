import Link from "next/link";
import { Clock, Target, TrendingUp, Calendar, BarChart3 } from "lucide-react";
import { getAnalyticsIntel } from "@/server/services/analytics-intel";
import { getSessionUser } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { AnalyticsCharts } from "@/components/analytics/analytics-charts";
import { ExamCountdown } from "@/components/exam-countdown";
import { PremiumCard } from "@/components/ui/premium-card";

export const metadata = { title: "Analytics · GIAx" };

const hrs = (m: number) => (m >= 60 ? `${(m / 60).toFixed(1)} hrs` : `${m} min`);

export default async function AnalyticsPage() {
  const user = isSupabaseConfigured() ? await getSessionUser() : null;

  if (!user) {
    return (
      <div className="mx-auto max-w-6xl space-y-6 p-2">
        <header>
          <h1 className="text-4xl font-bold tracking-tight">Analytics</h1>
          <p className="text-muted-foreground">Measured from what you actually do — nothing simulated.</p>
        </header>
        <div className="mx-auto max-w-md rounded-2xl border border-dashed border-border/60 p-10 text-center text-muted-foreground">
          <BarChart3 className="mx-auto mb-3 h-8 w-8 opacity-50" />
          <p>
            <Link href="/login" className="font-medium text-primary hover:underline">Sign in</Link> to see your
            analytics.
          </p>
        </div>
      </div>
    );
  }

  const a = await getAnalyticsIntel(14);

  const kpis = [
    {
      title: "Study time (14d)",
      value: a.totals.minutes > 0 ? hrs(a.totals.minutes) : "—",
      sub: `${a.totals.sessions} session${a.totals.sessions === 1 ? "" : "s"}`,
      icon: Clock,
    },
    {
      title: "Answer accuracy",
      value: a.totals.accuracy !== null ? `${a.totals.accuracy.toFixed(1)}%` : "—",
      sub: `${a.totals.answers} answer${a.totals.answers === 1 ? "" : "s"}`,
      icon: Target,
    },
    {
      title: "Concepts tracked",
      value: `${a.totals.conceptsTouched}`,
      sub: "in your knowledge model",
      icon: TrendingUp,
    },
    {
      title: "Active days (14d)",
      value: `${a.totals.activeDays}/14`,
      sub: a.totals.activeDays === 0 ? "no sessions yet" : "days you studied",
      icon: Calendar,
    },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-2">
      <header>
        <h1 className="text-4xl font-bold tracking-tight">Analytics</h1>
        <p className="text-muted-foreground">
          Every number below is computed from your own rows. Where there is no data, it says so.
        </p>
      </header>

      <ExamCountdown />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {kpis.map((k) => (
          <PremiumCard key={k.title} className="flex flex-row items-center justify-between p-6">
            <div>
              <p className="mb-1 text-sm font-medium text-muted-foreground">{k.title}</p>
              <h2 className="text-3xl font-bold tabular-nums">{k.value}</h2>
              <p className="text-[11px] text-muted-foreground">{k.sub}</p>
            </div>
            <div className="rounded-full bg-secondary p-3">
              <k.icon className="h-5 w-5 text-primary" />
            </div>
          </PremiumCard>
        ))}
      </div>

      <AnalyticsCharts
        studyByDay={a.studyByDay}
        accuracyTrend={a.accuracyTrend}
        masteryDistribution={a.masteryDistribution}
        hasStudyData={a.hasStudyData}
        hasAnswerData={a.hasAnswerData}
      />

      {a.subjects.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-lg font-semibold">Effort vs. result</h2>
          <p className="text-sm text-muted-foreground">
            Time invested against what it bought — the pairing that reveals a subject you are studying hard and
            still losing.
          </p>
          <div className="overflow-hidden rounded-xl border border-border/60">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-left text-xs uppercase text-muted-foreground">
                <tr>
                  <th className="px-4 py-2.5">Subject</th>
                  <th className="px-4 py-2.5 text-right">Time</th>
                  <th className="px-4 py-2.5 text-right">Answers</th>
                  <th className="px-4 py-2.5 text-right">Accuracy</th>
                  <th className="px-4 py-2.5 text-right">Mastery</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                {a.subjects.map((s) => (
                  <tr key={s.subjectId}>
                    <td className="px-4 py-2.5 font-medium">{s.shortName}</td>
                    <td className="px-4 py-2.5 text-right tabular-nums text-muted-foreground">
                      {s.minutes ? hrs(s.minutes) : "—"}
                    </td>
                    <td className="px-4 py-2.5 text-right tabular-nums text-muted-foreground">{s.answers || "—"}</td>
                    <td className="px-4 py-2.5 text-right tabular-nums">
                      {s.accuracy !== null ? (
                        <span className={s.accuracy >= 40 ? "text-primary" : "text-red-500"}>
                          {s.accuracy.toFixed(0)}%
                        </span>
                      ) : (
                        "—"
                      )}
                    </td>
                    <td className="px-4 py-2.5 text-right tabular-nums text-muted-foreground">
                      {s.mastery !== null ? `${s.mastery.toFixed(0)}%` : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
