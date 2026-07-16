import Link from "next/link";
import { ChevronRight, Award, TrendingUp, AlertTriangle } from "lucide-react";
import { getGpaIntel } from "@/server/services/gpa-intel";
import { getSessionUser } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { GpaManager } from "@/components/academic/gpa-manager";
import { PremiumCard } from "@/components/ui/premium-card";

export const metadata = { title: "Grades & GPA · GIAx" };

export default async function GradesPage() {
  const user = isSupabaseConfigured() ? await getSessionUser() : null;

  if (!user) {
    return (
      <div className="mx-auto max-w-5xl space-y-8 p-2">
        <header>
          <h1 className="text-4xl font-bold tracking-tight">Grades &amp; GPA</h1>
          <p className="mt-1 text-muted-foreground">Real RTU marks maths — SGPA, CGPA and target planning.</p>
        </header>
        <div className="mx-auto max-w-md rounded-2xl border border-dashed border-border/60 p-10 text-center text-muted-foreground">
          <Award className="mx-auto mb-3 h-8 w-8 opacity-50" />
          <p>
            <Link href="/login" className="font-medium text-primary hover:underline">Sign in</Link> to record marks —
            they sync to your account.
          </p>
        </div>
      </div>
    );
  }

  const intel = await getGpaIntel();
  const sem3 = intel.semesters.find((s) => s.semester === 3);

  return (
    <div className="mx-auto max-w-6xl space-y-8 p-2">
      <header className="flex flex-col gap-2">
        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
          <Link href="/academic" className="transition-colors hover:text-primary">Academic OS</Link>
          <ChevronRight className="h-4 w-4" /> <span>Grades &amp; GPA</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-primary/10 p-2.5 text-primary">
            <Award className="h-7 w-7" />
          </div>
          <div>
            <h1 className="text-4xl font-bold tracking-tight">Grades &amp; GPA</h1>
            <p className="mt-1 text-muted-foreground">
              Internal + external, credit-weighted, through the official RTU grade bands.
            </p>
          </div>
        </div>
      </header>

      {intel.hasData && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "CGPA", value: intel.cgpa?.toFixed(2) ?? "—", sub: `${intel.totalCredits} credits` },
            { label: "Approx %", value: intel.approxPercent ? `${intel.approxPercent.toFixed(1)}%` : "—", sub: "(CGPA − 0.75) × 10" },
            { label: "Latest SGPA", value: intel.semesters.at(-1)?.sgpa?.toFixed(2) ?? "—", sub: `Semester ${intel.semesters.at(-1)?.semester ?? "—"}` },
            { label: "Backlogs", value: `${intel.backlogs.length}`, sub: intel.backlogs.length ? "needs a re-attempt" : "none" },
          ].map((s) => (
            <PremiumCard key={s.label} className="space-y-1">
              <p className="text-xs text-muted-foreground">{s.label}</p>
              <p className={`text-3xl font-bold tabular-nums ${s.label === "Backlogs" && intel.backlogs.length ? "text-red-500" : ""}`}>
                {s.value}
              </p>
              <p className="text-[11px] text-muted-foreground">{s.sub}</p>
            </PremiumCard>
          ))}
        </div>
      )}

      {intel.backlogs.length > 0 && (
        <PremiumCard className="flex items-start gap-3 border-red-500/40">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-500" />
          <div>
            <p className="font-semibold text-red-500">
              {intel.backlogs.length} backlog{intel.backlogs.length === 1 ? "" : "s"}
            </p>
            <p className="text-sm text-muted-foreground">
              {intel.backlogs.map((b) => b.subjectName).join(", ")} — scored below 40%, so they carry a 0 grade point
              and drag your CGPA until cleared.
            </p>
          </div>
        </PremiumCard>
      )}

      {intel.semesters.length > 1 && (
        <section className="space-y-3">
          <h2 className="flex items-center gap-2 text-lg font-semibold">
            <TrendingUp className="h-5 w-5" /> SGPA by semester
          </h2>
          <PremiumCard className="space-y-2">
            {intel.semesters.map((s) => (
              <div key={s.semester} className="flex items-center gap-3 text-sm">
                <span className="w-24 shrink-0 text-muted-foreground">Sem {s.semester}</span>
                <div className="h-2 flex-1 rounded-full bg-secondary">
                  <div
                    className="h-2 rounded-full bg-primary"
                    style={{ width: `${((s.sgpa ?? 0) / 10) * 100}%` }}
                  />
                </div>
                <span className="w-32 shrink-0 text-right tabular-nums text-muted-foreground">
                  {s.sgpa?.toFixed(2) ?? "—"} · {s.completed}/{s.total} done
                </span>
              </div>
            ))}
          </PremiumCard>
        </section>
      )}

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Semester 3</h2>
        {sem3?.sgpa != null && (
          <p className="text-sm text-muted-foreground">
            Current SGPA <strong className="tabular-nums text-foreground">{sem3.sgpa.toFixed(2)}</strong> from{" "}
            {sem3.completed} completed subject{sem3.completed === 1 ? "" : "s"} ({sem3.credits} credits).
          </p>
        )}
        <GpaManager rows={sem3?.rows ?? []} semester={3} />
      </section>
    </div>
  );
}
