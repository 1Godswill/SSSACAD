/* On-screen number keypad for Score Entry and the attendance Register.
   Tapping a Test 1 / Test 2 / Exam box (or a Register week box) opens this keypad instead of the phone's keyboard:
   digits 0-9, delete, a DOWN arrow (same column, next pupil), a RIGHT arrow (next column; after Exam it
   carries on to the next pupil's Test 1) and a Hide key. Scores are saved through the boxes' normal
   "change" handling, so the limits (40 / 40 / 60 and the practical-subject rules) are unchanged. */
(function () {
  "use strict";
  let pad = null, cur = null, fresh = false, dirty = false;

  const ICON = {
    back: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 5H9l-6 7 6 7h12z"/><path d="M13 9.5l5 5M18 9.5l-5 5"/></svg>',
    down: '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v16M5 13l7 7 7-7"/></svg>',
    right: '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16M13 5l7 7-7 7"/></svg>',
    hide: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 9l7 7 7-7"/></svg>',
  };

  function build() {
    pad = document.createElement("div");
    pad.id = "numPad";
    pad.className = "no-print";
    pad.setAttribute("role", "group");
    pad.setAttribute("aria-label", "Number keypad");
    const k = (cls, key, label, aria) => `<button type="button" class="np-key ${cls}" data-k="${key}" aria-label="${aria || label}">${label}</button>`;
    pad.innerHTML =
      k("", "1", "1") + k("", "2", "2") + k("", "3", "3") + k("np-act", "bs", ICON.back, "Delete") +
      k("", "4", "4") + k("", "5", "5") + k("", "6", "6") + k("np-nav", "down", ICON.down, "Next pupil, same column") +
      k("", "7", "7") + k("", "8", "8") + k("", "9", "9") + k("np-nav", "right", ICON.right, "Next box to the right") +
      k("np-zero", "0", "0") + k("np-hide", "hide", ICON.hide + "<span>Hide</span>", "Hide keypad");
    pad.addEventListener("mousedown", (e) => e.preventDefault());      // keep the box focused while keys are tapped
    pad.addEventListener("click", (e) => {
      const b = e.target.closest("[data-k]");
      if (!b || !cur) return;
      press(b.dataset.k);
    });
    document.body.appendChild(pad);
  }

  // Score Entry boxes (.se-input) and Register week boxes (.wk-input)
  function isBox(el) { return el && el.classList && (el.classList.contains("se-input") || el.classList.contains("wk-input")) && !el.disabled; }
  function keyOf(b) { return b.dataset.field || b.dataset.week; }
  function maxLen(b) { return b.classList.contains("wk-input") ? 2 : 3; }

  function open(box) {
    if (!pad) build();
    cur = box; fresh = true; dirty = false;
    pad.classList.add("open");
    document.body.style.paddingBottom = pad.offsetHeight + "px";
    try { box.select(); } catch (e) {}
    // bring the box into view above the keypad
    setTimeout(() => { try { box.scrollIntoView({ block: "center", inline: "nearest", behavior: "smooth" }); } catch (e) {} }, 60);
    mark();
  }

  function mark() {
    document.querySelectorAll(".np-cur").forEach((b) => b.classList.remove("np-cur"));
    if (cur && cur.isConnected) cur.classList.add("np-cur");
  }

  function commit() {
    if (cur && dirty && cur.isConnected) cur.dispatchEvent(new Event("change", { bubbles: true }));
    dirty = false;
  }

  function hide() {
    commit();
    if (cur) cur.classList.remove("np-cur");
    cur = null;
    if (pad) pad.classList.remove("open");
    document.body.style.paddingBottom = "";
    if (document.activeElement && isBox(document.activeElement)) document.activeElement.blur();
  }

  function rowsOf(box) { return Array.from(box.closest("tbody").querySelectorAll("tr[data-row], tr[data-reg-row]")); }
  function boxesOf(tr) { return Array.from(tr.querySelectorAll(".se-input, .wk-input")).filter((b) => !b.disabled); }
  function boxIn(tr, key) { return boxesOf(tr).find((b) => keyOf(b) === key) || null; }

  function goTo(box) {
    if (!box) return false;
    commit();
    cur = box; fresh = true; dirty = false;
    box.focus({ preventScroll: true });
    try { box.select(); } catch (e) {}
    try { box.scrollIntoView({ block: "center", inline: "nearest", behavior: "smooth" }); } catch (e) {}
    mark();
    return true;
  }

  function nudge() { pad.classList.remove("np-shake"); void pad.offsetWidth; pad.classList.add("np-shake"); }

  function press(key) {
    if (!cur.isConnected) { hide(); return; }
    if (/^\d$/.test(key)) {
      let v = fresh ? "" : cur.value;
      v = (v + key).slice(0, maxLen(cur));
      cur.value = v; fresh = false; dirty = true;
      cur.dispatchEvent(new Event("input", { bubbles: true }));
    } else if (key === "bs") {
      cur.value = fresh ? "" : cur.value.slice(0, -1); fresh = false; dirty = true;
      cur.dispatchEvent(new Event("input", { bubbles: true }));
    } else if (key === "down") {
      const rows = rowsOf(cur), i = rows.indexOf(cur.closest("tr")), f = keyOf(cur);
      for (let j = i + 1; j < rows.length; j++) { const b = boxIn(rows[j], f); if (b) { goTo(b); return; } }
      commit(); nudge();                                      // already the last pupil
    } else if (key === "right") {
      const rows = rowsOf(cur), i = rows.indexOf(cur.closest("tr"));
      const here = boxesOf(rows[i]), at = here.indexOf(cur);
      if (at >= 0 && here[at + 1]) { goTo(here[at + 1]); return; }
      for (let j = i + 1; j < rows.length; j++) {            // end of the row: first box of the next pupil
        const nb = boxesOf(rows[j]); if (nb.length) { goTo(nb[0]); return; }
      }
      commit(); nudge();                                      // very last box
    } else if (key === "hide") {
      hide();
    }
  }

  document.addEventListener("focusin", (e) => { if (isBox(e.target) && e.target !== cur) open(e.target); else if (isBox(e.target) && !pad.classList.contains("open")) open(e.target); });
  document.addEventListener("focusout", (e) => {
    if (!isBox(e.target)) return;
    commit();
    setTimeout(() => { const a = document.activeElement; if (!isBox(a) && pad) hide(); }, 80);
  });
  // a redraw (tab change, sync) can remove the box the pad was typing into: close the pad then
  setInterval(() => { if (pad && pad.classList.contains("open") && (!cur || !cur.isConnected)) hide(); }, 400);
})();
