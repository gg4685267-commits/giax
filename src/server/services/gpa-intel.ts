import "server-only";
import { createClient } from "@/lib/supabase/server";
import { subjectCatalog } from "@/lib/academic/data/catalog";
import { RTU_GRADE_BANDS } from "@/lib/academic/exam-engine";

/**
 * GPA Intelligence — real RTU marks maths.
 *
 * RTU marks a subject as internal + external (typically 20 + 80). The grade
 * comes from the TOTAL percentage, the grade point from the official bands, and
 * SGPA is credit-weighted. CGPA is credit-weighted across semesters.
 *
 * The genuinely useful part isn't reporting SGPA — it's the reverse solve:
 * "I have 14/20 internal in DBMS. What do I need in the final to reach 8.5?"
 */

export interface ResultRow {
  id: string;
  semester: number;
  subjectId: string;
  subjectName: string;
  credits: number;
  internalMarks: number | null;
  internalMax: number;
  externalMarks: number | null;
  externalMax: number;
  /** Total % when both halves are known. */
  percent: number | null;
  grade: string | null;
  points: number | null;
  complete: boolean;
}

export interface SemesterSummary {
  semester: number;
  sgpa: number | null;
  credits: number;
  completed: number;
  total: number;
  rows: ResultRow[];
}

export interface GpaIntel {
  semesters: SemesterSummary[];
  cgpa: number | null;
  totalCredits: number;
  /** RTU: percentage ≈ (CGPA − 0.75) × 10 */
  approxPercent: number | null;
  backlogs: ResultRow[];
  hasData: boolean;
}

export const gradeFor = (pct: number) =>
  RTU_GRADE_BANDS.find((b) => pct >= b.minPercent) ?? RTU_GRADE_BANDS[RTU_GRADE_BANDS.length - 1];

function toRow(r: {
  id: string; semester: number; subject_id: string; subject_name: string | null;
  credits: number; internal_marks: number | null; internal_max: number;
  external_marks: number | null; external_max: number;
}): ResultRow {
  const meta = subjectCatalog.find((s) => s.id === r.subject_id);
  const hasBoth = r.internal_marks !== null && r.external_marks !== null;
  const max = Number(r.internal_max) + Number(r.external_max);
  const percent = hasBoth && max > 0
    ? ((Number(r.internal_marks) + Number(r.external_marks)) / max) * 100
    : null;
  const band = percent !== null ? gradeFor(percent) : null;

  return {
    id: r.id,
    semester: r.semester,
    subjectId: r.subject_id,
    subjectName: r.subject_name ?? meta?.name ?? r.subject_id.toUpperCase(),
    credits: Number(r.credits),
    internalMarks: r.internal_marks === null ? null : Number(r.internal_marks),
    internalMax: Number(r.internal_max),
    externalMarks: r.external_marks === null ? null : Number(r.external_marks),
    externalMax: Number(r.external_max),
    percent,
    grade: band?.grade ?? null,
    points: band?.points ?? null,
    complete: hasBoth,
  };
}

export async function getGpaIntel(): Promise<GpaIntel> {
  const empty: GpaIntel = {
    semesters: [], cgpa: null, totalCredits: 0, approxPercent: null, backlogs: [], hasData: false,
  };

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return empty;

  const { data } = await supabase
    .from("semester_results")
    .select("id, semester, subject_id, subject_name, credits, internal_marks, internal_max, external_marks, external_max")
    .order("semester", { ascending: true })
    .limit(200);
  if (!data || data.length === 0) return empty;

  const rows = data.map(toRow);

  const bySem = new Map<number, ResultRow[]>();
  for (const r of rows) {
    const list = bySem.get(r.semester) ?? [];
    list.push(r);
    bySem.set(r.semester, list);
  }

  const semesters: SemesterSummary[] = [...bySem.entries()]
    .map(([semester, list]) => {
      const done = list.filter((r) => r.complete);
      const credits = done.reduce((a, r) => a + r.credits, 0);
      const sgpa = credits
        ? done.reduce((a, r) => a + (r.points ?? 0) * r.credits, 0) / credits
        : null;
      return {
        semester,
        sgpa: sgpa === null ? null : Math.round(sgpa * 100) / 100,
        credits,
        completed: done.length,
        total: list.length,
        rows: list.sort((a, b) => (a.percent ?? 999) - (b.percent ?? 999)),
      };
    })
    .sort((a, b) => a.semester - b.semester);

  const done = rows.filter((r) => r.complete);
  const totalCredits = done.reduce((a, r) => a + r.credits, 0);
  const cgpa = totalCredits
    ? Math.round((done.reduce((a, r) => a + (r.points ?? 0) * r.credits, 0) / totalCredits) * 100) / 100
    : null;

  return {
    semesters,
    cgpa,
    totalCredits,
    approxPercent: cgpa === null ? null : Math.round((cgpa - 0.75) * 10 * 100) / 100,
    backlogs: done.filter((r) => (r.points ?? 0) === 0),
    hasData: true,
  };
}

/* -------------------------------------------------------------------------- */
/* The reverse solve — the actually useful part                                */
/* -------------------------------------------------------------------------- */

export interface TargetRequirement {
  subjectId: string;
  subjectName: string;
  credits: number;
  internalMarks: number | null;
  internalMax: number;
  externalMax: number;
  /** Marks needed in the external paper to hit the target grade. */
  externalNeeded: number | null;
  neededPercentOfPaper: number | null;
  targetGrade: string;
  feasible: boolean;
  note: string;
}

export interface TargetPlan {
  targetSgpa: number;
  achievable: boolean;
  requiredAvgPoints: number;
  requirements: TargetRequirement[];
  note: string;
}

/**
 * Given a target SGPA for a semester, work out what each incomplete subject
 * needs in its FINAL paper — accounting for internal marks already banked.
 */
export async function solveForTargetSgpa(semester: number, targetSgpa: number): Promise<TargetPlan> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const none: TargetPlan = {
    targetSgpa, achievable: false, requiredAvgPoints: 0, requirements: [],
    note: "Sign in and add your subjects to plan a target.",
  };
  if (!user) return none;

  const { data } = await supabase
    .from("semester_results")
    .select("id, semester, subject_id, subject_name, credits, internal_marks, internal_max, external_marks, external_max")
    .eq("semester", semester);
  if (!data || data.length === 0) {
    return { ...none, note: `No subjects recorded for semester ${semester} yet.` };
  }

  const rows = data.map(toRow);
  const totalCredits = rows.reduce((a, r) => a + r.credits, 0) || 1;

  // Points already locked in by completed subjects.
  const lockedPoints = rows.filter((r) => r.complete).reduce((a, r) => a + (r.points ?? 0) * r.credits, 0);
  const pending = rows.filter((r) => !r.complete);
  const pendingCredits = pending.reduce((a, r) => a + r.credits, 0);

  if (pendingCredits === 0) {
    return {
      targetSgpa, achievable: lockedPoints / totalCredits >= targetSgpa, requiredAvgPoints: 0, requirements: [],
      note: "Every subject this semester already has both internal and external marks — the SGPA is final.",
    };
  }

  // Average grade point needed across the remaining credits.
  const neededPoints = targetSgpa * totalCredits - lockedPoints;
  const requiredAvgPoints = neededPoints / pendingCredits;
  const achievable = requiredAvgPoints <= 10;

  // Lowest band that meets the required average.
  const targetBand =
    [...RTU_GRADE_BANDS].reverse().find((b) => b.points >= requiredAvgPoints) ?? RTU_GRADE_BANDS[0];

  const requirements: TargetRequirement[] = pending.map((r) => {
    const totalMax = r.internalMax + r.externalMax;
    const internal = r.internalMarks;

    if (internal === null) {
      return {
        subjectId: r.subjectId, subjectName: r.subjectName, credits: r.credits,
        internalMarks: null, internalMax: r.internalMax, externalMax: r.externalMax,
        externalNeeded: null, neededPercentOfPaper: null, targetGrade: targetBand.grade,
        feasible: true,
        note: "Add your internal marks and this becomes an exact number.",
      };
    }

    // total% >= band.minPercent  ->  external >= band.min/100 * totalMax - internal
    const needed = (targetBand.minPercent / 100) * totalMax - internal;
    const externalNeeded = Math.max(0, Math.ceil(needed));
    const feasible = externalNeeded <= r.externalMax;

    return {
      subjectId: r.subjectId, subjectName: r.subjectName, credits: r.credits,
      internalMarks: internal, internalMax: r.internalMax, externalMax: r.externalMax,
      externalNeeded: feasible ? externalNeeded : null,
      neededPercentOfPaper: feasible ? Math.round((externalNeeded / r.externalMax) * 100) : null,
      targetGrade: targetBand.grade,
      feasible,
      note: feasible
        ? `Need ${externalNeeded}/${r.externalMax} in the final for a ${targetBand.grade} (internal ${internal}/${r.internalMax} already banked).`
        : `Not reachable: even ${r.externalMax}/${r.externalMax} in the final leaves you short of a ${targetBand.grade}.`,
    };
  });

  return {
    targetSgpa,
    achievable: achievable && requirements.every((r) => r.feasible),
    requiredAvgPoints: Math.round(requiredAvgPoints * 100) / 100,
    requirements: requirements.sort((a, b) => (b.externalNeeded ?? 0) - (a.externalNeeded ?? 0)),
    note: achievable
      ? `You need an average of ${requiredAvgPoints.toFixed(2)} grade points across the remaining ${pendingCredits} credits.`
      : `Not reachable: ${requiredAvgPoints.toFixed(2)} average points is above the maximum of 10.`,
  };
}

/* --------------------------------- writes --------------------------------- */

export async function upsertResult(input: {
  semester: number; subjectId: string; credits: number;
  internalMarks: number | null; internalMax: number;
  externalMarks: number | null; externalMax: number;
}) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { ok: false as const, error: "Not signed in" };

  const meta = subjectCatalog.find((s) => s.id === input.subjectId);
  const { error } = await supabase.from("semester_results").upsert(
    {
      user_id: user.id,
      semester: input.semester,
      subject_id: input.subjectId,
      subject_name: meta?.name ?? input.subjectId,
      credits: input.credits,
      internal_marks: input.internalMarks,
      internal_max: input.internalMax,
      external_marks: input.externalMarks,
      external_max: input.externalMax,
    },
    { onConflict: "user_id,semester,subject_id" },
  );
  if (error) return { ok: false as const, error: "Could not save result" };
  return { ok: true as const };
}

export async function deleteResult(id: string) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { ok: false as const };
  await supabase.from("semester_results").delete().eq("id", id).eq("user_id", user.id);
  return { ok: true as const };
}
