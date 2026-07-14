"use client";

/**
 * GIAx — local-first, single-user academic store (Gautam's personal Academic OS).
 *
 * All learning state lives in the browser (localStorage) so the system works
 * fully offline with no account, no server round-trip and no multi-tenant
 * complexity. Every score, streak, mastery ring and weak-topic signal in the UI
 * is DERIVED from this store — nothing is hardcoded.
 */

import { useSyncExternalStore } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { TopicProgress, TopicStatus } from "@/lib/academic/types";

/* ----------------------------- helpers ---------------------------------- */

export const todayISO = (): string => new Date().toISOString().slice(0, 10);

function daysApart(a: string, b: string): number {
  const ms = new Date(b + "T00:00:00").getTime() - new Date(a + "T00:00:00").getTime();
  return Math.round(ms / 86_400_000);
}

function addDays(iso: string, days: number): string {
  const d = new Date(iso + "T00:00:00");
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

function freshProgress(): TopicProgress {
  return {
    status: "NOT_STARTED",
    easeFactor: 2.5,
    intervalDays: 0,
    repetitions: 0,
    quizAccuracy: [],
  };
}

/**
 * SM-2 spaced-repetition update. `quality` is 0–5 (≥3 = a successful recall).
 * Returns the next interval, ease factor and repetition count.
 */
export function sm2(prev: TopicProgress, quality: number): TopicProgress {
  const q = Math.max(0, Math.min(5, quality));
  let { easeFactor, intervalDays, repetitions } = prev;

  if (q < 3) {
    repetitions = 0;
    intervalDays = 1;
  } else {
    if (repetitions === 0) intervalDays = 1;
    else if (repetitions === 1) intervalDays = 6;
    else intervalDays = Math.round(intervalDays * easeFactor);
    repetitions += 1;
  }
  easeFactor = Math.max(1.3, easeFactor + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)));

  const now = todayISO();
  return {
    ...prev,
    easeFactor: Number(easeFactor.toFixed(2)),
    intervalDays,
    repetitions,
    lastReviewedAt: now,
    nextReviewAt: addDays(now, intervalDays),
  };
}

/** Rolling quiz accuracy → mastery percentage (0–100). */
export function masteryOf(p?: TopicProgress): number {
  if (!p) return 0;
  if (p.status === "MASTERED") return 100;
  const acc = p.quizAccuracy;
  if (!acc.length) return p.status === "IN_PROGRESS" ? 15 : 0;
  const recent = acc.slice(-5);
  const avg = recent.reduce((a, b) => a + b, 0) / recent.length;
  // blend accuracy with retention (repetitions) for a stable score
  const retention = Math.min(1, p.repetitions / 4);
  return Math.round(Math.min(100, avg * 80 + retention * 20));
}

/* ------------------------------ state ----------------------------------- */

export interface MockResult {
  id: string;
  subjectId: string;
  total: number;
  correct: number;
  takenAt: string; // ISO datetime
}

export interface Attendance {
  attended: number;
  held: number;
}

export interface InternalMarkEntry {
  id: string;
  subjectId: string;
  label: string;
  scored: number;
  max: number;
}

interface QuizPayload {
  subjectId: string;
  correct: number;
  total: number;
  /** topicId → per-topic tally for weak-topic detection. */
  perTopic: Record<string, { correct: number; total: number }>;
}

interface AcademicState {
  studentName: string;
  progress: Record<string, TopicProgress>;
  streak: { current: number; longest: number; lastActiveDate: string | null };
  xp: number;
  mockResults: MockResult[];
  attendance: Record<string, Attendance>;
  marks: InternalMarkEntry[];
  /** Keyed "subjectId-uN-tI" → completed, for the RTU syllabus tracker. */
  syllabusChecked: Record<string, boolean>;

  /* actions */
  setName: (name: string) => void;
  touchStreak: () => void;
  markStatus: (topicId: string, status: TopicStatus) => void;
  reviewTopic: (topicId: string, quality: number) => void;
  recordQuiz: (payload: QuizPayload) => void;
  setAttendance: (subjectId: string, attended: number, held: number) => void;
  upsertMark: (mark: InternalMarkEntry) => void;
  removeMark: (id: string) => void;
  toggleSyllabus: (key: string) => void;
  reset: () => void;
}

const rid = () =>
  (typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `id-${Date.now()}-${Math.floor(Math.random() * 1e6)}`);

export const useAcademicStore = create<AcademicState>()(
  persist(
    (set, get) => ({
      studentName: "Gautam",
      progress: {},
      streak: { current: 0, longest: 0, lastActiveDate: null },
      xp: 0,
      mockResults: [],
      attendance: {},
      marks: [],
      syllabusChecked: {},

      setName: (name) => set({ studentName: name }),

      touchStreak: () =>
        set((s) => {
          const t = todayISO();
          const last = s.streak.lastActiveDate;
          if (last === t) return s; // already counted today
          let current = 1;
          if (last) {
            const gap = daysApart(last, t);
            if (gap === 1) current = s.streak.current + 1;
            else if (gap <= 0) current = s.streak.current; // clock skew guard
          }
          return {
            streak: {
              current,
              longest: Math.max(s.streak.longest, current),
              lastActiveDate: t,
            },
          };
        }),

      markStatus: (topicId, status) =>
        set((s) => {
          const prev = s.progress[topicId] ?? freshProgress();
          return { progress: { ...s.progress, [topicId]: { ...prev, status } } };
        }),

      reviewTopic: (topicId, quality) => {
        set((s) => {
          const prev = s.progress[topicId] ?? freshProgress();
          const next = sm2(prev, quality);
          if (quality >= 4 && next.repetitions >= 2) next.status = "MASTERED";
          else if (quality < 3) next.status = "NEEDS_REVIEW";
          else if (next.status === "NOT_STARTED") next.status = "IN_PROGRESS";
          return { progress: { ...s.progress, [topicId]: next }, xp: s.xp + 5 };
        });
        get().touchStreak();
      },

      recordQuiz: ({ subjectId, correct, total, perTopic }) => {
        set((s) => {
          const progress = { ...s.progress };
          for (const [topicId, tally] of Object.entries(perTopic)) {
            if (!topicId) continue;
            const prev = progress[topicId] ?? freshProgress();
            const acc = tally.total > 0 ? tally.correct / tally.total : 0;
            const quality = acc >= 0.75 ? 4 : acc >= 0.5 ? 3 : 2;
            const next = sm2({ ...prev, quizAccuracy: [...prev.quizAccuracy, acc] }, quality);
            if (masteryOf(next) >= 85 && next.repetitions >= 2) next.status = "MASTERED";
            else if (acc < 0.5) next.status = "NEEDS_REVIEW";
            else if (next.status === "NOT_STARTED") next.status = "IN_PROGRESS";
            progress[topicId] = next;
          }
          const result: MockResult = {
            id: rid(),
            subjectId,
            total,
            correct,
            takenAt: new Date().toISOString(),
          };
          return {
            progress,
            mockResults: [result, ...s.mockResults].slice(0, 100),
            xp: s.xp + correct * 10,
          };
        });
        get().touchStreak();
      },

      setAttendance: (subjectId, attended, held) =>
        set((s) => ({
          attendance: {
            ...s.attendance,
            [subjectId]: { attended: Math.max(0, attended), held: Math.max(0, held) },
          },
        })),

      upsertMark: (mark) =>
        set((s) => {
          const i = s.marks.findIndex((m) => m.id === mark.id);
          if (i === -1) return { marks: [...s.marks, mark] };
          const marks = [...s.marks];
          marks[i] = mark;
          return { marks };
        }),

      removeMark: (id) => set((s) => ({ marks: s.marks.filter((m) => m.id !== id) })),

      toggleSyllabus: (key) =>
        set((s) => ({ syllabusChecked: { ...s.syllabusChecked, [key]: !s.syllabusChecked[key] } })),

      reset: () =>
        set({
          progress: {},
          streak: { current: 0, longest: 0, lastActiveDate: null },
          xp: 0,
          mockResults: [],
          attendance: {},
          marks: [],
          syllabusChecked: {},
        }),
    }),
    { name: "giax-gautam-academic-v1" },
  ),
);

/* --------------------------- derived hooks ------------------------------ */

const subscribeNoop = () => () => {};

/** True only after the client has mounted — gate persisted values behind this
 *  to avoid SSR hydration mismatches. Uses useSyncExternalStore so it returns
 *  false during SSR/first paint and true once hydrated, with no effect-setState. */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false,
  );
}

export interface WeakTopic {
  topicId: string;
  mastery: number;
  attempts: number;
}

/** Topics with measured weakness (attempted but low accuracy), weakest first. */
export function selectWeakTopics(progress: Record<string, TopicProgress>, limit = 5): WeakTopic[] {
  return Object.entries(progress)
    .filter(([, p]) => p.quizAccuracy.length > 0 && p.status !== "MASTERED")
    .map(([topicId, p]) => ({ topicId, mastery: masteryOf(p), attempts: p.quizAccuracy.length }))
    .filter((t) => t.mastery < 60)
    .sort((a, b) => a.mastery - b.mastery)
    .slice(0, limit);
}

/** Count of topics considered mastered (for syllabus-coverage %). */
export function selectMasteredCount(progress: Record<string, TopicProgress>): number {
  return Object.values(progress).filter(
    (p) => p.status === "MASTERED" || masteryOf(p) >= 80,
  ).length;
}
