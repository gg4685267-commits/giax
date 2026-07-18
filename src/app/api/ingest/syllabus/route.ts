import { NextRequest, NextResponse } from "next/server";
import { generateObject } from "ai";
import { google } from "@ai-sdk/google";
import { z } from "zod";

export const maxDuration = 60; // Allow more time for AI processing

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    // In a real implementation, we would extract text from the PDF/Image here.
    // For this prototype, we'll ask the AI to generate a structured syllabus based
    // on a generic prompt, simulating what it would do with the extracted text.
    // If the file is an image, we could pass it directly to Gemini Vision.
    
    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 2000));

    // We use generateObject to guarantee structured output matching our DB schema
    const { object } = await generateObject({
      model: google("gemini-2.5-pro"),
      schema: z.object({
        course: z.object({
          name: z.string(),
          branches: z.array(
            z.object({
              name: z.string(),
              semesters: z.array(
                z.object({
                  number: z.number(),
                  subjects: z.array(
                    z.object({
                      name: z.string(),
                      code: z.string().optional(),
                      units: z.array(
                        z.object({
                          number: z.number(),
                          name: z.string(),
                          topics: z.array(
                            z.object({
                              name: z.string(),
                              description: z.string().optional(),
                              prerequisites: z.array(z.string()).describe("Names of topics that must be learned before this one")
                            })
                          )
                        })
                      )
                    })
                  )
                })
              )
            })
          )
        })
      }),
      prompt: `Generate a sample structured university syllabus for a Computer Science course (Semester 1). 
               Include subjects like 'Introduction to Programming', 'Discrete Mathematics'.
               Break them down into units and specific topics. 
               CRITICALLY: For advanced topics, fill the 'prerequisites' array with the exact names of simpler topics they depend on.`,
    });

    // Here we would typically map the 'object' to Prisma create calls to save to the database.
    // For the prototype, we return the parsed structure to the client.

    return NextResponse.json(object);
  } catch (error: any) {
    console.error("Syllabus parser error:", error);
    return NextResponse.json(
      { error: "Failed to parse syllabus", details: error.message },
      { status: 500 }
    );
  }
}
