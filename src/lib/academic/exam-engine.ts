import { Subject, Topic, TopicProgress, GradeBand } from './types';
import { getSubject } from './data';

export const RTU_GRADE_BANDS: GradeBand[] = [
  { grade: 'O', points: 10, minPercent: 90 },
  { grade: 'A+', points: 9, minPercent: 80 },
  { grade: 'A', points: 8, minPercent: 70 },
  { grade: 'B+', points: 7, minPercent: 60 },
  { grade: 'B', points: 6, minPercent: 50 },
  { grade: 'C', points: 5, minPercent: 45 },
  { grade: 'P', points: 4, minPercent: 40 },
  { grade: 'F', points: 0, minPercent: 0 },
];

export interface StudyMission {
  date: Date;
  topics: Topic[];
  totalMinutes: number;
}

export class ExamEngine {
  /**
   * Generates a study plan breaking down un-mastered topics into daily missions
   */
  async generateStudyPlan(subjectIds: string[], daysUntilExam: number, minutesPerDay: number, userProgress: Record<string, TopicProgress>): Promise<StudyMission[]> {
    const allTopics: { topic: Topic, subject: Subject }[] = [];
    
    for (const sid of subjectIds) {
      const subject = await getSubject(sid);
      if (!subject) continue;
      
      for (const unit of subject.units) {
        for (const chapter of unit.chapters) {
          for (const topic of chapter.topics) {
            const progress = userProgress[topic.id];
            if (!progress || progress.status !== 'MASTERED') {
              allTopics.push({ topic, subject });
            }
          }
        }
      }
    }

    // Sort by importance, then by difficulty (prioritize high yield)
    allTopics.sort((a, b) => {
      const importanceA = a.topic.importance || 3;
      const importanceB = b.topic.importance || 3;
      if (importanceA !== importanceB) return importanceB - importanceA;
      
      const diffA = a.topic.difficulty || 3;
      const diffB = b.topic.difficulty || 3;
      return diffB - diffA;
    });

    const missions: StudyMission[] = [];
    const currentDate = new Date();
    
    for (let i = 0; i < daysUntilExam; i++) {
      const missionDate = new Date(currentDate);
      missionDate.setDate(missionDate.getDate() + i);
      
      const missionTopics: Topic[] = [];
      let timeSpent = 0;

      while (allTopics.length > 0) {
        const estTime = allTopics[0].topic.estMinutes || 60;
        if (timeSpent + estTime <= minutesPerDay) {
          missionTopics.push(allTopics.shift()!.topic);
          timeSpent += estTime;
        } else {
          // If we can't fit even one topic, force one to ensure progress
          if (missionTopics.length === 0) {
            missionTopics.push(allTopics.shift()!.topic);
            timeSpent += estTime;
          }
          break;
        }
      }

      missions.push({
        date: missionDate,
        topics: missionTopics,
        totalMinutes: timeSpent
      });

      if (allTopics.length === 0) break;
    }

    return missions;
  }

  /**
   * Generates a mock exam using QuizBank and PYQs from the subject
   */
  async generateMockExam(subjectId: string, questionCount: number = 10, focusWeakTopics: boolean = false, userProgress?: Record<string, TopicProgress>) {
    const subject = await getSubject(subjectId);
    if (!subject) throw new Error("Subject not found");

    let pool = subject.quizBank || [];
    
    if (focusWeakTopics && userProgress) {
      // Sort pool so questions from weak topics come first
      pool = [...pool].sort((a, b) => {
        const progA = userProgress[a.topicId]?.quizAccuracy?.reduce((acc, curr) => acc + curr, 0) || 0;
        const progB = userProgress[b.topicId]?.quizAccuracy?.reduce((acc, curr) => acc + curr, 0) || 0;
        return progA - progB; // Lower accuracy first
      });
    } else {
      // Shuffle randomly
      pool = [...pool].sort(() => 0.5 - Math.random());
    }

    return pool.slice(0, questionCount);
  }

  /**
   * Calculate SGPA based on subject credits and predicted/actual marks
   */
  calculateSGPA(subjectMarks: { subjectId: string, credits: number, marksPercent: number }[]): number {
    let totalCreditPoints = 0;
    let totalCredits = 0;

    for (const sm of subjectMarks) {
      const band = RTU_GRADE_BANDS.find(b => sm.marksPercent >= b.minPercent) || RTU_GRADE_BANDS[RTU_GRADE_BANDS.length - 1];
      totalCreditPoints += (band.points * sm.credits);
      totalCredits += sm.credits;
    }

    return totalCredits === 0 ? 0 : Number((totalCreditPoints / totalCredits).toFixed(2));
  }
}

export const examEngine = new ExamEngine();
