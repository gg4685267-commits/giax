import { getSubject, getTopicById } from "@/lib/academic/data";

export interface RetrievalContext {
  content: string;
  source: string;
  relevanceScore: number;
}

export class RagEngine {
  /**
   * Retrieves context from the local academic knowledge base
   * to augment AI prompts with verified curriculum data.
   */
  async retrieveAcademicContext(query: string, subjectId?: string, topicId?: string): Promise<RetrievalContext[]> {
    const contexts: RetrievalContext[] = [];

    // If we have a specific topic, fetch its deep explanation as primary context
    if (topicId) {
      const data = await getTopicById(topicId);
      if (data && data.topic.knowledge) {
        const kn = data.topic.knowledge;
        contexts.push({
          content: `Topic: ${data.topic.title}\nDeep Explanation: ${kn.deepExplanation}\nSimple: ${kn.simpleExplanation}`,
          source: `Topic: ${data.topic.id}`,
          relevanceScore: 1.0
        });
        
        if (kn.commonMistakes && kn.commonMistakes.length > 0) {
          contexts.push({
            content: `Common Mistakes: ${kn.commonMistakes.join("; ")}`,
            source: `Topic: ${data.topic.id}`,
            relevanceScore: 0.9
          });
        }
      }
    }

    // If we have a subject context, append syllabus and overall goals
    if (subjectId) {
      const subject = await getSubject(subjectId);
      if (subject) {
        contexts.push({
          content: `Subject: ${subject.name} (${subject.code})\nDescription: ${subject.description}`,
          source: `Subject: ${subject.id}`,
          relevanceScore: 0.8
        });
      }
    }

    // A real RAG would do vector embedding search here using Pinecone or pgvector
    // For now, we simulate basic keyword matching if no explicit topic was provided
    if (contexts.length === 0) {
      // Basic fallback
      contexts.push({
        content: `No exact topic found. Query: ${query}`,
        source: 'Fallback Search',
        relevanceScore: 0.1
      });
    }

    return contexts;
  }

  /**
   * Augments a prompt with the retrieved context
   */
  async augmentPrompt(prompt: string, subjectId?: string, topicId?: string): Promise<string> {
    const contexts = await this.retrieveAcademicContext(prompt, subjectId, topicId);
    
    if (contexts.length === 0) return prompt;

    const contextString = contexts
      .sort((a, b) => b.relevanceScore - a.relevanceScore)
      .map(c => `[Source: ${c.source}]\n${c.content}`)
      .join('\n\n');

    return `You are GIAx, an elite Academic AI. Use the following verified curriculum context to answer the user's query accurately without hallucinating outside the syllabus scope.

=== CURRICULUM CONTEXT ===
${contextString}
==========================

User Query: ${prompt}`;
  }
}

export const ragEngine = new RagEngine();
