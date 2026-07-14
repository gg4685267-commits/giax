import { AIProvider, AIProviderName, AIMessage, AIGenerationOptions, AIGenerationResult, OrchestratorOptions } from './types';
import { OpenAIProvider } from './providers/openai';
import { GeminiProvider } from './providers/gemini';
import { AnthropicProvider } from './providers/anthropic';
import { OpenRouterProvider } from './providers/openrouter';
import { OllamaProvider } from './providers/ollama';

export class AIOrchestrator {
  private providers: Map<AIProviderName, AIProvider> = new Map();
  private defaultProvider: AIProviderName = 'gemini';
  private fallbackProviders: AIProviderName[] = [];

  constructor(options?: OrchestratorOptions) {
    this.registerProviders();
    if (options?.defaultProvider) {
      this.defaultProvider = options.defaultProvider;
    }
    if (options?.fallbackProviders) {
      this.fallbackProviders = options.fallbackProviders;
    } else {
      // Default fallback chain
      this.fallbackProviders = ['openai', 'anthropic', 'openrouter', 'ollama'];
    }
  }

  private registerProviders() {
    const allProviders: AIProvider[] = [
      new GeminiProvider(),
      new OpenAIProvider(),
      new AnthropicProvider(),
      new OpenRouterProvider(),
      new OllamaProvider()
    ];

    for (const provider of allProviders) {
      if (provider.isAvailable()) {
        this.providers.set(provider.name, provider);
      }
    }
    
    // If default is not available, pick the first available
    if (!this.providers.has(this.defaultProvider)) {
      const available = Array.from(this.providers.keys());
      if (available.length > 0) {
        this.defaultProvider = available[0];
      }
    }
  }

  getAvailableProviders(): AIProviderName[] {
    return Array.from(this.providers.keys());
  }

  async generate(messages: AIMessage[], options?: AIGenerationOptions): Promise<AIGenerationResult> {
    if (this.providers.size === 0) {
      throw new Error('No AI providers configured or available.');
    }

    const primary = this.providers.get(this.defaultProvider);
    if (!primary) {
      throw new Error(`Default provider ${this.defaultProvider} is not available.`);
    }

    try {
      return await primary.generateText(messages, options);
    } catch (error) {
      console.warn(`[AI Orchestrator] Primary provider ${primary.name} failed:`, error);
      return this.tryFallbacks(messages, options, [primary.name]);
    }
  }

  private async tryFallbacks(messages: AIMessage[], options: AIGenerationOptions | undefined, attempted: AIProviderName[]): Promise<AIGenerationResult> {
    for (const fallbackName of this.fallbackProviders) {
      if (attempted.includes(fallbackName)) continue;
      
      const provider = this.providers.get(fallbackName);
      if (!provider) continue;

      try {
        console.log(`[AI Orchestrator] Attempting fallback to ${fallbackName}...`);
        return await provider.generateText(messages, options);
      } catch (error) {
        console.warn(`[AI Orchestrator] Fallback provider ${fallbackName} failed:`, error);
        attempted.push(fallbackName);
      }
    }

    throw new Error(`All available AI providers failed. Attempted: ${attempted.join(', ')}`);
  }

  async *generateStream(messages: AIMessage[], options?: AIGenerationOptions): AsyncIterable<string> {
    if (this.providers.size === 0) {
      throw new Error('No AI providers configured or available.');
    }

    const primary = this.providers.get(this.defaultProvider);
    if (!primary) {
      throw new Error(`Default provider ${this.defaultProvider} is not available.`);
    }

    try {
      // We initiate the stream. If it fails to connect/start, we'll catch it.
      // If it fails mid-stream, it's harder to fallback seamlessly without client complexity,
      // so we only fallback if the initial request fails.
      const stream = primary.generateStream(messages, options);
      
      // Try to get the first chunk to ensure connection is okay
      const iterator = stream[Symbol.asyncIterator]();
      const firstResult = await iterator.next();
      
      if (!firstResult.done) {
        yield firstResult.value;
      }

      // Continue streaming the rest
      while (true) {
        const result = await iterator.next();
        if (result.done) break;
        yield result.value;
      }
    } catch (error) {
      console.warn(`[AI Orchestrator] Primary provider stream ${primary.name} failed:`, error);
      yield* this.tryFallbacksStream(messages, options, [primary.name]);
    }
  }

  private async *tryFallbacksStream(messages: AIMessage[], options: AIGenerationOptions | undefined, attempted: AIProviderName[]): AsyncIterable<string> {
    for (const fallbackName of this.fallbackProviders) {
      if (attempted.includes(fallbackName)) continue;
      
      const provider = this.providers.get(fallbackName);
      if (!provider) continue;

      try {
        console.log(`[AI Orchestrator] Attempting streaming fallback to ${fallbackName}...`);
        const stream = provider.generateStream(messages, options);
        const iterator = stream[Symbol.asyncIterator]();
        const firstResult = await iterator.next();
        
        if (!firstResult.done) {
          yield firstResult.value;
        }

        while (true) {
          const result = await iterator.next();
          if (result.done) break;
          yield result.value;
        }
        return; // Successfully completed fallback stream
      } catch (error) {
        console.warn(`[AI Orchestrator] Fallback stream provider ${fallbackName} failed:`, error);
        attempted.push(fallbackName);
      }
    }

    throw new Error(`All available AI stream providers failed. Attempted: ${attempted.join(', ')}`);
  }
}

// Export a singleton instance for global use
export const orchestrator = new AIOrchestrator();
