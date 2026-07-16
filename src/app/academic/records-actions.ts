"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { enforceRateLimit } from "@/server/ratelimit";
import { markAttendance, setAttendanceConfig, type AttendanceStatus } from "@/server/services/attendance-intel";
import { upsertResult, deleteResult, solveForTargetSgpa } from "@/server/services/gpa-intel";

const subjectId = z.string().trim().min(1).max(64);
const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);

export async function markAttendanceAction(sid: unknown, date: unknown, status: unknown) {
  await enforceRateLimit("compute", 120);
  const s = z.enum(["present", "absent", "cancelled", "duty_leave"]).parse(status) as AttendanceStatus;
  const res = await markAttendance(subjectId.parse(sid), isoDate.parse(date), s);
  revalidatePath("/academic/attendance");
  return res;
}

export async function setAttendanceConfigAction(sid: unknown, planned: unknown, required: unknown) {
  await enforceRateLimit("compute", 60);
  const res = await setAttendanceConfig(
    subjectId.parse(sid),
    z.coerce.number().int().min(0).max(400).parse(planned),
    z.coerce.number().min(0).max(100).parse(required),
  );
  revalidatePath("/academic/attendance");
  return res;
}

const resultSchema = z.object({
  semester: z.coerce.number().int().min(1).max(8),
  subjectId,
  credits: z.coerce.number().min(0).max(12),
  internalMarks: z.coerce.number().min(0).max(100).nullable(),
  internalMax: z.coerce.number().min(1).max(100),
  externalMarks: z.coerce.number().min(0).max(100).nullable(),
  externalMax: z.coerce.number().min(1).max(100),
});

export async function upsertResultAction(input: unknown) {
  await enforceRateLimit("compute", 60);
  const res = await upsertResult(resultSchema.parse(input));
  revalidatePath("/academic/grades");
  return res;
}

export async function deleteResultAction(id: unknown) {
  await enforceRateLimit("compute", 60);
  const res = await deleteResult(z.string().uuid().parse(id));
  revalidatePath("/academic/grades");
  return res;
}

export async function solveTargetAction(semester: unknown, target: unknown) {
  await enforceRateLimit("compute", 60);
  return solveForTargetSgpa(
    z.coerce.number().int().min(1).max(8).parse(semester),
    z.coerce.number().min(0).max(10).parse(target),
  );
}
