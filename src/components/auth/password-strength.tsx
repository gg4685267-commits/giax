"use client";

import { Check, X, AlertTriangle, ShieldCheck, Info } from "lucide-react";
import {
  evaluatePassword,
  STRENGTH_META,
  type PersonalContext,
} from "@/lib/auth/password";

/**
 * Live password feedback. Renders only what was actually measured: the rule
 * checklist, the detected weaknesses, and an offline crack-time estimate. The
 * breach-corpus check runs on Supabase, not here, and is labelled as such rather
 * than being implied by a green tick.
 */
export function PasswordStrength({
  password,
  context,
  breachProtectionEnabled = false,
}: {
  password: string;
  context?: PersonalContext;
  breachProtectionEnabled?: boolean;
}) {
  const v = evaluatePassword(password, context, { breachProtectionEnabled });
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

  return (
    <div className="space-y-2.5 pt-1">
      <div className="flex items-center gap-3">
        <div
          className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10"
          role="progressbar"
          aria-valuenow={v.score}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Password strength"
        >
          <div
            className={`h-full rounded-full transition-all duration-300 ${meta.bar}`}
            style={{ width: `${Math.max(4, v.score)}%` }}
          />
        </div>
        <span className={`text-xs font-medium tabular-nums ${meta.tone}`}>{meta.label}</span>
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

      <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <ShieldCheck className="h-3.5 w-3.5 shrink-0 opacity-60" aria-hidden="true" />
        <span>
          Offline guessing estimate: <span className="font-medium text-foreground/80">{v.crackTime}</span>
        </span>
      </p>

      {v.breachCheck === "server" ? (
        <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Info className="h-3.5 w-3.5 shrink-0 opacity-60" aria-hidden="true" />
          <span>Also checked against known breaches when you submit.</span>
        </p>
      ) : null}
    </div>
  );
}
