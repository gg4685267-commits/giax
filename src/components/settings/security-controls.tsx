"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, KeyRound, LogOut } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

export function SecurityControls() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ kind: "ok" | "err"; text: string } | null>(null);
  const [signingOut, setSigningOut] = useState(false);

  async function changePassword(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);
    if (!isSupabaseConfigured()) return setMsg({ kind: "err", text: "Auth is not configured." });
    if (password.length < 8) return setMsg({ kind: "err", text: "Password must be at least 8 characters." });
    if (password !== confirm) return setMsg({ kind: "err", text: "Passwords do not match." });

    setSaving(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.updateUser({ password });
      if (error) setMsg({ kind: "err", text: error.message });
      else {
        setMsg({ kind: "ok", text: "Password updated." });
        setPassword("");
        setConfirm("");
      }
    } catch {
      setMsg({ kind: "err", text: "Something went wrong." });
    } finally {
      setSaving(false);
    }
  }

  async function signOutEverywhere() {
    setSigningOut(true);
    try {
      const supabase = createClient();
      await supabase.auth.signOut({ scope: "global" });
      router.push("/login");
      router.refresh();
    } catch {
      setSigningOut(false);
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <KeyRound className="h-5 w-5" /> Change password
          </CardTitle>
          <CardDescription>Use a strong password you don&apos;t reuse anywhere else.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={changePassword} className="max-w-sm space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="new-pass" className="text-sm font-medium">New password</label>
              <input
                id="new-pass"
                type="password"
                autoComplete="new-password"
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-border/70 bg-background/60 px-3 py-2.5 text-sm outline-none focus:border-primary"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="confirm-pass" className="text-sm font-medium">Confirm password</label>
              <input
                id="confirm-pass"
                type="password"
                autoComplete="new-password"
                minLength={8}
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                className="w-full rounded-lg border border-border/70 bg-background/60 px-3 py-2.5 text-sm outline-none focus:border-primary"
              />
            </div>
            {msg && (
              <p className={`text-sm ${msg.kind === "ok" ? "text-primary" : "text-destructive"}`}>{msg.text}</p>
            )}
            <button
              type="submit"
              disabled={saving}
              className="flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:brightness-110 disabled:opacity-60"
            >
              {saving && <Loader2 className="h-4 w-4 animate-spin" />}
              Update password
            </button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Sessions</CardTitle>
          <CardDescription>Sign out of GIAx on this or every device.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          <form action="/auth/signout" method="post">
            <button
              type="submit"
              className="flex items-center gap-2 rounded-xl border border-border/70 px-4 py-2.5 text-sm font-medium transition-colors hover:bg-accent"
            >
              <LogOut className="h-4 w-4" /> Sign out
            </button>
          </form>
          <button
            onClick={signOutEverywhere}
            disabled={signingOut}
            className="flex items-center gap-2 rounded-xl border border-destructive/40 px-4 py-2.5 text-sm font-medium text-destructive transition-colors hover:bg-destructive/10 disabled:opacity-60"
          >
            {signingOut && <Loader2 className="h-4 w-4 animate-spin" />}
            Sign out of all devices
          </button>
        </CardContent>
      </Card>
    </div>
  );
}
