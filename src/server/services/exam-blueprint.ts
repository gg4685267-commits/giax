import "server-only";
import { getSubject } from "@/lib/academic/data";
import type { PYQ } from "@/lib/academic/types";

/**
 * Feature 6 — Exam Simulator.
 *
 * Mines the REAL previous-year-question corpus (OCR'd RTU papers) for the actual
 * physics of the paper: which units carry the marks, which question archetypes
 * recur, and how often. A generated paper then mirrors that distribution instead
 * of drawing at random — and is biased toward the concepts the PKM says are at
 * risk.
 *
 * Everything here is derived from data that exists. Where the corpus is thin,
 * the report says so rather than inventing a pattern.
 */

export type Archetype =
  | "derive/prove"
  | "trace/execute"
  | "compare/contrast"
  | "define/explain"
  | "numerical"
  | "design/implement"
  | "other";

/** Classify a question by what it actually ASKS you to do. */
export function classifyArchetype(text: string): Archetype {
  const t = text.toLowerCase();
  if (/\b(derive|prove|show that|verify)\b/.test(t)) return "derive/prove";
  if (/\b(trace|simulate|dry run|execute|step[- ]by[- ]step|apply the algorithm)\b/.test(t))
    return "trace/execute";
  if (/\b(compare|contrast|difference|differentiate|versus|vs\.?)\b/.test(t)) return "compare/contrast";
  if (/\b(calculate|compute|find the value|evaluate|how many|determine)\b/.test(t)) return "numerical";
  if (/\b(write a program|implement|design|construct|draw)\b/.test(t)) return "design/implement";
  if (/\b(what is|define|explain|describe|discuss|state)\b/.test(t)) return "define/explain";
  return "other";
}

export interface UnitWeight {
  unit: number;
  title: string;
  /** Declared syllabus weightage (%) — what RTU says. */
  declaredWeight: number;
  /** Observed share of PYQ marks (%) — what the papers actually did. */
  observedWeight: number;
  questions: number;
  marks: number;
}

export interface ArchetypeStat {
  archetype: Archetype;
  count: number;
  share: number;
  avgMarks: number;
}

export interface ExamPatterns {
  subjectId: string;
  pyqCount: number;
  units: UnitWeight[];
  archetypes: ArchetypeStat[];
  years: number[];
  repeatedQuestions: { question: string; years: number[]; marks: number }[];
  /** Honest guard — below this, don't present the distribution as meaningful. */
  enoughData: boolean;
  note: string;
}

const text = (p: PYQ) => p.question ?? p.q ?? "";
const yearsOf = (p: PYQ) => p.years ?? p.year ?? [];

/** Mine the real PYQ corpus for this subject's paper structure. */
export async function mineExamPatterns(subjectId: string): Promise<ExamPatterns | null> {
  const subject = await getSubject(subjectId);
  if (!subject) return null;

  const pyqs = subject.pyqs ?? [];
  const totalMarks = pyqs.reduce((a, p) => a + (p.marks || 0), 0);

  // ---- unit weighting: declared (syllabus) vs observed (actual papers) ----
  const units: UnitWeight[] = (subject.units ?? []).map((u) => {
    const inUnit = pyqs.filter((p) => p.unitNumber === u.number);
    const marks = inUnit.reduce((a, p) => a + (p.marks || 0), 0);
    return {
      unit: u.number,
      title: u.title,
      declaredWeight: u.weightage ?? 0,
      observedWeight: totalMarks ? (marks / totalMarks) * 100 : 0,
      questions: inUnit.length,
      marks,
    };
  });

  // ---- archetype mix: what the paper asks you to DO ----
  const byArch = new Map<Archetype, { count: number; marks: number }>();
  for (const p of pyqs) {
    const a = classifyArchetype(text(p));
    const cur = byArch.get(a) ?? { count: 0, marks: 0 };
    cur.count += 1;
    cur.marks += p.marks || 0;
    byArch.set(a, cur);
  }
  const archetypes: ArchetypeStat[] = [...byArch.entries()]
    .map(([archetype, v]) => ({
      archetype,
      count: v.count,
      share: pyqs.length ? (v.count / pyqs.length) * 100 : 0,
      avgMarks: v.count ? v.marks / v.count : 0,
    }))
    .sort((a, b) => b.count - a.count);

  // ---- repeats: the highest-signal thing in any PYQ corpus ----
  const repeatedQuestions = pyqs
    .filter((p) => yearsOf(p).length >= 2)
    .map((p) => ({ question: text(p), years: [...yearsOf(p)].sort(), marks: p.marks || 0 }))
    .sort((a, b) => b.years.length - a.years.length)
    .slice(0, 8);

  const years = [...new Set(pyqs.flatMap(yearsOf))].sort();
  const enoughData = pyqs.length >= 10;

  return {
    subjectId,
    pyqCount: pyqs.length,
    units,
    archetypes,
    years,
    repeatedQuestions,
    enoughData,
    note: enoughData
      ? `Mined from ${pyqs.length} real previous-year questions across ${years.length} exam years.`
      : `Only ${pyqs.length} PYQs recorded for this subject — too few to call this the paper's true shape.`,
  };
}

/* -------------------------------------------------------------------------- */
/* Blueprint generation                                                        */
/* -------------------------------------------------------------------------- */

export interface BlueprintSlot {
  unit: number;
  unitTitle: string;
  questionCount: number;
  /** Share of the paper this unit should occupy (%). */
  weight: number;
  /** Concepts in this unit the PKM flags as at-risk. */
  targetedConcepts: string[];
}

export interface ExamBlueprint {
  subjectId: string;
  totalQuestions: number;
  slots: BlueprintSlot[];
  basis: "observed" | "declared";
  note: string;
}

/**
 * Build a paper blueprint that mirrors the real unit weighting, biased toward
 * at-risk concepts. Uses OBSERVED weights when the PYQ corpus is rich enough,
 * otherwise falls back to the syllabus's declared weightage — and says which.
 */
export async function generateBlueprint(
  subjectId: string,
  totalQuestions: number,
  atRiskConcepts: string[] = [],
): Promise<ExamBlueprint | null> {
  const patterns = await mineExamPatterns(subjectId);
  if (!patterns) return null;

  const basis: "observed" | "declared" = patterns.enoughData ? "observed" : "declared";
  const weightOf = (u: UnitWeight) => (basis === "observed" ? u.observedWeight : u.declaredWeight);

  const usable = patterns.units.filter((u) => weightOf(u) > 0);
  const totalWeight = usable.reduce((a, u) => a + weightOf(u), 0) || 1;

  // Largest-remainder apportionment so the counts actually sum to totalQuestions.
  const raw = usable.map((u) => ({ u, exact: (weightOf(u) / totalWeight) * totalQuestions }));
  const slots = raw.map((r) => ({ ...r, base: Math.floor(r.exact) }));
  let remaining = totalQuestions - slots.reduce((a, s) => a + s.base, 0);
  slots.sort((a, b) => b.exact - b.base - (a.exact - a.base));
  for (let i = 0; i < slots.length && remaining > 0; i++, remaining--) slots[i].base += 1;

  const atRisk = new Set(atRiskConcepts);
  const built: BlueprintSlot[] = slots
    .map((s) => ({
      unit: s.u.unit,
      unitTitle: s.u.title,
      questionCount: s.base,
      weight: Math.round(weightOf(s.u) * 10) / 10,
      targetedConcepts: [...atRisk].filter((c) => c.includes(`-u${s.u.unit}-`)),
    }))
    .filter((s) => s.questionCount > 0)
    .sort((a, b) => a.unit - b.unit);

  return {
    subjectId,
    totalQuestions,
    slots: built,
    basis,
    note:
      basis === "observed"
        ? `Weighted by what ${patterns.pyqCount} real papers actually asked, not by the syllabus's stated weightage.`
        : `PYQ corpus is thin (${patterns.pyqCount} questions), so this falls back to the syllabus's declared weightage.`,
  };
}
