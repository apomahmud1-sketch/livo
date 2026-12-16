// Service worker for Livo host verification push notifications.
//
// Installed by the waiting page (/v/<token>) so the panel can push a
// reminder to the host when the camera prompt is missed. The push
// payload carries title/body/url/token; tapping the notification
// opens (or focuses) the verification page with ?push=1, which
// re-triggers the camera permission request. No recording starts
// from a push alone — the host must still tap Allow in the browser's
// own permission dialog, and the page only re-triggers while the
// link is still pending.
//
// Served as /sw.js (scope "/") from the panel's public dir.

self.addEventListener("push", function (event) {
  var data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch (e) {}
  var title = typeof data.title === "string" && data.title ? data.title : "Verification starting";
  var body = typeof data.body === "string" && data.body ? data.body : "Tap to open your verification page.";
  var url = typeof data.url === "string" && data.url ? data.url : "/v/";
  event.waitUntil(
    Promise.all([
      self.registration.showNotification(title, {
        body: body,
        data: { url: url },
        tag: "livo-verify",
      }),
      // Let an already-open verification page know a push arrived
      // (it records receipt in a window flag; it never starts the
      // camera on push receipt — only a tap does that).
      self.clients
        .matchAll({ type: "window", includeUncontrolled: true })
        .then(function (clients) {
          clients.forEach(function (c) {
            try {
              c.postMessage({ type: "livo-verify-push-received" });
            } catch (e) {}
          });
        })
        .catch(function () {}),
    ]),
  );
});

self.addEventListener("notificationclick", function (event) {
  event.notification.close();
  var url = (event.notification.data && event.notification.data.url) || "/v/";
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (clients) {
      for (var i = 0; i < clients.length; i++) {
        var c = clients[i];
        if (typeof c.url === "string" && c.url.indexOf("/v/") !== -1) {
          if ("focus" in c) {
            try {
              c.focus();
            } catch (e) {}
          }
          try {
            c.postMessage({ type: "livo-verify-push-tap" });
          } catch (e) {}
          return c;
        }
      }
      if (self.clients.openWindow) return self.clients.openWindow(url);
      return null;
    }),
  );
});
