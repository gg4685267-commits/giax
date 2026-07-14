export type AIProviderName = 'openai' | 'gemini' | 'anthropic' | 'openrouter' | 'ollama';

export interface AIMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface AIGenerationOptions {
  model?: string;
  temperature?: number;
  maxTokens?: number;
  systemPrompt?: string;
  stopSequences?: string[];
}

export interface AIGenerationResult {
  text: string;
  provider: AIProviderName;
  model: string;
  usage?: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
}

export interface AIProvider {
  name: AIProviderName;
  isAvailable(): boolean;
  generateText(messages: AIMessage[], options?: AIGenerationOptions): Promise<AIGenerationResult>;
  generateStream(messages: AIMessage[], options?: AIGenerationOptions): AsyncIterable<string>;
}

export interface OrchestratorOptions {
  defaultProvider?: AIProviderName;
  fallbackProviders?: AIProviderName[];
}

export interface RAGContext {
  content: string;
  source: string;
  relevanceScore?: number;
}
