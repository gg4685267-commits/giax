import { BaseService } from './base-service';
import type { Resume } from '@prisma/client';
import { AIManager } from '@/lib/ai-manager';

export class ResumeService extends BaseService<Resume> {
  constructor() {
    super('resume');
  }

  async getUserResumes(userId: string): Promise<Resume[]> {
    return this.findMany({
      where: { userId, deletedAt: null },
      orderBy: { updatedAt: 'desc' },
    });
  }

  async getResume(id: string, userId: string): Promise<Resume | null> {
    return this.findUnique({
      where: { id, userId },
    });
  }

  async analyzeATS(content: string, jobDescription: string): Promise<{ score: number; feedback: string[] }> {
    return AIManager.execute(async () => {
      // Mocking AI response for now to ensure offline capabilities/speed testing
      // Real implementation would use @ai-sdk/openai or google
      return new Promise((resolve) => {
        setTimeout(() => {
          const mockScore = Math.floor(Math.random() * 40) + 60; // 60-100
          resolve({
            score: mockScore,
            feedback: [
              "Consider adding more action verbs.",
              "Match keywords from the job description.",
              "Quantify your achievements.",
            ]
          });
        }, 800);
      });
    }, {
      cacheKey: `ats-${content.length}-${jobDescription.length}`,
      timeoutMs: 10000,
    });
  }
}

export const resumeService = new ResumeService();
