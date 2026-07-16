import { examEngine } from "@/lib/academic/exam-engine";
import { ExamDashboard } from "@/components/academic/exam-dashboard";
import { getForecast } from "@/server/services/pkm";
import { getStudyPreferences } from "@/server/services/academic-data";
import { getSessionUser } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import type { TopicProgress } from "@/lib/academic/types";

export const metadata = { title: "Exam Prep · GIAx" };

const DAY_MS = 86_400_000;
const SUBJECTS = ["os", "dsa"];

/**
 * Exam prep driven by the real knowledge model.
 *
 * This page used to fabricate its own inputs: one invented "MASTERED" topic, a
 * fixed 14-day horizon and a fixed 120-minute budget. All three are now derived
 * — mastery from concept_state, the horizon from your target exam date, the
 * budget from your daily goal — so the planner reasons about you rather than a
 * demo fixture. Signed out it falls back to the syllabus-weighted plan instead
 * of pretending to know your progress.
 */
export default async function ExamPrepPage() {
  const user = isSupabaseConfigured() ? await getSessionUser() : null;

  let progress: Record<string, TopicProgress> = {};
  let daysUntilExam = 14;
  let minutesPerDay = 120;

  if (user) {
    const [prefs, forecast] = await Promise.all([getStudyPreferences(), getForecast(null)]);

    if (prefs?.targetExamDate) {
      const delta = Math.ceil((new Date(prefs.targetExamDate).getTime() - Date.now()) / DAY_MS);
      if (delta > 0) daysUntilExam = Math.min(60, delta);
    }
    if (prefs?.dailyGoalMinutes) minutesPerDay = prefs.dailyGoalMinutes;

    // Translate PKM mastery into the shape the exam engine expects, so concepts
    // drop out of the plan because you actually know them.
    progress = Object.fromEntries(
      forecast.rows.map((r) => [
        r.conceptId,
        {
          status: r.masteryNow >= 0.8 ? "MASTERED" : r.masteryNow >= 0.4 ? "LEARNING" : "NOT_STARTED",
          easeFactor: 1.3 + r.masteryNow * 1.4,
          intervalDays: Math.max(1, Math.round(r.stability)),
          repetitions: 0,
          quizAccuracy: [r.masteryNow],
        } as TopicProgress,
      ]),
    );
  }

  const missions = await examEngine.generateStudyPlan(SUBJECTS, daysUntilExam, minutesPerDay, progress);

  const questions: unknown[] = [];
  for (const id of SUBJECTS) {
    try {
      // Focus weak topics only when there is real mastery data to weigh.
      questions.push(...(await examEngine.generateMockExam(id, 5, Boolean(user), progress)));
    } catch {
      // A subject with an empty bank must never take the page down.
    }
  }

  return <ExamDashboard missions={missions} mockExamQuestions={questions as never[]} />;
}
