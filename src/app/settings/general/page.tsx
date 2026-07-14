import Link from "next/link";
import { getStudyPreferences } from "@/server/services/academic-data";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { RegionForm } from "@/components/settings/region-form";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

export const metadata = { title: "General · Settings · GIAx" };

export default async function GeneralSettingsPage() {
  const prefs = isSupabaseConfigured() ? await getStudyPreferences() : null;

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">General</h1>
        <p className="text-muted-foreground text-lg">Language, region and formatting.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Language &amp; region</CardTitle>
          <CardDescription>How dates and content are localised for you.</CardDescription>
        </CardHeader>
        <CardContent>
          {prefs ? (
            <RegionForm initial={prefs} />
          ) : (
            <p className="text-sm text-muted-foreground">
              <Link href="/login" className="font-medium text-primary hover:underline">Sign in</Link> to save your
              language &amp; region.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
