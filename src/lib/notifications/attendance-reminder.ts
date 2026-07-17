import type { AttendanceIntel, SubjectAttendance } from "@/server/services/attendance-intel";

/**
 * Decides whether an attendance reminder is worth sending, and what it says.
 *
 * Pure on purpose: it takes the already-computed intel and the student's
 * preferences and returns a message or null. No database, no clock, no network —
 * so every rule below is directly testable, and the dispatcher stays a thin
 * shell around it.
 *
 * The bar for sending is deliberately high. A notification that arrives when
 * nothing is wrong trains you to swipe it away, and then the one that matters
 * gets swiped away too. Silence is the default.
 */

export type ReminderPrefs = {
  attendanceThreshold: number; // warn at or below this percentage
  quietHoursStart: number; // local hour, inclusive
  quietHoursEnd: number; // local hour, exclusive
};

export type Reminder = {
  kind: "attendance_warning";
  /** Notification title / SMS first line. */
  title: string;
  /** Body. Kept under 160 chars so a single SMS segment covers it. */
  body: string;
  /** Where tapping the notification should land. */
  url: string;
  /** Highest severity among the subjects that triggered this. */
  severity: "warning" | "danger" | "barred";
};

const pct = (n: number) => `${n.toFixed(n % 1 === 0 ? 0 : 1)}%`;

/** Is `hour` inside the do-not-disturb window? Handles windows crossing midnight. */
export function isQuietHour(hour: number, start: number, end: number): boolean {
  if (start === end) return false; // no quiet window configured
  // e.g. 22 -> 8 wraps midnight: quiet if hour >= 22 OR hour < 8.
  if (start > end) return hour >= start || hour < end;
  return hour >= start && hour < end;
}

/**
 * Build the reminder, or null when there is nothing worth saying.
 *
 * `nowHour` is the student's LOCAL hour, passed in rather than read from a
 * clock so the caller owns the timezone and this stays testable.
 */
export function buildAttendanceReminder(
  intel: AttendanceIntel,
  prefs: ReminderPrefs,
  nowHour: number,
): Reminder | null {
  // Nothing logged means nothing known. A reminder here would be a guess.
  if (!intel.hasData || intel.subjects.length === 0) return null;

  if (isQuietHour(nowHour, prefs.quietHoursStart, prefs.quietHoursEnd)) return null;

  // Only subjects that have actually held classes can have a meaningful
  // percentage; a subject with 0 held would read as 0% and panic the student.
  const eligible = intel.subjects.filter((s) => s.held > 0);
  if (eligible.length === 0) return null;

  const barred = eligible.filter((s) => s.mathematicallyBarred);
  const below = eligible
    .filter((s) => !s.mathematicallyBarred && s.percent <= prefs.attendanceThreshold)
    .sort((a, b) => a.percent - b.percent);

  // Barred is the most urgent thing GIAx can tell you, and it is not
  // actionable by attending — say so rather than asking for the impossible.
  if (barred.length > 0) {
    const names = barred.map((s) => s.shortName).join(", ");
    return {
      kind: "attendance_warning",
      severity: "barred",
      title: barred.length === 1 ? `${barred[0]!.shortName}: attendance is unrecoverable` : "Attendance unrecoverable",
      body:
        barred.length === 1
          ? `Even attending every remaining ${names} class tops out at ${pct(barred[0]!.bestCase)}, below the ${pct(barred[0]!.required)} needed. Talk to your faculty advisor.`
          : `${names} can no longer reach the required attendance even with a perfect record from here. Talk to your faculty advisor.`,
      url: "/academic/attendance",
    };
  }

  if (below.length === 0) return null;

  const worst = below[0]!;
  const severity: Reminder["severity"] = worst.percent < worst.required ? "danger" : "warning";

  return {
    kind: "attendance_warning",
    severity,
    title: `${worst.shortName} attendance: ${pct(worst.percent)}`,
    body: bodyFor(worst, below.length),
    url: "/academic/attendance",
  };
}

function bodyFor(s: SubjectAttendance, count: number): string {
  const others = count > 1 ? ` (+${count - 1} more subject${count > 2 ? "s" : ""} at risk)` : "";

  if (s.percent < s.required) {
    // Below the line: the useful fact is how many classes claw it back.
    return s.recoveryNeeded > 0
      ? `Below the ${pct(s.required)} requirement. Attend the next ${s.recoveryNeeded} ${s.shortName} class${s.recoveryNeeded === 1 ? "" : "es"} in a row to get back to ${pct(s.required)}.${others}`
      : `Below the ${pct(s.required)} requirement.${others}`;
  }

  // Above the line but close to it: the useful fact is the margin.
  return s.bunkBudget > 0
    ? `Above the ${pct(s.required)} line, but only just — you can miss ${s.bunkBudget} more before you drop below it.${others}`
    : `Above the ${pct(s.required)} line with no room left: miss one more ${s.shortName} class and you drop below it.${others}`;
}
