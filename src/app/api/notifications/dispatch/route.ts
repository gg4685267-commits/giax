import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import {
  computeAttendanceIntel,
  type AttendanceRow,
  type AttendanceConfigRow,
} from "@/server/services/attendance-intel";
import { buildAttendanceReminder } from "@/lib/notifications/attendance-reminder";
import { sendPush } from "@/server/notifications/web-push";
import { sendTwilioMessage, isChannelConfigured, toE164 } from "@/server/notifications/twilio";

/**
 * Reminder dispatcher. Called on a schedule by pg_cron via pg_net.
 *
 * ── WHY THIS LIVES ON VERCEL, NOT IN AN EDGE FUNCTION ─────────────────────
 * It reuses computeAttendanceIntel — the exact function the signed-in page
 * calls. An Edge Function cannot import it, so that path would mean a second
 * implementation of the attendance maths, and the first sign of drift would be
 * a reminder quoting a percentage the page disagrees with. (npm:web-push was
 * separately proven to run under Deno, so this is about the maths, not crypto.)
 *
 * ── WHY THIS ROUTE HOLDS NO SECRET ────────────────────────────────────────
 * It never learns the dispatch secret. It FORWARDS the caller's
 * x-dispatch-secret header to Postgres, and the dispatch_* functions decide
 * whether to answer by comparing it against Vault. So the secret exists in
 * exactly one place, this route has no privileges of its own, and an
 * unauthenticated POST here simply gets nothing back from the database.
 *
 * ── IDEMPOTENCY ───────────────────────────────────────────────────────────
 * SMS and WhatsApp cost money per message. dispatch_claim() inserts the log row
 * FIRST and returns null if today's send was already claimed — the unique index
 * on (user_id, kind, channel, sent_on) makes a duplicate impossible by
 * construction. A crash between claim and send costs one MISSED reminder; the
 * alternative costs a duplicate charge. Missed is recoverable, billed is not.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

type ScanRow = {
  user_id: string;
  prefs: {
    attendance_push: boolean;
    attendance_sms: boolean;
    attendance_whatsapp: boolean;
    attendance_threshold: string | number;
    quiet_hours_start: number;
    quiet_hours_end: number;
  };
  profile: {
    phone: string | null;
    country_code: string | null;
    phone_verified_at: string | null;
    timezone: string | null;
  } | null;
  records: AttendanceRow[];
  config: AttendanceConfigRow[];
  subscriptions: { id: string; endpoint: string; p256dh: string; auth: string }[];
};

/** The student's local hour — quiet hours are theirs, not the server's. */
function localHour(timezone: string | null): number {
  try {
    return Number(
      new Intl.DateTimeFormat("en-GB", {
        hour: "numeric",
        hour12: false,
        timeZone: timezone || "Asia/Kolkata",
      }).format(new Date()),
    );
  } catch {
    // An unrecognised timezone must not silence reminders entirely.
    return new Date().getUTCHours();
  }
}

export async function POST(request: Request) {
  const secret = request.headers.get("x-dispatch-secret");
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "";

  if (!url || !anonKey) {
    return NextResponse.json({ error: "Not configured." }, { status: 503 });
  }
  // Cheap rejection only. Postgres is the real gate.
  if (!secret) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  // Every request carries the forwarded secret; the anon key alone grants
  // nothing, because the dispatch_* functions check the header against Vault.
  const db = createClient(url, anonKey, {
    auth: { persistSession: false },
    global: { headers: { "x-dispatch-secret": secret } },
  });

  const { data: scan, error: scanError } = await db.rpc("dispatch_scan");
  if (scanError) {
    // The most likely cause by far is a wrong/missing secret.
    return NextResponse.json({ error: "Unauthorized or unavailable." }, { status: 401 });
  }

  const rows = (scan ?? []) as unknown as ScanRow[];
  const report = {
    scanned: rows.length,
    reminders: 0,
    sent: { push: 0, sms: 0, whatsapp: 0 } as Record<string, number>,
    skipped: [] as string[],
    errors: [] as string[],
  };

  for (const row of rows) {
    try {
      // The same pure function the signed-in page uses.
      const intel = computeAttendanceIntel(row.records ?? [], row.config ?? []);

      const reminder = buildAttendanceReminder(
        intel,
        {
          attendanceThreshold: Number(row.prefs.attendance_threshold),
          quietHoursStart: row.prefs.quiet_hours_start,
          quietHoursEnd: row.prefs.quiet_hours_end,
        },
        localHour(row.profile?.timezone ?? null),
      );

      // Nothing worth saying. Silence is the default, not a failure.
      if (!reminder) continue;
      report.reminders += 1;

      const claim = async (channel: "push" | "sms" | "whatsapp") => {
        const { data } = await db.rpc("dispatch_claim", {
          p_user: row.user_id,
          p_kind: reminder.kind,
          p_channel: channel,
        });
        return (data as string | null) ?? null; // null => already sent today
      };
      const finish = (id: string, status: string, detail?: string, providerId?: string) =>
        db.rpc("dispatch_finish", {
          p_id: id,
          p_status: status,
          p_detail: detail ?? null,
          p_provider_id: providerId ?? null,
        });

      /* ── push ── */
      if (row.prefs.attendance_push) {
        const id = await claim("push");
        if (id) {
          let delivered = 0;
          for (const s of row.subscriptions ?? []) {
            const res = await sendPush(s, {
              title: reminder.title,
              body: reminder.body,
              url: reminder.url,
              tag: reminder.kind,
            });
            if (res.ok) delivered += 1;
            else if (res.gone) await db.rpc("dispatch_mark_sub_failed", { p_id: s.id });
          }
          if (delivered > 0) report.sent.push! += 1;
          await finish(
            id,
            delivered > 0 ? "sent" : "failed",
            delivered > 0 ? `${delivered} device(s)` : "no device accepted the push",
          );
        }
      }

      /* ── sms / whatsapp ── */
      const phone = row.profile?.phone ?? "";
      const verified = Boolean(row.profile?.phone_verified_at);

      for (const channel of ["sms", "whatsapp"] as const) {
        const wanted = channel === "sms" ? row.prefs.attendance_sms : row.prefs.attendance_whatsapp;
        if (!wanted) continue;

        // An unverified number belongs to somebody else until proven otherwise.
        if (!phone || !verified) {
          report.skipped.push(`${channel}: phone not verified`);
          continue;
        }
        if (!isChannelConfigured(channel)) {
          report.skipped.push(`${channel}: Twilio not configured`);
          continue;
        }
        const to = toE164(phone, row.profile?.country_code ?? "+91");
        if (!to) {
          report.skipped.push(`${channel}: phone is not valid E.164`);
          continue;
        }

        const id = await claim(channel);
        if (!id) continue; // already sent today

        const res = await sendTwilioMessage({
          channel,
          to,
          body: `GIAx — ${reminder.title}. ${reminder.body}`,
        });

        if (res.ok) {
          report.sent[channel]! += 1;
          await finish(id, "sent", res.status, res.sid);
        } else {
          await finish(id, "failed", res.message);
          report.errors.push(`${channel}: ${res.message}`);
        }
      }
    } catch (e) {
      // One student's failure must never abort the run for everyone else.
      report.errors.push(`${row.user_id}: ${e instanceof Error ? e.message : "unknown"}`);
    }
  }

  return NextResponse.json(report);
}
