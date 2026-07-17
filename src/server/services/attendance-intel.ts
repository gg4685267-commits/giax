import "server-only";
import { createClient } from "@/lib/supabase/server";
import { subjectCatalog } from "@/lib/academic/data/catalog";

/**
 * Attendance Intelligence.
 *
 * Attendance is stored as EVENTS (one row per class), never as counters. That
 * is the whole point: a counter can only answer "what percent?", while events
 * answer the questions a student actually has —
 *   "how many more can I skip?"  (bunk budget)
 *   "I'm below 75 — how many in a row must I now attend?"  (recovery)
 *   "where do I land at semester end if nothing changes?"  (projection)
 *   "which weekday do I keep missing?"  (pattern)
 *
 * RTU bars you from the exam below 75%, so eligibility — not the percentage —
 * is the real output.
 */

export type AttendanceStatus = "present" | "absent" | "cancelled" | "duty_leave";

export interface SubjectAttendance {
  subjectId: string;
  name: string;
  shortName: string;
  /** Classes that COUNT (cancelled excluded; duty leave counts as attended). */
  held: number;
  attended: number;
  absent: number;
  cancelled: number;
  dutyLeave: number;
  percent: number;
  required: number;
  eligible: boolean;
  /** How many more classes you can miss and stay >= required. */
  bunkBudget: number;
  /** If below: consecutive classes you must now attend to get back. */
  recoveryNeeded: number;
  /** Classes left this semester (from your planned total). */
  remaining: number;
  /** Percent at semester end if you attend everything remaining. */
  bestCase: number;
  /** Percent at semester end if you attend nothing more. */
  worstCase: number;
  /** True when even attending every remaining class can't reach `required`. */
  mathematicallyBarred: boolean;
  status: "safe" | "warning" | "danger" | "barred";
}

export interface AttendanceIntel {
  subjects: SubjectAttendance[];
  overall: { held: number; attended: number; percent: number; eligible: boolean };
  atRisk: SubjectAttendance[];
  /** Weekday you miss most (0=Sun). Null until there's enough evidence. */
  worstWeekday: { day: number; label: string; missRate: number; n: number } | null;
  currentStreak: number;
  totalRecords: number;
  hasData: boolean;
}

const DAY_LABELS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/**
 * Bunk budget: solve attended / (held + x) >= r  ->  x <= attended/r - held.
 * Recovery: solve (attended + y) / (held + y) >= r  ->  y >= (r*held - attended) / (1 - r).
 */
function budgetAndRecovery(attended: number, held: number, requiredPct: number) {
  const r = requiredPct / 100;
  if (held === 0) return { bunkBudget: 0, recoveryNeeded: 0 };
  const bunkBudget = Math.max(0, Math.floor(attended / r - held));
  const recoveryNeeded =
    attended / held >= r ? 0 : Math.max(0, Math.ceil((r * held - attended) / (1 - r)));
  return { bunkBudget, recoveryNeeded };
}

export const EMPTY_ATTENDANCE_INTEL: AttendanceIntel = {
  subjects: [],
  overall: { held: 0, attended: 0, percent: 0, eligible: true },
  atRisk: [],
  worstWeekday: null,
  currentStreak: 0,
  totalRecords: 0,
  hasData: false,
};

/** Rows as stored, newest first — the only input this computation needs. */
export type AttendanceRow = { subject_id: string; class_date: string; status: string };
export type AttendanceConfigRow = {
  subject_id: string;
  total_planned: number | null;
  required_percent: number | null;
};

/**
 * The whole attendance computation, as a pure function.
 *
 * Split out from the fetch deliberately. The signed-in page reads rows through
 * RLS with the student's own session, while the reminder dispatcher reads them
 * for one user with the service role — but both must reach the SAME numbers. A
 * second implementation for the cron path would drift, and the first sign would
 * be a reminder quoting a percentage the page disagrees with.
 *
 * Being pure also makes it directly testable without a database.
 */
export function computeAttendanceIntel(
  rows: AttendanceRow[],
  config: AttendanceConfigRow[],
): AttendanceIntel {
  if (rows.length === 0) return EMPTY_ATTENDANCE_INTEL;

  const cfg = new Map(config.map((c) => [c.subject_id, c]));

  // ---- per subject ----
  const bySubject = new Map<string, typeof rows>();
  for (const r of rows) {
    const list = bySubject.get(r.subject_id) ?? [];
    list.push(r);
    bySubject.set(r.subject_id, list);
  }

  const subjects: SubjectAttendance[] = [];
  for (const [subjectId, list] of bySubject) {
    const meta = subjectCatalog.find((s) => s.id === subjectId);
    const present = list.filter((r) => r.status === "present").length;
    const dutyLeave = list.filter((r) => r.status === "duty_leave").length;
    const absent = list.filter((r) => r.status === "absent").length;
    const cancelled = list.filter((r) => r.status === "cancelled").length;

    // Cancelled classes never count; duty leave counts as attended (RTU practice).
    const attended = present + dutyLeave;
    const held = attended + absent;
    const required = Number(cfg.get(subjectId)?.required_percent ?? 75);
    const percent = held ? (attended / held) * 100 : 0;

    const planned = cfg.get(subjectId)?.total_planned ?? 0;
    const remaining = Math.max(0, planned - held);

    const { bunkBudget, recoveryNeeded } = budgetAndRecovery(attended, held, required);

    const bestCase = held + remaining ? ((attended + remaining) / (held + remaining)) * 100 : percent;
    const worstCase = held + remaining ? (attended / (held + remaining)) * 100 : percent;
    const mathematicallyBarred = remaining > 0 && bestCase < required;

    const eligible = percent >= required;
    const status: SubjectAttendance["status"] = mathematicallyBarred
      ? "barred"
      : !eligible
        ? "danger"
        : percent < required + 5
          ? "warning"
          : "safe";

    subjects.push({
      subjectId,
      name: meta?.name ?? subjectId.toUpperCase(),
      shortName: meta?.shortName ?? subjectId.toUpperCase(),
      held,
      attended,
      absent,
      cancelled,
      dutyLeave,
      percent,
      required,
      eligible,
      bunkBudget,
      recoveryNeeded,
      remaining,
      bestCase,
      worstCase,
      mathematicallyBarred,
      status,
    });
  }
  subjects.sort((a, b) => a.percent - b.percent);

  // ---- overall ----
  const held = subjects.reduce((a, s) => a + s.held, 0);
  const attended = subjects.reduce((a, s) => a + s.attended, 0);
  const percent = held ? (attended / held) * 100 : 0;

  // ---- weekday pattern (needs real evidence before we claim one) ----
  const byDay = new Map<number, { miss: number; n: number }>();
  for (const r of rows) {
    if (r.status === "cancelled") continue;
    const d = new Date(r.class_date).getDay();
    const cur = byDay.get(d) ?? { miss: 0, n: 0 };
    cur.n += 1;
    if (r.status === "absent") cur.miss += 1;
    byDay.set(d, cur);
  }
  const dayStats = [...byDay.entries()]
    .filter(([, v]) => v.n >= 4)
    .map(([day, v]) => ({ day, label: DAY_LABELS[day], missRate: v.miss / v.n, n: v.n }))
    .sort((a, b) => b.missRate - a.missRate);
  const worstWeekday = dayStats.length && dayStats[0].missRate > 0 ? dayStats[0] : null;

  // ---- current attendance streak (consecutive most-recent non-cancelled) ----
  let currentStreak = 0;
  for (const r of rows) {
    if (r.status === "cancelled") continue;
    if (r.status === "present" || r.status === "duty_leave") currentStreak += 1;
    else break;
  }

  return {
    subjects,
    overall: { held, attended, percent, eligible: percent >= 75 },
    atRisk: subjects.filter((s) => s.status === "danger" || s.status === "barred" || s.status === "warning"),
    worstWeekday,
    currentStreak,
    totalRecords: rows.length,
    hasData: true,
  };
}

/** The signed-in student's own attendance. RLS scopes the rows to them. */
export async function getAttendanceIntel(): Promise<AttendanceIntel> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return EMPTY_ATTENDANCE_INTEL;

  const [{ data: records }, { data: config }] = await Promise.all([
    supabase
      .from("attendance_records")
      .select("subject_id, class_date, status")
      .order("class_date", { ascending: false })
      .limit(3000),
    supabase.from("attendance_config").select("subject_id, total_planned, required_percent"),
  ]);

  return computeAttendanceIntel(records ?? [], config ?? []);
}

/* --------------------------------- writes --------------------------------- */

export async function markAttendance(
  subjectId: string,
  classDate: string,
  status: AttendanceStatus,
) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false as const, error: "Not signed in" };

  const { error } = await supabase
    .from("attendance_records")
    .upsert(
      { user_id: user.id, subject_id: subjectId, class_date: classDate, status },
      { onConflict: "user_id,subject_id,class_date" },
    );
  if (error) return { ok: false as const, error: "Could not save attendance" };
  return { ok: true as const };
}

export async function setAttendanceConfig(
  subjectId: string,
  totalPlanned: number,
  requiredPercent: number,
) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false as const, error: "Not signed in" };

  const { error } = await supabase
    .from("attendance_config")
    .upsert(
      { user_id: user.id, subject_id: subjectId, total_planned: totalPlanned, required_percent: requiredPercent },
      { onConflict: "user_id,subject_id" },
    );
  if (error) return { ok: false as const, error: "Could not save settings" };
  return { ok: true as const };
}

export async function getRecentRecords(limit = 30) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return [];
  const { data } = await supabase
    .from("attendance_records")
    .select("id, subject_id, class_date, status")
    .order("class_date", { ascending: false })
    .limit(limit);
  return data ?? [];
}
