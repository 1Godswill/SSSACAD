/* "A new version is available" for the installed Android app.
   The app asks one small file (latest.json, published by the GitHub build — see UPDATES-SETUP.md):
       { "version": "3.22.0", "apk": "https://github.com/…/ststephens-school.apk", "notes": "what's new" }
   If that version is higher than this app's APP_VERSION it shows a green bar with a Download button and
   posts one Android notification (once per new version). Tapping Download opens the APK in the phone's
   browser; the phone installs it OVER the old app (same signing key) and all data is kept.
   It checks when the app opens, when it comes back to the front, and every 20 minutes while the app is open. Offline = silently skipped. */
(function () {
  "use strict";
  const SEEN_KEY = "updateNotifiedFor";
  const EVERY_MS = 20 * 60 * 1000;
  const MIN_GAP_MS = 5 * 60 * 1000;       // never ask more often than this unless the person taps "Check"
  let lastAsk = 0, snoozedFor = "";

  function parts(v) { return String(v || "0").split(".").map((n) => parseInt(n, 10) || 0); }
  function isNewer(a, b) {                 // is version a higher than b?
    const x = parts(a), y = parts(b);
    for (let i = 0; i < Math.max(x.length, y.length); i++) {
      const d = (x[i] || 0) - (y[i] || 0);
      if (d) return d > 0;
    }
    return false;
  }
  // Only ever offer a plain https link to a GitHub download.
  function safeApk(u) { return typeof u === "string" && /^https:\/\/github\.com\/[^\s]+\.apk$/i.test(u); }
  function isNative() { const C = window.Capacitor; return !!(C && typeof C.isNativePlatform === "function" && C.isNativePlatform()); }
  function lsGet(k) { try { return localStorage.getItem(k) || ""; } catch (e) { return ""; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } }
  function esc(t) { return String(t == null ? "" : t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }

  function openDownload(url) {
    const C = window.Capacitor;
    let P = null;
    try { P = isNative() ? ((C.Plugins && C.Plugins.Alerts) || (C.registerPlugin ? C.registerPlugin("Alerts") : null)) : null; } catch (e) { P = null; }
    if (P && P.openUrl) P.openUrl({ url: url }).catch(() => { window.location.href = url; });
    else window.open(url, "_blank");
  }

  function notifyOnce(info) {
    if (lsGet(SEEN_KEY) === info.version) return;
    lsSet(SEEN_KEY, info.version);
    try {
      const C = window.Capacitor;
      const LN = isNative() && C && ((C.Plugins && C.Plugins.LocalNotifications) || (C.registerPlugin ? C.registerPlugin("LocalNotifications") : null));
      if (!LN) return;
      const chan = LN.createChannel ? LN.createChannel({ id: "app-update", name: "App updates", importance: 4, vibration: true, visibility: 1 }).catch(() => {}) : Promise.resolve();
      Promise.resolve(chan).then(() => LN.requestPermissions()).then(() => LN.schedule({
        notifications: [{ id: 9300, title: "St. Stephen's — update available",
          body: "Version " + info.version + " is ready. Open the app to download it.",
          schedule: { at: new Date(Date.now() + 1500), allowWhileIdle: true }, channelId: "app-update" }]
      })).catch(() => {});
    } catch (e) { /* ignore */ }
  }

  function showBar(info) {
    if (snoozedFor === info.version || document.getElementById("appUpdateBar")) return;
    const bar = document.createElement("div");
    bar.id = "appUpdateBar";
    bar.className = "no-print";
    bar.style.cssText = "position:fixed;left:12px;right:12px;bottom:12px;z-index:99998;background:#1e6b3c;color:#fff;padding:12px 14px;" +
      "border-radius:12px;box-shadow:0 4px 16px rgba(0,0,0,.3);font-size:13px;";
    bar.innerHTML = '<div style="font-weight:700;">🔔 New version ' + esc(info.version) + ' is available</div>' +
      (info.notes ? '<div style="font-size:11.5px;opacity:.92;margin-top:4px;max-height:90px;overflow:auto;white-space:pre-line;">' + esc(info.notes) + '</div>' : "") +
      '<div style="margin-top:10px;display:flex;gap:8px;">' +
      '<button id="appUpdateGo" style="flex:1;background:#fff;color:#1e6b3c;border:0;border-radius:8px;padding:9px 12px;font-weight:700;">⬇ Download update</button>' +
      '<button id="appUpdateLater" style="background:transparent;color:#fff;border:1px solid rgba(255,255,255,.6);border-radius:8px;padding:9px 12px;">Later</button></div>' +
      '<div style="font-size:10.5px;opacity:.85;margin-top:8px;">Tip: make a backup first (Admin). After the download, tap the file to install it over this app. Your data stays.</div>';
    document.body.appendChild(bar);
    document.getElementById("appUpdateGo").addEventListener("click", () => openDownload(info.apk));
    document.getElementById("appUpdateLater").addEventListener("click", () => { snoozedFor = info.version; bar.remove(); });
  }

  /* force = true when the person taps "Check for updates": ignores the 10-minute gap and the "Later" snooze,
     and always answers with a message for the Admin card. */
  function check(force) {
    // Browser / installed-web-app: the service worker is the updater. Ask it to look now; if a newer
    // version exists the blue "update available" banner appears by itself.
    if (!isNative()) {
      const reg = window.__swReg;
      if (!reg) return Promise.resolve({ ok: false, message: "Update checking is not available in this browser." });
      if (!navigator.onLine) return Promise.resolve({ ok: false, message: "Could not check right now (are you online?)." });
      return reg.update().then(() => ({ ok: true, message: "Checked (this is version " + APP_VERSION + "). If a newer version exists, an update bar appears in a few seconds." }))
        .catch(() => ({ ok: false, message: "Could not check right now (are you online?)." }));
    }
    const url = (typeof UPDATE_INFO_URL !== "undefined" && UPDATE_INFO_URL) || "";
    if (!url) return Promise.resolve({ ok: false, message: "This app was built without an update address, so it cannot look for updates. In GitHub, add the UPDATES_TOKEN secret (see UPDATES-SETUP.md), upload the zip again and install that new APK once by hand." });
    if (!force && Date.now() - lastAsk < MIN_GAP_MS) return Promise.resolve({ ok: true, message: "" });
    lastAsk = Date.now();
    if (force) snoozedFor = "";
    const ctl = (typeof AbortController !== "undefined") ? new AbortController() : null;
    const timer = setTimeout(() => { if (ctl) ctl.abort(); }, 12000);
    return fetch(url + (url.indexOf("?") === -1 ? "?" : "&") + "t=" + Date.now(), { cache: "no-store", signal: ctl ? ctl.signal : undefined })
      .then((r) => { if (!r.ok) throw new Error("http " + r.status); return r.json(); })
      .then((info) => {
        clearTimeout(timer);
        if (!info || !info.version || !isNewer(info.version, APP_VERSION)) {
          return { ok: true, newer: false, message: "You have the latest version (" + APP_VERSION + ")." };
        }
        if (!safeApk(info.apk)) return { ok: false, message: "A new version exists, but its download link is not valid." };
        showBar(info);
        notifyOnce(info);
        return { ok: true, newer: true, message: "Version " + info.version + " is available — see the green bar." };
      })
      .catch(() => { clearTimeout(timer); return { ok: false, message: "Could not check right now (are you online?)." }; });
  }

  window.UpdateCheck = { check: check, isNewer: isNewer };

  document.addEventListener("DOMContentLoaded", () => {
    if (!isNative()) return;     // the browser / installed-web-app version already updates itself (service worker)
    setTimeout(() => check(false), 5000);
    setInterval(() => check(false), EVERY_MS);
    document.addEventListener("visibilitychange", () => { if (!document.hidden) check(false); });
  });
})();
