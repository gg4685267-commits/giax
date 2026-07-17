import Link from "next/link";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { ProfileForm, type ProfileFormData } from "./profile-form";
import { ProfileCompletionRing } from "@/components/settings/profile-completion-ring";
import { GitHubDashboard } from "@/components/settings/github-dashboard";
import { PhoneVerify } from "@/components/settings/phone-verify";
import { EmailSignInLink } from "@/components/settings/email-signin-link";
import { getGitHubIntel, type GitHubState } from "@/server/services/github-intel";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { isTwilioConfigured } from "@/server/notifications/twilio";

export const metadata = { title: "Profile · GIAx" };

/**
 * Which empty fields the completion ring names. Every one of these is editable
 * by the form on this page — a prompt pointing at a field you cannot change
 * would be worse than no prompt at all.
 */
const COMPLETION_FIELDS: { key: string; label: string }[] = [
  { key: "full_name", label: "Full name" },
  { key: "preferred_name", label: "Preferred name" },
  { key: "username", label: "Username" },
  { key: "phone", label: "Phone" },
  { key: "college", label: "College" },
  { key: "branch", label: "Branch" },
  { key: "roll_number", label: "Roll number" },
  { key: "career_goal", label: "Career goal" },
  { key: "github_username", label: "GitHub" },
];

const SELECT =
  "full_name, preferred_name, username, phone, phone_verified_at, country_code, college, degree, branch, " +
  "semester, year, roll_number, student_id, graduation_year, gpa, career_goal, " +
  "github_username, linkedin_url, portfolio_url, learning_goals, programming_languages, " +
  "skills, interests, avatar_url";

export default async function ProfilePage() {
  let profile: ProfileFormData = {};
  let email: string | null = null;
  let completion: number | null = null;
  let missing: { label: string }[] = [];
  let github: GitHubState = { status: "no-username" };
  let signedIn = false;
  let phone: string | null = null;
  let phoneVerified = false;
  const twilioReady = isTwilioConfigured();

  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    email = user?.email ?? null;
    signedIn = Boolean(user);

    if (user) {
      // RLS ensures this only ever returns the signed-in user's own row.
      const { data } = await supabase.from("profiles").select(SELECT).eq("id", user.id).maybeSingle();

      if (data) {
        // The column list is a runtime string, so postgrest-js cannot infer the
        // row shape from it; the fields are read back explicitly below.
        const r = data as unknown as Record<string, unknown>;
        profile = {
          fullName: r.full_name as string | null,
          preferredName: r.preferred_name as string | null,
          username: r.username as string | null,
          phone: r.phone as string | null,
          countryCode: r.country_code as string | null,
          college: r.college as string | null,
          degree: r.degree as string | null,
          branch: r.branch as string | null,
          semester: r.semester as number | null,
          year: r.year as number | null,
          rollNumber: r.roll_number as string | null,
          studentId: r.student_id as string | null,
          graduationYear: r.graduation_year as number | null,
          gpa: r.gpa as number | null,
          careerGoal: r.career_goal as string | null,
          githubUsername: r.github_username as string | null,
          linkedinUrl: r.linkedin_url as string | null,
          portfolioUrl: r.portfolio_url as string | null,
          learningGoals: (r.learning_goals as string[] | null) ?? [],
          programmingLanguages: (r.programming_languages as string[] | null) ?? [],
          skills: (r.skills as string[] | null) ?? [],
          interests: (r.interests as string[] | null) ?? [],
        };

        // Computed in Postgres so this page cannot disagree with any other
        // surface about how complete the profile is.
        const { data: pct } = await supabase.rpc("profile_completion", { p_id: user.id });
        if (typeof pct === "number") completion = pct;

        missing = COMPLETION_FIELDS.filter((f) => {
          const v = r[f.key];
          return v === null || v === undefined || v === "";
        }).map(({ label }) => ({ label }));

        phone = (r.phone as string | null) ?? null;
        phoneVerified = Boolean(r.phone_verified_at);
      }

      github = await getGitHubIntel();
    }
  }

  if (!signedIn) {
    return (
      <div className="mx-auto max-w-4xl space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Profile</h1>
          <p className="text-lg text-muted-foreground">Your account details.</p>
        </div>
        <div className="rounded-2xl border border-dashed border-border/60 p-10 text-center text-muted-foreground">
          <Link href="/login" className="font-medium text-primary hover:underline">
            Sign in
          </Link>{" "}
          to view and edit your profile.
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Profile</h1>
        <p className="text-lg text-muted-foreground">
          {email ? `Signed in as ${email}.` : "Everything you told GIAx when you signed up — all of it editable."}
        </p>
      </div>

      {completion !== null && (
        <Card>
          <CardHeader>
            <CardTitle>Profile completeness</CardTitle>
            <CardDescription>How much of your profile GIAx can personalise against.</CardDescription>
          </CardHeader>
          <CardContent>
            <ProfileCompletionRing percent={completion} missing={missing} />
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Your details</CardTitle>
          <CardDescription>
            Every answer from sign-up lives here. Change any of it — nothing you were asked once is locked.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ProfileForm initialData={profile} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Verify your identity</CardTitle>
          <CardDescription>Confirm your phone by one-time code, or sign in without a password by email.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="mb-2 text-sm font-semibold text-muted-foreground">Phone (mobile OTP)</h3>
            <PhoneVerify phone={phone} verified={phoneVerified} configured={twilioReady} />
          </div>
          {email && (
            <div className="border-t border-border/60 pt-6">
              <h3 className="mb-2 text-sm font-semibold text-muted-foreground">Email</h3>
              <EmailSignInLink email={email} />
            </div>
          )}
        </CardContent>
      </Card>

      <GitHubDashboard state={github} />
    </div>
  );
}
