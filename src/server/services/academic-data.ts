import "server-only";
import { createClient } from "@/lib/supabase/server";
import type { Json } from "@/lib/supabase/types";

/**
 * Cloud-synced academic data (all RLS-protected: a user only ever touches their
 * own rows). Every mutating call also appends to `activity_log` so the app has a
 * real per-user activity feed like enterprise apps do.
 */

export interface StudyStats {
  totalMinutes: number;
  weekMinutes: number;
  todayMinutes: number;
  sessions: number;
  dayStreak: number;
}

async function requireUser() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return { supabase, user };
}

async function logActivity(
  userId: string,
  type: string,
  detail: string,
  metadata: Json = {},
) {
  const supabase = await createClient();
  await supabase.from("activity_log").insert({ user_id: userId, type, detail, metadata });
}

/* ------------------------------- study sessions ------------------------------ */

export async function logStudySession(subjectId: string, minutes: number, topic?: string) {
  const { supabase, user } = await requireUser();
  if (!user) return { ok: false as const, error: "Not signed in" };

  const { error } = await supabase.from("study_sessions").insert({
    user_id: user.id,
    subject_id: subjectId,
    minutes,
    topic: topic ?? null,
  });
  if (error) return { ok: false as const, error: "Could not save session" };

  await logActivity(user.id, "study_session", `Studied ${minutes} min of ${subjectId}`, {
    subjectId,
    minutes,
  });
  return { ok: true as const };
}

export async function listStudySessions(limit = 50) {
  const { supabase, user } = await requireUser();
  if (!user) return [];
  const { data } = await supabase
    .from("study_sessions")
    .select("id, subject_id, topic, minutes, created_at")
    .order("created_at", { ascending: false })
    .limit(limit);
  return data ?? [];
}

export async function getStudyStats(): Promise<StudyStats> {
  const empty: StudyStats = { totalMinutes: 0, weekMinutes: 0, todayMinutes: 0, sessions: 0, dayStreak: 0 };
  const { supabase, user } = await requireUser();
  if (!user) return empty;

  const { data } = await supabase
    .from("study_sessions")
    .select("minutes, created_at")
    .order("created_at", { ascending: false })
    .limit(2000);
  if (!data || data.length === 0) return empty;

  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const weekAgo = new Date(startOfToday.getTime() - 6 * 86_400_000);

  let totalMinutes = 0;
  let weekMinutes = 0;
  let todayMinutes = 0;
  const activeDays = new Set<string>();

  for (const row of data) {
    const d = new Date(row.created_at);
    totalMinutes += row.minutes;
    if (d >= weekAgo) weekMinutes += row.minutes;
    if (d >= startOfToday) todayMinutes += row.minutes;
    activeDays.add(d.toISOString().slice(0, 10));
  }

  // Consecutive-day streak ending today or yesterday.
  let streak = 0;
  const cursor = new Date(startOfToday);
  if (!activeDays.has(cursor.toISOString().slice(0, 10))) {
    cursor.setDate(cursor.getDate() - 1);
  }
  while (activeDays.has(cursor.toISOString().slice(0, 10))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return { totalMinutes, weekMinutes, todayMinutes, sessions: data.length, dayStreak: streak };
}

/* -------------------------------- quiz attempts ------------------------------ */

export async function recordQuizAttempt(subjectId: string, score: number, total: number) {
  const { supabase, user } = await requireUser();
  if (!user) return { ok: false as const, error: "Not signed in" };
  const { error } = await supabase
    .from("quiz_attempts")
    .insert({ user_id: user.id, subject_id: subjectId, score, total });
  if (error) return { ok: false as const, error: "Could not save attempt" };
  await logActivity(user.id, "quiz", `Scored ${score}/${total} on ${subjectId}`, { subjectId, score, total });
  return { ok: true as const };
}

export async function listQuizAttempts(limit = 50) {
  const { supabase, user } = await requireUser();
  if (!user) return [];
  const { data } = await supabase
    .from("quiz_attempts")
    .select("id, subject_id, score, total, created_at")
    .order("created_at", { ascending: false })
    .limit(limit);
  return data ?? [];
}

/* -------------------------------- saved items -------------------------------- */

export async function toggleSavedItem(kind: string, refId: string, title: string) {
  const { supabase, user } = await requireUser();
  if (!user) return { ok: false as const, saved: false, error: "Not signed in" };

  const { data: existing } = await supabase
    .from("saved_items")
    .select("id")
    .eq("user_id", user.id)
    .eq("kind", kind)
    .eq("ref_id", refId)
    .maybeSingle();

  if (existing) {
    await supabase.from("saved_items").delete().eq("id", existing.id);
    return { ok: true as const, saved: false };
  }
  const { error } = await supabase
    .from("saved_items")
    .insert({ user_id: user.id, kind, ref_id: refId, title });
  if (error) return { ok: false as const, saved: false, error: "Could not save" };
  await logActivity(user.id, "bookmark", `Saved ${kind}: ${title}`, { kind, refId });
  return { ok: true as const, saved: true };
}

export async function listSavedItems(kind?: string) {
  const { supabase, user } = await requireUser();
  if (!user) return [];
  let q = supabase
    .from("saved_items")
    .select("id, kind, ref_id, title, created_at")
    .order("created_at", { ascending: false });
  if (kind) q = q.eq("kind", kind);
  const { data } = await q.limit(200);
  return data ?? [];
}

/* ---------------------------------- goals ------------------------------------ */

export async function listGoals() {
  const { supabase, user } = await requireUser();
  if (!user) return [];
  const { data } = await supabase
    .from("study_goals")
    .select("id, subject_id, title, target_minutes, due_date, completed, created_at")
    .order("created_at", { ascending: false })
    .limit(100);
  return data ?? [];
}

export async function createGoal(title: string, targetMinutes: number, subjectId?: string, dueDate?: string) {
  const { supabase, user } = await requireUser();
  if (!user) return { ok: false as const, error: "Not signed in" };
  const { error } = await supabase.from("study_goals").insert({
    user_id: user.id,
    title,
    target_minutes: targetMinutes,
    subject_id: subjectId ?? null,
    due_date: dueDate ?? null,
  });
  if (error) return { ok: false as const, error: "Could not create goal" };
  return { ok: true as const };
}

export async function toggleGoal(id: string, completed: boolean) {
  const { supabase, user } = await requireUser();
  if (!user) return { ok: false as const };
  await supabase.from("study_goals").update({ completed }).eq("id", id).eq("user_id", user.id);
  return { ok: true as const };
}

export async function deleteGoal(id: string) {
  const { supabase, user } = await requireUser();
  if (!user) return { ok: false as const };
  await supabase.from("study_goals").delete().eq("id", id).eq("user_id", user.id);
  return { ok: true as const };
}

/* -------------------------------- activity feed ------------------------------ */

export async function listActivity(limit = 50) {
  const { supabase, user } = await requireUser();
  if (!user) return [];
  const { data } = await supabase
    .from("activity_log")
    .select("id, type, detail, created_at")
    .order("created_at", { ascending: false })
    .limit(limit);
  return data ?? [];
}

/* ------------------------------ study preferences ---------------------------- */

export interface StudyPreferences {
  dailyGoalMinutes: number;
  defaultSessionMinutes: number;
  targetExamDate: string | null;
  timezone: string;
  locale: string;
  dateFormat: string;
  weekStart: string;
}

export async function getStudyPreferences(): Promise<StudyPreferences | null> {
  const { supabase, user } = await requireUser();
  if (!user) return null;
  const { data } = await supabase
    .from("profiles")
    .select("daily_goal_minutes, default_session_minutes, target_exam_date, timezone, locale, date_format, week_start")
    .eq("id", user.id)
    .maybeSingle();
  if (!data) return null;
  return {
    dailyGoalMinutes: data.daily_goal_minutes,
    defaultSessionMinutes: data.default_session_minutes,
    targetExamDate: data.target_exam_date,
    timezone: data.timezone,
    locale: data.locale,
    dateFormat: data.date_format,
    weekStart: data.week_start,
  };
}

// A `type` (not `interface`) so it carries an implicit index signature and is
// assignable to the jsonb column's `Json` type.
export type TelemetryFlags = {
  timing: boolean;
  errors: boolean;
  confidence: boolean;
  mood: boolean;
};

const DEFAULT_FLAGS: TelemetryFlags = { timing: true, errors: true, confidence: true, mood: false };

/** Granular consent for the behavioural signals the PKM collects. */
export async function getTelemetryFlags(): Promise<TelemetryFlags> {
  const { supabase, user } = await requireUser();
  if (!user) return DEFAULT_FLAGS;
  const { data } = await supabase
    .from("profiles")
    .select("telemetry_flags")
    .eq("id", user.id)
    .maybeSingle();
  const raw = (data?.telemetry_flags ?? {}) as Partial<TelemetryFlags>;
  return { ...DEFAULT_FLAGS, ...raw };
}

export async function updateTelemetryFlags(flags: TelemetryFlags) {
  const { supabase, user } = await requireUser();
  if (!user) return { ok: false as const, error: "Not signed in" };
  const { error } = await supabase
    .from("profiles")
    .update({ telemetry_flags: flags })
    .eq("id", user.id);
  if (error) return { ok: false as const, error: "Could not save" };
  return { ok: true as const };
}

export async function updateStudyPreferences(patch: Partial<{
  daily_goal_minutes: number;
  default_session_minutes: number;
  target_exam_date: string | null;
  timezone: string;
  locale: string;
  date_format: string;
  week_start: string;
}>) {
  const { supabase, user } = await requireUser();
  if (!user) return { ok: false as const, error: "Not signed in" };
  const { error } = await supabase.from("profiles").update(patch).eq("id", user.id);
  if (error) return { ok: false as const, error: "Could not save preferences" };
  return { ok: true as const };
}
