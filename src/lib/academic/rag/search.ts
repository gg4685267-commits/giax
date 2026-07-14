import { PrismaClient } from '@prisma/client';
import { getEmbedding } from './ingestion';

const prisma = new PrismaClient();

export interface RAGSearchResult {
  id: string;
  content: string;
  sourceId: string;
  sourceType: string;
  metadata: any;
  similarity: number;
}

/**
 * Performs a vector similarity search on the KnowledgeEmbedding table using pgvector.
 */
export async function searchVectorKnowledge(query: string, limit: number = 5): Promise<RAGSearchResult[]> {
  try {
    const queryEmbedding = await getEmbedding(query);
    const embeddingString = `[${queryEmbedding.join(',')}]`;

    // Using Cosine Distance (<=>). pgvector orders by distance ASC (lowest distance = highest similarity)
    // We compute similarity as 1 - distance.
    const results = await prisma.$queryRaw<any[]>`
      SELECT 
        id, 
        content, 
        "sourceId", 
        "sourceType", 
        metadata,
        1 - (embedding <=> ${embeddingString}::vector) as similarity
      FROM "KnowledgeEmbedding"
      ORDER BY embedding <=> ${embeddingString}::vector
      LIMIT ${limit}
    `;

    return results.map(row => ({
      id: row.id,
      content: row.content,
      sourceId: row.sourceId,
      sourceType: row.sourceType,
      metadata: typeof row.metadata === 'string' ? JSON.parse(row.metadata) : row.metadata,
      similarity: row.similarity
    }));
  } catch (error) {
    console.error("[Vector Search] Error searching vector knowledge:", error);
    return [];
  }
}
