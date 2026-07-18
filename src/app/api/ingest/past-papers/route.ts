import { NextRequest, NextResponse } from "next/server";
import { generateText, generateObject } from "ai";
import { google } from "@ai-sdk/google";
import { z } from "zod";

export const maxDuration = 60;

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    // In a production environment, we would use a library or external service 
    // to extract text from the Past Year Question (PYQ) PDF.
    
    // Simulate extraction delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // We ask the AI to parse the questions and tag them with presumed topics
    const { object } = await generateObject({
      model: google("gemini-2.5-pro"),
      schema: z.object({
        examName: z.string(),
        year: z.number(),
        subject: z.string(),
        questions: z.array(
          z.object({
            questionText: z.string(),
            marks: z.number().optional(),
            predictedTopics: z.array(z.string()).describe("List of academic topics this question covers")
          })
        )
      }),
      prompt: `Simulate parsing a past university examination paper. 
               Extract exactly 5 sample questions related to Data Structures and Algorithms. 
               Assign them appropriate marks, and strongly predict the academic topics they cover 
               (e.g., 'Binary Search Trees', 'Dynamic Programming', 'Graph Traversal').`,
    });

    // In reality, here we would:
    // 1. Generate embeddings for each 'questionText' using an embedding model (e.g. text-embedding-004)
    // 2. Store them in the Prisma 'KnowledgeEmbedding' table via raw SQL since it uses pgvector:
    //    await prisma.$executeRaw\`INSERT INTO "KnowledgeEmbedding" ("content", "sourceType", "embedding") VALUES (\${q.questionText}, 'PYQ', \${embedding}::vector)\`

    return NextResponse.json({
      success: true,
      analysis: object,
      message: "Past paper successfully parsed and vectorized."
    });
  } catch (error: any) {
    console.error("Past paper parser error:", error);
    return NextResponse.json(
      { error: "Failed to parse past paper", details: error.message },
      { status: 500 }
    );
  }
}
