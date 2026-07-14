import prisma from '@/lib/prisma';
import { BaseService } from './base-service';
import type { StudentProgress, StudyPlan } from '@prisma/client';

export class ProgressService extends BaseService<StudentProgress> {
  constructor() {
    super('studentProgress');
  }

  /**
   * Mark a topic as started or mastered
   */
  async updateTopicProgress(userId: string, topicId: string, status: "NOT_STARTED" | "IN_PROGRESS" | "MASTERED", score?: number) {
    return prisma.studentProgress.upsert({
      where: {
        userId_topicId: {
          userId,
          topicId,
        }
      },
      update: {
        status,
        ...(score !== undefined ? { score } : {})
      },
      create: {
        userId,
        topicId,
        status,
        score
      }
    });
  }

  /**
   * Generate or fetch today's study plan
   */
  async getTodaysPlan(userId: string) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let plan = await prisma.studyPlan.findUnique({
      where: {
        userId_date: {
          userId,
          date: today,
        }
      }
    });

    if (!plan) {
      // In a full implementation, this would intelligently pick weak topics
      // and next sequential topics from the curriculum.
      plan = await prisma.studyPlan.create({
        data: {
          userId,
          date: today,
          tasks: JSON.stringify([
            "Review previous weak topics",
            "Complete Unit 1 of current Subject",
            "Take a mock quiz"
          ])
        }
      });
    }

    return plan;
  }
}

export const progressService = new ProgressService();
