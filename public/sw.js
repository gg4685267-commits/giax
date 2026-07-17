/**
 * GIAx service worker — push delivery only.
 *
 * Deliberately does NOT cache anything. A service worker that caches an app
 * shell has to be reasoned about on every deploy, and the only job here is to
 * receive pushes while GIAx is closed. Keeping it to that keeps it safe.
 *
 * Served from /public, so it is same-origin at /sw.js and covered by the CSP's
 * `worker-src 'self'`.
 */

self.addEventListener("install", () => {
  // Take over immediately rather than waiting for every old tab to close.
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("push", (event) => {
  if (!event.data) return;

  let payload;
  try {
    payload = event.data.json();
  } catch {
    // A push that isn't our JSON is not ours to render.
    return;
  }

  const { title, body, url, tag } = payload || {};
  if (!title) return;

  event.waitUntil(
    self.registration.showNotification(title, {
      body: body || "",
      icon: "/icon-192.png",
      badge: "/icon-192.png",
      // Same tag replaces an earlier unread warning instead of stacking a
      // second one — two "your attendance is low" cards is noise, not urgency.
      tag: tag || "giax",
      renotify: false,
      data: { url: url || "/academic/attendance" },
    }),
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const target = (event.notification.data && event.notification.data.url) || "/academic/attendance";

  event.waitUntil(
    (async () => {
      const all = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
      // Reuse an open GIAx tab if there is one; opening a duplicate is rude.
      for (const client of all) {
        if (client.url.includes(self.location.origin)) {
          await client.focus();
          if ("navigate" in client) await client.navigate(target);
          return;
        }
      }
      await self.clients.openWindow(target);
    })(),
  );
});
