import { CacheDB } from './idb-cache';

export interface AIManagerOptions {
  timeoutMs?: number;
  cacheKey?: string;
  forceNetwork?: boolean;
  retries?: number;
}

/**
 * AIManager provides a resilient layer for communicating with AI APIs.
 * It handles timeouts, retries, and offline caching gracefully.
 */
export const AIManager = {
  /**
   * Execute an AI request with resilience.
   * @param requestFn The function to execute the AI request.
   * @param options Options for timeout and caching.
   */
  async execute<T>(
    requestFn: () => Promise<T>,
    options: AIManagerOptions = {}
  ): Promise<T> {
    const { timeoutMs = 15000, cacheKey, forceNetwork = false, retries = 2 } = options;

    if (cacheKey && !forceNetwork) {
      // For networkFirst, we can wrap the fetch with retries
      const retryFetchFn = async () => this.withRetry(requestFn, retries, timeoutMs);
      return CacheDB.networkFirst(cacheKey, retryFetchFn, timeoutMs);
    }

    return this.withRetry(requestFn, retries, timeoutMs);
  },

  /**
   * Helper to execute with retries and timeout
   */
  async withRetry<T>(
    requestFn: () => Promise<T>,
    retries: number,
    timeoutMs: number
  ): Promise<T> {
    let lastError: any;
    for (let i = 0; i <= retries; i++) {
      try {
        const fetchPromise = requestFn();
        const timeoutPromise = new Promise<never>((_, reject) => {
          setTimeout(() => reject(new Error('AI Request timed out')), timeoutMs);
        });
        return await Promise.race([fetchPromise, timeoutPromise]);
      } catch (err) {
        lastError = err;
        console.warn(`AI request failed. Retries left: ${retries - i}`, err);
        if (i < retries) {
          // exponential backoff
          await new Promise(r => setTimeout(r, 1000 * Math.pow(2, i)));
        }
      }
    }
    throw lastError;
  },

  /**
   * Generates text using the hybrid AI orchestrator
   * It handles automatic provider fallback, rate-limits, and retries.
   */
  async generate(
    messages: import('./ai/types').AIMessage[],
    generateOptions?: import('./ai/types').AIGenerationOptions,
    managerOptions: AIManagerOptions = {}
  ) {
    // Dynamic import to avoid circular dependencies if any
    const { orchestrator } = await import('./ai/orchestrator');
    
    return this.execute(() => orchestrator.generate(messages, generateOptions), managerOptions);
  },

  /**
   * Processes a query using the advanced Reasoning Pipeline
   * Features intent classification and RAG grounded in RTU local data.
   */
  async askAcademic(
    query: string,
    history: import('./ai/types').AIMessage[] = [],
    managerOptions: AIManagerOptions = {}
  ) {
    const { reasoningPipeline } = await import('./ai/pipeline');
    return this.execute(() => reasoningPipeline.processQuery(query, history), managerOptions);
  },

  /**
   * Streams a query using the advanced Reasoning Pipeline
   * Returns an AsyncIterable of text chunks.
   */
  async *askAcademicStream(
    query: string,
    history: import('./ai/types').AIMessage[] = []
  ): AsyncIterable<string> {
    const { reasoningPipeline } = await import('./ai/pipeline');
    
    // We don't wrap streaming in typical retry/cache logic directly here 
    // because streams are stateful and the Orchestrator already handles initial fallback.
    const stream = reasoningPipeline.processQueryStream(query, history);
    for await (const chunk of stream) {
      yield chunk;
    }
  }
};
