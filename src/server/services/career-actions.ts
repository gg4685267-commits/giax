"use server";

import { z } from "zod";
import { careerService } from "./career-service";
import type { InterviewQuestion, InterviewFeedback, ResumeAnalysis } from "./career-types";
import { enforceAiRateLimit } from "@/server/ratelimit";

/**
 * Server-action boundary for the career features. Client components call THESE
 * (never the service directly), so every AI-backed operation is (a) kept off
 * the client bundle, (b) input-validated with strict zod schemas, and (c)
 * rate-limited to blunt cost/DoS abuse.
 */

const resumeSchema = z.object({
  name: z.string().max(200),
  email: z.string().max(200),
  education: z.array(z.string().max(500)).max(30),
  skills: z.array(z.string().max(120)).max(100),
  experience: z.array(z.string().max(1000)).max(30),
  projects: z.array(z.string().max(1000)).max(30),
});

const jobDescriptionSchema = z.string().max(8_000);
const roleSchema = z.string().max(80);
const questionSchema = z.string().max(2_000);
const answerSchema = z.string().max(8_000);

function coerceDifficulty(value: unknown): "junior" | "mid" | "senior" {
  const parsed = z.enum(["junior", "mid", "senior"]).safeParse(value);
  return parsed.success ? parsed.data : "mid";
}

export async function analyzeResumeAction(
  resume: unknown,
  jobDescription: unknown,
): Promise<ResumeAnalysis> {
  await enforceAiRateLimit();
  const parsedResume = resumeSchema.parse(resume);
  const jd = jobDescriptionSchema.parse(jobDescription);
  return careerService.analyzeResumeForJob(parsedResume, jd);
}

export async function generateInterviewQuestionsAction(
  role: unknown,
  difficulty: unknown,
): Promise<InterviewQuestion[]> {
  await enforceAiRateLimit();
  return careerService.generateInterviewQuestions(roleSchema.parse(role), coerceDifficulty(difficulty));
}

export async function evaluateInterviewAnswerAction(
  question: unknown,
  answer: unknown,
): Promise<InterviewFeedback> {
  await enforceAiRateLimit();
  return careerService.evaluateInterviewAnswer(
    questionSchema.parse(question),
    answerSchema.parse(answer),
  );
}
