import Link from "next/link";
import { BookOpenCheck, ChevronRight, TrendingUp, Zap, FileQuestion, GraduationCap, Info } from "lucide-react";
import { subjectCatalog } from "@/lib/academic/data/catalog";
import { getSubjectIntel, forecastSgpa } from "@/server/services/syllabus-intel";
import { PremiumCard } from "@/components/ui/premium-card";
import { SyllabusChecklist } from "./syllabus-checklist";

export const metadata = { title: "RTU Syllabus · GIAx" };

const SEM3 = subjectCatalog.filter((s) => s.semester === 3).map((s) => s.id);

export default async function SyllabusPage({
  searchParams,
}: {
  searchParams: Promise<{ subject?: string }>;
}) {
  const { subject } = await searchParams;
  const active = subject && SEM3.includes(subject) ? subject : SEM3[0];

  const [intel, sgpa] = await Promise.all([getSubjectIntel(active), forecastSgpa(SEM3)]);

  return (
    <div className="mx-auto max-w-6xl space-y-8 p-2">
      <header className="flex flex-col gap-2">
        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
          <Link href="/academic" className="transition-colors hover:text-primary">Academic OS</Link>
          <ChevronRight className="h-4 w-4" />
          <span>RTU Syllabus</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-primary/10 p-2.5 text-primary">
            <BookOpenCheck className="h-7 w-7" />
          </div>
          <div>
            <h1 className="text-4xl font-bold tracking-tight">RTU Syllabus Intelligence</h1>
            <p className="mt-1 text-muted-foreground">
              Not a document — a paper you can predict, weighted by what the real exams actually asked.
            </p>
          </div>
        </div>
      </header>

      <section className="space-y-3">
        <h2 className="flex items-center gap-2 text-lg font-semibold">
          <GraduationCap className="h-5 w-5" /> SGPA forecast
        </h2>
        <PremiumCard className="space-y-4">
          <div>
            <p className="text-5xl font-bold tabular-nums">{sgpa.sgpa.toFixed(2)}</p>
            <p className="mt-1 text-sm text-muted-foreground">
              likely range{" "}
              <strong className="tabular-nums text-foreground">
                {sgpa.sgpaLow.toFixed(2)}–{sgpa.sgpaHigh.toFixed(2)}
              </strong>{" "}
              · {sgpa.totalCredits} credits
            </p>
          </div>
          <div className="space-y-1.5 border-t border-border pt-3">
            {sgpa.subjects.map((s) => (
              <div key={s.subjectId} className="flex items-center gap-3 text-sm">
                <span className="w-44 shrink-0 truncate text-muted-foreground">{s.name}</span>
                <div className="h-1.5 flex-1 rounded-full bg-secondary">
                  <div
                    className={`h-1.5 rounded-full ${s.predictedPercent >= 40 ? "bg-primary" : "bg-red-500"}`}
                    style={{ width: `${Math.max(2, s.predictedPercent)}%` }}
                  />
                </div>
                <span className="w-44 shrink-0 text-right tabular-nums text-[11px] text-muted-foreground">
                  {s.predictedPercent}% · <strong className="text-foreground">{s.grade}</strong> ({s.points}) · {s.credits}cr
                </span>
              </div>
            ))}
          </div>
          <p className="rounded-lg border border-border bg-secondary/40 p-3 text-xs text-muted-foreground">
            {sgpa.caveat}
          </p>
        </PremiumCard>
      </section>

      <div className="flex flex-wrap gap-2">
        {SEM3.map((id) => {
          const meta = subjectCatalog.find((s) => s.id === id);
          const on = id === active;
          return (
            <Link
              key={id}
              href={`/academic/syllabus?subject=${id}`}
              className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-all ${
                on
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border/60 text-muted-foreground hover:border-primary/40 hover:text-foreground"
              }`}
            >
              {meta?.shortName ?? id}
            </Link>
          );
        })}
      </div>

      {intel && (
        <>
          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {[
              { label: "Topics", value: intel.totals.topics },
              { label: "Study hours", value: intel.totals.studyHours },
              { label: "PYQs", value: intel.totals.pyqs },
              { label: "MCQs", value: intel.totals.mcqs },
              { label: "Formulas", value: intel.totals.formulas },
              { label: "Difficulty", value: `${intel.difficulty.toFixed(1)}/5` },
            ].map((s) => (
              <PremiumCard key={s.label} className="space-y-1 py-4 text-center">
                <p className="text-2xl font-bold tabular-nums">{s.value}</p>
                <p className="text-[11px] text-muted-foreground">{s.label}</p>
              </PremiumCard>
            ))}
          </div>

          <section className="space-y-3">
            <h2 className="flex items-center gap-2 text-lg font-semibold">
              <TrendingUp className="h-5 w-5" /> Unit weightage — syllabus vs reality
            </h2>
            <PremiumCard className="space-y-3">
              <p className="text-sm text-muted-foreground">{intel.note}</p>
              {intel.units.map((u) => (
                <div key={u.unit} className="flex items-center gap-3 text-sm">
                  <span className="w-48 shrink-0 truncate text-muted-foreground">
                    U{u.unit} · {u.title}
                  </span>
                  <div className="h-1.5 flex-1 rounded-full bg-secondary">
                    <div
                      className={`h-1.5 rounded-full ${u.atRisk ? "bg-red-500" : "bg-primary"}`}
                      style={{ width: `${Math.min(100, Math.max(2, u.observedWeight || u.declaredWeight))}%` }}
                    />
                  </div>
                  <span className="w-56 shrink-0 text-right tabular-nums text-[11px] text-muted-foreground">
                    {Math.round(u.declaredWeight)}%→{Math.round(u.observedWeight)}%
                    {Math.abs(u.drift) >= 8 && (
                      <span className={u.drift > 0 ? "ml-1 text-amber-500" : "ml-1 text-sky-500"}>
                        {u.drift > 0 ? "▲ hotter" : "▼ cooler"}
                      </span>
                    )}
                    {u.mastery !== null && <> · you {Math.round(u.mastery * 100)}%</>}
                    {u.atRisk && <span className="ml-1 text-red-500">at risk</span>}
                  </span>
                </div>
              ))}
            </PremiumCard>
          </section>

          {intel.predicted.length > 0 && (
            <section className="space-y-3">
              <h2 className="flex items-center gap-2 text-lg font-semibold">
                <FileQuestion className="h-5 w-5" /> Most likely questions
              </h2>
              <div className="space-y-2">
                {intel.predicted.slice(0, 6).map((p, i) => (
                  <PremiumCard key={i} className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-bold text-primary">
                        {Math.round(p.likelihood * 100)}% likely
                      </span>
                      <span className="rounded-full bg-secondary px-2 py-0.5 text-[10px] text-muted-foreground">
                        Unit {p.unit} · {p.marks} marks
                      </span>
                      {p.years.length >= 2 && (
                        <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold text-amber-500">
                          repeated {p.years.length}×
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-medium">{p.question}</p>
                    <p className="text-xs text-muted-foreground">{p.reason}</p>
                  </PremiumCard>
                ))}
              </div>
            </section>
          )}

          {intel.revision.length > 0 && (
            <section className="space-y-3">
              <h2 className="flex items-center gap-2 text-lg font-semibold">
                <Zap className="h-5 w-5" /> One-night revision — highest marks per minute
              </h2>
              <PremiumCard className="space-y-2">
                <p className="flex items-start gap-2 text-xs text-muted-foreground">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  Ranked by marks-at-stake ÷ time, using unit weight, your mastery gap and topic importance.
                </p>
                {intel.revision.slice(0, 10).map((r, i) => (
                  <div key={r.topicId} className="flex items-center gap-3 rounded-lg bg-background px-3 py-2 text-sm">
                    <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary/10 text-[10px] font-bold text-primary">
                      {i + 1}
                    </span>
                    <span className="flex-1 truncate font-medium">{r.title}</span>
                    <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
                      U{r.unit} · {r.minutes}m
                      {r.mastery !== null && ` · you ${Math.round(r.mastery * 100)}%`}
                    </span>
                  </div>
                ))}
              </PremiumCard>
            </section>
          )}
        </>
      )}

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Full RTU syllabus</h2>
        <SyllabusChecklist />
      </section>
    </div>
  );
}
