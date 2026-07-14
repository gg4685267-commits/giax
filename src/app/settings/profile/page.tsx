import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { ProfileForm, type ProfileFormData } from "./profile-form";
import { AccentPicker } from "@/components/accent-picker";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export default async function ProfilePage() {
  let profile: ProfileFormData = {
    university: null,
    major: null,
    graduationYear: null,
    gpa: null,
  };
  let email: string | null = null;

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
        .select("university, major, graduation_year, gpa")
        .eq("id", user.id)
        .maybeSingle();
      if (data) {
        profile = {
          university: data.university,
          major: data.major,
          graduationYear: data.graduation_year,
          gpa: data.gpa,
        };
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

      <Card>
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
          <CardDescription>
            Choose an accent colour. It recolours the whole app — buttons, active navigation, the brand icon and links.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AccentPicker />
        </CardContent>
      </Card>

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
