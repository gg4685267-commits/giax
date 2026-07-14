import { prisma } from "../prisma";

export class ActionTracker {
  static async logAction(
    userId: string,
    actionType: "VIEW_EASY_EXPLANATION" | "VIEW_ADVANCED_EXPLANATION" | "FAIL_MCQ" | "PASS_MCQ" | "TIME_SPENT" | "VIEW_FORMULA" | "REVISION_DONE",
    topicId?: string,
    subjectId?: string,
    metadata?: Record<string, any>
  ) {
    try {
      await prisma.userActionLog.create({
        data: {
          userId,
          actionType,
          topicId,
          subjectId,
          metadata: metadata ? JSON.stringify(metadata) : null,
        },
      });
      return true;
    } catch (error) {
      console.error("Failed to log user action:", error);
      return false;
    }
  }

  static async getUserHistory(userId: string, topicId?: string) {
    const whereClause: any = { userId };
    if (topicId) {
      whereClause.topicId = topicId;
    }

    const logs = await prisma.userActionLog.findMany({
      where: whereClause,
      orderBy: { createdAt: 'desc' },
      take: 1000, // Look at last 1000 actions for performance
    });

    return logs.map((log) => ({
      ...log,
      actionType: log.actionType as any,
      metadata: log.metadata ? JSON.parse(log.metadata) : null,
    }));
  }
}
