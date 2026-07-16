import "server-only";
import { getSubject } from "@/lib/academic/data";
import { subjectCatalog } from "@/lib/academic/data/catalog";
import { RTU_GRADE_BANDS } from "@/lib/academic/exam-engine";
import { mineExamPatterns, type ExamPatterns } from "@/server/services/exam-blueprint";
import { getForecast, getHonestReadiness } from "@/server/services/pkm";
import { createClient } from "@/lib/supabase/server";

/**
 * Syllabus Intelligence — turns the RTU syllabus from a document you read into
 * a paper you can predict.
 *
 * Everything is derived from data that exists: declared unit weightage, the
 * OCR'd PYQ corpus, per-topic difficulty/importance/estMinutes, and YOUR mastery
 * from the Personal Knowledge Model. Where evidence is thin it says so instead
 * of inventing a number.
 */

export interface UnitIntel {
  unit: number;
  title: string;
  declaredWeight: number;
  observedWeight: number;
  /** observed - declared: where the paper drifts from the syllabus. */
  drift: number;
  topics: number;
  studyMinutes: number;
  avgDifficulty: number;
  pyqs: number;
  mastery: number | null;
  masteryAtExam: number | null;
  atRisk: boolean;
}

export interface PredictedQuestion {
  question: string;
  unit: number;
  marks: number;
  years: number[];
  archetype: string;
  /** 0..1 — driven by repeat frequency and unit weight, not vibes. */
  likelihood: number;
  reason: string;
}

export interface RevisionItem {
  topicId: string;
  title: string;
  unit: number;
  minutes: number;
  weight: number;
  mastery: number | null;
  /** marks-at-stake per minute — the one-night triage ranking. */
  yield: number;
}

export interface SubjectIntel {
  subjectId: string;
  name: string;
  code: string;
  credits: number;
  units: UnitIntel[];
  patterns: ExamPatterns | null;
  predicted: PredictedQuestion[];
  revision: RevisionItem[];
  totals: {
    topics: number;
    studyHours: number;
    pyqs: number;
    formulas: number;
    labs: number;
    viva: number;
    mcqs: number;
  };
  difficulty: number;
  note: string;
}

const gradeFor = (pct: number) =>
  RTU_GRADE_BANDS.find((b) => pct >= b.minPercent) ?? RTU_GRADE_BANDS[RTU_GRADE_BANDS.length - 1];

/** Deep analysis for one subject. */
export async function getSubjectIntel(subjectId: string): Promise<SubjectIntel | null> {
  const subject = await getSubject(subjectId);
  if (!subject) return null;

  const meta = subjectCatalog.find((s) => s.id === subjectId);
  const patterns = await mineExamPatterns(subjectId);

  // Your mastery, keyed by topicId (concept_id == topicId).
  const masteryByTopic = new Map<string, { now: number; atExam: number }>();
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (user) {
      const forecast = await getForecast(null);
      for (const r of forecast.rows) {
        masteryByTopic.set(r.conceptId, { now: r.masteryNow, atExam: r.masteryAtExam });
      }
    }
  } catch {
    /* signed out — intel still works, just without personalisation */
  }

  // ---- unit-level intelligence ----
  const units: UnitIntel[] = (subject.units ?? []).map((u) => {
    const topics = (u.chapters ?? []).flatMap((c) => c.topics ?? []);
    const observed = patterns?.units.find((p) => p.unit === u.number)?.observedWeight ?? 0;
    const declared = u.weightage ?? 0;

    const ms = topics.map((t) => masteryByTopic.get(t.id)).filter(Boolean) as { now: number; atExam: number }[];
    const mastery = ms.length ? ms.reduce((a, m) => a + m.now, 0) / ms.length : null;
    const masteryAtExam = ms.length ? ms.reduce((a, m) => a + m.atExam, 0) / ms.length : null;

    return {
      unit: u.number,
      title: u.title,
      declaredWeight: declared,
      observedWeight: observed,
      drift: observed - declared,
      topics: topics.length,
      studyMinutes: topics.reduce((a, t) => a + (t.estMinutes ?? 60), 0),
      avgDifficulty: topics.length
        ? topics.reduce((a, t) => a + (t.difficulty ?? 3), 0) / topics.length
        : 0,
      pyqs: (subject.pyqs ?? []).filter((p) => p.unitNumber === u.number).length,
      mastery,
      masteryAtExam,
      atRisk: masteryAtExam !== null && masteryAtExam < 0.6 && Math.max(declared, observed) > 10,
    };
  });

  // ---- predicted questions: repeats + weight, with the reason stated ----
  const predicted: PredictedQuestion[] = (subject.pyqs ?? [])
    .map((p) => {
      const years = (p.years ?? p.year ?? []) as number[];
      const text = p.question ?? p.q ?? "";
      const unitWeight =
        units.find((u) => u.unit === p.unitNumber)?.observedWeight ??
        units.find((u) => u.unit === p.unitNumber)?.declaredWeight ??
        0;
      // Repeat frequency dominates; unit weight is a secondary lift.
      const repeatScore = Math.min(1, years.length / 4);
      const weightScore = Math.min(1, unitWeight / 25);
      const likelihood = Math.min(0.95, 0.65 * repeatScore + 0.35 * weightScore);
      const arch = patterns?.archetypes.find(() => true)?.archetype ?? "other";
      return {
        question: text,
        unit: p.unitNumber,
        marks: p.marks || 0,
        years: [...years].sort(),
        archetype: arch,
        likelihood,
        reason:
          years.length >= 2
            ? `Appeared in ${years.length} papers (${[...years].sort().join(", ")}) · Unit ${p.unitNumber} carries ~${Math.round(unitWeight)}% of marks`
            : `Single appearance · Unit ${p.unitNumber} carries ~${Math.round(unitWeight)}% of marks`,
      };
    })
    .filter((p) => p.question.length > 0)
    .sort((a, b) => b.likelihood - a.likelihood)
    .slice(0, 12);

  // ---- one-night revision: highest marks-at-stake per minute ----
  const revision: RevisionItem[] = (subject.units ?? [])
    .flatMap((u) => {
      const w = Math.max(u.weightage ?? 0, patterns?.units.find((p) => p.unit === u.number)?.observedWeight ?? 0);
      return (u.chapters ?? []).flatMap((c) =>
        (c.topics ?? []).map((t) => {
          const m = masteryByTopic.get(t.id)?.now ?? null;
          const minutes = t.estMinutes ?? 60;
          const gap = m === null ? 0.7 : 1 - m; // unknown => assume mostly unlearned
          const importance = (t.importance ?? 3) / 5;
          return {
            topicId: t.id,
            title: t.title,
            unit: u.number,
            minutes,
            weight: w,
            mastery: m,
            yield: (w * gap * importance) / Math.max(10, minutes),
          };
        }),
      );
    })
    .sort((a, b) => b.yield - a.yield)
    .slice(0, 15);

  const allTopics = (subject.units ?? []).flatMap((u) => (u.chapters ?? []).flatMap((c) => c.topics ?? []));

  return {
    subjectId,
    name: subject.name,
    code: subject.code,
    credits: meta?.credits ?? 3,
    units,
    patterns,
    predicted,
    revision,
    totals: {
      topics: allTopics.length,
      studyHours: Math.round(allTopics.reduce((a, t) => a + (t.estMinutes ?? 60), 0) / 60),
      pyqs: (subject.pyqs ?? []).length,
      formulas: (subject.formulas ?? []).length,
      labs: (subject.labs ?? []).length,
      viva: (subject.viva ?? []).length,
      mcqs: (subject.quizBank ?? []).length,
    },
    difficulty: allTopics.length
      ? allTopics.reduce((a, t) => a + (t.difficulty ?? 3), 0) / allTopics.length
      : 0,
    note:
      patterns?.enoughData
        ? `Paper analysis from ${patterns.pyqCount} real PYQs across ${patterns.years.length} years.`
        : `Only ${patterns?.pyqCount ?? 0} PYQs recorded — weightage falls back to the syllabus's declared values.`,
  };
}

/* -------------------------------------------------------------------------- */
/* SGPA forecast                                                               */
/* -------------------------------------------------------------------------- */

export interface SubjectMarkForecast {
  subjectId: string;
  name: string;
  credits: number;
  predictedPercent: number;
  ciLow: number;
  ciHigh: number;
  grade: string;
  points: number;
  evidenceN: number;
}

export interface SgpaForecast {
  sgpa: number;
  sgpaLow: number;
  sgpaHigh: number;
  subjects: SubjectMarkForecast[];
  totalCredits: number;
  enoughData: boolean;
  caveat: string;
}

/**
 * Credit-weighted SGPA from YOUR readiness per subject, mapped through the real
 * RTU grade bands. Reports a band, not a single number — and says plainly when
 * the evidence is too thin to mean anything.
 */
export async function forecastSgpa(subjectIds?: string[]): Promise<SgpaForecast> {
  const ids = subjectIds?.length ? subjectIds : subjectCatalog.filter((s) => s.semester === 3).map((s) => s.id);

  const subjects: SubjectMarkForecast[] = [];
  for (const id of ids) {
    const meta = subjectCatalog.find((s) => s.id === id);
    if (!meta) continue;
    const r = await getHonestReadiness(id, null);
    const band = gradeFor(r.estimate);
    subjects.push({
      subjectId: id,
      name: meta.name,
      credits: meta.credits,
      predictedPercent: r.estimate,
      ciLow: r.ciLow,
      ciHigh: r.ciHigh,
      grade: band.grade,
      points: band.points,
      evidenceN: r.evidenceN,
    });
  }

  const totalCredits = subjects.reduce((a, s) => a + s.credits, 0) || 1;
  const weighted = (pick: (s: SubjectMarkForecast) => number) =>
    subjects.reduce((a, s) => a + gradeFor(pick(s)).points * s.credits, 0) / totalCredits;

  const evidence = subjects.reduce((a, s) => a + s.evidenceN, 0);
  const enoughData = evidence >= 60;

  return {
    sgpa: Math.round(weighted((s) => s.predictedPercent) * 100) / 100,
    sgpaLow: Math.round(weighted((s) => s.ciLow) * 100) / 100,
    sgpaHigh: Math.round(weighted((s) => s.ciHigh) * 100) / 100,
    subjects: subjects.sort((a, b) => a.predictedPercent - b.predictedPercent),
    totalCredits,
    enoughData,
    caveat: enoughData
      ? "Credit-weighted through the real RTU grade bands, from your own answers. A range, not a promise."
      : `Only ${evidence} answers across these subjects — this is a very wide guess. Take mock tests to make it mean something.`,
  };
}
