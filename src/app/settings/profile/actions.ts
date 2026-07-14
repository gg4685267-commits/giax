"use server";

import { z } from "zod";
import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { enforceRateLimit } from "@/server/ratelimit";

// Untrusted FormData -> strictly validated, length-capped, range-checked.
const profileSchema = z.object({
  university: z.string().trim().max(200).optional().nullable(),
  major: z.string().trim().max(200).optional().nullable(),
  graduationYear: z.coerce.number().int().min(1950).max(2100).nullable().catch(null),
  gpa: z.coerce.number().min(0).max(10).nullable().catch(null),
});

export async function updateProfile(data: FormData) {
  const userEmail = "gautam@giax.local";

  await enforceRateLimit("compute", 60);
  const parsed = profileSchema.safeParse({
    university: (data.get("university") as string) || null,
    major: (data.get("major") as string) || null,
    graduationYear: (data.get("graduationYear") as string) || null,
    gpa: (data.get("gpa") as string) || null,
  });
  if (!parsed.success) {
    return { success: false, error: "Invalid profile input." };
  }
  const { university, major, graduationYear, gpa } = parsed.data;

  try {
    const dbUser = await prisma.user.findUnique({ where: { email: userEmail } });
    if (!dbUser) {
      return { success: false, error: "Profile store unavailable in local mode." };
    }
    await prisma.profile.update({
      where: { userId: dbUser.id },
      data: { university, major, graduationYear, gpa },
    });
    revalidatePath("/settings/profile");
    return { success: true };
  } catch {
    return { success: false, error: "Could not save — database unavailable in local mode." };
  }
}
