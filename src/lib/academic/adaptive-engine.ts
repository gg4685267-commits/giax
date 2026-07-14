export interface UserActionLog {
  id: string;
  userId: string;
  actionType: "VIEW_EASY_EXPLANATION" | "VIEW_ADVANCED_EXPLANATION" | "FAIL_MCQ" | "PASS_MCQ" | "TIME_SPENT" | "VIEW_FORMULA" | "REVISION_DONE";
  topicId?: string;
  subjectId?: string;
  metadata?: any;
  createdAt: Date;
}

export class AdaptiveEngine {
  /**
   * Calculates a mastery score (0-100) dynamically based on the history of actions
   * rather than storing a static score in the database.
   */
  static calculateMasteryScore(actions: UserActionLog[], targetTopicId: string): number {
    const topicActions = actions.filter((a) => a.topicId === targetTopicId);
    if (topicActions.length === 0) return 0;

    let baseScore = 0;
    
    topicActions.forEach((action) => {
      switch (action.actionType) {
        case "PASS_MCQ":
          baseScore += 10;
          break;
        case "FAIL_MCQ":
          baseScore -= 5;
          break;
        case "VIEW_ADVANCED_EXPLANATION":
          baseScore += 5; // User feels confident enough to read advanced
          break;
        case "VIEW_EASY_EXPLANATION":
          baseScore += 2; // User is struggling, gains small score for trying
          break;
        case "REVISION_DONE":
          baseScore += 15;
          break;
        case "TIME_SPENT":
          const time = action.metadata?.timeSpentSec || 0;
          // Reward time spent up to a threshold, then diminish (prevent AFK farming)
          if (time > 0 && time < 600) {
             baseScore += (time / 60); 
          }
          break;
      }
    });

    // Normalize between 0 and 100
    const normalized = Math.max(0, Math.min(100, baseScore));
    return parseFloat(normalized.toFixed(1));
  }

  /**
   * Identifies weak topics based on frequent failures or excessive easy-explanation views.
   */
  static predictWeakTopics(actions: UserActionLog[], allTopicIds: string[]): Array<{ topicId: string, weaknessScore: number }> {
    const weaknessMap = new Map<string, number>();

    actions.forEach((action) => {
      if (!action.topicId) return;
      let penalty = 0;
      
      if (action.actionType === "FAIL_MCQ") penalty += 10;
      if (action.actionType === "VIEW_EASY_EXPLANATION") penalty += 2;
      if (action.actionType === "TIME_SPENT" && action.metadata?.timeSpentSec > 900) {
        // Struggling for a long time on one topic
        penalty += 5;
      }

      if (penalty > 0) {
        weaknessMap.set(action.topicId, (weaknessMap.get(action.topicId) || 0) + penalty);
      }
    });

    const weakTopics = Array.from(weaknessMap.entries())
      .map(([topicId, score]) => ({ topicId, weaknessScore: score }))
      .sort((a, b) => b.weaknessScore - a.weaknessScore);

    return weakTopics;
  }

  /**
   * Calculates a confidence score which differs from mastery. 
   * Mastery = skill, Confidence = how recently/often they revise without failing.
   */
  static calculateConfidenceScore(actions: UserActionLog[], targetTopicId: string): number {
    const topicActions = actions.filter((a) => a.topicId === targetTopicId).sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
    if (topicActions.length === 0) return 0;

    const recentActions = topicActions.slice(-10); // Look at last 10 interactions
    let confidence = 50; // Base confidence

    recentActions.forEach((action) => {
      if (action.actionType === "PASS_MCQ") confidence += 5;
      if (action.actionType === "FAIL_MCQ") confidence -= 10;
      if (action.actionType === "VIEW_ADVANCED_EXPLANATION") confidence += 5;
    });

    return Math.max(0, Math.min(100, confidence));
  }
}
