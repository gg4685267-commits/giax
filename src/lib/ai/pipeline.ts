import { orchestrator } from './orchestrator';
import { AIMessage, AIGenerationOptions } from './types';
import { searchVectorKnowledge } from '../academic/rag/search';

export type IntentType = 'academic_query' | 'sgpa_calculation' | 'general_chat' | 'code_help';

export interface PipelineResult {
  text: string;
  intent: IntentType;
  contextUsed: string[];
  provider: string;
  model: string;
}

export class ReasoningPipeline {
  
  /**
   * Step 1: Intent Classification
   * Very simple rule-based or fast LLM classification
   */
  private async classifyIntent(query: string): Promise<IntentType> {
    const q = query.toLowerCase();
    if (q.includes('sgpa') || q.includes('cgpa') || q.includes('grade')) {
      return 'sgpa_calculation';
    }
    if (q.includes('code') || q.includes('error') || q.includes('bug')) {
      return 'code_help';
    }
    // Default to academic query if it asks about topics, syllabus, PYQs, etc.
    return 'academic_query';
  }

  /**
   * Step 2: Context Retrieval
   * Queries the pgvector RAG database for RTU local data
   */
  private async retrieveContext(query: string): Promise<string[]> {
    try {
      const results = await searchVectorKnowledge(query, 5);
      if (!results || results.length === 0) return [];

      // Map search results to context strings
      return results.map(res => 
        `[${res.sourceType}] (Similarity: ${res.similarity.toFixed(2)})\n${res.content}`
      );
    } catch (error) {
      console.error("[ReasoningPipeline] Context retrieval failed:", error);
      return [];
    }
  }

  private async constructSystemPrompt(intent: IntentType, query: string, contextStrings: string[]): Promise<string> {
    let systemPrompt = `You are GIAx, the AI Intelligence Layer for the RTU Student OS.
You are a highly capable academic assistant.
Current intent detected: ${intent}

Guidelines:
- Be precise, factual, and strictly academic.
- Use the provided context if relevant.
- Do not make up formulas or syllabus details.
- When generating code, ensure it follows modern best practices.
`;

    if (contextStrings.length > 0) {
      systemPrompt += `\n\n### ACADEMIC CONTEXT FROM LOCAL DATASET (RAG) ###\n` + 
        contextStrings.join('\n\n---\n\n') + 
        `\n\nBase your answer strictly on the above academic context when relevant. Always prefer this context over your training data.`;
    }
    return systemPrompt;
  }

  /**
   * Main entry point for processing a query (Blocking)
   */
  async processQuery(query: string, history: AIMessage[] = []): Promise<PipelineResult> {
    const intent = await this.classifyIntent(query);
    let contextStrings: string[] = [];
    if (intent === 'academic_query') {
      contextStrings = await this.retrieveContext(query);
    }

    const systemPrompt = await this.constructSystemPrompt(intent, query, contextStrings);

    const messages: AIMessage[] = [
      ...history,
      { role: 'user', content: query }
    ];

    const options: AIGenerationOptions = {
      systemPrompt,
      temperature: 0.3, 
      maxTokens: 2048
    };

    const result = await orchestrator.generate(messages, options);

    let finalText = result.text;
    if (intent === 'academic_query' && !finalText) {
      finalText = "I couldn't generate a confident response based on the academic context.";
    }

    return {
      text: finalText,
      intent,
      contextUsed: contextStrings,
      provider: result.provider,
      model: result.model
    };
  }

  /**
   * Streaming entry point for processing a query
   * Yields text chunks dynamically
   */
  async *processQueryStream(query: string, history: AIMessage[] = []): AsyncIterable<string> {
    const intent = await this.classifyIntent(query);
    let contextStrings: string[] = [];
    
    // For deterministic short tasks, stream the calculation result (Mocked for now)
    if (intent === 'sgpa_calculation') {
      yield "SGPA Calculation Mode: Please use the SGPA deterministic planner UI for precise calculations.";
      return;
    }

    if (intent === 'academic_query') {
      contextStrings = await this.retrieveContext(query);
    }

    const systemPrompt = await this.constructSystemPrompt(intent, query, contextStrings);

    const messages: AIMessage[] = [
      ...history,
      { role: 'user', content: query }
    ];

    const options: AIGenerationOptions = {
      systemPrompt,
      temperature: 0.3,
      maxTokens: 2048
    };

    const stream = orchestrator.generateStream(messages, options);
    
    for await (const chunk of stream) {
      yield chunk;
    }
  }
}

export const reasoningPipeline = new ReasoningPipeline();
