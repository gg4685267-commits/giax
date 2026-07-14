import Link from "next/link";
import { Target } from "lucide-react";
import { listGoals } from "@/server/services/academic-data";
import { getSessionUser } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { GoalsManager } from "@/components/academic/goals-manager";

export const metadata = { title: "Goals · GIAx" };

export default async function GoalsPage() {
  const user = isSupabaseConfigured() ? await getSessionUser() : null;

  return (
    <div className="mx-auto max-w-4xl space-y-8 p-2">
      <header>
        <h1 className="text-4xl font-bold tracking-tight">Goals</h1>
        <p className="mt-1 text-muted-foreground">Set targets and check them off. Synced to your account.</p>
      </header>

      {!user ? (
        <div className="mx-auto max-w-md rounded-2xl border border-dashed border-border/60 p-10 text-center text-muted-foreground">
          <Target className="mx-auto mb-3 h-8 w-8 opacity-50" />
          <p>
            <Link href="/login" className="font-medium text-primary hover:underline">Sign in</Link> to create and
            track goals.
          </p>
        </div>
      ) : (
        <GoalsManager initialGoals={await listGoals()} />
      )}
    </div>
  );
}
