import { PrismaClient } from '@prisma/client';
import { env } from '@/env.mjs';

const prisma = new PrismaClient();

/**
 * Basic function to get an embedding for text.
 * By default, assuming we use OpenAI for embeddings.
 */
export async function getEmbedding(text: string): Promise<number[]> {
  if (!env.OPENAI_API_KEY) {
    throw new Error('OPENAI_API_KEY must be configured for embeddings.');
  }

  const response = await fetch('https://api.openai.com/v1/embeddings', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${env.OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'text-embedding-3-small',
      input: text,
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Embedding generation failed: ${errText}`);
  }

  const data = await response.json();
  return data.data[0].embedding;
}

/**
 * Ingests a piece of knowledge into the RAG vector store.
 */
export async function ingestKnowledge(
  content: string,
  sourceId: string,
  sourceType: string,
  metadata?: Record<string, any>
) {
  const embedding = await getEmbedding(content);
  
  // Format the vector array as a string for pgvector insertion
  const embeddingString = `[${embedding.join(',')}]`;

  // We use raw SQL because Prisma doesn't natively support creating records with Unsupported types 
  // in a standard create() call easily without raw queries or specific extensions configuration.
  await prisma.$executeRaw`
    INSERT INTO "KnowledgeEmbedding" (id, content, "sourceId", "sourceType", metadata, embedding, "createdAt", "updatedAt")
    VALUES (
      gen_random_uuid(), 
      ${content}, 
      ${sourceId}, 
      ${sourceType}, 
      ${metadata ? JSON.stringify(metadata) : null}::jsonb, 
      ${embeddingString}::vector, 
      NOW(), 
      NOW()
    )
  `;
}
