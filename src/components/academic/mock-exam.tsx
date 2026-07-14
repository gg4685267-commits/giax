"use client";

import React, { useState, useEffect } from "react";
import { PremiumCard } from "@/components/ui/premium-card";
import { Button } from "@/components/ui/button";
import { QuizQuestion } from "@/lib/academic/types";
import { CheckCircle, XCircle, Clock, AlertCircle } from "lucide-react";

export function MockExam({ questions }: { questions: QuizQuestion[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(questions.length * 60); // 1 minute per question

  useEffect(() => {
    if (isSubmitted || timeLeft <= 0) return;
    const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [isSubmitted, timeLeft]);

  if (!questions || questions.length === 0) {
    return <PremiumCard>No questions available for this mock exam.</PremiumCard>;
  }

  const handleSelect = (option: string) => {
    if (isSubmitted) return;
    setSelectedAnswers(prev => ({ ...prev, [currentIndex]: option }));
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
  };

  const calculateScore = () => {
    let score = 0;
    questions.forEach((q, i) => {
      // Find the correct answer string either from options[answerIndex] or correctAnswer
      const correctStr = q.answerIndex !== undefined ? q.options[q.answerIndex] : q.correctAnswer;
      if (selectedAnswers[i] === correctStr) score++;
    });
    return score;
  };

  const currentQ = questions[currentIndex];
  const correctStr = currentQ.answerIndex !== undefined ? currentQ.options[currentQ.answerIndex] : currentQ.correctAnswer;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Mock Exam</h2>
        <div className={`flex items-center gap-2 font-mono text-xl ${timeLeft < 60 ? 'text-red-500' : ''}`}>
          <Clock className="w-5 h-5" />
          {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
        </div>
      </div>

      {!isSubmitted ? (
        <PremiumCard className="space-y-6">
          <div className="flex justify-between items-center text-muted-foreground text-sm">
            <span>Question {currentIndex + 1} of {questions.length}</span>
          </div>
          
          <p className="text-xl font-medium">{currentQ.question || currentQ.q}</p>
          
          <div className="space-y-3">
            {currentQ.options.map((opt, i) => (
              <Button
                key={i}
                variant="outline"
                className={`w-full justify-start h-auto py-4 font-normal text-left ${selectedAnswers[currentIndex] === opt ? 'border-primary bg-primary/10' : ''}`}
                onClick={() => handleSelect(opt)}
              >
                {opt}
              </Button>
            ))}
          </div>

          <div className="flex justify-between pt-6 border-t border-border/50">
            <Button variant="ghost" disabled={currentIndex === 0} onClick={() => setCurrentIndex(prev => prev - 1)}>
              Previous
            </Button>
            {currentIndex === questions.length - 1 ? (
              <Button variant="default" className="bg-green-600 hover:bg-green-700 text-white" onClick={handleSubmit}>
                Submit Exam
              </Button>
            ) : (
              <Button variant="default" onClick={() => setCurrentIndex(prev => prev + 1)}>
                Next
              </Button>
            )}
          </div>
        </PremiumCard>
      ) : (
        <PremiumCard className="space-y-8 animate-in-fade">
          <div className="text-center space-y-4">
            <h2 className="text-3xl font-bold">Exam Completed!</h2>
            <div className="text-5xl font-black text-primary">
              {calculateScore()} / {questions.length}
            </div>
            <p className="text-muted-foreground">Accuracy: {Math.round((calculateScore() / questions.length) * 100)}%</p>
          </div>

          <div className="space-y-6">
            <h3 className="text-xl font-bold border-b border-border/50 pb-2">Detailed Analysis</h3>
            {questions.map((q, i) => {
              const qCorrectStr = q.answerIndex !== undefined ? q.options[q.answerIndex] : q.correctAnswer;
              const isCorrect = selectedAnswers[i] === qCorrectStr;
              
              return (
                <div key={i} className={`p-4 rounded-lg border ${isCorrect ? 'border-green-500/30 bg-green-500/5' : 'border-red-500/30 bg-red-500/5'}`}>
                  <div className="flex gap-3">
                    <div className="mt-1 shrink-0">
                      {isCorrect ? <CheckCircle className="w-5 h-5 text-green-500" /> : <XCircle className="w-5 h-5 text-red-500" />}
                    </div>
                    <div className="space-y-2">
                      <p className="font-semibold">{q.question || q.q}</p>
                      <div className="text-sm space-y-1">
                        <p><strong>Your Answer:</strong> {selectedAnswers[i] || "Not answered"}</p>
                        {!isCorrect && <p className="text-green-500"><strong>Correct Answer:</strong> {qCorrectStr}</p>}
                      </div>
                      <div className="text-sm bg-background/50 p-3 rounded mt-3 border border-border/50 flex gap-2 items-start">
                        <AlertCircle className="w-4 h-4 shrink-0 text-blue-400 mt-0.5" />
                        <span className="text-muted-foreground">{q.explanation}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </PremiumCard>
      )}
    </div>
  );
}
