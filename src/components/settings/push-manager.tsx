"use client";

import { useEffect, useState, useTransition } from "react";
import { Bell, BellOff, Check, AlertCircle, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { savePushSubscription, removePushSubscription, sendTestPush } from "@/app/settings/notifications/actions";

/**
 * Push permission + subscription control.
 *
 * The state machine here is the browser's, not ours: permission can be granted,
 * denied, or default, and once DENIED a site cannot re-prompt — the student has
 * to change it in browser settings. Pretending a button can fix that would be a
 * lie, so the denied state says exactly what to do instead.
 */

type State = "loading" | "unsupported" | "denied" | "subscribed" | "unsubscribed";

/**
 * VAPID keys travel as base64url; PushManager wants raw bytes.
 *
 * Backed by an explicit ArrayBuffer: `Uint8Array.from` yields
 * Uint8Array<ArrayBufferLike>, which could be a SharedArrayBuffer, and
 * applicationServerKey requires a plain ArrayBuffer view.
 */
function urlBase64ToUint8Array(base64: string): Uint8Array<ArrayBuffer> {
  const padding = "=".repeat((4 - (base64.length % 4)) % 4);
  const normalized = (base64 + padding).replace(/-/g, "+").replace(/_/g, "/");
  const raw = window.atob(normalized);
  const bytes = new Uint8Array(new ArrayBuffer(raw.length));
  for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
  return bytes;
}

export function PushManager({ publicKey }: { publicKey: string }) {
  const [state, setState] = useState<State>("loading");
  const [busy, startTransition] = useTransition();
  const [working, setWorking] = useState(false);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      // iOS only exposes push for installed PWAs, and some desktop browsers not
      // at all. Detect rather than assume.
      if (typeof window === "undefined" || !("serviceWorker" in navigator) || !("PushManager" in window)) {
        if (!cancelled) setState("unsupported");
        return;
      }
      if (Notification.permission === "denied") {
        if (!cancelled) setState("denied");
        return;
      }
      try {
        const reg = await navigator.serviceWorker.register("/sw.js");
        const existing = await reg.pushManager.getSubscription();
        if (!cancelled) setState(existing ? "subscribed" : "unsubscribed");
      } catch {
        if (!cancelled) setState("unsupported");
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  async function subscribe() {
    setWorking(true);
    try {
      const permission = await Notification.requestPermission();
      if (permission !== "granted") {
        setState(permission === "denied" ? "denied" : "unsubscribed");
        toast.error("Notifications were not allowed.");
        return;
      }

      const reg = await navigator.serviceWorker.ready;
      const sub = await reg.pushManager.subscribe({
        // Required by Chrome: every push must be visible to the user. We only
        // ever send visible notifications anyway.
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(publicKey),
      });

      const json = sub.toJSON() as { endpoint?: string; keys?: { p256dh?: string; auth?: string } };
      const res = await savePushSubscription({
        endpoint: json.endpoint ?? "",
        p256dh: json.keys?.p256dh ?? "",
        auth: json.keys?.auth ?? "",
        userAgent: navigator.userAgent.slice(0, 300),
      });

      if (!res.success) {
        // Don't leave a live browser subscription pointing at a server that
        // has no record of it — that would push into a void.
        await sub.unsubscribe();
        toast.error(res.error ?? "Could not save the subscription.");
        return;
      }

      setState("subscribed");
      toast.success("This device will now get attendance reminders.");
    } catch {
      toast.error("Could not enable notifications on this device.");
    } finally {
      setWorking(false);
    }
  }

  async function unsubscribe() {
    setWorking(true);
    try {
      const reg = await navigator.serviceWorker.ready;
      const sub = await reg.pushManager.getSubscription();
      if (sub) {
        await removePushSubscription(sub.endpoint);
        await sub.unsubscribe();
      }
      setState("unsubscribed");
      toast.success("This device will no longer get reminders.");
    } catch {
      toast.error("Could not turn notifications off.");
    } finally {
      setWorking(false);
    }
  }

  if (state === "loading") {
    return (
      <p className="flex items-center gap-2 text-sm text-muted-foreground">
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        Checking this device…
      </p>
    );
  }

  if (state === "unsupported") {
    return (
      <p className="flex items-start gap-2 text-sm text-muted-foreground">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" aria-hidden="true" />
        <span>
          This browser can&rsquo;t do push notifications. On iPhone, add GIAx to your Home Screen first — iOS only
          allows push for installed apps.
        </span>
      </p>
    );
  }

  if (state === "denied") {
    return (
      <p className="flex items-start gap-2 text-sm text-muted-foreground">
        <BellOff className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" aria-hidden="true" />
        <span>
          Notifications are blocked for this site. A page can&rsquo;t undo that — re-allow it in your browser&rsquo;s
          site settings (the icon next to the address bar), then reload.
        </span>
      </p>
    );
  }

  if (state === "subscribed") {
    return (
      <div className="space-y-3">
        <p className="flex items-center gap-2 text-sm text-emerald-500">
          <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
          This device is subscribed.
        </p>
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={busy || working}
            onClick={() =>
              startTransition(async () => {
                const r = await sendTestPush();
                if (r.success) toast.success("Sent — check your notifications.");
                else toast.error(r.error ?? "Could not send.");
              })
            }
          >
            <Send className="mr-1.5 h-3.5 w-3.5" />
            Send a test notification
          </Button>
          <Button type="button" variant="ghost" size="sm" disabled={working} onClick={unsubscribe}>
            Turn off on this device
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <p className="text-sm text-muted-foreground">
        Get attendance warnings on this device even when GIAx is closed. Free, and no phone number needed.
      </p>
      <Button type="button" size="sm" disabled={working} onClick={subscribe}>
        {working ? <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" /> : <Bell className="mr-1.5 h-3.5 w-3.5" />}
        Enable notifications on this device
      </Button>
    </div>
  );
}
