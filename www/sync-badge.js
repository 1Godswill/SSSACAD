/* The sync indicator: a small pill that says whether this device's information has been synced.
     ✓ Device Synced   (green)   everything is up to date with the server
     ↻ Syncing…        (blue)    a sync is running right now
       Offline         (orange)  no internet / server not reachable; changes are kept on the phone and sent later
     ! Sync Error      (red)     the server answered with a problem, or the sync timed out
   It appears in the header (tap it for details + to sync again) and on the Admin > About card.
   Nothing here changes how syncing works: it only listens to Sync (sync.js). When no Sync URL has been
   entered the header badge stays hidden. */
const SyncBadge = (function () {
  "use strict";
  const LABEL = { synced: "Device Synced", syncing: "Syncing…", offline: "Offline", error: "Sync Error", off: "Sync Off" };
  const SHORT = { synced: "Synced", syncing: "Syncing", offline: "Offline", error: "Error", off: "Sync off" };
  const ICON = {
    synced: '<svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><circle cx="8" cy="8" r="8" fill="currentColor"/><path d="M4.6 8.3l2.2 2.2 4.6-4.9" fill="none" stroke="#0f2a1c" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    syncing: '<span class="sb-spin" aria-hidden="true">↻</span>',
    offline: '<span class="sb-dot" aria-hidden="true"></span>',
    error: '<span aria-hidden="true" style="font-weight:800;">!</span>',
    off: '<span class="sb-dot" aria-hidden="true"></span>',
  };

  /* Sync is a top-level `const` in sync.js, so it is NOT a property of window: test with typeof, never window.Sync. */
  function hasSync() { return typeof Sync !== "undefined" && Sync; }
  function st() { return (hasSync() && Sync.getState) ? Sync.getState() : { state: "off", text: "", lastOkAt: 0 }; }

  function whenText(ts) {
    if (!ts) return "";
    const d = new Date(ts), now = new Date();
    const time = d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
    if (d.toDateString() === now.toDateString()) return "today " + time;
    const y = new Date(now); y.setDate(now.getDate() - 1);
    if (d.toDateString() === y.toDateString()) return "yesterday " + time;
    return d.toLocaleDateString([], { day: "numeric", month: "short" }) + " " + time;
  }

  /* kind: "full" (card) or "short" (header). The element carries data-sync-badge so it updates by itself. */
  function html(kind) {
    const s = st().state;
    const label = (kind === "short" ? SHORT : LABEL)[s];
    return '<span class="sbadge no-caps sb-' + s + '" data-sync-badge="' + (kind || "full") + '" role="status" aria-live="polite">' +
      ICON[s] + '<span>' + label + '</span></span>';
  }

  function lastLine() {
    const x = st();
    if (x.state === "off") return "Sync is not set up on this device yet (Admin > Sync).";
    if (x.state === "error") return "Last sync failed" + (x.lastOkAt ? " · last success " + whenText(x.lastOkAt) : "") + ".";
    if (x.state === "offline") return "No connection" + (x.lastOkAt ? " · last synced " + whenText(x.lastOkAt) : " · not synced yet on this device") + ".";
    if (x.lastOkAt) return "Last synced " + whenText(x.lastOkAt) + ".";
    return x.state === "syncing" ? "Syncing for the first time…" : "Not synced yet on this device.";
  }

  function refresh() {
    const x = st();
    document.querySelectorAll("[data-sync-badge]").forEach((el) => {
      const kind = el.getAttribute("data-sync-badge");
      const wrap = el.parentNode;
      const tmp = document.createElement("div");
      tmp.innerHTML = html(kind);
      const fresh = tmp.firstChild;
      if (wrap) wrap.replaceChild(fresh, el);
    });
    document.querySelectorAll("[data-sync-last]").forEach((el) => { el.textContent = lastLine(); });
    const hb = document.getElementById("hdrSyncBadge");
    if (hb) {
      hb.style.display = x.state === "off" ? "none" : "";
      hb.title = (x.text || "") + (x.lastOkAt ? " (last synced " + whenText(x.lastOkAt) + ")" : "");
    }
  }

  function wire() {
    const hb = document.getElementById("hdrSyncBadge");
    if (hb) {
      hb.innerHTML = html("short");
      hb.addEventListener("click", () => {
        const x = st();
        if (typeof toast === "function") toast(x.text || LABEL[x.state]);
        if (hasSync() && Sync.isConfigured() && x.state !== "syncing") Sync.syncNow({ force: true });
      });
    }
    if (hasSync() && Sync.onState) Sync.onState(refresh);
    // the "Last synced 5 min ago" style text and the first paint
    refresh();
    setInterval(refresh, 60000);
    window.addEventListener("online", refresh);
    window.addEventListener("offline", refresh);
  }

  document.addEventListener("DOMContentLoaded", wire);
  return { html: html, lastLine: lastLine, refresh: refresh };
})();
