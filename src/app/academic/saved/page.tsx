import Link from "next/link";
import { Bookmark } from "lucide-react";
import { listSavedItems } from "@/server/services/academic-data";
import { getSessionUser } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { SavedList } from "@/components/academic/saved-list";

export const metadata = { title: "Saved · GIAx" };

export default async function SavedPage() {
  const user = isSupabaseConfigured() ? await getSessionUser() : null;

  return (
    <div className="mx-auto max-w-4xl space-y-8 p-2">
      <header>
        <h1 className="text-4xl font-bold tracking-tight">Saved</h1>
        <p className="mt-1 text-muted-foreground">Your bookmarked topics, formulas, PYQs and labs.</p>
      </header>

      {!user ? (
        <div className="mx-auto max-w-md rounded-2xl border border-dashed border-border/60 p-10 text-center text-muted-foreground">
          <Bookmark className="mx-auto mb-3 h-8 w-8 opacity-50" />
          <p>
            <Link href="/login" className="font-medium text-primary hover:underline">Sign in</Link> to see your saved
            items.
          </p>
        </div>
      ) : (
        <SavedList items={await listSavedItems()} />
      )}
    </div>
  );
}
