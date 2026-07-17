"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { AlertCircle, MessageSquare, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { updateNotificationPrefs } from "@/app/settings/notifications/actions";

/**
 * Which channels carry an attendance warning, and when it may arrive.
 *
 * The SMS and WhatsApp switches are gated on two real conditions — Twilio being
 * configured, and the phone being verified — and each says WHY it is off rather
 * than letting the student flip a switch that quietly does nothing.
 */
export function NotificationPrefsForm({
  initial,
  phone,
  phoneVerified,
  twilioReady,
}: {
  initial: {
    attendancePush: boolean;
    attendanceSms: boolean;
    attendanceWhatsapp: boolean;
    attendanceThreshold: number;
    quietHoursStart: number;
    quietHoursEnd: number;
  };
  phone: string | null;
  phoneVerified: boolean;
  twilioReady: boolean;
}) {
  const [pending, start] = useTransition();
  const [push, setPush] = useState(initial.attendancePush);
  const [sms, setSms] = useState(initial.attendanceSms);
  const [whatsapp, setWhatsapp] = useState(initial.attendanceWhatsapp);

  const smsBlocked = !twilioReady || !phone || !phoneVerified;

  const blockedReason = !twilioReady ? (
    <>Twilio isn&rsquo;t connected to this deployment yet, so SMS and WhatsApp can&rsquo;t send.</>
  ) : !phone ? (
    <>
      Add a phone number in{" "}
      <Link href="/settings/profile" className="font-medium text-primary hover:underline">
        Profile
      </Link>{" "}
      first.
    </>
  ) : !phoneVerified ? (
    <>Your phone number isn&rsquo;t verified yet, so GIAx won&rsquo;t text it.</>
  ) : null;

  function submit(formData: FormData) {
    start(async () => {
      const res = await updateNotificationPrefs(formData);
      if (res.success) toast.success("Notification settings saved.");
      else toast.error(res.error ?? "Could not save.");
    });
  }

  return (
    <form action={submit} className="space-y-6">
      {/* channels */}
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="flex items-center gap-1.5 text-sm font-medium">
              <Bell className="h-3.5 w-3.5" aria-hidden="true" />
              Browser notification
            </p>
            <p className="text-sm text-muted-foreground">Free. Arrives even when GIAx is closed.</p>
          </div>
          <Switch checked={push} onCheckedChange={setPush} aria-label="Attendance warnings by browser notification" />
          <input type="hidden" name="attendancePush" value={push ? "on" : ""} />
        </div>

        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="flex items-center gap-1.5 text-sm font-medium">
              <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
              WhatsApp
            </p>
            <p className="text-sm text-muted-foreground">Needs a verified number. Costs per message.</p>
          </div>
          <Switch
            checked={whatsapp}
            disabled={smsBlocked}
            onCheckedChange={setWhatsapp}
            aria-label="Attendance warnings by WhatsApp"
          />
          <input type="hidden" name="attendanceWhatsapp" value={whatsapp ? "on" : ""} />
        </div>

        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="flex items-center gap-1.5 text-sm font-medium">
              <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
              SMS
            </p>
            <p className="text-sm text-muted-foreground">
              Needs a verified number. For Indian numbers this also needs TRAI DLT registration.
            </p>
          </div>
          <Switch checked={sms} disabled={smsBlocked} onCheckedChange={setSms} aria-label="Attendance warnings by SMS" />
          <input type="hidden" name="attendanceSms" value={sms ? "on" : ""} />
        </div>

        {blockedReason && (
          <p className="flex items-start gap-2 rounded-lg border border-dashed border-border/60 p-3 text-xs text-muted-foreground">
            <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" aria-hidden="true" />
            <span>{blockedReason}</span>
          </p>
        )}
      </div>

      {/* thresholds */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="space-y-2">
          <label htmlFor="attendanceThreshold" className="text-sm font-medium">
            Warn at or below
          </label>
          <div className="flex items-center gap-2">
            <Input
              id="attendanceThreshold"
              name="attendanceThreshold"
              type="number"
              min={0}
              max={100}
              step="0.5"
              defaultValue={initial.attendanceThreshold}
            />
            <span className="text-sm text-muted-foreground">%</span>
          </div>
          <p className="text-xs text-muted-foreground">RTU requires 75%. Warning above it gives you room to react.</p>
        </div>

        <div className="space-y-2">
          <label htmlFor="quietHoursStart" className="text-sm font-medium">
            Quiet from
          </label>
          <Input
            id="quietHoursStart"
            name="quietHoursStart"
            type="number"
            min={0}
            max={23}
            defaultValue={initial.quietHoursStart}
          />
          <p className="text-xs text-muted-foreground">Hour, 24h clock, your local time.</p>
        </div>

        <div className="space-y-2">
          <label htmlFor="quietHoursEnd" className="text-sm font-medium">
            Quiet until
          </label>
          <Input
            id="quietHoursEnd"
            name="quietHoursEnd"
            type="number"
            min={0}
            max={23}
            defaultValue={initial.quietHoursEnd}
          />
          <p className="text-xs text-muted-foreground">Nothing sends inside this window.</p>
        </div>
      </div>

      <div className="flex justify-end">
        <Button type="submit" disabled={pending}>
          {pending ? "Saving…" : "Save settings"}
        </Button>
      </div>
    </form>
  );
}
