import { AIProvider, AIMessage, AIGenerationOptions, AIGenerationResult } from '../types';
import { aiFetch, providerError } from './http';

const DEFAULT_OLLAMA_URL = 'http://localhost:11434';

/**
 * Validate the operator-supplied OLLAMA_BASE_URL to blunt SSRF: only http/https,
 * and reject cloud-metadata / link-local targets. Falls back to localhost on any
 * invalid value so a mis-set env can never redirect requests to an internal host.
 */
function resolveOllamaBaseUrl(): string {
  const raw = process.env.OLLAMA_BASE_URL;
  if (!raw) return DEFAULT_OLLAMA_URL;
  try {
    const u = new URL(raw);
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return DEFAULT_OLLAMA_URL;
    const host = u.hostname.toLowerCase();
    const blocked =
      host === '169.254.169.254' ||
      host === 'metadata.google.internal' ||
      host === '0.0.0.0' ||
      host.startsWith('169.254.'); // link-local
    if (blocked) return DEFAULT_OLLAMA_URL;
    return u.origin;
  } catch {
    return DEFAULT_OLLAMA_URL;
  }
}

export class OllamaProvider implements AIProvider {
  name = 'ollama' as const;

  private baseUrl: string;

  constructor() {
    this.baseUrl = resolveOllamaBaseUrl();
  }

  isAvailable(): boolean {
    return !!process.env.OLLAMA_BASE_URL;
  }

  async generateText(messages: AIMessage[], options?: AIGenerationOptions): Promise<AIGenerationResult> {
    if (!this.isAvailable()) {
      throw new Error('Ollama base URL not configured');
    }

    const model = options?.model || 'llama3';
    
    let finalMessages = [...messages];
    if (options?.systemPrompt) {
      finalMessages = [{ role: 'system', content: options.systemPrompt }, ...messages];
    }

    const response = await aiFetch(`${this.baseUrl}/api/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model,
        messages: finalMessages,
        stream: false,
        options: {
          temperature: options?.temperature ?? 0.7,
          num_predict: options?.maxTokens,
          stop: options?.stopSequences,
        }
      }),
    });

    if (!response.ok) {
      throw await providerError(this.name, response);
    }

    const data = await response.json();
    const text = data.message?.content || '';
    
    return {
      text,
      provider: this.name,
      model,
      usage: {
        promptTokens: data.prompt_eval_count || 0,
        completionTokens: data.eval_count || 0,
        totalTokens: (data.prompt_eval_count || 0) + (data.eval_count || 0),
      }
    };
  }

  async *generateStream(messages: AIMessage[], options?: AIGenerationOptions): AsyncIterable<string> {
    if (!this.isAvailable()) {
      throw new Error('Ollama base URL not configured');
    }

    const model = options?.model || 'llama3';
    
    let finalMessages = [...messages];
    if (options?.systemPrompt) {
      finalMessages = [{ role: 'system', content: options.systemPrompt }, ...messages];
    }

    const response = await aiFetch(`${this.baseUrl}/api/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model,
        messages: finalMessages,
        stream: true,
        options: {
          temperature: options?.temperature ?? 0.7,
          num_predict: options?.maxTokens,
          stop: options?.stopSequences,
        }
      }),
    });

    if (!response.ok) {
      throw await providerError(this.name, response);
    }

    if (!response.body) throw new Error('Response body is null');

    const reader = response.body.getReader();
    const decoder = new TextDecoder("utf-8");
    let buffer = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() || '';

      for (const line of lines) {
        if (line.trim() === '') continue;
        try {
          const data = JSON.parse(line);
          if (data.message?.content) {
            yield data.message.content;
          }
        } catch (e) {
          // Ignore
        }
      }
    }
  }
}
