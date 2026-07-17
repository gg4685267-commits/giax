"use client";

import { useState, useTransition } from "react";
import { Mail, MailCheck, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { sendEmailSignInLink } from "@/app/settings/profile/otp-actions";

/**
 * Passwordless email sign-in.
 *
 * This is the email OTP that actually works today: Supabase mails a one-time
 * sign-in link to the account's address and clicking it signs you in via
 * /auth/callback. Proven end-to-end (email received and consumed) rather than
 * assumed.
 *
 * Framed as "a link" on purpose — a typed 6-digit email code would require the
 * Magic Link email template to contain {{ .Token }}, a dashboard setting this
 * deployment can't reach, so a code box would have nothing to type. The link is
 * the honest, functional version.
 */
export function EmailSignInLink({ email }: { email: string }) {
  const [sent, setSent] = useState(false);
  const [pending, start] = useTransition();

  function send() {
    start(async () => {
      const res = (await sendEmailSignInLink()) as { ok?: boolean; error?: string };
      if (res.ok) {
        setSent(true);
        toast.success("Sign-in link sent — check your inbox.");
      } else {
        toast.error(res.error ?? "Could not send the link.");
      }
    });
  }

  if (sent) {
    return (
      <p className="flex items-center gap-1.5 text-sm text-emerald-500">
        <MailCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
        Sent to {email}. The link expires in one hour and can be used once.
      </p>
    );
  }

  return (
    <div className="space-y-2">
      <p className="text-sm text-muted-foreground">
        Prefer signing in without a password? Get a one-time sign-in link emailed to{" "}
        <span className="font-medium text-foreground">{email}</span>.
      </p>
      <Button type="button" size="sm" variant="outline" disabled={pending} onClick={send}>
        {pending ? <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" /> : <Mail className="mr-1.5 h-3.5 w-3.5" />}
        Email me a sign-in link
      </Button>
    </div>
  );
}
