import { AIProvider, AIMessage, AIGenerationOptions, AIGenerationResult } from '../types';

export class GeminiProvider implements AIProvider {
  name = 'gemini' as const;

  isAvailable(): boolean {
    return !!process.env.GEMINI_API_KEY;
  }

  async generateText(messages: AIMessage[], options?: AIGenerationOptions): Promise<AIGenerationResult> {
    if (!this.isAvailable()) {
      throw new Error('Gemini API key not configured');
    }

    const model = options?.model || 'gemini-1.5-pro';
    
    // Convert to Gemini format
    const contents = messages.map(msg => ({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: msg.content }]
    }));

    let systemInstruction = undefined;
    if (options?.systemPrompt) {
      systemInstruction = {
        role: 'user',
        parts: [{ text: options.systemPrompt }]
      };
    }

    // Gemini API v1beta
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${process.env.GEMINI_API_KEY}`;
    
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents,
        systemInstruction,
        generationConfig: {
          temperature: options?.temperature ?? 0.7,
          maxOutputTokens: options?.maxTokens,
          stopSequences: options?.stopSequences,
        }
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Gemini API error (${response.status}): ${errorText}`);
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

    const model = options?.model || 'gemini-1.5-pro';
    
    const contents = messages.map(msg => ({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: msg.content }]
    }));

    let systemInstruction = undefined;
    if (options?.systemPrompt) {
      systemInstruction = {
        role: 'user',
        parts: [{ text: options.systemPrompt }]
      };
    }

    // streamGenerateContent endpoint
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:streamGenerateContent?alt=sse&key=${process.env.GEMINI_API_KEY}`;
    
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents,
        systemInstruction,
        generationConfig: {
          temperature: options?.temperature ?? 0.7,
          maxOutputTokens: options?.maxTokens,
          stopSequences: options?.stopSequences,
        }
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Gemini API error (${response.status}): ${errorText}`);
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
          } catch (e) {
            // Ignore parse errors on partial chunks
          }
        }
      }
    }
  }
}
