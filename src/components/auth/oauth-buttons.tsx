"use client";

import { useState } from "react";
import { AlertCircle } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";

/**
 * Google and GitHub. Nothing else.
 *
 * GitHub asks for `read:user user:email` because the signed-in student's GitHub
 * panel renders their real profile; without the scope the panel would have
 * nothing true to show.
 */
type Provider = "google" | "github";

const GoogleMark = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.76h3.56c2.08-1.92 3.28-4.74 3.28-8.09Z" />
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.56-2.76c-.98.66-2.23 1.06-3.72 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z" />
    <path fill="#FBBC05" d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88l3.66-2.84Z" />
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.2 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.06l3.66 2.84C6.71 7.3 9.14 5.38 12 5.38Z" />
  </svg>
);

const GithubMark = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 1a11 11 0 0 0-3.48 21.44c.55.1.75-.24.75-.53v-1.87c-3.06.67-3.7-1.47-3.7-1.47-.5-1.27-1.22-1.61-1.22-1.61-1-.68.08-.67.08-.67 1.1.08 1.68 1.13 1.68 1.13.98 1.68 2.57 1.2 3.2.92.1-.71.38-1.2.7-1.47-2.44-.28-5.01-1.22-5.01-5.43 0-1.2.43-2.18 1.13-2.95-.11-.28-.49-1.4.11-2.91 0 0 .92-.3 3.02 1.13a10.5 10.5 0 0 1 5.5 0c2.1-1.43 3.02-1.13 3.02-1.13.6 1.51.22 2.63.11 2.91.7.77 1.13 1.75 1.13 2.95 0 4.22-2.58 5.15-5.03 5.42.4.34.75 1.01.75 2.04v3.03c0 .3.2.64.76.53A11 11 0 0 0 12 1Z" />
  </svg>
);

const PROVIDERS: {
  id: Provider;
  label: string;
  mark: React.ReactNode;
  scopes?: string;
}[] = [
  { id: "google", label: "Continue with Google", mark: <GoogleMark /> },
  { id: "github", label: "Continue with GitHub", mark: <GithubMark />, scopes: "read:user user:email" },
];

export function OAuthButtons({ next = "/academic" }: { next?: string }) {
  const [loading, setLoading] = useState<Provider | null>(null);
  const [error, setError] = useState<string | null>(null);
  const configured = isSupabaseConfigured();

  async function signIn(provider: Provider) {
    setError(null);
    if (!configured) {
      setError("Sign-in is not configured on this deployment yet.");
      return;
    }
    setLoading(provider);
    try {
      const supabase = createClient();
      const spec = PROVIDERS.find((p) => p.id === provider);
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`,
          ...(spec?.scopes ? { scopes: spec.scopes } : {}),
        },
      });
      if (error) {
        // The common cause is the provider not being enabled in Supabase yet.
        // Say so plainly instead of echoing a bare API string.
        setError(
          /provider is not enabled/i.test(error.message)
            ? `${provider === "google" ? "Google" : "GitHub"} sign-in is not enabled on this project yet.`
            : error.message,
        );
        setLoading(null);
      }
      // On success the browser leaves for the provider; no cleanup needed.
    } catch {
      setError("Could not reach the sign-in service. Check your connection and try again.");
      setLoading(null);
    }
  }

  return (
    <div className="space-y-2.5">
      {PROVIDERS.map((p) => (
        <button
          key={p.id}
          type="button"
          onClick={() => signIn(p.id)}
          disabled={loading !== null}
          className="group relative flex w-full items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm font-medium text-foreground transition-all duration-200 hover:border-white/20 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--auth-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--auth-bg)] disabled:cursor-not-allowed disabled:opacity-50 active:scale-[0.99]"
        >
          <span className="grid h-5 w-5 shrink-0 place-items-center">{p.mark}</span>
          <span>{loading === p.id ? "Redirecting…" : p.label}</span>
        </button>
      ))}

      {error && (
        <p role="alert" className="flex items-start gap-2 pt-1 text-sm text-red-400">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
