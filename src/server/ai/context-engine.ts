import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export interface StudentContext {
  userId: string;
  name: string;
  skills: string[];
  recentJobs: string[];
  recentNotes: string[];
}

export class ContextEngine {
  /**
   * Retrieves full context for the student to be injected into AI prompts.
   */
  static async getStudentContext(userId: string): Promise<StudentContext | null> {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        profile: true,
        jobs: {
          orderBy: { updatedAt: 'desc' },
          take: 3
        },
        notes: {
          orderBy: { updatedAt: 'desc' },
          take: 3
        }
      }
    });

    if (!user) return null;

    let skills: string[] = [];
    if (user.profile?.skills) {
      try {
        skills = JSON.parse(user.profile.skills);
      } catch {
        return null;
      }
    }

    return {
      userId: user.id,
      name: user.name,
      skills,
      recentJobs: user.jobs.map(j => `${j.position} at ${j.company} (${j.status})`),
      recentNotes: user.notes.map(n => n.title),
    };
  }

  /**
   * Enhances a prompt with the student's context.
   */
  static injectContext(prompt: string, context: StudentContext): string {
    const contextStr = `
--- STUDENT CONTEXT ---
Name: ${context.name}
Skills: ${context.skills.join(", ")}
Recent Job Applications: ${context.recentJobs.join(", ")}
Recent Learning Notes: ${context.recentNotes.join(", ")}
-----------------------
`;
    return `${contextStr}\n${prompt}`;
  }
}
