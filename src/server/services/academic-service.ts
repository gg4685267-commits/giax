import { BaseService } from './base-service';
import type { University, Course, Branch, Semester, Subject, Unit, Topic } from '@prisma/client';
import prisma from '@/lib/prisma';
import { TopicProgress, TopicStatus } from '@/lib/academic/types';

interface SM2Result {
  easeFactor: number;
  intervalDays: number;
  repetitions: number;
  nextReviewAt: Date;
}
export class AcademicService {
  /**
   * Fetch the full curriculum tree for a specific semester
   */
  async getSemesterCurriculum(semesterId: string) {
    return prisma.semester.findUnique({
      where: { id: semesterId },
      include: {
        subjects: {
          include: {
            units: {
              include: {
                topics: true,
              },
              orderBy: { number: 'asc' },
            },
          },
        },
      },
    });
  }

  /**
   * Fetch a subject with all its units and topics
   */
  async getSubject(subjectId: string) {
    return prisma.subject.findUnique({
      where: { id: subjectId },
      include: {
        units: {
          include: {
            topics: true,
          },
          orderBy: { number: 'asc' },
        },
      },
    });
  }

  /**
   * Get deep details of a specific topic including its study materials
   */
  async getTopicDetails(topicId: string) {
    return prisma.topic.findUnique({
      where: { id: topicId },
      include: {
        materials: true,
        unit: {
          include: {
            subject: true,
          }
        }
      },
    });
  }

  /**
   * SM-2 Spaced Repetition Algorithm
   * quality: 0-5 (0=complete blackout, 5=perfect recall)
   */
  calculateSM2(quality: number, currentProgress: Partial<TopicProgress>): SM2Result {
    let repetitions = currentProgress.repetitions || 0;
    let easeFactor = currentProgress.easeFactor || 2.5;
    let intervalDays = currentProgress.intervalDays || 0;

    if (quality >= 3) {
      if (repetitions === 0) {
        intervalDays = 1;
      } else if (repetitions === 1) {
        intervalDays = 6;
      } else {
        intervalDays = Math.round(intervalDays * easeFactor);
      }
      repetitions++;
    } else {
      repetitions = 0;
      intervalDays = 1;
    }

    // Update ease factor
    easeFactor = easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
    if (easeFactor < 1.3) easeFactor = 1.3;

    const nextReviewAt = new Date();
    nextReviewAt.setDate(nextReviewAt.getDate() + intervalDays);

    return { easeFactor, intervalDays, repetitions, nextReviewAt };
  }

  /**
   * Calculate mastery score based on intelligence and current progress
   */
  calculateMasteryScore(topicProgress: TopicProgress): number {
    if (topicProgress.status === 'NOT_STARTED') return 0;
    if (topicProgress.status === 'MASTERED') return 100;
    
    // Weight repetitions and quiz accuracy
    const repetitionScore = Math.min((topicProgress.repetitions / 5) * 50, 50);
    
    let accuracyScore = 0;
    if (topicProgress.quizAccuracy && topicProgress.quizAccuracy.length > 0) {
      const avgAcc = topicProgress.quizAccuracy.reduce((a, b) => a + b, 0) / topicProgress.quizAccuracy.length;
      accuracyScore = avgAcc * 50;
    }
    
    return Math.round(repetitionScore + accuracyScore);
  }
}

export const academicService = new AcademicService();
