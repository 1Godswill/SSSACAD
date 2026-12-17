/* Phone Back button (Android app).
   MainActivity.java intercepts the device Back button and asks this page what to do by calling
   window.__appBack(). It answers:
     "handled" - the page went one step back (closed a popup, left a section, returned to the home screen, ...)
     "exit"    - nothing is left to go back to AND Back was pressed twice in a row on the home screen,
                 so the app may close.
   Order of steps, first match wins:
     1. number keypad open -> hide it
     2. reminder popup open -> dismiss it
     3. any pop-up / preview window open -> close the top one
     4. class-select screen: access-code step or Admin lock -> back to the class list
     5. Admin settings: open section -> Admin cards; Admin cards -> Exit Admin (class list)
     6. an opened section (Students, Score Entry, ...) -> the home screen
     7. home screen / class list -> "Press back again to exit"; a second press within 2 seconds exits.
   In a normal browser nothing calls this, so the browser's own Back button is untouched. */
(function () {
  "use strict";
  const EXIT_WINDOW_MS = 2000;
  let lastBackAt = 0;

  function say(m) { try { if (typeof toast === "function") toast(m); } catch (e) { /* ignore */ } }
  function click(el) { try { el.click(); return true; } catch (e) { return false; } }

  function closeTopPopup() {
    // Reminder / alert popup (full-screen, has an OK button)
    const rr = document.getElementById("registerReminder");
    if (rr) {
      const done = rr.querySelector("#rrDone");
      if (done && click(done)) return true;
      rr.remove();
      return true;
    }
    // Modal windows and previews: the last one added is the top one
    const mods = document.querySelectorAll(".modal-overlay");
    if (mods.length) {
      const top = mods[mods.length - 1];
      const btn = top.querySelector("#previewCloseBtn, #prevCloseBtn, #closeInstallModal, #classPickerDone, #pmCancel, #mdCancel") ||
        Array.from(top.querySelectorAll("button")).find((b) => /^(cancel|close|done|ok|✕|×|x)$/i.test((b.textContent || "").trim()));
      if (btn) click(btn);
      if (top.isConnected) top.remove();   // never leave Back stuck on a window that did not close itself
      return true;
    }
    return false;
  }

  function gateIsOpen() {
    const g = document.getElementById("loginGate");
    if (!g || window.getComputedStyle(g).display === "none") return false;
    try { return typeof shouldShowGate === "function" ? !!shouldShowGate() : true; } catch (e) { return true; }
  }

  // Returns true if it moved one step back inside the app.
  function stepBack() {
    // 1. number keypad
    const pad = document.getElementById("numPad");
    if (pad && pad.classList.contains("open")) {
      const hide = pad.querySelector('[data-k="hide"]');
      if (hide && click(hide)) return true;
      pad.classList.remove("open");
      return true;
    }
    // 2-3. popups and windows
    if (closeTopPopup()) return true;

    // 4. class-select screen
    if (gateIsOpen()) {
      if (typeof gateStep !== "undefined" && gateStep === "code") {
        const b = document.getElementById("gateBackBtn");
        if (b && click(b)) return true;
      }
      if (typeof gateStep !== "undefined" && gateStep === "admin" && typeof exitGateAdminLock === "function") {
        exitGateAdminLock();
        return true;
      }
      return false;   // the class list itself is the start screen
    }

    // 5. Admin settings
    const active = document.querySelector(".tab.active");
    if (active && active.id === "admintab") {
      if (typeof adminSectionBack === "function" && adminSectionBack()) return true;
      if (typeof exitAdmin === "function") { exitAdmin(); return true; }
      return false;
    }

    // 6. an opened section -> home screen
    if (typeof tabsHome !== "undefined" && !tabsHome && typeof closeTabCard === "function") {
      closeTabCard();
      return true;
    }
    return false;   // 7. already at the home screen
  }

  window.__appBack = function () {
    try {
      if (stepBack()) { lastBackAt = 0; return "handled"; }
    } catch (e) { /* fall through to the exit rule so Back can never get stuck */ }
    const now = Date.now();
    if (lastBackAt && now - lastBackAt <= EXIT_WINDOW_MS) { lastBackAt = 0; return "exit"; }
    lastBackAt = now;
    say("Press back again to exit");
    return "handled";
  };
})();
