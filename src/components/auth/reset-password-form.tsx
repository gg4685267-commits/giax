"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Eye, EyeOff, AlertCircle } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { PasswordStrength } from "@/components/auth/password-strength";
import { evaluatePassword } from "@/lib/auth/password";
import { usePwnedCheck } from "@/lib/auth/use-pwned-check";

/**
 * Sets a new password from a recovery link.
 *
 * Enforces the SAME policy as sign-up, deliberately: a reset path that accepted
 * a weaker password would be a way around the policy rather than an exception to
 * it. Both paths call evaluatePassword, so the rules can only ever change in one
 * place.
 */
export function ResetPasswordForm() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [reveal, setReveal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const verdict = evaluatePassword(password);
  const { result: breach, checking: breachChecking } = usePwnedCheck(password, verdict.acceptable);
  const matches = confirm.length > 0 && password === confirm;
  const canSubmit = verdict.acceptable && matches && breach.status !== "breached" && !loading;

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!isSupabaseConfigured()) {
      setError("Password reset is not configured on this deployment yet.");
      return;
    }
    if (!verdict.acceptable) {
      setError("That password does not meet the requirements below.");
      return;
    }
    if (password !== confirm) {
      setError("The two passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.updateUser({ password });
      if (error) {
        setError(
          /pwned|leaked|compromised/i.test(error.message)
            ? "That password has appeared in a known data breach. Choose a different one."
            : /should be different|same as the old/i.test(error.message)
              ? "Choose a password different from your current one."
              : error.message,
        );
        setLoading(false);
        return;
      }
      router.push("/academic");
      router.refresh();
    } catch {
      setError("Could not reach the service. Check your connection and try again.");
      setLoading(false);
    }
  }

  const inputCls =
    "w-full rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-3 text-sm text-white outline-none transition-colors placeholder:text-[#8b849c] focus:border-[var(--auth-violet)] focus:ring-2 focus:ring-[var(--auth-violet)]/25";

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      <div className="space-y-1.5">
        <label htmlFor="password" className="block text-[13px] font-medium text-[#c9c4d6]">
          New password
        </label>
        <div className="relative">
          <input
            id="password"
            type={reveal ? "text" : "password"}
            autoComplete="new-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={`${inputCls} pr-11`}
            placeholder="At least 12 characters"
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

      <PasswordStrength password={password} breach={breach} checking={breachChecking} />

      <div className="space-y-1.5">
        <label htmlFor="confirm" className="block text-[13px] font-medium text-[#c9c4d6]">
          Confirm password
        </label>
        <input
          id="confirm"
          type={reveal ? "text" : "password"}
          autoComplete="new-password"
          required
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          aria-invalid={confirm.length > 0 && !matches}
          className={inputCls}
          placeholder="Re-enter it"
        />
        {confirm.length > 0 && !matches && (
          <p className="text-xs text-red-400">The two passwords do not match.</p>
        )}
      </div>

      {error && (
        <p role="alert" className="flex items-start gap-2 text-sm text-red-400">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}

      <button
        type="submit"
        disabled={!canSubmit}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--auth-violet)] px-4 py-3 text-sm font-semibold text-white shadow-[0_8px_28px_-8px_rgba(139,92,246,0.7)] transition-all hover:bg-[#7c4ff0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--auth-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--auth-bg)] disabled:cursor-not-allowed disabled:opacity-50 active:scale-[0.99]"
      >
        {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        {loading ? "Updating…" : "Update password"}
      </button>
    </form>
  );
}
