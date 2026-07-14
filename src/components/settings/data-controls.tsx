"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Download, Loader2, TriangleAlert } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

const TABLES = ["profiles", "study_sessions", "quiz_attempts", "saved_items", "study_goals", "activity_log"] as const;

export function DataControls() {
  const router = useRouter();
  const [exporting, setExporting] = useState(false);
  const [confirm, setConfirm] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function exportData() {
    setExporting(true);
    setError(null);
    try {
      const bundle: Record<string, unknown> = { exportedAt: new Date().toISOString() };

      if (isSupabaseConfigured()) {
        const supabase = createClient();
        for (const t of TABLES) {
          const { data } = await supabase.from(t).select("*");
          bundle[t] = data ?? [];
        }
      }

      // include local preferences
      const local: Record<string, string> = {};
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && (k.startsWith("giax") || k.startsWith("notif-"))) local[k] = localStorage.getItem(k) ?? "";
      }
      bundle.localPreferences = local;

      const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `giax-export-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      setError("Could not export your data.");
    } finally {
      setExporting(false);
    }
  }

  async function deleteAccount() {
    if (confirm !== "DELETE") return;
    setDeleting(true);
    setError(null);
    try {
      const supabase = createClient();
      const { error } = await supabase.rpc("delete_current_user");
      if (error) {
        setError(error.message);
        setDeleting(false);
        return;
      }
      await supabase.auth.signOut();
      router.push("/login");
      router.refresh();
    } catch {
      setError("Could not delete your account. Please try again.");
      setDeleting(false);
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Export your data</CardTitle>
          <CardDescription>
            Download everything GIAx stores about you — profile, sessions, quizzes, bookmarks, goals, activity and local
            preferences — as JSON.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <button
            onClick={exportData}
            disabled={exporting}
            className="flex items-center gap-2 rounded-xl border border-border/70 px-4 py-2.5 text-sm font-medium transition-colors hover:bg-accent disabled:opacity-60"
          >
            {exporting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
            Download my data
          </button>
        </CardContent>
      </Card>

      <Card className="border-destructive/40">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-destructive">
            <TriangleAlert className="h-5 w-5" /> Danger zone
          </CardTitle>
          <CardDescription>
            Permanently delete your account and all associated data. This cannot be undone.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm text-muted-foreground">
            Type <span className="font-mono font-semibold text-foreground">DELETE</span> to confirm.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <input
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              placeholder="DELETE"
              className="w-40 rounded-lg border border-border/70 bg-background/60 px-3 py-2 text-sm outline-none focus:border-destructive"
            />
            <button
              onClick={deleteAccount}
              disabled={confirm !== "DELETE" || deleting}
              className="flex items-center gap-2 rounded-xl bg-destructive px-4 py-2.5 text-sm font-semibold text-white transition-all hover:brightness-110 disabled:opacity-50"
            >
              {deleting && <Loader2 className="h-4 w-4 animate-spin" />}
              Delete my account
            </button>
          </div>
          {error && <p className="text-sm text-destructive">{error}</p>}
        </CardContent>
      </Card>
    </div>
  );
}
