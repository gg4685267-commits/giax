"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { ShieldCheck, Loader2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { sendPhoneOtp, verifyPhoneOtp } from "@/app/settings/profile/otp-actions";

/**
 * Verify a phone number by one-time code.
 *
 * The flow is: request a code → a 6-digit input appears → verify. Delivery is
 * gated on Twilio; when it is not configured the "send" step says so plainly and
 * the code box does not appear, so there is never an input with nothing to type.
 */
export function PhoneVerify({
  phone,
  verified,
  configured,
}: {
  phone: string | null;
  verified: boolean;
  configured: boolean;
}) {
  const [stage, setStage] = useState<"idle" | "code">("idle");
  const [code, setCode] = useState("");
  const [cooldown, setCooldown] = useState(0);
  const [pending, start] = useTransition();
  const codeRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setInterval(() => setCooldown((c) => Math.max(0, c - 1)), 1000);
    return () => clearInterval(t);
  }, [cooldown]);

  useEffect(() => {
    if (stage === "code") codeRef.current?.focus();
  }, [stage]);

  if (verified) {
    return (
      <p className="flex items-center gap-1.5 text-sm text-emerald-500">
        <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
        Phone verified.
      </p>
    );
  }

  if (!phone) {
    return (
      <p className="text-sm text-muted-foreground">Add a phone number above and save, then verify it here.</p>
    );
  }

  if (!configured) {
    return (
      <p className="flex items-start gap-2 rounded-lg border border-dashed border-border/60 p-3 text-xs text-muted-foreground">
        <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" aria-hidden="true" />
        <span>
          Phone verification needs an SMS provider (Twilio), which isn&rsquo;t connected to this deployment yet.
          Everything else about your number is saved — only the code can&rsquo;t be sent.
        </span>
      </p>
    );
  }

  function requestCode() {
    start(async () => {
      const res = (await sendPhoneOtp(phone!, "sms")) as {
        ok?: boolean;
        configured?: boolean;
        error?: string;
        message?: string;
        cooldown?: number;
      };
      if (res.ok) {
        setStage("code");
        setCooldown(res.cooldown ?? 60);
        toast.success(`Code sent to ${phone}.`);
      } else {
        toast.error(res.error ?? res.message ?? "Could not send the code.");
      }
    });
  }

  function submitCode() {
    start(async () => {
      const res = (await verifyPhoneOtp(code)) as {
        ok?: boolean;
        error?: string;
        remaining?: number;
      };
      if (res.ok) {
        toast.success("Phone verified.");
        setStage("idle");
        setCode("");
      } else {
        toast.error(
          res.remaining !== undefined && res.remaining > 0
            ? `${res.error} ${res.remaining} attempt${res.remaining === 1 ? "" : "s"} left.`
            : (res.error ?? "Verification failed."),
        );
      }
    });
  }

  if (stage === "idle") {
    return (
      <div className="space-y-2">
        <p className="text-sm text-muted-foreground">
          Verify <span className="font-medium text-foreground">{phone}</span> so GIAx can text you attendance
          warnings.
        </p>
        <Button type="button" size="sm" disabled={pending} onClick={requestCode}>
          {pending ? <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" /> : null}
          Send verification code
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div>
        <label htmlFor="otp-code" className="text-sm font-medium">
          Enter the 6-digit code sent to {phone}
        </label>
        <Input
          id="otp-code"
          ref={codeRef}
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={6}
          value={code}
          onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
          onKeyDown={(e) => {
            if (e.key === "Enter" && code.length === 6) {
              e.preventDefault();
              submitCode();
            }
          }}
          placeholder="123456"
          className="mt-1.5 max-w-40 text-center text-lg tracking-[0.4em] tabular-nums"
        />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" size="sm" disabled={pending || code.length !== 6} onClick={submitCode}>
          {pending ? <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" /> : null}
          Verify
        </Button>
        <Button
          type="button"
          size="sm"
          variant="ghost"
          disabled={pending || cooldown > 0}
          onClick={requestCode}
        >
          {cooldown > 0 ? `Resend in ${cooldown}s` : "Resend code"}
        </Button>
        <Button type="button" size="sm" variant="ghost" onClick={() => setStage("idle")}>
          Cancel
        </Button>
      </div>
    </div>
  );
}
