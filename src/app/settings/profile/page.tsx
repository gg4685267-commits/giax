import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { ProfileForm } from "./profile-form";
import { AccentPicker } from "@/components/accent-picker";
import prisma from "@/lib/prisma";

export default async function ProfilePage() {
  const userEmail = "gautam@giax.local";
  const userName = "Gautam";

  // Local-first: try the DB, but fall back to defaults if it is unavailable.
  let profile: {
    userId: string;
    skills: string;
    university: string | null;
    major: string | null;
    graduationYear: number | null;
    gpa: number | null;
  } = {
    userId: "gautam",
    skills: "[]",
    university: null,
    major: null,
    graduationYear: null,
    gpa: null,
  };

  try {
    let dbUser = await prisma.user.findUnique({ where: { email: userEmail } });
    if (!dbUser) {
      dbUser = await prisma.user.create({
        data: { email: userEmail, name: userName, role: "STUDENT" },
      });
    }
    const existing = await prisma.profile.findUnique({ where: { userId: dbUser.id } });
    profile = existing ?? (await prisma.profile.create({ data: { userId: dbUser.id, skills: "[]" } }));
  } catch {
    // Database unavailable in local mode — render with defaults.
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Profile</h1>
        <p className="text-muted-foreground text-lg">
          Manage your academic details and student profile.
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
