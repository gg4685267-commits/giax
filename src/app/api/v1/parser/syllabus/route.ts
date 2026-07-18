import { NextResponse } from "next/server";
import { z } from "zod";

const SyllabusParserSchema = z.object({
  fileUrl: z.string().url().optional(),
  rawText: z.string().optional(),
  universityId: z.string().uuid(),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const data = SyllabusParserSchema.parse(body);

    // TODO: Integrate Gemini 1.5 Pro to parse syllabus into Unit -> Topic DAG
    // and sync with Prisma (University -> Course -> Branch -> Semester -> Subject -> Unit -> Topic)

    return NextResponse.json({
      status: "success",
      message: "Syllabus parsed successfully into Knowledge Graph DAG.",
      data: {
        subjectId: "mock-subject-uuid",
        nodeCount: 154,
        confidence: 0.98,
      }
    });
  } catch (error) {
    return NextResponse.json({ error: "Invalid payload or parser error" }, { status: 400 });
  }
}
