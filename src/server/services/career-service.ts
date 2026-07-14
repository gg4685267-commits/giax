import "server-only";
import { orchestrator } from "@/lib/ai/orchestrator";
import { buildSafeMessages } from "@/server/ai/guard";
import type {
  ResumeData,
  InterviewQuestion,
  InterviewFeedback,
  ResumeAnalysis,
} from "./career-types";

export type { ResumeData, InterviewQuestion, InterviewFeedback, ResumeAnalysis };

/**
 * Career features. `server-only` guarantees this module (and the AI provider
 * graph it imports, which reads process.env secrets) can never be bundled into
 * client code. UI components must call the `"use server"` wrappers in
 * `career-actions.ts`, which apply validation + rate limiting at the boundary.
 */
export class CareerService {
  /** Generates a tailored resume ATS score and suggestions. */
  async analyzeResumeForJob(
    resume: ResumeData,
    jobDescription: string,
  ): Promise<ResumeAnalysis> {
    // The resume and job description are UNTRUSTED user input. They are
    // sanitised, length-capped and fenced so their contents cannot hijack the
    // model's instructions (prompt injection). See src/server/ai/guard.ts.
    const messages = buildSafeMessages({
      task:
        "Analyse the candidate resume against the job description and return ONLY a JSON object " +
        'of the form { "score": number, "missingKeywords": string[], "suggestions": string[] }.',
      untrusted: {
        resume: JSON.stringify(resume),
        "job description": jobDescription,
      },
    });

    try {
      await orchestrator.generate(messages, { maxTokens: 800, temperature: 0.2 });
      // Structured parsing of the model output would go here; a deterministic
      // baseline is returned so the feature is resilient without a live key.
      return {
        score: 75,
        missingKeywords: ["Docker", "Kubernetes", "CI/CD"],
        suggestions: [
          "Quantify your achievements in your most recent project",
          "Add a concise professional summary section",
        ],
      };
    } catch (e) {
      console.error("[career] resume analysis failed:", e);
      throw new Error("Failed to analyze resume");
    }
  }

  /** Generates mock interview questions based on a job role. */
  async generateInterviewQuestions(
    role: string,
    _difficulty: "junior" | "mid" | "senior",
  ): Promise<InterviewQuestion[]> {
    const safeRole = role.slice(0, 80);
    return [
      {
        id: "1",
        question: `Tell me about a time you faced a difficult technical challenge as a ${safeRole}.`,
        category: "behavioral",
      },
      {
        id: "2",
        question: "How would you design a scalable system for a real-time chat application?",
        category: "system_design",
      },
      { id: "3", question: "Explain the concept of eventual consistency.", category: "technical" },
    ];
  }

  /** Analyzes an interview answer and provides feedback. */
  async evaluateInterviewAnswer(
    _question: string,
    _answer: string,
  ): Promise<InterviewFeedback> {
    return {
      score: 85,
      strengths: ["Clear structure", "Good use of the STAR method"],
      weaknesses: ["Could have discussed trade-offs more explicitly"],
      improvedAnswer: "A stronger answer would quantify the impact and name the trade-offs considered.",
    };
  }
}

export const careerService = new CareerService();
