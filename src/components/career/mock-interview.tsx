"use client";

import React, { useState, useEffect } from "react";
import { PremiumCard } from "@/components/ui/premium-card";
import { Button } from "@/components/ui/button";
import { Mic, MicOff, PlayCircle, StopCircle, RefreshCw } from "lucide-react";
import type { InterviewQuestion, InterviewFeedback } from "@/server/services/career-types";
import {
  generateInterviewQuestionsAction,
  evaluateInterviewAnswerAction,
} from "@/server/services/career-actions";

export function MockInterview() {
  const [questions, setQuestions] = useState<InterviewQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState<InterviewFeedback | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  useEffect(() => {
    // Load some mock questions
    generateInterviewQuestionsAction("Full Stack Engineer", "mid").then(setQuestions);
  }, []);

  const handleToggleRecording = () => {
    if (isRecording) {
      setIsRecording(false);
      // Simulate transcription text coming in
      setAnswer("I once had to debug a memory leak in a Node.js production service. We used Clinic.js to profile it and found that a cache array was growing unbounded. We fixed it by using an LRU cache.");
    } else {
      setIsRecording(true);
      setAnswer("");
      setFeedback(null);
    }
  };

  const handleSubmitAnswer = async () => {
    if (!answer) return;
    setIsAnalyzing(true);
    try {
      const fb = await evaluateInterviewAnswerAction(questions[currentIndex].question, answer);
      setFeedback(fb);
    } catch (e) {
      console.error(e);
    } finally {
      setIsAnalyzing(false);
    }
  };

  if (questions.length === 0) {
    return <div className="p-8 text-center animate-pulse">Loading Interview Simulator...</div>;
  }

  const currentQ = questions[currentIndex];

  return (
    <div className="space-y-6">
      <PremiumCard className="relative overflow-hidden border-primary/20">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500" />
        <div className="p-4 md:p-8 space-y-6 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary text-sm text-muted-foreground mb-4">
            <span className="uppercase tracking-wider">{currentQ.category}</span>
            <span>Question {currentIndex + 1} of {questions.length}</span>
          </div>
          
          <h2 className="text-2xl md:text-4xl font-bold tracking-tight text-primary leading-tight">
            "{currentQ.question}"
          </h2>

          <div className="flex justify-center mt-8">
            <Button 
              size="lg" 
              onClick={handleToggleRecording}
              className={`rounded-full w-24 h-24 flex items-center justify-center transition-all duration-300 ${isRecording ? 'bg-red-500 hover:bg-red-600 animate-pulse ring-4 ring-red-500/30' : 'bg-primary hover:bg-primary/90'}`}
            >
              {isRecording ? <MicOff className="w-10 h-10 text-white" /> : <Mic className="w-10 h-10 text-white" />}
            </Button>
          </div>
          <p className="text-muted-foreground text-sm">
            {isRecording ? "Recording your answer... Click to stop." : "Click to answer via voice."}
          </p>
        </div>
      </PremiumCard>

      {answer && !isRecording && (
        <PremiumCard className="space-y-4 animate-in-fade">
          <h3 className="font-semibold text-lg border-b border-border/50 pb-2">Your Answer Transcript</h3>
          <p className="text-muted-foreground italic text-lg leading-relaxed">"{answer}"</p>
          
          {!feedback ? (
            <Button className="w-full" onClick={handleSubmitAnswer} disabled={isAnalyzing}>
              {isAnalyzing ? <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> : null}
              {isAnalyzing ? "AI is analyzing your answer..." : "Submit Answer for Feedback"}
            </Button>
          ) : (
            <div className="space-y-6 pt-4 border-t border-border/50">
              <div className="flex items-center gap-4">
                <div className="text-4xl font-black text-green-500">{feedback.score}/100</div>
                <div>
                  <h4 className="font-bold">Evaluation Complete</h4>
                  <p className="text-sm text-muted-foreground">Detailed feedback below.</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                  <h4 className="font-bold text-green-500 mb-2">Strengths</h4>
                  <ul className="space-y-1 text-sm list-disc pl-4">
                    {feedback.strengths.map((s, i) => <li key={i}>{s}</li>)}
                  </ul>
                </div>
                <div className="p-4 bg-orange-500/10 border border-orange-500/20 rounded-lg">
                  <h4 className="font-bold text-orange-500 mb-2">Areas to Improve</h4>
                  <ul className="space-y-1 text-sm list-disc pl-4">
                    {feedback.weaknesses.map((s, i) => <li key={i}>{s}</li>)}
                  </ul>
                </div>
              </div>

              <div className="p-4 bg-secondary rounded-lg">
                <h4 className="font-bold mb-2">How a 100/100 candidate would answer:</h4>
                <p className="text-sm text-muted-foreground">{feedback.improvedAnswer}</p>
              </div>

              <Button 
                variant="outline" 
                className="w-full"
                onClick={() => {
                  setAnswer("");
                  setFeedback(null);
                  setCurrentIndex((prev) => (prev + 1) % questions.length);
                }}
              >
                Next Question <PlayCircle className="w-4 h-4 ml-2" />
              </Button>
            </div>
          )}
        </PremiumCard>
      )}
    </div>
  );
}
