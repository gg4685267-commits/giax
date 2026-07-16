"use client";

import { useEffect, useState } from "react";
import { Check, Link2, Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

// Google and GitHub only — these mirror the providers offered at sign-in, and
// listing one here that sign-in does not support would be a dead button.
type Prov = "google" | "github";
const PROVIDERS: { id: Prov; label: string }[] = [
  { id: "google", label: "Google" },
  { id: "github", label: "GitHub" },
];

export function ConnectionsManager() {
  const [linked, setLinked] = useState<Set<string>>(new Set());
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState<Prov | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isSupabaseConfigured()) {
      setReady(true);
      return;
    }
    const supabase = createClient();
    supabase.auth.getUserIdentities().then(({ data }) => {
      const set = new Set((data?.identities ?? []).map((i) => i.provider));
      setLinked(set);
      setReady(true);
    });
  }, []);

  async function connect(provider: Prov) {
    setError(null);
    setBusy(provider);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.linkIdentity({
        provider,
        options: { redirectTo: `${window.location.origin}/auth/callback?next=/settings/connections` },
      });
      if (error) {
        setError(error.message);
        setBusy(null);
      }
    } catch {
      setError("Could not start linking. Enable manual linking in Supabase, or configure the provider first.");
      setBusy(null);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Connected accounts</CardTitle>
        <CardDescription>Link identity providers so you can sign in more ways.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {!ready ? (
          <div className="h-24 animate-pulse rounded-lg bg-muted" />
        ) : (
          PROVIDERS.map((p) => {
            const isLinked = linked.has(p.id);
            return (
              <div
                key={p.id}
                className="flex items-center justify-between rounded-xl border border-border/60 bg-card p-4"
              >
                <span className="font-medium">{p.label}</span>
                {isLinked ? (
                  <span className="flex items-center gap-1.5 text-sm font-medium text-primary">
                    <Check className="h-4 w-4" /> Connected
                  </span>
                ) : (
                  <button
                    onClick={() => connect(p.id)}
                    disabled={busy !== null}
                    className="flex items-center gap-2 rounded-lg border border-border px-3 py-1.5 text-sm font-medium transition-colors hover:bg-accent disabled:opacity-50"
                  >
                    {busy === p.id ? <Loader2 className="h-4 w-4 animate-spin" /> : <Link2 className="h-4 w-4" />}
                    Connect
                  </button>
                )}
              </div>
            );
          })
        )}
        {error && <p className="text-sm text-destructive">{error}</p>}
      </CardContent>
    </Card>
  );
}
