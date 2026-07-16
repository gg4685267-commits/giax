"use client";

import { useState } from "react";
import Link from "next/link";
import { Loader2, MailCheck, AlertCircle, ArrowLeft } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!isSupabaseConfigured()) {
      setError("Password reset is not configured on this deployment yet.");
      return;
    }

    setLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: `${window.location.origin}/auth/callback?next=/reset-password`,
      });
      // A rate-limit response is the one failure worth showing: silently claiming
      // "sent" would leave the student waiting for an email that never comes.
      if (error && /rate limit|too many/i.test(error.message)) {
        setError("Too many reset requests. Wait a few minutes before trying again.");
        setLoading(false);
        return;
      }
      // Every other outcome reports success. Confirming whether an address is
      // registered would turn this form into an account-enumeration oracle.
      setSent(true);
      setLoading(false);
    } catch {
      setError("Could not reach the service. Check your connection and try again.");
      setLoading(false);
    }
  }

  if (sent) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-8 text-center">
        <span className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-[var(--auth-violet)]/15 text-[var(--auth-violet-lit)]">
          <MailCheck className="h-6 w-6" aria-hidden="true" />
        </span>
        <h2 className="text-lg font-semibold text-white">Check your inbox</h2>
        <p className="mt-2 text-sm leading-relaxed text-[#a29db4]">
          If an account exists for <span className="font-medium text-white">{email}</span>, a reset link is on its
          way. The link expires after one hour.
        </p>
        <Link
          href="/login"
          className="mt-5 inline-flex items-center gap-1.5 rounded text-sm text-[var(--auth-violet-lit)] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--auth-ring)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to sign in
        </Link>
      </div>
    );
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
          className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-3 text-sm text-white outline-none transition-colors placeholder:text-[#8b849c] focus:border-[var(--auth-violet)] focus:ring-2 focus:ring-[var(--auth-violet)]/25"
          placeholder="you@example.com"
        />
      </div>

      {error && (
        <p role="alert" className="flex items-start gap-2 text-sm text-red-400">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--auth-violet)] px-4 py-3 text-sm font-semibold text-white shadow-[0_8px_28px_-8px_rgba(139,92,246,0.7)] transition-all hover:bg-[#7c4ff0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--auth-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--auth-bg)] disabled:cursor-not-allowed disabled:opacity-60 active:scale-[0.99]"
      >
        {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        {loading ? "Sending…" : "Send reset link"}
      </button>

      <p className="text-center text-sm">
        <Link
          href="/login"
          className="rounded text-[#a29db4] transition-colors hover:text-[var(--auth-violet-lit)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--auth-ring)]"
        >
          Back to sign in
        </Link>
      </p>
    </form>
  );
}
