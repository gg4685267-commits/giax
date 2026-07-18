"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Loader2, Eye, EyeOff, AlertCircle } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";

const REMEMBER_KEY = "giax.auth.remember-email";

/**
 * Email sign-in.
 *
 * Account creation is NOT here — it lives in the multi-step flow at /register,
 * which needs to collect far more than a credential pair. This form does one
 * job so it can do it in two fields.
 */
export function EmailAuthForm({ next = "/academic" }: { next?: string }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [reveal, setReveal] = useState(false);
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // "Remember me" stores the ADDRESS only, never the password. Session lifetime
  // itself is governed by Supabase's refresh token, not by this checkbox.
  //
  // Seeding this from localStorage in a lazy useState initialiser would be the
  // usual way to dodge the effect — but the page is server-rendered, the server
  // has no localStorage, and the two passes would then disagree about the input's
  // value, producing a hydration mismatch. Reading after mount is correct here;
  // the single extra render it costs is the price of that correctness.
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(REMEMBER_KEY);
      if (saved) {
        /* eslint-disable react-hooks/set-state-in-effect -- see note above */
        setEmail(saved);
        setRemember(true);
        /* eslint-enable react-hooks/set-state-in-effect */
      }
    } catch {
      // A blocked localStorage must not break sign-in.
    }
  }, []);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!isSupabaseConfigured()) {
      setError("Sign-in is not configured on this deployment yet.");
      return;
    }

    setLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });

      if (error) {
        // Deliberately does not distinguish "no such account" from "wrong
        // password" — that difference is an account-enumeration oracle.
        setError(
          /invalid login credentials/i.test(error.message)
            ? "That email and password combination doesn't match an account."
            : /email not confirmed/i.test(error.message)
              ? "Confirm your email first — check your inbox for the link."
              : error.message,
        );
        setLoading(false);
        return;
      }

      try {
        if (remember) window.localStorage.setItem(REMEMBER_KEY, email.trim());
        else window.localStorage.removeItem(REMEMBER_KEY);
      } catch {
        // Non-fatal.
      }

      router.push(next);
      router.refresh();
    } catch {
      setError("Could not reach the sign-in service. Check your connection and try again.");
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      <div className="space-y-1.5">
        <label htmlFor="email" className="block text-[13px] font-medium text-[#c9c4d6]">
          Email
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={Boolean(error)}
          className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-3 text-sm text-white outline-none transition-colors placeholder:text-[#8b849c] focus:border-[var(--auth-violet)] focus:ring-2 focus:ring-[var(--auth-violet)]/25"
          placeholder="you@example.com"
        />
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label htmlFor="password" className="block text-[13px] font-medium text-[#c9c4d6]">
            Password
          </label>
          <Link
            href="/forgot-password"
            className="rounded text-xs text-[#a29db4] transition-colors hover:text-[var(--auth-violet-lit)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--auth-ring)]"
          >
            Forgot password?
          </Link>
        </div>
        <div className="relative">
          <input
            id="password"
            type={reveal ? "text" : "password"}
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-invalid={Boolean(error)}
            className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-3 pr-11 text-sm text-white outline-none transition-colors placeholder:text-[#8b849c] focus:border-[var(--auth-violet)] focus:ring-2 focus:ring-[var(--auth-violet)]/25"
            placeholder="••••••••••••"
          />
          <button
            type="button"
            onClick={() => setReveal((r) => !r)}
            aria-label={reveal ? "Hide password" : "Show password"}
            aria-pressed={reveal}
            className="absolute right-1.5 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-lg text-[#8b849c] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--auth-ring)]"
          >
            {reveal ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <label className="flex cursor-pointer items-center gap-2 pt-0.5 text-[13px] text-[#a29db4]">
        <input
          type="checkbox"
          checked={remember}
          onChange={(e) => setRemember(e.target.checked)}
          className="h-4 w-4 rounded border-white/20 bg-white/5 accent-[var(--auth-violet)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--auth-ring)]"
        />
        Remember my email on this device
      </label>

      {error && (
        <p role="alert" className="flex items-start gap-2 text-sm text-red-400">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="neural-ignite flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--auth-violet)] px-4 py-3 text-sm font-semibold text-white shadow-[0_8px_28px_-8px_rgba(139,92,246,0.7)] transition-all hover:bg-[#7c4ff0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--auth-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--auth-bg)] disabled:cursor-not-allowed disabled:opacity-60 active:scale-[0.99]"
      >
        {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        {loading ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
