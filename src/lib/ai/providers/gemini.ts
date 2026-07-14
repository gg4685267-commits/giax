import { AIProvider, AIMessage, AIGenerationOptions, AIGenerationResult } from '../types';
import { aiFetch, assertModel, providerError } from './http';

export class GeminiProvider implements AIProvider {
  name = 'gemini' as const;

  isAvailable(): boolean {
    return !!process.env.GEMINI_API_KEY;
  }

  private buildBody(messages: AIMessage[], options?: AIGenerationOptions) {
    // Non-system turns map to user/model; the system prompt is delivered via
    // Gemini's real top-level `systemInstruction` (NO role), keeping the
    // system trust level separate from untrusted user content.
    const contents = messages
      .filter((m) => m.role !== 'system')
      .map((msg) => ({
        role: msg.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: msg.content }],
      }));

    const systemText =
      options?.systemPrompt ??
      messages.find((m) => m.role === 'system')?.content;
    const systemInstruction = systemText ? { parts: [{ text: systemText }] } : undefined;

    return {
      contents,
      systemInstruction,
      generationConfig: {
        temperature: options?.temperature ?? 0.7,
        maxOutputTokens: options?.maxTokens,
        stopSequences: options?.stopSequences,
      },
    };
  }

  async generateText(messages: AIMessage[], options?: AIGenerationOptions): Promise<AIGenerationResult> {
    if (!this.isAvailable()) {
      throw new Error('Gemini API key not configured');
    }

    const model = assertModel(options?.model || 'gemini-1.5-pro');
    // Key goes in a header (x-goog-api-key), never the URL query string.
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;

    const response = await aiFetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': process.env.GEMINI_API_KEY || '',
      },
      body: JSON.stringify(this.buildBody(messages, options)),
    });

    if (!response.ok) {
      throw await providerError(this.name, response);
    }

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';

    return {
      text,
      provider: this.name,
      model,
      usage: data.usageMetadata ? {
        promptTokens: data.usageMetadata.promptTokenCount,
        completionTokens: data.usageMetadata.candidatesTokenCount,
        totalTokens: data.usageMetadata.totalTokenCount,
      } : undefined
    };
  }

  async *generateStream(messages: AIMessage[], options?: AIGenerationOptions): AsyncIterable<string> {
    if (!this.isAvailable()) {
      throw new Error('Gemini API key not configured');
    }

    const model = assertModel(options?.model || 'gemini-1.5-pro');
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:streamGenerateContent?alt=sse`;

    const response = await aiFetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': process.env.GEMINI_API_KEY || '',
      },
      body: JSON.stringify(this.buildBody(messages, options)),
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
        if (line.startsWith('data: ') && line !== 'data: [DONE]') {
          try {
            const data = JSON.parse(line.slice(6));
            const textChunk = data.candidates?.[0]?.content?.parts?.[0]?.text;
            if (textChunk) {
              yield textChunk;
            }
          } catch {
            // Ignore parse errors on partial chunks
          }
        }
      }
    }
  }
}
