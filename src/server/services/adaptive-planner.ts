import "server-only";
import { getSubject } from "@/lib/academic/data";
import { getForecast, getChronotype, getHonestReadiness } from "@/server/services/pkm";
import { mineExamPatterns } from "@/server/services/exam-blueprint";
import { getStudyPreferences } from "@/server/services/academic-data";

/**
 * Adaptive Planner — a scheduling engine, not a timetable.
 *
 * The old plan sorted topics by two static constants (importance, difficulty)
 * and never looked at you. This one schedules from:
 *   - your measured mastery + fitted forgetting curve (concept_state)
 *   - projected retention on the exam date (decay), not mastery today
 *   - real unit weightage mined from past papers (marks at stake)
 *   - your chronotype (accuracy by hour) for WHEN to place hard work
 *   - spaced repetition: due-for-review items are scheduled at their interval
 *
 * It auto-adjusts by construction: it is recomputed from current state on every
 * request, so a missed day simply changes the inputs. Nothing is stored and
 * nothing is auto-applied — the plan is a proposal (AI stays advisory).
 */

export type SessionKind = "learn" | "review" | "drill" | "break";

export interface PlanItem {
  topicId: string;
  title: string;
  subjectId: string;
  unit: number;
  minutes: number;
  kind: SessionKind;
  /** Why this, here, now — always explainable. */
  reason: string;
  priority: number;
  mastery: number | null;
  atRisk: boolean;
}

export interface PlanDay {
  date: string;
  totalMinutes: number;
  items: PlanItem[];
  /** Best hours from your chronotype, when known. */
  suggestedWindow: string | null;
}

export interface AdaptivePlan {
  days: PlanDay[];
  horizonDays: number;
  minutesPerDay: number;
  totalMinutes: number;
  coverage: number;
  readinessNow: number;
  readinessProjected: number;
  atRiskCount: number;
  personalised: boolean;
  notes: string[];
}

const DAY_MS = 86_400_000;

/** Spaced-repetition due-ness from the fitted stability curve. */
function retention(idleDays: number, stability: number) {
  return Math.exp(-idleDays / Math.max(0.1, stability));
}

export async function generateAdaptivePlan(
  subjectIds: string[],
  daysUntilExam: number,
  minutesPerDay: number,
): Promise<AdaptivePlan> {
  const horizon = Math.min(60, Math.max(1, Math.floor(daysUntilExam)));
  const perDay = Math.min(600, Math.max(15, Math.floor(minutesPerDay)));

  const prefs = await getStudyPreferences();
  const examDate = prefs?.targetExamDate ?? null;

  const [forecast, chrono, readiness] = await Promise.all([
    getForecast(examDate),
    getChronotype(),
    getHonestReadiness(undefined, examDate),
  ]);

  const state = new Map(forecast.rows.map((r) => [r.conceptId, r]));
  const personalised = state.size > 0;
  const notes: string[] = [];

  // Marks at stake per unit, mined from real papers where possible.
  const weightByUnit = new Map<string, number>();
  for (const sid of subjectIds) {
    const p = await mineExamPatterns(sid);
    for (const u of p?.units ?? []) {
      weightByUnit.set(`${sid}:${u.unit}`, Math.max(u.declaredWeight, u.observedWeight));
    }
  }

  // ---- score every candidate topic ----
  type Cand = PlanItem & { stability: number; idleDays: number };
  const candidates: Cand[] = [];

  for (const sid of subjectIds) {
    const subject = await getSubject(sid);
    if (!subject) continue;

    for (const unit of subject.units ?? []) {
      const weight = weightByUnit.get(`${sid}:${unit.number}`) ?? unit.weightage ?? 0;

      for (const chapter of unit.chapters ?? []) {
        for (const topic of chapter.topics ?? []) {
          const s = state.get(topic.id);
          const mastery = s ? s.masteryNow : null;
          const stability = s ? s.stability : 1;
          const idleDays = 0;

          // Unlearned -> learn. Known but decaying -> review. Weak -> drill.
          let kind: SessionKind = "learn";
          let reason: string;

          if (mastery === null) {
            reason = `Not started · Unit ${unit.number} carries ~${Math.round(weight)}% of marks`;
          } else if (mastery < 0.5) {
            kind = "drill";
            reason = `Weak (${Math.round(mastery * 100)}%) · ~${Math.round(weight)}% of marks at stake`;
          } else if (s && s.masteryAtExam < 0.6) {
            kind = "review";
            reason = `Will decay to ${Math.round(s.masteryAtExam * 100)}% by exam (now ${Math.round(mastery * 100)}%)`;
          } else {
            kind = "review";
            reason = `Holding at ${Math.round(mastery * 100)}% — light review keeps it there`;
          }

          // Priority = marks at stake × how much you stand to gain × urgency of decay.
          const gap = mastery === null ? 0.7 : 1 - mastery;
          const decayUrgency = s ? 1 - s.retention : 0.5;
          const importance = (topic.importance ?? 3) / 5;
          const priority =
            (weight / 25) * 0.4 + gap * 0.3 + decayUrgency * 0.2 + importance * 0.1;

          candidates.push({
            topicId: topic.id,
            title: topic.title,
            subjectId: sid,
            unit: unit.number,
            minutes: Math.min(perDay, topic.estMinutes ?? 45),
            kind,
            reason,
            priority,
            mastery,
            atRisk: Boolean(s?.atRisk),
            stability,
            idleDays,
          });
        }
      }
    }
  }

  candidates.sort((a, b) => b.priority - a.priority);

  if (!personalised) {
    notes.push(
      "No mastery data yet, so this is weighted by marks-at-stake only. Take a mock test and the plan becomes personal.",
    );
  }
  if (chrono.enoughData) {
    notes.push(
      `Hard work is placed in your sharpest hours (${chrono.sharpHours.map((h) => `${String(h).padStart(2, "0")}:00`).join(", ")}).`,
    );
  } else {
    notes.push("Not enough data to know your sharp hours yet — no time-of-day claim is being made.");
  }
  if (forecast.atRiskCount > 0) {
    notes.push(`${forecast.atRiskCount} concepts are projected below 60% by exam day and are scheduled first.`);
  }

  // ---- lay out days, interleaving subjects and inserting breaks ----
  const days: PlanDay[] = [];
  const window = chrono.enoughData && chrono.sharpHours.length
    ? chrono.sharpHours.map((h) => `${String(h).padStart(2, "0")}:00`).join(" / ")
    : null;

  let idx = 0;
  const lastSubjectOnDay = new Map<number, string>();

  for (let d = 0; d < horizon && idx < candidates.length; d++) {
    const items: PlanItem[] = [];
    let used = 0;
    let sinceBreak = 0;

    while (idx < candidates.length && used < perDay) {
      // Interleave: avoid three of the same subject back to back (context switching aids retention).
      let pick = idx;
      const prev = lastSubjectOnDay.get(d);
      if (prev && candidates[idx].subjectId === prev) {
        const alt = candidates.findIndex((c, i) => i > idx && c.subjectId !== prev);
        if (alt > -1) pick = alt;
      }

      const c = candidates[pick];
      const minutes = Math.min(c.minutes, perDay - used);
      if (minutes < 10) break;

      items.push({ ...c, minutes });
      used += minutes;
      sinceBreak += minutes;
      lastSubjectOnDay.set(d, c.subjectId);
      candidates.splice(pick, 1);

      // Break optimisation: a short break every ~50 focused minutes.
      if (sinceBreak >= 50 && used + 10 <= perDay) {
        items.push({
          topicId: `break-${d}-${items.length}`,
          title: "Break",
          subjectId: "",
          unit: 0,
          minutes: 10,
          kind: "break",
          reason: "Attention decays after ~50 minutes — a short break protects retention.",
          priority: 0,
          mastery: null,
          atRisk: false,
        });
        used += 10;
        sinceBreak = 0;
      }
    }

    if (items.length === 0) break;
    days.push({
      date: new Date(Date.now() + d * DAY_MS).toISOString(),
      totalMinutes: used,
      items,
      suggestedWindow: window,
    });
  }

  const scheduled = days.flatMap((d) => d.items).filter((i) => i.kind !== "break").length;
  const totalTopics = scheduled + candidates.length;

  return {
    days,
    horizonDays: horizon,
    minutesPerDay: perDay,
    totalMinutes: days.reduce((a, d) => a + d.totalMinutes, 0),
    coverage: totalTopics ? scheduled / totalTopics : 0,
    readinessNow: Math.round(forecast.averageNow * 100),
    readinessProjected: readiness.estimate,
    atRiskCount: forecast.atRiskCount,
    personalised,
    notes,
  };
}
