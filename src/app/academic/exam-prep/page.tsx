import React from "react";
import { examEngine } from "@/lib/academic/exam-engine";
import { ExamDashboard } from "@/components/academic/exam-dashboard";

export default async function ExamPrepPage() {
  // Hardcoded for demonstration. In reality, we'd fetch the user's enrolled subjects from the DB.
  // We'll generate a study plan for CS402 (os) and CS301 (dsa) for Semester 4/3.
  const subjectIds = ['os', 'dsa'];
  
  // Hardcode some mock user progress for demonstration purposes
  const mockUserProgress = {
    // "cpu-scheduling" is mastered, so it won't appear in the planner
    "os-u2-c1-t1": { status: "MASTERED", easeFactor: 2.5, intervalDays: 1, repetitions: 1, quizAccuracy: [1] } as any,
  };

  const missions = await examEngine.generateStudyPlan(
    subjectIds,
    14, // 14 days until exam
    120, // 120 minutes per day
    mockUserProgress
  );

  let mockExamQuestionsOS: any[] = [];
  let mockExamQuestionsDSA: any[] = [];
  try {
    mockExamQuestionsOS = await examEngine.generateMockExam('os', 5, false);
  } catch (e) {
    console.warn("Could not generate mock exam for 'os'", e);
  }
  
  try {
    mockExamQuestionsDSA = await examEngine.generateMockExam('dsa', 5, false);
  } catch (e) {
    console.warn("Could not generate mock exam for 'dsa'", e);
  }
  
  const allMockQuestions = [...mockExamQuestionsOS, ...mockExamQuestionsDSA].sort(() => 0.5 - Math.random());

  return (
    <ExamDashboard 
      missions={missions} 
      mockExamQuestions={allMockQuestions} 
    />
  );
}
