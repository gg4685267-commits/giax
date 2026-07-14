import Link from "next/link";
import { getStudyPreferences, type StudyPreferences } from "@/server/services/academic-data";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { StudyPreferencesForm } from "@/components/settings/study-preferences-form";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

export const metadata = { title: "Study · Settings · GIAx" };

const DEFAULTS: StudyPreferences = {
  dailyGoalMinutes: 120,
  defaultSessionMinutes: 25,
  targetExamDate: null,
  timezone: "Asia/Kolkata",
  locale: "en",
  dateFormat: "DD MMM YYYY",
  weekStart: "monday",
};

export default async function StudySettingsPage() {
  const prefs = isSupabaseConfigured() ? await getStudyPreferences() : null;

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Study</h1>
        <p className="text-muted-foreground text-lg">Tune your study goals and schedule.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Study preferences</CardTitle>
          <CardDescription>These drive your daily goal ring, study plan and reminders.</CardDescription>
        </CardHeader>
        <CardContent>
          {prefs ? (
            <StudyPreferencesForm initial={prefs} />
          ) : (
            <p className="text-sm text-muted-foreground">
              <Link href="/login" className="font-medium text-primary hover:underline">Sign in</Link> to save study
              preferences to your account.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
