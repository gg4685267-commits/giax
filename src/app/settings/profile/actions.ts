"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { enforceRateLimit } from "@/server/ratelimit";

/**
 * Every field the multi-step sign-up captures is editable here — that is the
 * point of this action. If a field is added to the sign-up flow, it must be
 * added to this schema too, or the student will type something at registration
 * that they can never change afterwards.
 *
 * `college` and `branch` are the canonical columns. They previously coexisted
 * with `university`/`major`, which is why sign-up answers appeared to vanish:
 * registration wrote one pair, Settings read the other. The duplicates are gone.
 */

const csv = (v: FormDataEntryValue | null): string[] =>
  typeof v === "string" && v.trim()
    ? [...new Set(v.split(",").map((s) => s.trim()).filter(Boolean))].slice(0, 24)
    : [];

const text = (max: number) => z.string().trim().max(max).nullable().catch(null);

const profileSchema = z.object({
  fullName: text(120),
  preferredName: text(60),
  username: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z][a-z0-9_]{2,19}$/, "3–20 characters, starting with a letter.")
    .nullable()
    .catch(null),
  phone: z.string().trim().max(20).regex(/^[0-9 +()-]*$/).nullable().catch(null),
  countryCode: text(6),
  college: text(200),
  degree: text(60),
  branch: text(120),
  semester: z.coerce.number().int().min(1).max(8).nullable().catch(null),
  year: z.coerce.number().int().min(1).max(5).nullable().catch(null),
  rollNumber: text(40),
  studentId: text(40),
  graduationYear: z.coerce.number().int().min(1950).max(2100).nullable().catch(null),
  gpa: z.coerce.number().min(0).max(10).nullable().catch(null),
  careerGoal: text(160),
  githubUsername: z
    .string()
    .trim()
    .regex(/^[a-zA-Z0-9](?:[a-zA-Z0-9]|-(?=[a-zA-Z0-9])){0,38}$/, "Not a valid GitHub username.")
    .nullable()
    .catch(null),
  linkedinUrl: z.string().trim().url().max(300).nullable().catch(null),
  portfolioUrl: z.string().trim().url().max(300).nullable().catch(null),
  learningGoals: z.array(z.string().trim().max(80)),
  programmingLanguages: z.array(z.string().trim().max(40)),
  skills: z.array(z.string().trim().max(40)),
  interests: z.array(z.string().trim().max(60)),
});

/** "" from an empty input means "cleared", which is null — not the string "". */
const s = (data: FormData, k: string) => {
  const v = data.get(k);
  return typeof v === "string" && v.trim() !== "" ? v : null;
};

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
    fullName: s(data, "fullName"),
    preferredName: s(data, "preferredName"),
    username: s(data, "username"),
    phone: s(data, "phone"),
    countryCode: s(data, "countryCode"),
    college: s(data, "college"),
    degree: s(data, "degree"),
    branch: s(data, "branch"),
    semester: s(data, "semester"),
    year: s(data, "year"),
    rollNumber: s(data, "rollNumber"),
    studentId: s(data, "studentId"),
    graduationYear: s(data, "graduationYear"),
    gpa: s(data, "gpa"),
    careerGoal: s(data, "careerGoal"),
    githubUsername: s(data, "githubUsername"),
    linkedinUrl: s(data, "linkedinUrl"),
    portfolioUrl: s(data, "portfolioUrl"),
    learningGoals: csv(data.get("learningGoals")),
    programmingLanguages: csv(data.get("programmingLanguages")),
    skills: csv(data.get("skills")),
    interests: csv(data.get("interests")),
  });

  if (!parsed.success) {
    return { success: false, error: "Invalid profile input." };
  }
  const p = parsed.data;

  // Read the current row once, for two checks below.
  const { data: current } = await supabase
    .from("profiles")
    .select("username, phone, phone_verified_at")
    .eq("id", user.id)
    .maybeSingle();

  // username is UNIQUE: claiming a taken handle would surface as a raw Postgres
  // error, so it is checked first and reported in the form's own words.
  if (p.username) {
    const { data: available } = await supabase.rpc("username_available", { candidate: p.username });
    const unchanged = (current?.username ?? "").toLowerCase() === p.username;
    if (!available && !unchanged) {
      return { success: false, error: `The username @${p.username} is not available.` };
    }
  }

  // A verification proves ONE number belongs to the student. Change the number
  // and that proof no longer holds — leaving phone_verified_at set would mean
  // GIAx believed a different phone was verified. Clear it whenever the number
  // changes, so re-verification is required.
  const phoneChanged = (current?.phone ?? null) !== (p.phone ?? null);
  const phoneVerifiedAt = phoneChanged ? null : (current?.phone_verified_at ?? null);

  // RLS guarantees a user can only upsert their OWN row (auth.uid() = id).
  const { error } = await supabase.from("profiles").upsert(
    {
      id: user.id,
      email: user.email,
      full_name: p.fullName,
      preferred_name: p.preferredName,
      username: p.username,
      phone: p.phone,
      phone_verified_at: phoneVerifiedAt,
      country_code: p.countryCode,
      college: p.college,
      degree: p.degree,
      branch: p.branch,
      semester: p.semester,
      year: p.year,
      roll_number: p.rollNumber,
      student_id: p.studentId,
      graduation_year: p.graduationYear,
      gpa: p.gpa,
      career_goal: p.careerGoal,
      github_username: p.githubUsername,
      linkedin_url: p.linkedinUrl,
      portfolio_url: p.portfolioUrl,
      learning_goals: p.learningGoals,
      programming_languages: p.programmingLanguages,
      skills: p.skills,
      interests: p.interests,
    },
    { onConflict: "id" },
  );

  if (error) {
    return { success: false, error: "Could not save your profile." };
  }

  revalidatePath("/settings/profile");
  return { success: true };
}
