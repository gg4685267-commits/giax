import Link from "next/link";
import { Clock, BookOpen, ListChecks, Bookmark, User, LogIn, Activity } from "lucide-react";
import { listActivity } from "@/server/services/academic-data";
import { getSessionUser } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const metadata = { title: "Activity · Settings · GIAx" };

const ICONS: Record<string, typeof Clock> = {
  study_session: BookOpen,
  quiz: ListChecks,
  bookmark: Bookmark,
  profile_update: User,
  sign_in: LogIn,
};

export default async function ActivitySettingsPage() {
  const user = isSupabaseConfigured() ? await getSessionUser() : null;
  const items = user ? await listActivity(60) : [];

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Activity</h1>
        <p className="text-muted-foreground text-lg">A record of what you&apos;ve done in GIAx.</p>
      </div>

      {!user ? (
        <p className="text-sm text-muted-foreground">
          <Link href="/login" className="font-medium text-primary hover:underline">Sign in</Link> to see your activity.
        </p>
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border/60 p-10 text-center text-muted-foreground">
          <Activity className="mx-auto mb-3 h-8 w-8 opacity-50" />
          <p>No activity yet. Log a study session or take a quiz to get started.</p>
        </div>
      ) : (
        <ol className="relative space-y-1 border-l border-border/60 pl-6">
          {items.map((it) => {
            const Icon = ICONS[it.type] ?? Clock;
            return (
              <li key={it.id} className="relative py-3">
                <span className="absolute -left-[31px] grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary ring-4 ring-background">
                  <Icon className="h-3.5 w-3.5" />
                </span>
                <p className="text-sm font-medium">{it.detail ?? it.type}</p>
                <p className="text-xs text-muted-foreground">
                  {new Date(it.created_at).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })}
                </p>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
