import Link from "next/link";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { NotificationSettings } from "@/components/settings/notification-settings";
import { PushManager } from "@/components/settings/push-manager";
import { NotificationPrefsForm } from "@/components/settings/notification-prefs-form";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { isTwilioConfigured } from "@/server/notifications/twilio";
import { isPushConfigured } from "@/server/notifications/web-push";

export const metadata = { title: "Notifications · Settings · GIAx" };

export default async function NotificationsSettingsPage() {
  const pushReady = isPushConfigured();
  const twilioReady = isTwilioConfigured();

  let signedIn = false;
  let prefs = {
    attendancePush: true,
    attendanceSms: false,
    attendanceWhatsapp: false,
    attendanceThreshold: 78,
    quietHoursStart: 22,
    quietHoursEnd: 8,
  };
  let phone: string | null = null;
  let phoneVerified = false;
  let deviceCount = 0;

  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    signedIn = Boolean(user);

    if (user) {
      const [{ data: p }, { data: profile }, { count }] = await Promise.all([
        supabase.from("notification_prefs").select("*").eq("user_id", user.id).maybeSingle(),
        supabase.from("profiles").select("phone, phone_verified_at").eq("id", user.id).maybeSingle(),
        supabase
          .from("push_subscriptions")
          .select("id", { count: "exact", head: true })
          .eq("user_id", user.id)
          .is("failed_at", null),
      ]);

      if (p) {
        prefs = {
          attendancePush: p.attendance_push,
          attendanceSms: p.attendance_sms,
          attendanceWhatsapp: p.attendance_whatsapp,
          attendanceThreshold: Number(p.attendance_threshold),
          quietHoursStart: p.quiet_hours_start,
          quietHoursEnd: p.quiet_hours_end,
        };
      }
      phone = profile?.phone ?? null;
      phoneVerified = Boolean(profile?.phone_verified_at);
      deviceCount = count ?? 0;
    }
  }

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Notifications</h1>
        <p className="text-lg text-muted-foreground">
          GIAx warns you when attendance is heading somewhere you don&rsquo;t want it to.
        </p>
      </div>

      {!signedIn ? (
        <div className="rounded-2xl border border-dashed border-border/60 p-10 text-center text-muted-foreground">
          <Link href="/login" className="font-medium text-primary hover:underline">
            Sign in
          </Link>{" "}
          to manage attendance reminders.
        </div>
      ) : (
        <>
          <Card>
            <CardHeader>
              <CardTitle>This device</CardTitle>
              <CardDescription>
                Browser notifications — free, and no phone number needed.
                {deviceCount > 0 && ` ${deviceCount} device${deviceCount === 1 ? "" : "s"} subscribed.`}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {pushReady ? (
                <PushManager publicKey={process.env.VAPID_PUBLIC_KEY ?? ""} />
              ) : (
                <p className="text-sm text-muted-foreground">
                  Push isn&rsquo;t configured on this deployment — the VAPID keys are missing.
                </p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Attendance warnings</CardTitle>
              <CardDescription>
                Sent only when something is actually wrong — never on a schedule for its own sake.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <NotificationPrefsForm
                initial={prefs}
                phone={phone}
                phoneVerified={phoneVerified}
                twilioReady={twilioReady}
              />
            </CardContent>
          </Card>
        </>
      )}

      <NotificationSettings />
    </div>
  );
}
