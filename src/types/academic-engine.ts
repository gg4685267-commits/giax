export interface SubjectDataset {
  id?: string;
  metadata: {
    code: string;
    name: string;
    credits: number;
    hours: number;
    difficulty: number; // base difficulty 1-10
    importance: number; // 1-100
    placementRelevance: number; // 1-100
    industryRelevance: number; // 1-100
    aiRelevance: number; // 1-100
  };
  courseOutcomes: string[];
  programOutcomes: string[];
  careerMapping: string[];
  dependencyGraph: Record<string, string[]>; // e.g., TopicA -> [TopicB, TopicC]
  units: UnitDataset[];
}

export interface UnitDataset {
  id?: string;
  unitNumber?: number;
  number: number;
  name: string;
  learningObjectives: string[];
  prerequisites: string[];
  estimatedStudyHours: number;
  difficultyScore: number;
  expectedExamWeightage: number; // percentage
  chapters: ChapterDataset[];
}

export interface ChapterDataset {
  id?: string;
  name: string;
  deepExplanation: string;
  simpleExplanation: string;
  advancedExplanation: string;
  examples: string[];
  realLifeExamples: string[];
  industrialApplications: string[];
  commonMistakes: string[];
  facultyTips: string[];
  interviewImportance: number; // 1-100
  topics: TopicDataset[];
}

export interface TopicDataset {
  id?: string;
  name: string;
  definition: string;
  detailedExplanation: string;
  easyExplanation: string;
  advancedExplanation: string;
  mathematicalDerivation?: string;
  formula?: string;
  proof?: string;
  algorithm?: string;
  pseudocode?: string;
  complexityAnalysis?: {
    time: string;
    space: string;
  };
  examples: string[];
  solvedProblems: { question: string; answer: string; steps: string[] }[];
  practiceProblems: string[];
  mcqs: { question: string; options: string[]; correctOptionIndex: number; explanation: string }[];
  subjectiveQuestions: { marks: number; question: string; expectedPoints: string[] }[];
  pyqMapping: { year: number; marks: number; question: string }[];
  flashcards: { front: string; back: string }[];
  interviewQuestions: { question: string; answer: string }[];
  vivaQuestions: { question: string; answer: string }[];
  assignments: string[];
  codingExercises?: { problem: string; initialCode: string; solution: string }[];
  frequentlyAskedQuestions: { question: string; answer: string }[];
}

export interface LabDataset {
  id?: string;
  courseCode?: string;
  name: string;
  objective: string;
  theory: string;
  hardwareRequired: string[];
  softwareRequired: string[];
  algorithm?: string;
  flowchart?: string; // markdown or mermaid
  stepByStepProcedure: string[];
  observations: string;
  expectedOutput: string;
  vivaQuestions: { question: string; answer: string }[];
  commonErrors: string[];
  troubleshooting: string[];
}
