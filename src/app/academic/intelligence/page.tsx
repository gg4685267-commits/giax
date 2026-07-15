import Link from "next/link";
import { Gauge, AlertTriangle, Info, TrendingDown, Clock, GitBranch, FileText } from "lucide-react";
import {
  getCalibration,
  getMisconceptions,
  getWeakConcepts,
  getForecast,
  getChronotype,
  getHonestReadiness,
  traceWeakest,
} from "@/server/services/pkm";
import { mineExamPatterns } from "@/server/services/exam-blueprint";
import { getStudyPreferences } from "@/server/services/academic-data";
import { getSessionUser } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { MisconceptionPanel } from "@/components/academic/misconception-panel";
import { IntelligenceClient } from "./intelligence-client";
import { PremiumCard } from "@/components/ui/premium-card";

export const metadata = { title: "Readiness AI · GIAx" };

const hourLabel = (h: number) => `${String(h).padStart(2, "0")}:00`;

const QUADRANTS = [
  { k: "confidently_wrong" as const, label: "Confidently wrong", tone: "border-red-500/40 bg-red-500/10 text-red-500", note: "Fix first — never self-corrects" },
  { k: "unsure_right" as const, label: "Unsure but right", tone: "border-amber-500/40 bg-amber-500/10 text-amber-500", note: "Fragile — decays fastest" },
  { k: "unsure_wrong" as const, label: "Unsure and wrong", tone: "border-sky-500/40 bg-sky-500/10 text-sky-500", note: "Known gap" },
  { k: "confident_right" as const, label: "Confidently right", tone: "border-emerald-500/40 bg-emerald-500/10 text-emerald-500", note: "Solid" },
];

export default async function IntelligencePage() {
  const user = isSupabaseConfigured() ? await getSessionUser() : null;

  const prefs = user ? await getStudyPreferences() : null;
  const examDate = prefs?.targetExamDate ?? null;

  const [calibration, misconceptions, weak, forecast, chrono, readiness, traces] = user
    ? await Promise.all([
        getCalibration(90),
        getMisconceptions(12),
        getWeakConcepts(8),
        getForecast(examDate),
        getChronotype(),
        getHonestReadiness(undefined, examDate),
        traceWeakest(3),
      ])
    : [null, [], [], null, null, null, []];

  // Feature 6 — mined from the real PYQ corpus (subject-agnostic sample: DSA).
  const patterns = await mineExamPatterns("dsa");

  return (
    <div className="mx-auto max-w-6xl space-y-8 p-2">
      {/* ---- Feature 8: Honest Readiness — interval, never a verdict ---- */}
      {user && readiness && calibration && calibration.total > 0 && (
        <section className="space-y-4">
          <div>
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <Gauge className="h-6 w-6 text-primary" /> Honest readiness
            </h2>
            <p className="mt-1 text-muted-foreground">
              Built only from your own answers, projected to{" "}
              {examDate ? new Date(examDate).toLocaleDateString() : "3 weeks out"}.
            </p>
          </div>

          <PremiumCard className="space-y-4">
            <div className="flex flex-wrap items-end gap-4">
              <div>
                <div className="text-5xl font-bold tabular-nums">{readiness.estimate}%</div>
                <p className="mt-1 text-sm text-muted-foreground">
                  likely range{" "}
                  <strong className="tabular-nums text-foreground">
                    {readiness.ciLow}–{readiness.ciHigh}%
                  </strong>{" "}
                  · {readiness.evidenceN} answers of evidence
                </p>
              </div>
            </div>

            {/* The interval, drawn honestly. */}
            <div className="relative h-2 w-full rounded-full bg-secondary">
              <div
                className="absolute h-2 rounded-full bg-primary/30"
                style={{ left: `${readiness.ciLow}%`, width: `${readiness.ciHigh - readiness.ciLow}%` }}
              />
              <div
                className="absolute top-1/2 h-4 w-0.5 -translate-y-1/2 bg-primary"
                style={{ left: `${readiness.estimate}%` }}
              />
            </div>

            {readiness.drivers.length > 0 && (
              <div className="space-y-1.5 border-t border-border pt-3">
                <p className="text-sm font-medium">What moves this number</p>
                {readiness.drivers.map((d) => (
                  <div key={d.label} className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{d.label}</span>
                    <span
                      className={`tabular-nums ${d.effect < 0 ? "text-red-500" : "text-muted-foreground"}`}
                    >
                      {d.effect === 0 ? "—" : `${d.effect > 0 ? "+" : ""}${d.effect.toFixed(1)} pts`}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <p className="rounded-lg border border-border bg-secondary/40 p-3 text-xs text-muted-foreground">
              {readiness.caveat}
            </p>
          </PremiumCard>
        </section>
      )}

      {/* ---- Feature 4: Retention forecast ---- */}
      {user && forecast && forecast.rows.length > 0 && (
        <section className="space-y-3">
          <h2 className="flex items-center gap-2 text-lg font-semibold">
            <TrendingDown className="h-5 w-5" /> What you&apos;ll have forgotten by exam day
          </h2>
          <PremiumCard className="space-y-4">
            <div className="flex flex-wrap gap-6 text-sm">
              <div>
                <p className="text-xs text-muted-foreground">Average now</p>
                <p className="text-2xl font-bold tabular-nums">{Math.round(forecast.averageNow * 100)}%</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Projected in {forecast.daysUntil}d</p>
                <p className="text-2xl font-bold tabular-nums text-amber-500">
                  {Math.round(forecast.averageAtExam * 100)}%
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">At risk (&lt;60%)</p>
                <p className="text-2xl font-bold tabular-nums text-red-500">{forecast.atRiskCount}</p>
              </div>
            </div>
            <div className="space-y-2 border-t border-border pt-3">
              {forecast.rows.slice(0, 6).map((r) => (
                <div key={r.conceptId} className="flex items-center gap-3 text-sm">
                  <span className="w-44 shrink-0 truncate font-medium">{r.conceptId}</span>
                  <div className="relative h-1.5 flex-1 rounded-full bg-secondary">
                    <div
                      className="absolute h-1.5 rounded-full bg-border"
                      style={{ width: `${Math.round(r.masteryNow * 100)}%` }}
                    />
                    <div
                      className={`absolute h-1.5 rounded-full ${r.atRisk ? "bg-red-500" : "bg-primary"}`}
                      style={{ width: `${Math.round(r.masteryAtExam * 100)}%` }}
                    />
                  </div>
                  <span className="w-24 shrink-0 text-right tabular-nums text-muted-foreground">
                    {Math.round(r.masteryNow * 100)}% → {Math.round(r.masteryAtExam * 100)}%
                  </span>
                </div>
              ))}
            </div>
          </PremiumCard>
        </section>
      )}

      {/* ---- Feature 5: Chronotype ---- */}
      {user && chrono && chrono.total > 0 && (
        <section className="space-y-3">
          <h2 className="flex items-center gap-2 text-lg font-semibold">
            <Clock className="h-5 w-5" /> When you&apos;re actually sharp
          </h2>
          <PremiumCard className="space-y-3">
            {!chrono.enoughData ? (
              <p className="text-sm text-muted-foreground">
                {chrono.total} answers so far — not enough to claim a time-of-day pattern yet. This stays
                blank rather than inventing one.
              </p>
            ) : (
              <>
                <p className="text-sm">
                  Sharpest around{" "}
                  <strong className="text-primary">{chrono.sharpHours.map(hourLabel).join(" and ")}</strong>
                  {chrono.worstHour != null && (
                    <> · weakest around <strong>{hourLabel(chrono.worstHour)}</strong></>
                  )}
                </p>
                <div className="space-y-1.5">
                  {chrono.byHour.map((b) => (
                    <div key={b.hour} className="flex items-center gap-3 text-sm">
                      <span className="w-14 shrink-0 tabular-nums text-muted-foreground">
                        {hourLabel(b.hour)}
                      </span>
                      <div className="h-1.5 flex-1 rounded-full bg-secondary">
                        <div
                          className={`h-1.5 rounded-full ${
                            chrono.sharpHours.includes(b.hour) ? "bg-primary" : "bg-border"
                          }`}
                          style={{ width: `${Math.round(b.accuracy * 100)}%` }}
                        />
                      </div>
                      <span className="w-20 shrink-0 text-right tabular-nums text-muted-foreground">
                        {Math.round(b.accuracy * 100)}% · n={b.n}
                      </span>
                    </div>
                  ))}
                </div>
              </>
            )}
            {chrono.fatigue && (
              <p className="border-t border-border pt-3 text-xs text-muted-foreground">
                You take{" "}
                <strong className="text-foreground">
                  {(chrono.fatigue.avgLatencyWrong / 1000).toFixed(1)}s
                </strong>{" "}
                on questions you get wrong vs{" "}
                <strong className="text-foreground">
                  {(chrono.fatigue.avgLatencyCorrect / 1000).toFixed(1)}s
                </strong>{" "}
                when right —{" "}
                {chrono.fatigue.slowerWhenWrong
                  ? "hesitation is a reliable tell that you don't know it."
                  : "you answer wrong ones fast, which suggests rushing rather than not knowing."}
              </p>
            )}
          </PremiumCard>
        </section>
      )}
      {/* ---- Evidence from YOUR data (Features 1 + 2) ---- */}
      <section className="space-y-4">
        <div>
          <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
            <Gauge className="h-6 w-6 text-primary" /> Your evidence
          </h2>
          <p className="mt-1 text-muted-foreground">
            Measured from your real answers — not a model&apos;s guess.
          </p>
        </div>

        {!user ? (
          <PremiumCard className="py-8 text-center text-muted-foreground">
            <p className="text-sm">
              <Link href="/login" className="font-medium text-primary hover:underline">Sign in</Link> and take a
              mock test — every answer is diagnosed here.
            </p>
          </PremiumCard>
        ) : !calibration || calibration.total === 0 ? (
          <PremiumCard className="py-8 text-center text-muted-foreground">
            <p className="text-sm">
              No answers recorded yet.{" "}
              <Link href="/academic/mock-tests" className="font-medium text-primary hover:underline">
                Take a mock test
              </Link>{" "}
              — rating how sure you are is what powers this.
            </p>
          </PremiumCard>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {QUADRANTS.map((q) => (
                <div key={q.k} className={`rounded-xl border p-4 ${q.tone}`}>
                  <div className="text-3xl font-bold tabular-nums">{calibration.quadrants[q.k]}</div>
                  <div className="mt-1 text-xs font-medium">{q.label}</div>
                  <div className="text-[10px] opacity-80">{q.note}</div>
                </div>
              ))}
            </div>

            <PremiumCard className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-semibold">Calibration — does your certainty match reality?</h3>
                {calibration.brier != null && (
                  <span className="text-sm text-muted-foreground">
                    Brier <strong className="tabular-nums text-foreground">{calibration.brier.toFixed(2)}</strong>{" "}
                    <span className="text-xs">(0 = perfect, lower is better)</span> · {calibration.total} answers
                  </span>
                )}
              </div>
              <div className="space-y-2">
                {calibration.bins
                  .filter((b) => b.n > 0)
                  .map((b) => {
                    const gap = b.actual - b.stated;
                    const over = gap < -0.1;
                    return (
                      <div key={b.confidence} className="flex items-center gap-3 text-sm">
                        <span className="w-24 shrink-0 text-muted-foreground">
                          {["Guess", "Unsure", "Fairly sure", "Certain"][b.confidence]}
                        </span>
                        <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-secondary">
                          <div
                            className={`h-full rounded-full ${over ? "bg-red-500" : "bg-primary"}`}
                            style={{ width: `${Math.round(b.actual * 100)}%` }}
                          />
                        </div>
                        <span className="w-32 shrink-0 text-right tabular-nums text-muted-foreground">
                          {Math.round(b.actual * 100)}% right · n={b.n}
                        </span>
                      </div>
                    );
                  })}
              </div>
              {calibration.quadrants.confidently_wrong > 0 && (
                <div className="flex items-start gap-2 rounded-lg border border-red-500/30 bg-red-500/5 p-3 text-sm">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
                  <p>
                    <strong>{calibration.quadrants.confidently_wrong}</strong> answer
                    {calibration.quadrants.confidently_wrong === 1 ? " was" : "s were"} certain-but-wrong. You
                    won&apos;t revise what you believe you already know — start there.
                  </p>
                </div>
              )}
            </PremiumCard>

            <div className="grid gap-4 lg:grid-cols-2">
              <div className="space-y-3">
                <h3 className="font-semibold">Your misconceptions, ranked</h3>
                <MisconceptionPanel items={misconceptions} />
              </div>
              <div className="space-y-3">
                <h3 className="font-semibold">Weakest concepts</h3>
                {weak.length === 0 ? (
                  <PremiumCard className="py-8 text-center text-sm text-muted-foreground">
                    Nothing measured yet.
                  </PremiumCard>
                ) : (
                  <PremiumCard className="space-y-3">
                    {weak.map((w) => (
                      <div key={w.concept_id} className="space-y-1">
                        <div className="flex items-center justify-between text-sm">
                          <span className="truncate font-medium">{w.concept_id}</span>
                          <span className="tabular-nums text-muted-foreground">
                            {Math.round(Number(w.mastery) * 100)}%
                          </span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                          <div
                            className="h-full rounded-full bg-primary"
                            style={{ width: `${Math.round(Number(w.mastery) * 100)}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </PremiumCard>
                )}
              </div>
            </div>
          </>
        )}
      </section>

      {/* ---- Feature 3: Prerequisite tracer — root cause, not symptom ---- */}
      {user && traces.length > 0 && (
        <section className="space-y-3">
          <h2 className="flex items-center gap-2 text-lg font-semibold">
            <GitBranch className="h-5 w-5" /> Root cause, not symptom
          </h2>
          {traces.map((t) => (
            <PremiumCard key={t.symptom?.conceptId} className="space-y-3">
              <p className="text-sm text-muted-foreground">{t.note}</p>
              <ol className="space-y-2">
                {[t.symptom!, ...t.chain].map((s, i) => (
                  <li key={s.conceptId} className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full text-[10px] font-bold ${
                        i === 0
                          ? "bg-secondary text-muted-foreground"
                          : i === t.chain.length
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary text-muted-foreground"
                      }`}
                    >
                      {i === 0 ? "!" : i}
                    </span>
                    <div className="flex-1">
                      <p className="text-sm font-medium">
                        {s.title}
                        <span className="ml-2 rounded-full bg-secondary px-1.5 py-0.5 text-[10px] uppercase text-muted-foreground">
                          {s.subjectId}
                        </span>
                        {s.crossSubject && (
                          <span className="ml-1.5 rounded-full bg-primary/10 px-1.5 py-0.5 text-[10px] font-semibold text-primary">
                            cross-subject
                          </span>
                        )}
                        {i === t.chain.length && i > 0 && (
                          <span className="ml-1.5 text-[10px] font-semibold text-primary">← fix this</span>
                        )}
                      </p>
                      <p className="text-xs text-muted-foreground">{s.evidence}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </PremiumCard>
          ))}
        </section>
      )}

      {/* ---- Feature 6: what the real papers actually ask ---- */}
      {patterns && patterns.pyqCount > 0 && (
        <section className="space-y-3">
          <h2 className="flex items-center gap-2 text-lg font-semibold">
            <FileText className="h-5 w-5" /> What the real papers actually ask (DSA)
          </h2>
          <PremiumCard className="space-y-4">
            <p className="text-sm text-muted-foreground">{patterns.note}</p>

            <div className="space-y-2">
              <p className="text-sm font-medium">Unit weight — declared vs what papers did</p>
              {patterns.units
                .filter((u) => u.declaredWeight > 0 || u.observedWeight > 0)
                .map((u) => {
                  const drift = u.observedWeight - u.declaredWeight;
                  return (
                    <div key={u.unit} className="flex items-center gap-3 text-sm">
                      <span className="w-40 shrink-0 truncate text-muted-foreground">
                        U{u.unit} · {u.title}
                      </span>
                      <div className="h-1.5 flex-1 rounded-full bg-secondary">
                        <div
                          className="h-1.5 rounded-full bg-primary"
                          style={{ width: `${Math.min(100, Math.round(u.observedWeight))}%` }}
                        />
                      </div>
                      <span className="w-36 shrink-0 text-right tabular-nums text-muted-foreground">
                        {Math.round(u.declaredWeight)}% → {Math.round(u.observedWeight)}%
                        {Math.abs(drift) >= 8 && (
                          <span className={drift > 0 ? "ml-1 text-amber-500" : "ml-1 text-sky-500"}>
                            {drift > 0 ? "▲" : "▼"}
                          </span>
                        )}
                      </span>
                    </div>
                  );
                })}
            </div>

            <div className="space-y-2 border-t border-border pt-3">
              <p className="text-sm font-medium">What you&apos;re asked to DO</p>
              {patterns.archetypes.slice(0, 5).map((a) => (
                <div key={a.archetype} className="flex items-center gap-3 text-sm">
                  <span className="w-36 shrink-0 text-muted-foreground">{a.archetype}</span>
                  <div className="h-1.5 flex-1 rounded-full bg-secondary">
                    <div
                      className="h-1.5 rounded-full bg-primary"
                      style={{ width: `${Math.round(a.share)}%` }}
                    />
                  </div>
                  <span className="w-28 shrink-0 text-right tabular-nums text-muted-foreground">
                    {Math.round(a.share)}% · ~{a.avgMarks.toFixed(0)} marks
                  </span>
                </div>
              ))}
            </div>

            {patterns.repeatedQuestions.length > 0 && (
              <div className="space-y-2 border-t border-border pt-3">
                <p className="text-sm font-medium">
                  Repeated across years — the highest-signal thing in the corpus
                </p>
                {patterns.repeatedQuestions.slice(0, 4).map((r, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm">
                    <span className="mt-0.5 shrink-0 rounded-full bg-primary/10 px-1.5 py-0.5 text-[10px] font-semibold text-primary">
                      {r.years.length}×
                    </span>
                    <span className="flex-1 text-muted-foreground">
                      {r.question.slice(0, 110)}
                      {r.question.length > 110 ? "…" : ""}
                    </span>
                    <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
                      {r.years.join(", ")}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </PremiumCard>
        </section>
      )}

      {/* ---- The older estimator, labelled honestly ---- */}
      <div className="flex items-start gap-2 rounded-xl border border-amber-500/30 bg-amber-500/5 p-4 text-sm">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
        <p className="text-muted-foreground">
          <strong className="text-foreground">Honesty note:</strong> the projection below comes from a model
          trained on <em>synthetic</em> students — it has never seen your data, so treat it as a formula, not a
          measurement. The evidence above is real. Replacing this with a calibrated estimate built from your own
          answers is Feature 8 in the roadmap.
        </p>
      </div>

      <IntelligenceClient />
    </div>
  );
}
