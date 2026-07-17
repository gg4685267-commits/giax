import "server-only";
import webpush from "web-push";

/**
 * Web Push transport.
 *
 * Runs in the Node runtime, not on the edge: the `web-push` library needs Node
 * crypto for VAPID's ES256 signing. That is why the dispatch route is a Node
 * route rather than an Edge Function.
 *
 * Unlike the Twilio transport, this one is fully exercised — it needs no
 * account, no credentials and no regulator, so it is verified end-to-end in a
 * real browser.
 */

export type PushSubscriptionRecord = {
  id: string;
  endpoint: string;
  p256dh: string;
  auth: string;
};

export type PushResult =
  | { ok: true; statusCode: number }
  /** `gone` means the subscription is dead and must be pruned, not retried. */
  | { ok: false; gone: boolean; message: string };

let configured: boolean | null = null;

function ensureVapid(): boolean {
  if (configured !== null) return configured;

  const publicKey = process.env.VAPID_PUBLIC_KEY ?? "";
  const privateKey = process.env.VAPID_PRIVATE_KEY ?? "";
  const subject = process.env.VAPID_SUBJECT ?? "";

  if (!publicKey || !privateKey || !subject) {
    configured = false;
    return false;
  }

  webpush.setVapidDetails(subject, publicKey, privateKey);
  configured = true;
  return true;
}

export const isPushConfigured = (): boolean => ensureVapid();

export async function sendPush(
  sub: PushSubscriptionRecord,
  payload: { title: string; body: string; url: string; tag?: string },
): Promise<PushResult> {
  if (!ensureVapid()) {
    return { ok: false, gone: false, message: "Web Push is not configured (VAPID keys missing)." };
  }

  try {
    const res = await webpush.sendNotification(
      { endpoint: sub.endpoint, keys: { p256dh: sub.p256dh, auth: sub.auth } },
      JSON.stringify(payload),
      { TTL: 6 * 60 * 60 }, // A stale attendance warning helps nobody; drop after 6h.
    );
    return { ok: true, statusCode: res.statusCode };
  } catch (e) {
    const status = (e as { statusCode?: number })?.statusCode;
    // 404/410: the browser dropped this subscription (uninstalled, permission
    // revoked, or push service rotated it). Retrying forever would be pointless.
    const gone = status === 404 || status === 410;
    return {
      ok: false,
      gone,
      message: gone ? "Subscription no longer valid." : `Push failed${status ? ` (HTTP ${status})` : ""}.`,
    };
  }
}
