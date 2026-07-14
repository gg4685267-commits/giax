export interface RetryOptions {
  maxRetries?: number;
  baseDelayMs?: number;
  maxDelayMs?: number;
  factor?: number;
  onRetry?: (error: any, attempt: number) => void;
}

const defaultOptions: Required<RetryOptions> = {
  maxRetries: 3,
  baseDelayMs: 1000,
  maxDelayMs: 10000,
  factor: 2,
  onRetry: () => {},
};

export async function withRetry<T>(
  fn: () => Promise<T>,
  options: RetryOptions = {}
): Promise<T> {
  const config = { ...defaultOptions, ...options };
  let attempt = 0;

  while (true) {
    try {
      return await fn();
    } catch (error) {
      attempt++;
      if (attempt > config.maxRetries) {
        throw error;
      }
      
      config.onRetry(error, attempt);

      const delay = Math.min(
        config.baseDelayMs * Math.pow(config.factor, attempt - 1),
        config.maxDelayMs
      );

      // Add a bit of jitter (±10%) to prevent thundering herd
      const jitter = delay * 0.1 * (Math.random() * 2 - 1);
      
      await new Promise((resolve) => setTimeout(resolve, delay + jitter));
    }
  }
}
