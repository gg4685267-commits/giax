"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function updateProfile(data: FormData) {
  const userEmail = "gautam@giax.local";

  const university = data.get("university") as string;
  const major = data.get("major") as string;
  const graduationYear = parseInt(data.get("graduationYear") as string) || null;
  const gpa = parseFloat(data.get("gpa") as string) || null;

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
