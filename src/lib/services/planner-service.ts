import { Subject, PlannerTask, PlannerTaskType } from '../academic/types';

export type StudyMode = 
  | '30-minute' 
  | '60-minute' 
  | '2-hour-crash' 
  | '7-day-revision' 
  | '15-day-revision' 
  | '30-day-mastery';

export type PlannerType = 
  | 'daily' 
  | 'weekly' 
  | 'monthly' 
  | 'exam' 
  | 'backlog-recovery' 
  | 'semester-roadmap';

export class PlannerService {
  /**
   * Automatically generate a planner based on the selected type.
   */
  static generatePlanner(
    type: PlannerType, 
    subjects: Subject[], 
    weakTopics: string[] = []
  ): PlannerTask[] {
    const tasks: PlannerTask[] = [];
    const today = new Date();
    
    switch (type) {
      case 'daily':
        // Generate a simple 3-task daily planner
        tasks.push(this.createTask('Review weak concepts', 'REVISE', 30, weakTopics[0]));
        tasks.push(this.createTask('Learn new concept', 'STUDY', 60));
        tasks.push(this.createTask('Practice problems', 'PRACTICE', 45));
        break;
      case 'weekly':
        // 7 days of tasks alternating theory, practice, and revision
        for (let i = 0; i < 7; i++) {
          const date = new Date(today);
          date.setDate(date.getDate() + i);
          tasks.push(this.createTask(`Day ${i+1} Study Session`, i % 2 === 0 ? 'STUDY' : 'PRACTICE', 60, undefined, date));
        }
        break;
      case 'backlog-recovery':
        // Focus heavily on weak topics and unmet prerequisites
        weakTopics.forEach((topicId, index) => {
           const date = new Date(today);
           date.setDate(date.getDate() + Math.floor(index / 2));
           tasks.push(this.createTask(`Recover backlog: ${topicId}`, 'STUDY', 90, topicId, date));
        });
        break;
      // ... other planners can be expanded here
      default:
        break;
    }
    
    return tasks;
  }

  /**
   * Start a specific time-bounded study mode.
   * Returns an ordered list of topics or activities to execute within the time limit.
   */
  static generateStudyModeTasks(mode: StudyMode, currentSubject: Subject, weakTopics: string[] = []): PlannerTask[] {
    const tasks: PlannerTask[] = [];
    
    switch (mode) {
      case '30-minute':
        // 10 min active recall, 20 min practice
        tasks.push(this.createTask('Active Recall Session', 'REVISE', 10));
        tasks.push(this.createTask('Targeted Practice', 'PRACTICE', 20));
        break;
      case '60-minute':
        tasks.push(this.createTask('Theory Deep Dive', 'STUDY', 30));
        tasks.push(this.createTask('Code/Algorithm Dry Run', 'PRACTICE', 20));
        tasks.push(this.createTask('Summary & Flashcards', 'REVISE', 10));
        break;
      case '2-hour-crash':
        tasks.push(this.createTask('High-Yield Theory', 'STUDY', 45));
        tasks.push(this.createTask('PYQ Solving', 'PRACTICE', 45));
        tasks.push(this.createTask('Mock Test / Viva Prep', 'PRACTICE', 30));
        break;
      // ... other modes can be expanded similarly
      default:
        break;
    }
    
    return tasks;
  }

  private static createTask(
    title: string, 
    type: PlannerTaskType, 
    estMinutes: number, 
    topicId?: string,
    date: Date = new Date()
  ): PlannerTask {
    return {
      id: `task-${Math.random().toString(36).substr(2, 9)}`,
      date: date.toISOString().split('T')[0],
      title,
      type,
      estMinutes,
      topicId,
      done: false
    };
  }
}
