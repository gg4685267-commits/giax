import "server-only";
import { createClient } from "@/lib/supabase/server";
import { MISCONCEPTIONS, misconceptionFor } from "@/lib/academic/data/misconceptions";
import { traceRootCause, type RootCause } from "@/server/services/concept-graph";

/**
 * Personal Knowledge Model — MVP slice (Features 1, 2, 7).
 *
 *  1. Misconception Engine   — a wrong answer is not a boolean; it is tagged
 *                              with WHICH wrong mental model produced it.
 *  2. Confidence Calibration — every answer carries a confidence (0..3), so we
 *                              can find the most dangerous state: confidently wrong.
 *  7. Study Autopsy          — after an attempt: marks lost -> misconception ->
 *                              concrete repair hint.
 *
 * `concept_id` == the existing question `topicId`. RLS guarantees a user only
 * ever touches their own rows; this module additionally derives identity from
 * the session and never trusts a client-supplied user id.
 */

/** confidence (0..3) -> subjective probability of being right (4-option MCQ). */
const CONF_P = [0.25, 0.45, 0.7, 0.9] as const;

export type Quadrant = "confidently_wrong" | "unsure_wrong" | "unsure_right" | "confident_right";

export function quadrantOf(correct: boolean, confidence: number): Quadrant {
  if (correct) return confidence >= 2 ? "confident_right" : "unsure_right";
  return confidence >= 2 ? "confidently_wrong" : "unsure_wrong";
}

export interface ResponseInput {
  questionId: string;
  conceptId: string;
  chosenIndex: number | null;
  correct: boolean;
  confidence: number; // 0..3
  latencyMs?: number;
}

export interface AutopsyFinding {
  misconceptionId: string | null;
  label: string;
  explanation: string;
  repairHint: string;
  conceptId: string;
  marksLost: number;
  confidentlyWrong: boolean;
}

export interface AutopsyResult {
  paperId: string;
  score: number;
  total: number;
  findings: AutopsyFinding[];
  quadrants: Record<Quadrant, number>;
  brier: number | null;
}

async function requireUser() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return { supabase, user };
}

const clamp01 = (n: number) => Math.max(0, Math.min(1, n));
const DAY_MS = 86_400_000;

/**
 * Record a whole attempt: resolves misconceptions from the tagged distractors,
 * writes the atomic responses, updates the PKM vector, and returns the autopsy.
 */
export async function recordAttempt(
  subjectId: string,
  items: ResponseInput[],
): Promise<AutopsyResult | null> {
  const { supabase, user } = await requireUser();
  if (!user || items.length === 0) return null;

  const paperId = crypto.randomUUID();

  // ---- 1+2. resolve the misconception behind each WRONG answer, then insert
  // the atomic response events. The catalogue is TS corpus data, so this is a
  // pure lookup — no round-trip.
  const rows = items.map((i) => ({
    user_id: user.id,
    question_id: i.questionId,
    concept_id: i.conceptId,
    subject_id: subjectId,
    chosen_index: i.chosenIndex,
    correct: i.correct,
    confidence: i.confidence,
    misconception_id:
      i.correct || i.chosenIndex === null
        ? null
        : misconceptionFor(i.questionId, i.chosenIndex)?.id ?? null,
    latency_ms: i.latencyMs ?? null,
    paper_id: paperId,
  }));
  const { error: insErr } = await supabase.from("responses").insert(rows);
  if (insErr) return null;

  // ---- 3. update the PKM vector (concept_state) ----------------------------
  const conceptIds = [...new Set(items.map((i) => i.conceptId))];
  const { data: existing } = await supabase
    .from("concept_state")
    .select("concept_id, mastery, stability, reps, lapses, brier_sum, brier_n, last_seen_at")
    .in("concept_id", conceptIds);

  const stateByConcept = new Map((existing ?? []).map((s) => [s.concept_id, s]));
  const now = Date.now();
  const upserts = conceptIds.map((cid) => {
    const prev = stateByConcept.get(cid);
    let mastery = prev ? Number(prev.mastery) : 0.3;
    let stability = prev ? Number(prev.stability) : 1.0;
    let reps = prev?.reps ?? 0;
    let lapses = prev?.lapses ?? 0;
    let brierSum = prev ? Number(prev.brier_sum) : 0;
    let brierN = prev?.brier_n ?? 0;
    const lastSeen = prev ? new Date(prev.last_seen_at).getTime() : now;

    for (const it of items.filter((i) => i.conceptId === cid)) {
      // Elo-ish mastery update, weighted by how sure they were.
      const expected = mastery;
      const weight = 0.15 * (1 + (0.5 * it.confidence) / 3);
      mastery = clamp01(mastery + weight * ((it.correct ? 1 : 0) - expected));
      // False certainty is punished harder than honest uncertainty.
      if (!it.correct && it.confidence >= 2) mastery = clamp01(mastery - 0.05);

      // Spacing / decay (FSRS-flavoured).
      const daysSince = Math.max(0, (now - lastSeen) / DAY_MS);
      const retention = Math.exp(-daysSince / Math.max(0.1, stability));
      if (it.correct) {
        stability = stability * (1 + 0.6 * (1 - retention));
      } else {
        stability = Math.max(0.5, stability * 0.4);
        lapses += 1;
      }

      // Calibration (Brier): how far the stated confidence was from reality.
      const p = CONF_P[Math.max(0, Math.min(3, it.confidence))];
      brierSum += (p - (it.correct ? 1 : 0)) ** 2;
      brierN += 1;
      reps += 1;
    }

    return {
      user_id: user.id,
      concept_id: cid,
      subject_id: subjectId,
      mastery,
      stability,
      reps,
      lapses,
      brier_sum: brierSum,
      brier_n: brierN,
      last_seen_at: new Date(now).toISOString(),
      updated_at: new Date(now).toISOString(),
    };
  });
  await supabase.from("concept_state").upsert(upserts, { onConflict: "user_id,concept_id" });

  // ---- 4. bump misconception strength --------------------------------------
  const hitIds = rows.map((r) => r.misconception_id).filter((v): v is string => Boolean(v));
  if (hitIds.length) {
    const counts = new Map<string, number>();
    hitIds.forEach((id) => counts.set(id, (counts.get(id) ?? 0) + 1));
    const { data: prevMs } = await supabase
      .from("misconception_state")
      .select("misconception_id, hits")
      .in("misconception_id", [...counts.keys()]);
    const prevHits = new Map((prevMs ?? []).map((m) => [m.misconception_id, m.hits]));
    await supabase.from("misconception_state").upsert(
      [...counts.entries()].map(([id, n]) => ({
        user_id: user.id,
        misconception_id: id,
        hits: (prevHits.get(id) ?? 0) + n,
        last_hit_at: new Date(now).toISOString(),
        resolved: false,
      })),
      { onConflict: "user_id,misconception_id" },
    );
  }

  // ---- 5. build the autopsy -------------------------------------------------
  const quadrants: Record<Quadrant, number> = {
    confidently_wrong: 0,
    unsure_wrong: 0,
    unsure_right: 0,
    confident_right: 0,
  };
  for (const i of items) quadrants[quadrantOf(i.correct, i.confidence)] += 1;

  const score = items.filter((i) => i.correct).length;
  const brierVals = items.map((i) => (CONF_P[i.confidence] - (i.correct ? 1 : 0)) ** 2);
  const brier = brierVals.length ? brierVals.reduce((a, b) => a + b, 0) / brierVals.length : null;

  // group the wrong answers by the misconception that produced them
  const byMisconception = new Map<string, { count: number; conceptId: string; confident: boolean }>();
  let untagged = 0;
  for (const r of rows) {
    if (r.correct) continue;
    if (!r.misconception_id) {
      untagged += 1;
      continue;
    }
    const cur = byMisconception.get(r.misconception_id) ?? {
      count: 0,
      conceptId: r.concept_id,
      confident: false,
    };
    cur.count += 1;
    if (r.confidence >= 2) cur.confident = true;
    byMisconception.set(r.misconception_id, cur);
  }

  const findings: AutopsyFinding[] = [];
  for (const [id, hit] of byMisconception) {
    const def = MISCONCEPTIONS[id];
    if (!def) continue;
    findings.push({
      misconceptionId: def.id,
      label: def.label,
      explanation: def.explanation,
      repairHint: def.repairHint,
      conceptId: def.conceptId,
      marksLost: hit.count,
      confidentlyWrong: hit.confident,
    });
  }
  if (untagged > 0) {
    findings.push({
      misconceptionId: null,
      label: `${untagged} error${untagged === 1 ? "" : "s"} not yet traced to a named misconception`,
      explanation: "These distractors aren't tagged yet, so no root cause can be named honestly.",
      repairHint: "Re-read the explanation for those questions and re-test the topic.",
      conceptId: "",
      marksLost: untagged,
      confidentlyWrong: false,
    });
  }
  // Confidently-wrong first, then by marks lost — the priority order that matters.
  findings.sort(
    (a, b) => Number(b.confidentlyWrong) - Number(a.confidentlyWrong) || b.marksLost - a.marksLost,
  );

  await supabase.from("autopsies").insert({
    user_id: user.id,
    paper_id: paperId,
    subject_id: subjectId,
    score,
    total: items.length,
    findings: JSON.parse(JSON.stringify(findings)),
  });

  return { paperId, score, total: items.length, findings, quadrants, brier };
}

/* ------------------------------ read models -------------------------------- */

export interface CalibrationReport {
  brier: number | null;
  total: number;
  quadrants: Record<Quadrant, number>;
  bins: { confidence: number; stated: number; actual: number; n: number }[];
}

/** Feature 2: how well does your certainty match reality? */
export async function getCalibration(windowDays = 90): Promise<CalibrationReport> {
  const empty: CalibrationReport = {
    brier: null,
    total: 0,
    quadrants: { confidently_wrong: 0, unsure_wrong: 0, unsure_right: 0, confident_right: 0 },
    bins: [],
  };
  const { supabase, user } = await requireUser();
  if (!user) return empty;

  const since = new Date(Date.now() - windowDays * DAY_MS).toISOString();
  const { data } = await supabase
    .from("responses")
    .select("correct, confidence")
    .gte("created_at", since)
    .limit(5000);
  if (!data || data.length === 0) return empty;

  const quadrants = { ...empty.quadrants };
  const bins = [0, 1, 2, 3].map((c) => ({ confidence: c, stated: CONF_P[c], actual: 0, n: 0 }));
  let brierSum = 0;

  for (const r of data) {
    quadrants[quadrantOf(r.correct, r.confidence)] += 1;
    const b = bins[Math.max(0, Math.min(3, r.confidence))];
    b.n += 1;
    if (r.correct) b.actual += 1;
    brierSum += (CONF_P[r.confidence] - (r.correct ? 1 : 0)) ** 2;
  }
  for (const b of bins) b.actual = b.n ? b.actual / b.n : 0;

  return { brier: brierSum / data.length, total: data.length, quadrants, bins };
}

export interface MisconceptionRow {
  id: string;
  label: string;
  explanation: string;
  repairHint: string;
  conceptId: string;
  subjectId: string;
  hits: number;
  lastHitAt: string;
}

/** Feature 1: your ranked wrong mental models. */
export async function getMisconceptions(limit = 25): Promise<MisconceptionRow[]> {
  const { supabase, user } = await requireUser();
  if (!user) return [];

  const { data: state } = await supabase
    .from("misconception_state")
    .select("misconception_id, hits, last_hit_at")
    .eq("resolved", false)
    .order("hits", { ascending: false })
    .limit(limit);
  if (!state || state.length === 0) return [];

  // Join per-user state against the TS corpus catalogue.
  return state
    .map((s) => {
      const d = MISCONCEPTIONS[s.misconception_id];
      if (!d) return null;
      return {
        id: d.id,
        label: d.label,
        explanation: d.explanation,
        repairHint: d.repairHint,
        conceptId: d.conceptId,
        subjectId: d.subjectId,
        hits: s.hits,
        lastHitAt: s.last_hit_at,
      };
    })
    .filter((r): r is MisconceptionRow => r !== null);
}

/** Mark a misconception as repaired (student-driven, never automatic). */
export async function resolveMisconception(id: string) {
  const { supabase, user } = await requireUser();
  if (!user) return { ok: false as const };
  await supabase
    .from("misconception_state")
    .update({ resolved: true })
    .eq("user_id", user.id)
    .eq("misconception_id", id);
  return { ok: true as const };
}

/** Weakest concepts by mastery — feeds the "what to fix next" surfaces. */
export async function getWeakConcepts(limit = 10) {
  const { supabase, user } = await requireUser();
  if (!user) return [];
  const { data } = await supabase
    .from("concept_state")
    .select("concept_id, subject_id, mastery, stability, reps, lapses")
    .order("mastery", { ascending: true })
    .limit(limit);
  return data ?? [];
}

/* ========================================================================== */
/* Feature 4 — Retention Forecaster                                            */
/* Projects each concept FORWARD along its own fitted decay curve, so the      */
/* question stops being "what do I know today?" and becomes "what will I still */
/* know on exam day?" — the only question that actually matters.               */
/* ========================================================================== */

export interface ForecastRow {
  conceptId: string;
  subjectId: string;
  masteryNow: number;
  masteryAtExam: number;
  retention: number;
  stability: number;
  atRisk: boolean;
}

export interface ForecastReport {
  examDate: string | null;
  daysUntil: number;
  rows: ForecastRow[];
  atRiskCount: number;
  averageNow: number;
  averageAtExam: number;
}

export async function getForecast(examDate?: string | null): Promise<ForecastReport> {
  const empty: ForecastReport = {
    examDate: examDate ?? null,
    daysUntil: 0,
    rows: [],
    atRiskCount: 0,
    averageNow: 0,
    averageAtExam: 0,
  };
  const { supabase, user } = await requireUser();
  if (!user) return empty;

  const { data } = await supabase
    .from("concept_state")
    .select("concept_id, subject_id, mastery, stability, last_seen_at")
    .limit(1000);
  if (!data || data.length === 0) return empty;

  const target = examDate ? new Date(examDate).getTime() : Date.now() + 21 * DAY_MS;
  const daysUntil = Math.max(0, (target - Date.now()) / DAY_MS);

  const rows: ForecastRow[] = data.map((c) => {
    const stability = Math.max(0.1, Number(c.stability));
    const masteryNow = Number(c.mastery);
    // Days of decay counted from the LAST time this concept was actually seen.
    const idleDays = Math.max(0, (Date.now() - new Date(c.last_seen_at).getTime()) / DAY_MS);
    const retention = Math.exp(-(idleDays + daysUntil) / stability);
    const masteryAtExam = clamp01(masteryNow * retention);
    return {
      conceptId: c.concept_id,
      subjectId: c.subject_id,
      masteryNow,
      masteryAtExam,
      retention,
      stability,
      atRisk: masteryAtExam < 0.6,
    };
  });

  rows.sort((a, b) => a.masteryAtExam - b.masteryAtExam);
  const avg = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0);

  return {
    examDate: examDate ?? null,
    daysUntil: Math.round(daysUntil),
    rows,
    atRiskCount: rows.filter((r) => r.atRisk).length,
    averageNow: avg(rows.map((r) => r.masteryNow)),
    averageAtExam: avg(rows.map((r) => r.masteryAtExam)),
  };
}

/* ========================================================================== */
/* Feature 5 — Chronotype / fatigue                                            */
/* Your accuracy is not constant across the day. This measures WHEN you are    */
/* actually sharp, and how fast you decay inside a single session.             */
/* ========================================================================== */

export interface ChronotypeReport {
  total: number;
  byHour: { hour: number; accuracy: number; n: number }[];
  sharpHours: number[];
  bestHour: number | null;
  worstHour: number | null;
  fatigue: { slowerWhenWrong: boolean; avgLatencyCorrect: number; avgLatencyWrong: number } | null;
  /** Honest guard: below this we refuse to claim a pattern. */
  enoughData: boolean;
}

const MIN_PER_HOUR = 5;
const MIN_TOTAL = 40;

export async function getChronotype(): Promise<ChronotypeReport> {
  const empty: ChronotypeReport = {
    total: 0,
    byHour: [],
    sharpHours: [],
    bestHour: null,
    worstHour: null,
    fatigue: null,
    enoughData: false,
  };
  const { supabase, user } = await requireUser();
  if (!user) return empty;

  const { data } = await supabase
    .from("responses")
    .select("correct, created_at, latency_ms")
    .limit(5000);
  if (!data || data.length === 0) return empty;

  const buckets = new Map<number, { hits: number; n: number }>();
  let latCorrect = 0, nCorrect = 0, latWrong = 0, nWrong = 0;

  for (const r of data) {
    const h = new Date(r.created_at).getHours();
    const b = buckets.get(h) ?? { hits: 0, n: 0 };
    b.n += 1;
    if (r.correct) b.hits += 1;
    buckets.set(h, b);

    if (r.latency_ms != null) {
      if (r.correct) { latCorrect += r.latency_ms; nCorrect += 1; }
      else { latWrong += r.latency_ms; nWrong += 1; }
    }
  }

  const byHour = [...buckets.entries()]
    .filter(([, b]) => b.n >= MIN_PER_HOUR)
    .map(([hour, b]) => ({ hour, accuracy: b.hits / b.n, n: b.n }))
    .sort((a, b) => a.hour - b.hour);

  const enoughData = data.length >= MIN_TOTAL && byHour.length >= 3;
  const ranked = [...byHour].sort((a, b) => b.accuracy - a.accuracy);

  return {
    total: data.length,
    byHour,
    // Only claim "sharp hours" once there is enough evidence to mean anything.
    sharpHours: enoughData ? ranked.slice(0, 2).map((r) => r.hour) : [],
    bestHour: enoughData ? ranked[0]?.hour ?? null : null,
    worstHour: enoughData ? ranked[ranked.length - 1]?.hour ?? null : null,
    fatigue:
      nCorrect > 0 && nWrong > 0
        ? {
            avgLatencyCorrect: Math.round(latCorrect / nCorrect),
            avgLatencyWrong: Math.round(latWrong / nWrong),
            slowerWhenWrong: latWrong / nWrong > latCorrect / nCorrect,
          }
        : null,
    enoughData,
  };
}

/* ========================================================================== */
/* Feature 8 — Honest Readiness                                                */
/* Replaces the synthetic-trained Ridge model. Built ONLY from your own data,  */
/* returns an interval (never a verdict), names its drivers, and records every */
/* prediction so it can later be scored against your real marks.               */
/* ========================================================================== */

export interface ReadinessDriver {
  label: string;
  effect: number; // signed contribution, percentage points
}

export interface HonestReadiness {
  estimate: number; // 0..100
  ciLow: number;
  ciHigh: number;
  evidenceN: number;
  drivers: ReadinessDriver[];
  caveat: string;
  enoughData: boolean;
}

export async function getHonestReadiness(
  subjectId?: string,
  examDate?: string | null,
): Promise<HonestReadiness> {
  const { user } = await requireUser();
  const none: HonestReadiness = {
    estimate: 0,
    ciLow: 0,
    ciHigh: 0,
    evidenceN: 0,
    drivers: [],
    caveat: "No evidence yet — answer some questions and this becomes measurable.",
    enoughData: false,
  };
  if (!user) return none;

  const [forecast, calibration] = await Promise.all([getForecast(examDate), getCalibration(90)]);
  let rows = forecast.rows;
  if (subjectId) rows = rows.filter((r) => r.subjectId === subjectId);
  if (rows.length === 0) return none;

  // Core estimate: projected mastery at the exam, not mastery today.
  const base = rows.reduce((a, r) => a + r.masteryAtExam, 0) / rows.length;
  let estimate = base * 100;

  const drivers: ReadinessDriver[] = [];

  // Over-confidence penalty: if you think you know more than you do, the raw
  // mastery number is itself inflated. Brier > 0.25 is poorly calibrated.
  const brier = calibration.brier ?? 0;
  if (calibration.total >= 20 && brier > 0.25) {
    const penalty = Math.min(12, (brier - 0.25) * 40);
    estimate -= penalty;
    drivers.push({ label: `Over-confidence (Brier ${brier.toFixed(2)})`, effect: -penalty });
  }

  // Confidently-wrong answers are actively dangerous: they don't get revised.
  const cw = calibration.quadrants.confidently_wrong;
  if (cw > 0 && calibration.total > 0) {
    const share = cw / calibration.total;
    const penalty = Math.min(10, share * 30);
    estimate -= penalty;
    drivers.push({ label: `${cw} confidently-wrong answers`, effect: -penalty });
  }

  // Decay drag: how much you're projected to lose between now and the exam.
  const decayLoss = (forecast.averageNow - forecast.averageAtExam) * 100;
  if (decayLoss > 1) {
    drivers.push({ label: `Forgetting before exam (${forecast.daysUntil}d)`, effect: -decayLoss });
  }
  if (forecast.atRiskCount > 0) {
    drivers.push({ label: `${forecast.atRiskCount} concepts below 60% at exam`, effect: 0 });
  }

  estimate = Math.max(0, Math.min(100, estimate));

  // Uncertainty shrinks as evidence grows. With n=1 and little data this band is
  // deliberately wide — a narrow band here would be a lie.
  const evidenceN = calibration.total;
  const spread = Math.max(4, 40 / Math.sqrt(Math.max(1, evidenceN)));
  const ciLow = Math.max(0, estimate - spread);
  const ciHigh = Math.min(100, estimate + spread);
  const enoughData = evidenceN >= 30 && rows.length >= 5;

  drivers.sort((a, b) => Math.abs(b.effect) - Math.abs(a.effect));

  return {
    estimate: Math.round(estimate),
    ciLow: Math.round(ciLow),
    ciHigh: Math.round(ciHigh),
    evidenceN,
    drivers: drivers.slice(0, 5),
    caveat: enoughData
      ? "Built only from your own answers. It is an estimate with an interval — not a verdict."
      : `Only ${evidenceN} answers so far, so this band is wide. It narrows as you practise.`,
    enoughData,
  };
}

/* ========================================================================== */
/* Feature 3 — Prerequisite Tracer (root cause, not symptom)                   */
/* ========================================================================== */

/** Trace a failed concept upstream through the syllabus DAG using YOUR mastery. */
export async function traceConcept(conceptId: string): Promise<RootCause | null> {
  const { supabase, user } = await requireUser();
  if (!user) return null;

  const { data } = await supabase
    .from("concept_state")
    .select("concept_id, mastery")
    .limit(2000);
  const mastery = new Map<string, number>((data ?? []).map((r) => [r.concept_id, Number(r.mastery)]));
  return traceRootCause(conceptId, mastery);
}

/** Root-cause the weakest concepts in one pass (used by the Readiness page). */
export async function traceWeakest(limit = 3): Promise<RootCause[]> {
  const { supabase, user } = await requireUser();
  if (!user) return [];

  const { data } = await supabase
    .from("concept_state")
    .select("concept_id, mastery")
    .order("mastery", { ascending: true })
    .limit(2000);
  if (!data || data.length === 0) return [];

  const mastery = new Map<string, number>(data.map((r) => [r.concept_id, Number(r.mastery)]));
  const targets = data.slice(0, limit);
  const traces = await Promise.all(targets.map((t) => traceRootCause(t.concept_id, mastery)));
  // Only surface traces that actually found a deeper cause.
  return traces.filter((t) => !t.isSymptomTheRoot);
}

/** Persist a prediction so it can later be scored against a real mark. */
export async function snapshotReadiness(
  subjectId: string,
  examDate: string | null,
  r: HonestReadiness,
) {
  const { supabase, user } = await requireUser();
  if (!user) return { ok: false as const };
  await supabase.from("readiness_snapshots").insert({
    user_id: user.id,
    subject_id: subjectId,
    exam_date: examDate,
    predicted: r.estimate,
    ci_low: r.ciLow,
    ci_high: r.ciHigh,
    evidence_n: r.evidenceN,
  });
  return { ok: true as const };
}
