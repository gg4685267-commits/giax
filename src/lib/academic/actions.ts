"use server";

import { examEngine } from "./exam-engine";
import { getSubject } from "./data/index";
import type { QuizQuestion } from "./types";

/* ------------------------------------------------------------------ */
/* Serializable DTOs sent across the server-action boundary            */
/* ------------------------------------------------------------------ */

export interface MockQuestion {
  id: string;
  question: string;
  options: string[];
  /** Index of the correct option in `options`. */
  answerIndex: number;
  explanation: string;
  topicId: string;
  difficulty: number;
}

export interface PlanTopic {
  id: string;
  title: string;
  estMinutes: number;
  importance: number;
  difficulty: number;
}

export interface PlanDay {
  /** ISO date string (server actions must return serializable values). */
  date: string;
  totalMinutes: number;
  topics: PlanTopic[];
}

/**
 * Normalises a raw quiz item (datasets vary between `question`/`q` and
 * `answerIndex`/`correctAnswer`) into a single stable shape for the UI.
 */
function normaliseQuestion(raw: QuizQuestion, fallbackId: number): MockQuestion {
  const options = Array.isArray(raw.options) ? raw.options : [];
  let answerIndex = typeof raw.answerIndex === "number" ? raw.answerIndex : -1;

  // Some datasets encode the answer as the literal correct string.
  if (answerIndex < 0 && raw.correctAnswer != null) {
    const byText = options.indexOf(String(raw.correctAnswer));
    if (byText >= 0) answerIndex = byText;
    else {
      const asNum = Number(raw.correctAnswer);
      if (Number.isInteger(asNum) && asNum >= 0 && asNum < options.length) {
        answerIndex = asNum;
      }
    }
  }
  if (answerIndex < 0 || answerIndex >= options.length) answerIndex = 0;

  return {
    id: raw.id ?? `q-${fallbackId}`,
    question: raw.question ?? raw.q ?? "Untitled question",
    options,
    answerIndex,
    explanation: raw.explanation ?? "",
    topicId: raw.topicId ?? "",
    difficulty: typeof raw.difficulty === "number" ? raw.difficulty : 3,
  };
}

/**
 * Builds a mock exam for a subject from its quiz bank. Returns `[]` when the
 * subject has no questions yet (the UI shows a meaningful empty state).
 */
export async function getMockExamAction(
  subjectId: string,
  count = 10,
): Promise<MockQuestion[]> {
  try {
    const pool = (await examEngine.generateMockExam(subjectId, count, false)) as QuizQuestion[];
    return pool
      .filter((q) => Array.isArray(q?.options) && q.options.length >= 2)
      .map((q, i) => normaliseQuestion(q, i));
  } catch {
    return [];
  }
}

/** Number of quiz questions available for a subject (for the picker UI). */
export async function getQuizCountAction(subjectId: string): Promise<number> {
  try {
    const subject = await getSubject(subjectId);
    return subject?.quizBank?.length ?? 0;
  } catch {
    return 0;
  }
}

/**
 * Generates an exam-focused daily study plan. Progress is optional — with no
 * saved progress every topic is treated as un-mastered so a full plan is built.
 */
export async function getStudyPlanAction(
  subjectIds: string[],
  daysUntilExam: number,
  minutesPerDay: number,
): Promise<PlanDay[]> {
  if (!subjectIds.length || daysUntilExam < 1 || minutesPerDay < 15) return [];

  const missions = await examEngine.generateStudyPlan(
    subjectIds,
    Math.min(daysUntilExam, 60),
    minutesPerDay,
    {},
  );

  return missions.map((m) => ({
    date: m.date.toISOString(),
    totalMinutes: m.totalMinutes,
    topics: m.topics.map((t) => ({
      id: t.id,
      title: t.title,
      estMinutes: t.estMinutes ?? 60,
      importance: t.importance ?? 3,
      difficulty: t.difficulty ?? 3,
    })),
  }));
}
