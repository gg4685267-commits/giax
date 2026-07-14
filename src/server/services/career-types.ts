/**
 * Shared, dependency-free types for the career features. Kept separate from
 * `career-service.ts` (which is `server-only`) so client components can import
 * the *types* without pulling the server module — and therefore the AI
 * provider / secret-reading code — into the browser bundle.
 */

export interface ResumeData {
  name: string;
  email: string;
  education: string[];
  skills: string[];
  experience: string[];
  projects: string[];
}

export interface InterviewQuestion {
  id: string;
  question: string;
  category: "behavioral" | "technical" | "system_design";
}

export interface InterviewFeedback {
  score: number; // 0-100
  strengths: string[];
  weaknesses: string[];
  improvedAnswer: string;
}

export interface ResumeAnalysis {
  score: number;
  missingKeywords: string[];
  suggestions: string[];
}
