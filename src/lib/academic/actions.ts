"use server";

import { z } from "zod";
import { examEngine } from "./exam-engine";
import { getSubject } from "./data/index";
import type { QuizQuestion } from "./types";
import { enforceRateLimit } from "@/server/ratelimit";

/* ------------------------------------------------------------------ */
/* Input validation — these are public, unauthenticated 'use server'   */
/* endpoints on a public deployment, so every argument is treated as   */
/* untrusted and strictly bounded to prevent CPU/DoS abuse (OWASP A04).*/
/* ------------------------------------------------------------------ */
const subjectIdSchema = z.string().trim().min(1).max(64);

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
    await enforceRateLimit("compute", 60);
    const id = subjectIdSchema.parse(subjectId);
    const n = Math.min(50, Math.max(1, Math.floor(Number(count) || 10)));
    const pool = (await examEngine.generateMockExam(id, n, false)) as QuizQuestion[];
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
    const subject = await getSubject(subjectIdSchema.parse(subjectId));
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
  await enforceRateLimit("compute", 60);

  // Bound and de-duplicate the subject list (each id triggers a data import).
  const ids = Array.from(
    new Set(z.array(subjectIdSchema).max(20).catch([]).parse(subjectIds)),
  );
  const days = Math.min(60, Math.max(1, Math.floor(Number(daysUntilExam) || 0)));
  const minutes = Math.min(600, Math.max(15, Math.floor(Number(minutesPerDay) || 0)));
  if (!ids.length || days < 1 || minutes < 15) return [];

  const missions = await examEngine.generateStudyPlan(ids, days, minutes, {});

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
