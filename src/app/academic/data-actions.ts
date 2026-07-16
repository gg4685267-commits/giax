"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { enforceRateLimit } from "@/server/ratelimit";
import * as data from "@/server/services/academic-data";

const id64 = z.string().trim().min(1).max(64);
const title200 = z.string().trim().min(1).max(200);

export async function logStudySessionAction(subjectId: unknown, minutes: unknown, topic?: unknown) {
  await enforceRateLimit("compute", 120);
  const s = id64.parse(subjectId);
  const m = z.coerce.number().int().min(1).max(1440).parse(minutes);
  const t = z.string().trim().max(200).optional().parse(topic ?? undefined);
  const res = await data.logStudySession(s, m, t);
  revalidatePath("/academic/study-log");
  return res;
}

export async function recordQuizAttemptAction(subjectId: unknown, score: unknown, total: unknown) {
  await enforceRateLimit("compute", 120);
  const s = id64.parse(subjectId);
  const sc = z.coerce.number().int().min(0).max(10000).parse(score);
  const tot = z.coerce.number().int().min(0).max(10000).parse(total);
  const res = await data.recordQuizAttempt(s, sc, tot);
  revalidatePath("/academic/quiz-history");
  return res;
}

export async function toggleSavedItemAction(kind: unknown, refId: unknown, title: unknown) {
  await enforceRateLimit("compute", 120);
  const k = z.enum(["subject", "topic", "formula", "pyq", "lab"]).parse(kind);
  const r = id64.parse(refId);
  const t = title200.parse(title);
  const res = await data.toggleSavedItem(k, r, t);
  revalidatePath("/academic/saved");
  return res;
}

export async function createGoalAction(title: unknown, targetMinutes: unknown, subjectId?: unknown, dueDate?: unknown) {
  await enforceRateLimit("compute", 60);
  const t = title200.parse(title);
  const m = z.coerce.number().int().min(0).max(100000).parse(targetMinutes);
  const s = z.string().trim().max(64).optional().parse(subjectId ?? undefined);
  const d = z.string().trim().max(10).optional().parse(dueDate ?? undefined);
  const res = await data.createGoal(t, m, s, d);
  revalidatePath("/academic/goals");
  return res;
}

export async function toggleGoalAction(id: unknown, completed: unknown) {
  await enforceRateLimit("compute", 120);
  const res = await data.toggleGoal(id64.parse(id), z.boolean().parse(completed));
  revalidatePath("/academic/goals");
  return res;
}

export async function deleteGoalAction(id: unknown) {
  await enforceRateLimit("compute", 120);
  const res = await data.deleteGoal(id64.parse(id));
  revalidatePath("/academic/goals");
  return res;
}

const prefsSchema = z.object({
  daily_goal_minutes: z.coerce.number().int().min(0).max(1440).optional(),
  default_session_minutes: z.coerce.number().int().min(5).max(240).optional(),
  target_exam_date: z.string().trim().max(10).nullable().optional(),
  timezone: z.string().trim().max(64).optional(),
  locale: z.string().trim().max(10).optional(),
  date_format: z.string().trim().max(20).optional(),
  week_start: z.enum(["sunday", "monday"]).optional(),
});

const telemetrySchema = z.object({
  timing: z.boolean(),
  errors: z.boolean(),
  confidence: z.boolean(),
  mood: z.boolean(),
});

export async function updateTelemetryFlagsAction(flags: unknown) {
  await enforceRateLimit("compute", 60);
  const res = await data.updateTelemetryFlags(telemetrySchema.parse(flags));
  revalidatePath("/settings/data");
  return res;
}

export async function updateStudyPreferencesAction(patch: unknown) {
  await enforceRateLimit("compute", 60);
  const parsed = prefsSchema.parse(patch);
  const res = await data.updateStudyPreferences(parsed);
  revalidatePath("/settings/study");
  revalidatePath("/academic/study-log");
  return res;
}

/* ------------------------- adaptive planner (v2) -------------------------- */

export async function generateAdaptivePlanAction(
  subjectIds: unknown,
  days: unknown,
  minutesPerDay: unknown,
) {
  await enforceRateLimit("compute", 60);
  const ids = Array.from(new Set(z.array(id64).min(1).max(20).parse(subjectIds)));
  const d = z.coerce.number().int().min(1).max(60).parse(days);
  const m = z.coerce.number().int().min(15).max(600).parse(minutesPerDay);
  const { generateAdaptivePlan } = await import("@/server/services/adaptive-planner");
  return generateAdaptivePlan(ids, d, m);
}
