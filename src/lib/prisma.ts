import { PrismaClient } from '@prisma/client';

/**
 * Local-first resilience: GIAx runs as a personal, offline Academic OS whose
 * real state lives in the browser store. A database is optional. Prisma 7's
 * client engine requires a driver adapter / live connection to even construct,
 * so we guard construction and degrade to `null` when no DB is configured.
 * Pages that use Prisma wrap their queries in try/catch and fall back
 * gracefully, so a missing database never crashes a route.
 */
const globalForPrisma = global as unknown as { prisma: PrismaClient | null };

function createPrisma(): PrismaClient | null {
  try {
    return new PrismaClient({ log: ['error'] });
  } catch {
    return null;
  }
}

export const prisma = (globalForPrisma.prisma ?? createPrisma()) as PrismaClient;

if (process.env.NODE_ENV !== 'production' && prisma) {
  globalForPrisma.prisma = prisma;
}

export default prisma;
