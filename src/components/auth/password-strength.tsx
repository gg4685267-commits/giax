"use client";

import { Check, X, AlertTriangle, ShieldCheck, ShieldAlert, Loader2 } from "lucide-react";
import { evaluatePassword, STRENGTH_META, type PersonalContext } from "@/lib/auth/password";
import type { BreachResult } from "@/lib/auth/pwned";

/**
 * Live password feedback.
 *
 * Two verdicts are merged here. evaluatePassword() is synchronous and pure — it
 * gates the button on every keystroke. The breach lookup is a debounced network
 * call that resolves a moment later. A breach hit is decisive: a password can
 * satisfy every rule, look excellent, and still be worthless because it is
 * already in a wordlist somebody is spraying.
 *
 * The breach verdict is OWNED BY THE PARENT (via usePwnedCheck) and passed in,
 * because the parent must gate its submit button on the same answer. Running the
 * hook here as well would fire two lookups for one password.
 */
export function PasswordStrength({
  password,
  context,
  breach = { status: "unknown" },
  checking = false,
}: {
  password: string;
  context?: PersonalContext;
  breach?: BreachResult;
  checking?: boolean;
}) {
  const v = evaluatePassword(password, context);
  const meta = STRENGTH_META[v.strength];

  if (!password) {
    return (
      <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 pt-1" aria-label="Password requirements">
        {v.rules.map((r) => (
          <li key={r.id} className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span className="grid h-3.5 w-3.5 place-items-center rounded-full border border-white/15" />
            {r.label}
          </li>
        ))}
      </ul>
    );
  }

  const breached = breach.status === "breached";

  return (
    <div className="space-y-2.5 pt-1">
      <div className="flex items-center gap-3">
        <div
          className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10"
          role="progressbar"
          aria-valuenow={breached ? 0 : v.score}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Password strength"
        >
          <div
            className={`h-full rounded-full transition-all duration-300 ${breached ? "bg-red-500" : meta.bar}`}
            style={{ width: breached ? "100%" : `${Math.max(4, v.score)}%` }}
          />
        </div>
        <span className={`text-xs font-medium tabular-nums ${breached ? "text-red-400" : meta.tone}`}>
          {breached ? "Breached" : meta.label}
        </span>
      </div>

      <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5" aria-label="Password requirements">
        {v.rules.map((r) => (
          <li
            key={r.id}
            className={`flex items-center gap-1.5 text-xs ${r.passed ? "text-emerald-400" : "text-muted-foreground"}`}
          >
            {r.passed ? (
              <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            ) : (
              <X className="h-3.5 w-3.5 shrink-0 opacity-50" aria-hidden="true" />
            )}
            <span>{r.label}</span>
            <span className="sr-only">{r.passed ? "met" : "not met"}</span>
          </li>
        ))}
      </ul>

      {v.warnings.map((w) => (
        <p key={w} className="flex items-start gap-1.5 text-xs text-amber-400">
          <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{w}</span>
        </p>
      ))}

      {/* Breach verdict. role=status so the outcome is announced, not just seen. */}
      <div role="status" aria-live="polite">
        {checking && (
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin" aria-hidden="true" />
            Checking against known breaches…
          </p>
        )}
        {!checking && breached && (
          <p className="flex items-start gap-1.5 text-xs text-red-400">
            <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>
              Found in {breach.count.toLocaleString()} known {breach.count === 1 ? "breach" : "breaches"}. Attackers
              try these first — pick something else.
            </span>
          </p>
        )}
        {!checking && breach.status === "safe" && (
          <p className="flex items-center gap-1.5 text-xs text-emerald-400">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            Not in any known breach.
          </p>
        )}
      </div>

      {!breached && (
        <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0 opacity-60" aria-hidden="true" />
          <span>
            Offline guessing estimate: <span className="font-medium text-foreground/80">{v.crackTime}</span>
          </span>
        </p>
      )}
    </div>
  );
}
