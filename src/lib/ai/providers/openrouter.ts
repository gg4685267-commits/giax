import { AIProvider, AIMessage, AIGenerationOptions, AIGenerationResult } from '../types';

export class OpenRouterProvider implements AIProvider {
  name = 'openrouter' as const;

  isAvailable(): boolean {
    return !!process.env.OPENROUTER_API_KEY;
  }

  async generateText(messages: AIMessage[], options?: AIGenerationOptions): Promise<AIGenerationResult> {
    if (!this.isAvailable()) {
      throw new Error('OpenRouter API key not configured');
    }

    const model = options?.model || 'meta-llama/llama-3-8b-instruct:free';
    
    let finalMessages = [...messages];
    if (options?.systemPrompt) {
      finalMessages = [{ role: 'system', content: options.systemPrompt }, ...messages];
    }

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
        'HTTP-Referer': 'https://giax.rtu.ac.in',
        'X-Title': 'GIAx',
      },
      body: JSON.stringify({
        model,
        messages: finalMessages,
        temperature: options?.temperature ?? 0.7,
        max_tokens: options?.maxTokens,
        stop: options?.stopSequences,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`OpenRouter API error (${response.status}): ${errorText}`);
    }

    const data = await response.json();
    const text = data.choices?.[0]?.message?.content || '';
    
    return {
      text,
      provider: this.name,
      model,
      usage: data.usage ? {
        promptTokens: data.usage.prompt_tokens,
        completionTokens: data.usage.completion_tokens,
        totalTokens: data.usage.total_tokens,
      } : undefined
    };
  }

  async *generateStream(messages: AIMessage[], options?: AIGenerationOptions): AsyncIterable<string> {
    if (!this.isAvailable()) {
      throw new Error('OpenRouter API key not configured');
    }

    const model = options?.model || 'meta-llama/llama-3-8b-instruct:free';
    
    let finalMessages = [...messages];
    if (options?.systemPrompt) {
      finalMessages = [{ role: 'system', content: options.systemPrompt }, ...messages];
    }

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
        'HTTP-Referer': 'https://giax.rtu.ac.in',
        'X-Title': 'GIAx',
      },
      body: JSON.stringify({
        model,
        messages: finalMessages,
        temperature: options?.temperature ?? 0.7,
        max_tokens: options?.maxTokens,
        stop: options?.stopSequences,
        stream: true,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`OpenRouter API error (${response.status}): ${errorText}`);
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
            if (data.choices[0].delta.content) {
              yield data.choices[0].delta.content;
            }
          } catch (e) {
            // Ignore
          }
        }
      }
    }
  }
}
