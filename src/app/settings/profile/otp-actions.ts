"use server";

import { createClient } from "@/lib/supabase/server";
import { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } from "@/lib/supabase/config";
import { revalidatePath } from "next/cache";

/**
 * Phone OTP, proxied through the phone-otp Edge Function.
 *
 * Send and verify both live in the Edge Function because it holds the service
 * role and public.phone_verifications is service-role only (RLS deny-all). This
 * action forwards the signed-in user's access token so the function reads the
 * user from the JWT — a caller can only ever verify their own number.
 *
 * DELIVERY IS GATED ON TWILIO. With no credentials the function returns
 * { configured: false } and the caller shows that verbatim; it never claims to
 * have sent a code it could not.
 */

async function callPhoneOtp(payload: Record<string, unknown>) {
  const supabase = await createClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session) return { ok: false, error: "You must be signed in." };

  try {
    const res = await fetch(`${SUPABASE_URL}/functions/v1/phone-otp`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: SUPABASE_PUBLISHABLE_KEY,
        Authorization: `Bearer ${session.access_token}`,
      },
      body: JSON.stringify(payload),
    });
    return (await res.json().catch(() => ({}))) as Record<string, unknown>;
  } catch {
    return { ok: false, error: "Could not reach the verification service." };
  }
}

export async function sendPhoneOtp(phone: string, channel: "sms" | "whatsapp" = "sms") {
  return callPhoneOtp({ action: "send", phone, channel });
}

export async function verifyPhoneOtp(code: string) {
  const result = await callPhoneOtp({ action: "verify", code });
  if ((result as { ok?: boolean }).ok) revalidatePath("/settings/profile");
  return result;
}

/**
 * Passwordless email — a real one-time sign-in link to the account's address.
 *
 * This works TODAY with no configuration: Supabase mails the link and clicking
 * it signs the student in via /auth/callback. `shouldCreateUser: false` means a
 * typo can never mint an account.
 *
 * A TYPED 6-digit email code would need the Magic Link email template to contain
 * {{ .Token }} — a dashboard setting this deployment cannot reach. Until then the
 * email carries a link, not a code, which is why this is framed as "email me a
 * link" rather than shown as a code box that has nothing to type.
 */
export async function sendEmailSignInLink() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user?.email) return { ok: false, error: "You must be signed in." };

  const { error } = await supabase.auth.signInWithOtp({
    email: user.email,
    options: { shouldCreateUser: false },
  });

  if (error) {
    return {
      ok: false,
      error: /rate limit|too many/i.test(error.message)
        ? "Too many requests. Wait a few minutes and try again."
        : error.message,
    };
  }
  return { ok: true, email: user.email };
}
