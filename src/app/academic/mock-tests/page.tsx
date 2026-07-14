"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  BrainCircuit,
  ChevronRight,
  Clock,
  Loader2,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Trophy,
  ArrowRight,
  ListChecks,
} from "lucide-react";
import { PremiumCard } from "@/components/ui/premium-card";
import { Button } from "@/components/ui/button";
import { subjectCatalog } from "@/lib/academic/data/catalog";
import { getMockExamAction, type MockQuestion } from "@/lib/academic/actions";
import { useAcademicStore } from "@/store/academic-store";

type Phase = "setup" | "loading" | "active" | "result";

const COUNT_OPTIONS = [5, 10, 15, 20];

/** RTU-aligned grade banding for the result screen. */
function gradeFor(pct: number): { grade: string; tone: string } {
  if (pct >= 90) return { grade: "O — Outstanding", tone: "text-emerald-500" };
  if (pct >= 80) return { grade: "A+ — Excellent", tone: "text-green-500" };
  if (pct >= 70) return { grade: "A — Very Good", tone: "text-sky-500" };
  if (pct >= 60) return { grade: "B+ — Good", tone: "text-blue-500" };
  if (pct >= 50) return { grade: "B — Above Average", tone: "text-amber-500" };
  if (pct >= 40) return { grade: "P — Pass", tone: "text-orange-500" };
  return { grade: "F — Needs Work", tone: "text-red-500" };
}

export default function MockTestsPage() {
  const [phase, setPhase] = useState<Phase>("setup");
  const [subjectId, setSubjectId] = useState<string | null>(null);
  const [count, setCount] = useState(10);
  const [questions, setQuestions] = useState<MockQuestion[]>([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [revealed, setRevealed] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const testableSubjects = useMemo(
    () => subjectCatalog.filter((s) => s.topicCount > 0),
    [],
  );

  const activeSubject = useMemo(
    () => subjectCatalog.find((s) => s.id === subjectId) ?? null,
    [subjectId],
  );

  const startTest = useCallback(async () => {
    if (!subjectId) return;
    setPhase("loading");
    setError(null);
    try {
      const qs = await getMockExamAction(subjectId, count);
      if (!qs.length) {
        setError(
          "No practice questions are available for this subject yet. Pick another subject to begin.",
        );
        setPhase("setup");
        return;
      }
      setQuestions(qs);
      setAnswers(new Array(qs.length).fill(null));
      setCurrent(0);
      setRevealed(false);
      setPhase("active");
    } catch {
      setError("Something went wrong generating your test. Please try again.");
      setPhase("setup");
    }
  }, [subjectId, count]);

  const score = useMemo(
    () =>
      questions.reduce(
        (acc, q, i) => acc + (answers[i] === q.answerIndex ? 1 : 0),
        0,
      ),
    [questions, answers],
  );

  const select = (optionIdx: number) => {
    if (revealed) return;
    setAnswers((prev) => {
      const next = [...prev];
      next[current] = optionIdx;
      return next;
    });
  };

  const next = () => {
    if (current + 1 >= questions.length) {
      setPhase("result");
      return;
    }
    setCurrent((c) => c + 1);
    setRevealed(false);
  };

  const reset = () => {
    setPhase("setup");
    setQuestions([]);
    setAnswers([]);
    setCurrent(0);
    setRevealed(false);
  };

  // Persist the result to the local store when the test completes — this drives
  // streaks, mastery, XP and weak-topic detection across the whole app.
  const recordQuiz = useAcademicStore((s) => s.recordQuiz);
  const recordedKey = useRef<string | null>(null);
  useEffect(() => {
    if (phase !== "result" || !questions.length || !subjectId) return;
    const key = `${subjectId}:${questions.map((q) => q.id).join("|")}`;
    if (recordedKey.current === key) return;
    recordedKey.current = key;
    const perTopic: Record<string, { correct: number; total: number }> = {};
    questions.forEach((q, i) => {
      const tid = q.topicId || `${subjectId}-general`;
      const cell = perTopic[tid] ?? { correct: 0, total: 0 };
      cell.total += 1;
      if (answers[i] === q.answerIndex) cell.correct += 1;
      perTopic[tid] = cell;
    });
    recordQuiz({ subjectId, correct: score, total: questions.length, perTopic });
  }, [phase, questions, answers, score, subjectId, recordQuiz]);

  /* ---------------------------- setup ---------------------------- */
  if (phase === "setup" || phase === "loading") {
    return (
      <div className="animate-in-slide mx-auto h-full max-w-6xl space-y-8 overflow-y-auto p-6">
        <header className="flex flex-col gap-2">
          <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <Link href="/academic" className="transition-colors hover:text-primary">
              Academic OS
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span>Mock Tests</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-primary/10 p-2.5 text-primary">
              <BrainCircuit className="h-7 w-7" />
            </div>
            <div>
              <h1 className="text-4xl font-bold tracking-tight">Mock Test Engine</h1>
              <p className="mt-1 text-muted-foreground">
                Exam-style MCQs drawn from your syllabus. Instant scoring, answer review, and explanations.
              </p>
            </div>
          </div>
        </header>

        {error && (
          <div
            role="alert"
            className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm font-medium text-amber-600"
          >
            {error}
          </div>
        )}

        <section className="space-y-4">
          <h2 className="flex items-center gap-2 text-lg font-semibold">
            <ListChecks className="h-5 w-5" /> 1. Choose a subject
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {testableSubjects.map((s) => {
              const selected = s.id === subjectId;
              return (
                <button
                  key={s.id}
                  onClick={() => setSubjectId(s.id)}
                  aria-pressed={selected}
                  className={`group rounded-xl border p-4 text-left transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    selected
                      ? "border-primary bg-primary/5 shadow-sm"
                      : "border-border/60 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-sm"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-bold uppercase tracking-wider ${s.color}`}>
                      {s.shortName}
                    </span>
                    <span className="rounded-full bg-secondary px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">
                      Sem {s.semester}
                    </span>
                  </div>
                  <h3 className="mt-2 font-semibold leading-tight group-hover:text-primary">
                    {s.name}
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {s.code} · {s.topicCount} topics
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-semibold">2. How many questions?</h2>
          <div className="flex flex-wrap gap-2">
            {COUNT_OPTIONS.map((c) => (
              <Button
                key={c}
                variant={count === c ? "default" : "outline"}
                onClick={() => setCount(c)}
                className="rounded-full px-6"
              >
                {c}
              </Button>
            ))}
          </div>
        </section>

        <div className="sticky bottom-0 flex items-center justify-between gap-4 border-t border-border/50 bg-background/80 py-4 backdrop-blur">
          <p className="text-sm text-muted-foreground">
            {activeSubject
              ? `Ready: ${count}-question test on ${activeSubject.name}.`
              : "Select a subject to begin."}
          </p>
          <Button
            size="lg"
            disabled={!subjectId || phase === "loading"}
            onClick={startTest}
            className="gap-2"
          >
            {phase === "loading" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Preparing…
              </>
            ) : (
              <>
                Start Test <ArrowRight className="h-4 w-4" />
              </>
            )}
          </Button>
        </div>
      </div>
    );
  }

  /* ---------------------------- active --------------------------- */
  if (phase === "active") {
    const q = questions[current];
    const chosen = answers[current];
    const progress = ((current + (revealed ? 1 : 0)) / questions.length) * 100;

    return (
      <div className="animate-in-fade mx-auto flex h-full max-w-3xl flex-col p-6">
        <div className="mb-6 shrink-0 space-y-3">
          <div className="flex items-center justify-between text-sm font-medium">
            <span className="text-muted-foreground">
              {activeSubject?.name} · Question {current + 1} of {questions.length}
            </span>
            <span className="flex items-center gap-1.5 text-muted-foreground">
              <Trophy className="h-4 w-4 text-amber-500" /> Score: {score}
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
            <motion.div
              className="h-full rounded-full bg-primary"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ type: "spring", stiffness: 120, damping: 20 }}
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={q.id}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.25 }}
            >
              <PremiumCard className="space-y-5">
                <h2 className="text-xl font-semibold leading-snug">{q.question}</h2>
                <div className="space-y-3" role="radiogroup" aria-label="Answer options">
                  {q.options.map((opt, i) => {
                    const isChosen = chosen === i;
                    const isCorrect = i === q.answerIndex;
                    let cls =
                      "border-border/60 hover:border-primary/40 hover:bg-secondary/40";
                    if (revealed) {
                      if (isCorrect) cls = "border-green-500 bg-green-500/10 text-green-600";
                      else if (isChosen) cls = "border-red-500 bg-red-500/10 text-red-600";
                      else cls = "border-border/40 opacity-60";
                    } else if (isChosen) {
                      cls = "border-primary bg-primary/10";
                    }
                    return (
                      <button
                        key={i}
                        role="radio"
                        aria-checked={isChosen}
                        disabled={revealed}
                        onClick={() => select(i)}
                        className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3.5 text-left font-medium transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring ${cls}`}
                      >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-bold">
                          {String.fromCharCode(65 + i)}
                        </span>
                        <span className="flex-1">{opt}</span>
                        {revealed && isCorrect && <CheckCircle2 className="h-5 w-5 shrink-0" />}
                        {revealed && isChosen && !isCorrect && <XCircle className="h-5 w-5 shrink-0" />}
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence>
                  {revealed && q.explanation && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="overflow-hidden"
                    >
                      <div className="rounded-lg border border-primary/20 bg-primary/5 p-4 text-sm leading-relaxed">
                        <strong className="text-primary">Explanation:</strong> {q.explanation}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </PremiumCard>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-6 flex shrink-0 items-center justify-end gap-3 border-t border-border/50 pt-4">
          {!revealed ? (
            <Button disabled={chosen == null} onClick={() => setRevealed(true)} className="gap-2">
              Check Answer
            </Button>
          ) : (
            <Button onClick={next} className="gap-2">
              {current + 1 >= questions.length ? "See Results" : "Next Question"}
              <ArrowRight className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
    );
  }

  /* ---------------------------- result --------------------------- */
  const pct = Math.round((score / questions.length) * 100);
  const { grade, tone } = gradeFor(pct);

  return (
    <div className="animate-in-slide mx-auto h-full max-w-3xl space-y-6 overflow-y-auto p-6">
      <PremiumCard gradient className="flex flex-col items-center gap-3 py-10 text-center">
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 160, damping: 12 }}
          className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10"
        >
          <Trophy className="h-10 w-10 text-amber-500" />
        </motion.div>
        <p className="text-sm font-medium text-muted-foreground">
          {activeSubject?.name} · {questions.length} questions
        </p>
        <div className="text-6xl font-bold tabular-nums">{pct}%</div>
        <p className={`text-lg font-semibold ${tone}`}>{grade}</p>
        <p className="text-muted-foreground">
          You answered <strong>{score}</strong> of <strong>{questions.length}</strong> correctly.
        </p>
        <div className="mt-4 flex gap-3">
          <Button onClick={startTest} className="gap-2">
            <RotateCcw className="h-4 w-4" /> Retake
          </Button>
          <Button variant="outline" onClick={reset}>
            New Test
          </Button>
        </div>
      </PremiumCard>

      <section className="space-y-3">
        <h2 className="flex items-center gap-2 text-lg font-semibold">
          <Clock className="h-5 w-5" /> Answer Review
        </h2>
        {questions.map((q, i) => {
          const correct = answers[i] === q.answerIndex;
          return (
            <PremiumCard key={q.id} className="space-y-2">
              <div className="flex items-start gap-2">
                {correct ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-500" />
                ) : (
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-500" />
                )}
                <div>
                  <p className="font-semibold">
                    {i + 1}. {q.question}
                  </p>
                  <p className="mt-1 text-sm text-green-600">
                    Correct: {q.options[q.answerIndex]}
                  </p>
                  {!correct && answers[i] != null && (
                    <p className="text-sm text-red-500">
                      Your answer: {q.options[answers[i] as number]}
                    </p>
                  )}
                  {q.explanation && (
                    <p className="mt-1 text-sm text-muted-foreground">{q.explanation}</p>
                  )}
                </div>
              </div>
            </PremiumCard>
          );
        })}
      </section>
    </div>
  );
}
