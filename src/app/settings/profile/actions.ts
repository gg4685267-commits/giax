"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { enforceRateLimit } from "@/server/ratelimit";

// Untrusted FormData -> strictly validated, length-capped, range-checked.
const profileSchema = z.object({
  university: z.string().trim().max(200).optional().nullable(),
  major: z.string().trim().max(200).optional().nullable(),
  graduationYear: z.coerce.number().int().min(1950).max(2100).nullable().catch(null),
  gpa: z.coerce.number().min(0).max(10).nullable().catch(null),
});

export async function updateProfile(data: FormData) {
  await enforceRateLimit("compute", 60);

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Identity comes from the authenticated session — never from the client.
  if (!user) {
    return { success: false, error: "You must be signed in to update your profile." };
  }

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

  // RLS guarantees a user can only upsert their OWN row (auth.uid() = id).
  const { error } = await supabase.from("profiles").upsert(
    {
      id: user.id,
      email: user.email,
      university,
      major,
      graduation_year: graduationYear,
      gpa,
    },
    { onConflict: "id" },
  );

  if (error) {
    return { success: false, error: "Could not save your profile." };
  }

  revalidatePath("/settings/profile");
  return { success: true };
}
