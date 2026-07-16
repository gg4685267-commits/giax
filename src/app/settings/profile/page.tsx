import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { ProfileForm, type ProfileFormData } from "./profile-form";
import { ProfileCompletionRing } from "@/components/settings/profile-completion-ring";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

/** Which empty fields to name, and where each one is actually edited. */
const COMPLETION_FIELDS: { key: string; label: string; href: string }[] = [
  { key: "full_name", label: "Full name", href: "/settings/profile" },
  { key: "username", label: "Username", href: "/settings/profile" },
  { key: "avatar_url", label: "Avatar", href: "/settings/profile" },
  { key: "phone", label: "Phone", href: "/settings/profile" },
  { key: "college", label: "College", href: "/settings/profile" },
  { key: "branch", label: "Branch", href: "/settings/profile" },
  { key: "roll_number", label: "Roll number", href: "/settings/profile" },
  { key: "career_goal", label: "Career goal", href: "/settings/profile" },
  { key: "github_username", label: "GitHub", href: "/settings/connections" },
];

export default async function ProfilePage() {
  let profile: ProfileFormData = {
    university: null,
    major: null,
    graduationYear: null,
    gpa: null,
  };
  let email: string | null = null;
  let completion: number | null = null;
  let missing: { label: string; href: string }[] = [];

  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    email = user?.email ?? null;

    if (user) {
      // RLS ensures this only ever returns the signed-in user's own row.
      const { data } = await supabase
        .from("profiles")
        .select(
          "university, major, graduation_year, gpa, full_name, username, avatar_url, phone, college, branch, roll_number, career_goal, github_username",
        )
        .eq("id", user.id)
        .maybeSingle();
      if (data) {
        profile = {
          university: data.university,
          major: data.major,
          graduationYear: data.graduation_year,
          gpa: data.gpa,
        };

        // The percentage is computed in Postgres so this page cannot disagree
        // with any other surface about how complete the profile is.
        const { data: pct } = await supabase.rpc("profile_completion", { p_id: user.id });
        if (typeof pct === "number") completion = pct;

        const row = data as Record<string, unknown>;
        missing = COMPLETION_FIELDS.filter((f) => {
          const v = row[f.key];
          return v === null || v === undefined || v === "";
        }).map(({ label, href }) => ({ label, href }));
      }
    }
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Profile</h1>
        <p className="text-muted-foreground text-lg">
          {email ? `Signed in as ${email}.` : "Manage your academic details and student profile."}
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
          <CardTitle>Academic Information</CardTitle>
          <CardDescription>
            Update your university, major, and graduation year to get personalized recommendations.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ProfileForm initialData={profile} />
        </CardContent>
      </Card>
    </div>
  );
}
