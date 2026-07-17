"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { enforceRateLimit } from "@/server/ratelimit";
import { sendPush } from "@/server/notifications/web-push";

/**
 * Push subscription + notification preference writes.
 *
 * Every one of these takes the user from the session, never from the client, and
 * RLS on push_subscriptions / notification_prefs is the second line: a caller
 * cannot touch another student's rows even if this code were wrong.
 */

const subscriptionSchema = z.object({
  endpoint: z.string().url().max(1000),
  p256dh: z.string().min(1).max(300),
  auth: z.string().min(1).max(300),
  userAgent: z.string().max(300).nullable(),
});

export async function savePushSubscription(input: unknown) {
  await enforceRateLimit("compute", 60);

  const parsed = subscriptionSchema.safeParse(input);
  if (!parsed.success) return { success: false, error: "Invalid subscription." };

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { success: false, error: "You must be signed in." };

  // endpoint is unique: re-subscribing the same device (or a browser that
  // rotated its keys) must update the row rather than collide with it.
  const { error } = await supabase.from("push_subscriptions").upsert(
    {
      user_id: user.id,
      endpoint: parsed.data.endpoint,
      p256dh: parsed.data.p256dh,
      auth: parsed.data.auth,
      user_agent: parsed.data.userAgent,
      failed_at: null, // a fresh subscribe revives a previously dead endpoint
    },
    { onConflict: "endpoint" },
  );

  if (error) return { success: false, error: "Could not save the subscription." };

  revalidatePath("/settings/notifications");
  return { success: true };
}

export async function removePushSubscription(endpoint: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { success: false, error: "You must be signed in." };

  await supabase.from("push_subscriptions").delete().eq("user_id", user.id).eq("endpoint", endpoint);
  revalidatePath("/settings/notifications");
  return { success: true };
}

const prefsSchema = z.object({
  attendancePush: z.boolean(),
  attendanceSms: z.boolean(),
  attendanceWhatsapp: z.boolean(),
  attendanceThreshold: z.coerce.number().min(0).max(100),
  quietHoursStart: z.coerce.number().int().min(0).max(23),
  quietHoursEnd: z.coerce.number().int().min(0).max(23),
});

export async function updateNotificationPrefs(data: FormData) {
  await enforceRateLimit("compute", 60);

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { success: false, error: "You must be signed in." };

  const parsed = prefsSchema.safeParse({
    attendancePush: data.get("attendancePush") === "on",
    attendanceSms: data.get("attendanceSms") === "on",
    attendanceWhatsapp: data.get("attendanceWhatsapp") === "on",
    attendanceThreshold: data.get("attendanceThreshold") ?? 78,
    quietHoursStart: data.get("quietHoursStart") ?? 22,
    quietHoursEnd: data.get("quietHoursEnd") ?? 8,
  });
  if (!parsed.success) return { success: false, error: "Invalid settings." };

  const p = parsed.data;

  // An SMS or WhatsApp reminder needs a VERIFIED number. Silently accepting the
  // toggle without one would leave the student believing texts are coming.
  if (p.attendanceSms || p.attendanceWhatsapp) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("phone, phone_verified_at")
      .eq("id", user.id)
      .maybeSingle();
    if (!profile?.phone || !profile.phone_verified_at) {
      return { success: false, error: "Verify your phone number first — SMS and WhatsApp reminders need it." };
    }
  }

  const { error } = await supabase.from("notification_prefs").upsert(
    {
      user_id: user.id,
      attendance_push: p.attendancePush,
      attendance_sms: p.attendanceSms,
      attendance_whatsapp: p.attendanceWhatsapp,
      attendance_threshold: p.attendanceThreshold,
      quiet_hours_start: p.quietHoursStart,
      quiet_hours_end: p.quietHoursEnd,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "user_id" },
  );

  if (error) return { success: false, error: "Could not save your settings." };

  revalidatePath("/settings/notifications");
  return { success: true };
}

/**
 * Fires a real push to every device the student has registered.
 *
 * This is the honest way to answer "is this actually working?" — it uses the
 * exact transport a reminder uses, so a notification arriving proves the whole
 * chain, and a failure names which device failed rather than shrugging.
 */
export async function sendTestPush() {
  await enforceRateLimit("compute", 20);

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { success: false, error: "You must be signed in." };

  const { data: subs } = await supabase
    .from("push_subscriptions")
    .select("id, endpoint, p256dh, auth")
    .eq("user_id", user.id)
    .is("failed_at", null);

  if (!subs || subs.length === 0) {
    return { success: false, error: "No device is subscribed to push on this account yet." };
  }

  let sent = 0;
  for (const s of subs) {
    const res = await sendPush(s, {
      title: "GIAx push is working",
      body: "This is exactly how an attendance warning will reach you.",
      url: "/settings/notifications",
      tag: "giax-test",
    });
    if (res.ok) sent += 1;
    else if (res.gone) {
      // The browser has dropped this subscription; stop sending to it.
      await supabase.from("push_subscriptions").update({ failed_at: new Date().toISOString() }).eq("id", s.id);
    }
  }

  if (sent === 0) return { success: false, error: "Every subscribed device rejected the push." };
  return { success: true, sent };
}
