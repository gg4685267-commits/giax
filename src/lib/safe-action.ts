import { z } from 'zod';
import { logger } from './logger';
import { rateLimit } from './rate-limit';

export class ActionError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ActionError';
  }
}

type ActionConfig<T extends z.ZodType> = {
  schema: T;
  allowedRoles?: string[]; // E.g., ['ADMIN', 'STUDENT']
  rateLimitWindow?: number; // MS
  rateLimitMax?: number;
};

export async function authenticatedAction<T extends z.ZodType, R>(
  config: ActionConfig<T>,
  input: unknown,
  handler: (parsedInput: z.infer<T>, userId: string) => Promise<R>
): Promise<{ success: true; data: R } | { success: false; error: string }> {
  try {
    // Single-user local system (Gautam) — no external auth provider.
    const userId = 'gautam';
    const sessionClaims: { metadata?: { role?: string } } = { metadata: { role: 'STUDENT' } };

    // Role-based Access Control (RBAC)
    if (config.allowedRoles && config.allowedRoles.length > 0) {
      const userRole = sessionClaims?.metadata?.role || 'STUDENT';
      if (!config.allowedRoles.includes(userRole)) {
        logger.warn(`Forbidden action attempt by ${userId} with role ${userRole}`);
        return { success: false, error: 'Forbidden' };
      }
    }

    // Rate Limiting
    const window = config.rateLimitWindow || 60000;
    const max = config.rateLimitMax || 20;
    const rateLimitResult = await rateLimit(userId, max, window);
    if (!rateLimitResult.success) {
      logger.warn(`Rate limit exceeded for user ${userId}`);
      return { success: false, error: 'Too many requests. Please try again later.' };
    }

    // Schema Validation
    const strictSchema = config.schema instanceof z.ZodObject 
      ? config.schema.strict() 
      : config.schema;
      
    const parsedInput = strictSchema.safeParse(input);
    if (!parsedInput.success) {
      logger.warn(`Validation failed for action by ${userId}`, { errors: parsedInput.error.format() });
      return { success: false, error: 'Invalid input data' };
    }

    // Execute Handler
    const data = await handler(parsedInput.data as z.output<T>, userId);
    
    // Log success
    logger.info(`Successfully executed action by ${userId}`);

    return { success: true, data };
  } catch (error) {
    logger.error('Unhandled server action error', error);
    
    if (error instanceof ActionError) {
      return { success: false, error: error.message };
    }
    
    // Never leak stack traces to the client
    return { success: false, error: 'An unexpected error occurred. Please try again.' };
  }
}
