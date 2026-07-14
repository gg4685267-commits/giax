import { BaseService } from './base-service';
import type { JobApplication } from '@prisma/client';

export class JobService extends BaseService<JobApplication> {
  constructor() {
    super('jobApplication');
  }

  async getUserJobs(userId: string): Promise<JobApplication[]> {
    return this.findMany({
      where: { userId, deletedAt: null },
      orderBy: { updatedAt: 'desc' },
    });
  }

  async updateJobStatus(id: string, userId: string, status: string): Promise<JobApplication> {
    const job = await this.findUnique({ where: { id } });
    if (!job || job.userId !== userId) {
      throw new Error('Unauthorized or not found');
    }
    return this.update({
      where: { id },
      data: { status },
    });
  }
}

export const jobService = new JobService();
