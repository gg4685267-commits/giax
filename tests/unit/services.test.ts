import { describe, it, expect, vi, beforeEach } from 'vitest';
import { resumeService } from '../../src/server/services/resume-service';
import { jobService } from '../../src/server/services/job-service';
import { AIManager } from '../../src/lib/ai-manager';

// Mock AIManager
vi.mock('../../src/lib/ai-manager', () => ({
  AIManager: {
    execute: vi.fn(),
  },
}));

// Mock Prisma
vi.mock('../../src/lib/prisma', () => ({
  default: {
    resume: {
      findMany: vi.fn(),
      findUnique: vi.fn(),
    },
    jobApplication: {
      findMany: vi.fn(),
      update: vi.fn(),
    },
  },
}));

describe('Service Layer Tests', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('ResumeService', () => {
    it('should analyze ATS score using AIManager', async () => {
      const mockResult = { score: 85, feedback: ['Good job'] };
      vi.mocked(AIManager.execute).mockResolvedValueOnce(mockResult);

      const result = await resumeService.analyzeATS('my resume', 'software engineer');
      
      expect(AIManager.execute).toHaveBeenCalledTimes(1);
      expect(result).toEqual(mockResult);
    });
  });

  describe('JobService', () => {
    it('should update job status', async () => {
      const { default: prisma } = await import('../../src/lib/prisma');
      const mockJob = { id: '1', status: 'INTERVIEW' };
      vi.mocked(prisma.jobApplication.update).mockResolvedValueOnce(mockJob as any);

      const result = await jobService.updateJobStatus('1', 'INTERVIEW', 'user_1');
      
      expect(prisma.jobApplication.update).toHaveBeenCalledWith({
        where: { id: '1' },
        data: { status: 'INTERVIEW' },
      });
      expect(result).toEqual(mockJob);
    });
  });
});
