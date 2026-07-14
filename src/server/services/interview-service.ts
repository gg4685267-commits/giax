import { BaseService } from './base-service';
import { AIManager } from '@/lib/ai-manager';

export class InterviewService {
  /**
   * Generates mock interview questions based on role.
   */
  async generateQuestions(role: string): Promise<string[]> {
    return AIManager.execute(async () => {
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve([
            "Tell me about a time you had to learn a new technology quickly.",
            `What is the most challenging bug you've fixed in a ${role} project?`,
            "How do you handle disagreements with team members over technical decisions?",
            "Can you explain the difference between processes and threads?",
          ]);
        }, 800);
      });
    }, {
      cacheKey: `interview-questions-${role}`,
      timeoutMs: 8000,
    });
  }

  /**
   * Analyzes an interview answer and provides feedback.
   */
  async analyzeAnswer(question: string, answer: string): Promise<{ score: number; feedback: string }> {
    return AIManager.execute(async () => {
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({
            score: Math.floor(Math.random() * 3) + 7, // 7-9 out of 10
            feedback: "Good use of the STAR method. Consider elaborating more on the specific impact your action had on the overall project metrics.",
          });
        }, 1200);
      });
    }, {
      // Don't aggressively cache answers since they are dynamic
      forceNetwork: true,
      timeoutMs: 15000,
    });
  }
}

export const interviewService = new InterviewService();
