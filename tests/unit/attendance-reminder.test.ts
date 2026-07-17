import { describe, it, expect } from "vitest";
import { buildAttendanceReminder, isQuietHour } from "@/lib/notifications/attendance-reminder";
import type { AttendanceIntel, SubjectAttendance } from "@/server/services/attendance-intel";

const subject = (over: Partial<SubjectAttendance> = {}): SubjectAttendance => ({
  subjectId: "os",
  name: "Operating Systems",
  shortName: "OS",
  held: 20,
  attended: 18,
  absent: 2,
  cancelled: 0,
  dutyLeave: 0,
  percent: 90,
  required: 75,
  eligible: true,
  bunkBudget: 4,
  recoveryNeeded: 0,
  remaining: 10,
  bestCase: 93,
  worstCase: 60,
  mathematicallyBarred: false,
  status: "safe",
  ...over,
});

const intel = (subjects: SubjectAttendance[]): AttendanceIntel => ({
  subjects,
  overall: { held: 0, attended: 0, percent: 0, eligible: true },
  atRisk: [],
  worstWeekday: null,
  currentStreak: 0,
  totalRecords: subjects.length * 10,
  hasData: subjects.length > 0,
});

const PREFS = { attendanceThreshold: 78, quietHoursStart: 22, quietHoursEnd: 8 };
const NOON = 12;

describe("quiet hours", () => {
  it("handles a window that crosses midnight", () => {
    // 22:00 -> 08:00 is the default and is the case that gets written wrong.
    expect(isQuietHour(23, 22, 8)).toBe(true);
    expect(isQuietHour(3, 22, 8)).toBe(true);
    expect(isQuietHour(7, 22, 8)).toBe(true);
    expect(isQuietHour(8, 22, 8)).toBe(false);
    expect(isQuietHour(12, 22, 8)).toBe(false);
    expect(isQuietHour(21, 22, 8)).toBe(false);
  });

  it("handles a same-day window", () => {
    expect(isQuietHour(10, 9, 17)).toBe(true);
    expect(isQuietHour(18, 9, 17)).toBe(false);
  });

  it("treats start === end as no quiet window at all", () => {
    for (const h of [0, 6, 12, 23]) expect(isQuietHour(h, 0, 0)).toBe(false);
  });
});

describe("attendance reminder", () => {
  it("says nothing when there is no data — a reminder would be a guess", () => {
    expect(buildAttendanceReminder(intel([]), PREFS, NOON)).toBeNull();
  });

  it("says nothing when attendance is comfortable", () => {
    expect(buildAttendanceReminder(intel([subject({ percent: 92 })]), PREFS, NOON)).toBeNull();
  });

  it("stays silent during quiet hours even when something is wrong", () => {
    const bad = intel([subject({ percent: 60, eligible: false, status: "danger", recoveryNeeded: 6 })]);
    expect(buildAttendanceReminder(bad, PREFS, 3)).toBeNull();
    expect(buildAttendanceReminder(bad, PREFS, NOON)).not.toBeNull();
  });

  it("ignores a subject with no classes held rather than calling it 0%", () => {
    // held: 0 would compute as 0% and read as a catastrophe that hasn't happened.
    const none = intel([subject({ held: 0, attended: 0, percent: 0, status: "danger" })]);
    expect(buildAttendanceReminder(none, PREFS, NOON)).toBeNull();
  });

  it("tells you exactly how many classes claw it back when below the line", () => {
    const r = buildAttendanceReminder(
      intel([subject({ percent: 68.4, eligible: false, status: "danger", recoveryNeeded: 4, bunkBudget: 0 })]),
      PREFS,
      NOON,
    );
    expect(r).not.toBeNull();
    expect(r!.severity).toBe("danger");
    expect(r!.title).toContain("OS");
    expect(r!.title).toContain("68.4%");
    expect(r!.body.toLowerCase()).toContain("attend the next 4");
    expect(r!.url).toBe("/academic/attendance");
  });

  it("reports the remaining margin when above the line but close", () => {
    const r = buildAttendanceReminder(
      intel([subject({ percent: 77, required: 75, eligible: true, status: "warning", bunkBudget: 1 })]),
      PREFS,
      NOON,
    );
    expect(r!.severity).toBe("warning");
    expect(r!.body.toLowerCase()).toContain("miss 1 more");
  });

  it("does not ask you to attend classes that cannot save you", () => {
    // Barred is the one case where attending everything still fails, so the
    // message must not tell the student to attend more.
    const r = buildAttendanceReminder(
      intel([subject({ percent: 40, eligible: false, mathematicallyBarred: true, bestCase: 62, status: "barred" })]),
      PREFS,
      NOON,
    );
    expect(r!.severity).toBe("barred");
    expect(r!.body).toContain("faculty advisor");
    expect(r!.body).not.toMatch(/attend the next/i);
  });

  it("leads with the worst subject and counts the rest", () => {
    const r = buildAttendanceReminder(
      intel([
        subject({ subjectId: "dsa", shortName: "DSA", percent: 74, eligible: false, status: "danger", recoveryNeeded: 1 }),
        subject({ subjectId: "os", shortName: "OS", percent: 61, eligible: false, status: "danger", recoveryNeeded: 7 }),
      ]),
      PREFS,
      NOON,
    );
    expect(r!.title).toContain("OS"); // 61% is worse than 74%
    expect(r!.body).toContain("+1 more subject");
  });

  it("respects a custom threshold", () => {
    const s = intel([subject({ percent: 80, required: 75, status: "safe", bunkBudget: 2 })]);
    expect(buildAttendanceReminder(s, { ...PREFS, attendanceThreshold: 78 }, NOON)).toBeNull();
    expect(buildAttendanceReminder(s, { ...PREFS, attendanceThreshold: 85 }, NOON)).not.toBeNull();
  });

  it("keeps the body inside one SMS segment", () => {
    const r = buildAttendanceReminder(
      intel([subject({ percent: 68.4, eligible: false, status: "danger", recoveryNeeded: 4 })]),
      PREFS,
      NOON,
    );
    expect(r!.body.length).toBeLessThanOrEqual(160);
  });
});
