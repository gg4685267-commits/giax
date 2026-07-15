"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { enforceRateLimit } from "@/server/ratelimit";
import { recordAttempt, resolveMisconception, type AutopsyResult } from "@/server/services/pkm";

const itemSchema = z.object({
  questionId: z.string().trim().min(1).max(64),
  conceptId: z.string().trim().min(1).max(64),
  chosenIndex: z.number().int().min(0).max(9).nullable(),
  correct: z.boolean(),
  confidence: z.number().int().min(0).max(3),
  latencyMs: z.number().int().min(0).max(3_600_000).optional(),
});

const attemptSchema = z.object({
  subjectId: z.string().trim().min(1).max(64),
  items: z.array(itemSchema).min(1).max(100),
});

/**
 * Records a finished attempt and returns the Study Autopsy. Identity comes from
 * the session inside the service — never from the client.
 */
export async function recordAttemptAction(input: unknown): Promise<AutopsyResult | null> {
  await enforceRateLimit("compute", 60);
  const { subjectId, items } = attemptSchema.parse(input);
  const result = await recordAttempt(subjectId, items);
  revalidatePath("/academic/intelligence");
  revalidatePath("/analytics");
  return result;
}

export async function resolveMisconceptionAction(id: unknown) {
  await enforceRateLimit("compute", 60);
  const res = await resolveMisconception(z.string().trim().min(1).max(80).parse(id));
  revalidatePath("/academic/intelligence");
  return res;
}
