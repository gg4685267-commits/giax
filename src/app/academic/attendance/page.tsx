import Link from "next/link";
import {
  ChevronRight, ClipboardCheck, ShieldAlert, TrendingDown, Flame, CalendarClock, Info,
} from "lucide-react";
import { getAttendanceIntel, getRecentRecords } from "@/server/services/attendance-intel";
import { getSessionUser } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { subjectCatalog } from "@/lib/academic/data/catalog";
import { AttendanceMarker } from "@/components/academic/attendance-marker";
import { PremiumCard } from "@/components/ui/premium-card";

export const metadata = { title: "Attendance · GIAx" };

const SEM3 = subjectCatalog.filter((s) => s.semester === 3).map((s) => s.id);

const TONE: Record<string, string> = {
  safe: "text-emerald-500",
  warning: "text-amber-500",
  danger: "text-red-500",
  barred: "text-red-600",
};

export default async function AttendancePage() {
  const user = isSupabaseConfigured() ? await getSessionUser() : null;

  if (!user) {
    return (
      <div className="mx-auto max-w-5xl space-y-8 p-2">
        <header>
          <h1 className="text-4xl font-bold tracking-tight">Attendance</h1>
          <p className="mt-1 text-muted-foreground">Eligibility, bunk budget and recovery maths.</p>
        </header>
        <div className="mx-auto max-w-md rounded-2xl border border-dashed border-border/60 p-10 text-center text-muted-foreground">
          <ClipboardCheck className="mx-auto mb-3 h-8 w-8 opacity-50" />
          <p>
            <Link href="/login" className="font-medium text-primary hover:underline">Sign in</Link> to track attendance
            — it syncs to your account.
          </p>
        </div>
      </div>
    );
  }

  const [intel, recent] = await Promise.all([getAttendanceIntel(), getRecentRecords(12)]);

  return (
    <div className="mx-auto max-w-6xl space-y-8 p-2">
      <header className="flex flex-col gap-2">
        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
          <Link href="/academic" className="transition-colors hover:text-primary">Academic OS</Link>
          <ChevronRight className="h-4 w-4" /> <span>Attendance</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-primary/10 p-2.5 text-primary">
            <ClipboardCheck className="h-7 w-7" />
          </div>
          <div>
            <h1 className="text-4xl font-bold tracking-tight">Attendance</h1>
            <p className="mt-1 text-muted-foreground">
              RTU bars you below 75%. So the number isn&apos;t the point — eligibility is.
            </p>
          </div>
        </div>
      </header>

      <AttendanceMarker subjectIds={SEM3} />

      {!intel.hasData ? (
        <div className="rounded-2xl border border-dashed border-border/60 p-10 text-center text-muted-foreground">
          <p>No classes marked yet. Mark one above and the maths starts working.</p>
        </div>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                label: "Overall",
                value: `${intel.overall.percent.toFixed(1)}%`,
                sub: `${intel.overall.attended}/${intel.overall.held} classes`,
                tone: intel.overall.eligible ? "text-emerald-500" : "text-red-500",
                icon: ClipboardCheck,
              },
              {
                label: "Eligibility",
                value: intel.overall.eligible ? "Eligible" : "At risk",
                sub: "75% required",
                tone: intel.overall.eligible ? "text-emerald-500" : "text-red-500",
                icon: ShieldAlert,
              },
              {
                label: "Subjects at risk",
                value: `${intel.atRisk.length}`,
                sub: `of ${intel.subjects.length}`,
                tone: intel.atRisk.length ? "text-amber-500" : "text-emerald-500",
                icon: TrendingDown,
              },
              {
                label: "Attendance streak",
                value: `${intel.currentStreak}`,
                sub: "consecutive classes",
                tone: "text-primary",
                icon: Flame,
              },
            ].map((s) => (
              <PremiumCard key={s.label} className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary">
                  <s.icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs text-muted-foreground">{s.label}</p>
                  <p className={`text-2xl font-bold tabular-nums ${s.tone}`}>{s.value}</p>
                  <p className="text-[11px] text-muted-foreground">{s.sub}</p>
                </div>
              </PremiumCard>
            ))}
          </div>

          {/* ---- the questions a counter can never answer ---- */}
          <section className="space-y-3">
            <h2 className="flex items-center gap-2 text-lg font-semibold">
              <CalendarClock className="h-5 w-5" /> Can I skip? — per subject
            </h2>
            <div className="space-y-2">
              {intel.subjects.map((s) => (
                <PremiumCard key={s.subjectId} className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">{s.name}</span>
                      <span className={`text-sm font-bold tabular-nums ${TONE[s.status]}`}>
                        {s.percent.toFixed(1)}%
                      </span>
                      {s.status === "barred" && (
                        <span className="rounded-full bg-red-500/15 px-2 py-0.5 text-[10px] font-bold text-red-500">
                          CANNOT RECOVER
                        </span>
                      )}
                    </div>
                    <span className="text-xs tabular-nums text-muted-foreground">
                      {s.attended}/{s.held} · {s.absent} missed
                      {s.cancelled > 0 && ` · ${s.cancelled} cancelled`}
                      {s.dutyLeave > 0 && ` · ${s.dutyLeave} duty`}
                    </span>
                  </div>

                  <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                    <div
                      className={`h-full rounded-full ${
                        s.status === "safe" ? "bg-emerald-500" : s.status === "warning" ? "bg-amber-500" : "bg-red-500"
                      }`}
                      style={{ width: `${Math.min(100, s.percent)}%` }}
                    />
                  </div>

                  <p className="text-sm">
                    {s.mathematicallyBarred ? (
                      <span className="text-red-500">
                        Even attending every remaining class only reaches {s.bestCase.toFixed(1)}% — below the{" "}
                        {s.required}% needed.
                      </span>
                    ) : s.recoveryNeeded > 0 ? (
                      <span className="text-red-500">
                        Below {s.required}%. Attend the next{" "}
                        <strong>{s.recoveryNeeded} class{s.recoveryNeeded === 1 ? "" : "es"}</strong> in a row to get
                        back.
                      </span>
                    ) : s.bunkBudget === 0 ? (
                      <span className="text-amber-500">
                        Exactly on the line — you cannot miss a single class without dropping below {s.required}%.
                      </span>
                    ) : (
                      <span className="text-muted-foreground">
                        You can skip <strong className="text-foreground">{s.bunkBudget}</strong> more class
                        {s.bunkBudget === 1 ? "" : "es"} and stay above {s.required}%.
                      </span>
                    )}
                  </p>

                  {s.remaining > 0 && (
                    <p className="text-xs text-muted-foreground">
                      {s.remaining} classes left · attend all → <strong>{s.bestCase.toFixed(1)}%</strong> · attend none →{" "}
                      <strong>{s.worstCase.toFixed(1)}%</strong>
                    </p>
                  )}
                </PremiumCard>
              ))}
            </div>
          </section>

          {intel.worstWeekday && (
            <PremiumCard className="flex items-start gap-3">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
              <p className="text-sm">
                You miss <strong>{intel.worstWeekday.label}</strong> classes most —{" "}
                {Math.round(intel.worstWeekday.missRate * 100)}% of the {intel.worstWeekday.n} you&apos;ve logged. That&apos;s
                a pattern, not bad luck.
              </p>
            </PremiumCard>
          )}

          {recent.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-lg font-semibold">Recent classes</h2>
              <div className="overflow-hidden rounded-xl border border-border/60">
                <table className="w-full text-sm">
                  <thead className="bg-muted/50 text-left text-xs uppercase text-muted-foreground">
                    <tr>
                      <th className="px-4 py-2.5">Date</th>
                      <th className="px-4 py-2.5">Subject</th>
                      <th className="px-4 py-2.5 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/50">
                    {recent.map((r) => (
                      <tr key={r.id}>
                        <td className="px-4 py-2.5 tabular-nums text-muted-foreground">
                          {new Date(r.class_date).toLocaleDateString(undefined, { dateStyle: "medium" })}
                        </td>
                        <td className="px-4 py-2.5 font-medium">
                          {subjectCatalog.find((s) => s.id === r.subject_id)?.shortName ?? r.subject_id}
                        </td>
                        <td className="px-4 py-2.5 text-right capitalize text-muted-foreground">
                          {r.status.replace("_", " ")}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}
