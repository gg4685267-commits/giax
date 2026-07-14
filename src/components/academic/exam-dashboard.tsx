"use client";

import React, { useState } from "react";
import { PremiumCard } from "@/components/ui/premium-card";
import { Button } from "@/components/ui/button";
import { ChevronRight, Calendar, Target, Zap, BookOpen } from "lucide-react";
import Link from "next/link";
import { AdaptivePlanner } from "./adaptive-planner";
import { MockExam } from "./mock-exam";
import { StudyMission } from "@/lib/academic/exam-engine";
import { QuizQuestion } from "@/lib/academic/types";

export function ExamDashboard({ missions, mockExamQuestions }: { missions: StudyMission[], mockExamQuestions: QuizQuestion[] }) {
  const [activeTab, setActiveTab] = useState("planner");

  return (
    <div className="animate-in-slide space-y-8 p-6 max-w-5xl mx-auto h-full flex flex-col">
      <div className="flex flex-col gap-2 shrink-0">
        <div className="text-sm font-medium text-muted-foreground flex items-center gap-2">
          <Link href="/academic" className="hover:text-primary transition-colors">Academic OS</Link>
          <ChevronRight className="w-4 h-4" />
          <span>Exam Success System</span>
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-red-500">Exam Success System</h1>
        <p className="text-muted-foreground mt-1">Targeted prep for maximum score. High-yield concepts only.</p>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto shrink-0 pb-2 border-b border-border/50">
        <Button 
          variant={activeTab === "planner" ? "default" : "ghost"} 
          onClick={() => setActiveTab("planner")}
          className={`rounded-full px-6 ${activeTab === "planner" ? "bg-red-600 hover:bg-red-700 text-white" : ""}`}
        >
          <Calendar className="w-4 h-4 mr-2" /> Adaptive Planner
        </Button>
        <Button 
          variant={activeTab === "mock" ? "default" : "ghost"} 
          onClick={() => setActiveTab("mock")}
          className={`rounded-full px-6 ${activeTab === "mock" ? "bg-red-600 hover:bg-red-700 text-white" : ""}`}
        >
          <Zap className="w-4 h-4 mr-2" /> Mock Exam (All Subjects)
        </Button>
        <Button 
          variant={activeTab === "sgpa" ? "default" : "ghost"} 
          onClick={() => setActiveTab("sgpa")}
          className={`rounded-full px-6 ${activeTab === "sgpa" ? "bg-red-600 hover:bg-red-700 text-white" : ""}`}
        >
          <Target className="w-4 h-4 mr-2" /> SGPA Goal Tracker
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto pb-8">
        {activeTab === "planner" && (
          <AdaptivePlanner missions={missions} />
        )}
        
        {activeTab === "mock" && (
          <MockExam questions={mockExamQuestions} />
        )}

        {activeTab === "sgpa" && (
          <PremiumCard className="flex flex-col items-center justify-center p-12 text-center border-red-500/30">
             <Target className="w-16 h-16 text-red-500 mb-4" />
             <h3 className="text-2xl font-bold mb-2">SGPA Planner Engine</h3>
             <p className="text-muted-foreground max-w-lg mb-8">
               Enter your expected internal marks and target SGPA. The engine will calculate exactly how many marks you need in each End-Sem exam to hit your goal.
             </p>
             <div className="w-full max-w-md space-y-4">
                <div className="flex justify-between items-center p-4 bg-background/50 rounded border">
                  <span>Data Structures (CS301)</span>
                  <span className="font-mono font-bold text-red-400">Target: 45 / 70</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-background/50 rounded border">
                  <span>Operating Systems (CS402)</span>
                  <span className="font-mono font-bold text-red-400">Target: 52 / 70</span>
                </div>
             </div>
          </PremiumCard>
        )}
      </div>
    </div>
  );
}
