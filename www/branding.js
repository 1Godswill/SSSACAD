/* School branding: the logo, school name and school levels shown in the header (and on the class-select screen).
   Edited in Admin > School Branding. The values live in app.js (loadBranding / saveBranding) and sync like every
   other setting, so a change made on one device reaches the others. Nothing here touches pupil data. */
const Branding = (function () {
  "use strict";
  const MAX_LEVELS = 4;

  function apply() {
    const b = loadBranding();
    const logo = document.getElementById("hdrLogo");
    if (logo) { const src = b.logo || "icons/logo.png"; if (logo.getAttribute("src") !== src) logo.setAttribute("src", src); }
    const name = document.getElementById("hdrName");
    if (name && name.textContent !== b.name) name.textContent = b.name;
    const ul = document.getElementById("hdrLevels");
    if (ul) {
      const sig = b.levels.join("|");
      if (ul.dataset.sig !== sig) {
        ul.dataset.sig = sig;
        ul.innerHTML = "";
        b.levels.forEach((t) => { const li = document.createElement("li"); li.textContent = t; ul.appendChild(li); });
      }
      ul.style.display = b.levels.length ? "" : "none";
    }
    fitName();
    document.title = b.name;
    document.querySelectorAll(".gate-logo").forEach((i) => { if (i.getAttribute("src") !== (b.logo || "icons/logo.png")) i.setAttribute("src", b.logo || "icons/logo.png"); });
    if (typeof layoutFixedStack === "function") layoutFixedStack();
  }

  /* Keeps the school name on one line by shrinking the letters to fit (never below 11px);
     a very long name falls back to two lines instead. */
  function fitName() {
    const h = document.getElementById("hdrName");
    if (!h || !h.clientWidth) return;
    h.classList.remove("wrap");
    let size = 19;
    h.style.fontSize = size + "px";
    while (h.scrollWidth > h.clientWidth && size > 11) { size -= 0.5; h.style.fontSize = size + "px"; }
    if (h.scrollWidth > h.clientWidth) { h.classList.add("wrap"); h.style.fontSize = "15px"; }
  }
  window.addEventListener("resize", fitName);

  function cardHtml() {
    const b = loadBranding();
    const lv = [0, 1, 2, 3].map((i) => b.levels[i] || "");
    return `
    <div class="card" id="brandingCard">
      <h2>School Branding</h2>
      <p style="font-size:11.5px;color:var(--muted);">Change the logo, the school name and the school levels shown at the top of the app. Use this to set the app up for any school. Changes reach your other devices when they sync.</p>
      <label>School logo</label>
      <div class="row" style="align-items:center;gap:12px;margin-bottom:8px;">
        <img id="brandLogoPreview" src="${esc(b.logo || "icons/logo.png")}" alt="" style="width:64px;height:64px;object-fit:contain;border:1px solid var(--border);border-radius:12px;background:#fff;padding:3px;flex:0 0 auto;">
        <div style="flex:1;">
          <input type="file" id="brandLogoFile" accept="image/png,image/jpeg,image/webp" style="display:none;">
          <button class="btn secondary" id="brandLogoBtn" type="button">Upload logo</button>
          <button class="btn secondary" id="brandLogoReset" type="button">Use default logo</button>
        </div>
      </div>
      <label>School name</label>
      <input id="brandName" type="text" maxlength="80" value="${esc(b.name)}" placeholder="e.g. ST. MARY'S SCHOOL LAGOS" style="font-weight:800;">
      <label>School levels (shown as bullets under the name; leave a box empty to skip it)</label>
      <div class="row" style="gap:6px;flex-wrap:wrap;">
        ${lv.map((v, i) => `<input class="brand-level no-caps" type="text" maxlength="24" value="${esc(v)}" placeholder="Level ${i + 1}" style="flex:1 1 45%;">`).join("")}
      </div>
      <div class="row" style="margin-top:8px;">
        <button class="btn" id="brandSaveBtn" type="button">Save</button>
        <button class="btn secondary" id="brandDefaultsBtn" type="button">Restore St. Stephen's</button>
      </div>
      <div id="brandStatus" style="font-size:11.5px;margin-top:6px;color:var(--muted);"></div>
    </div>`;
  }

  /* Shrinks the chosen picture to at most 320px (keeps transparency) so it stays small enough to sync. */
  function shrink(file) {
    return new Promise((resolve, reject) => {
      if (!/^image\/(png|jpeg|webp)$/.test(file.type)) { reject(new Error("Please choose a PNG, JPG or WebP picture")); return; }
      const rd = new FileReader();
      rd.onerror = () => reject(new Error("Could not read that file"));
      rd.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error("That picture could not be opened"));
        img.onload = () => {
          for (const max of [320, 256, 192, 128]) {
            const k = Math.min(1, max / Math.max(img.width, img.height));
            const c = document.createElement("canvas");
            c.width = Math.max(1, Math.round(img.width * k)); c.height = Math.max(1, Math.round(img.height * k));
            c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
            const url = c.toDataURL("image/png");
            if (url.length < 300000) { resolve(url); return; }
          }
          reject(new Error("That picture is too detailed — try a simpler logo"));
        };
        img.src = rd.result;
      };
      rd.readAsDataURL(file);
    });
  }

  function wire(root) {
    const $ = (id) => (root || document).querySelector("#" + id);
    if (!$("brandingCard")) return;
    let logo = loadBranding().logo;
    const status = (t, bad) => { const s = $("brandStatus"); if (s) { s.textContent = t; s.style.color = bad ? "var(--danger)" : "var(--success)"; } };
    const preview = () => { $("brandLogoPreview").src = logo || "icons/logo.png"; };
    $("brandLogoBtn").addEventListener("click", () => $("brandLogoFile").click());
    $("brandLogoFile").addEventListener("change", (e) => {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      shrink(f).then((url) => { logo = url; preview(); status("Logo chosen — tap Save to use it."); })
        .catch((err) => status(err.message, true));
      e.target.value = "";
    });
    $("brandLogoReset").addEventListener("click", () => { logo = ""; preview(); status("Default logo selected — tap Save."); });
    $("brandSaveBtn").addEventListener("click", () => {
      const levels = Array.from((root || document).querySelectorAll(".brand-level")).map((i) => i.value.trim()).filter(Boolean).slice(0, MAX_LEVELS);
      const name = $("brandName").value.trim();
      if (!name) { status("Type the school name first.", true); return; }
      try { saveBranding({ name: name, levels: levels, logo: logo }); }
      catch (e) { status("Could not save — the phone's memory may be full.", true); return; }
      $("brandName").value = loadBranding().name;
      apply();
      status("Saved. The header now shows your school.");
      if (typeof Sync !== "undefined" && Sync.isConfigured && Sync.isConfigured()) Sync.syncNow();
    });
    $("brandDefaultsBtn").addEventListener("click", () => {
      saveBranding(DEFAULT_BRANDING);
      apply();
      if (typeof renderAdminTab === "function") renderAdminTab();
    });
  }

  // after a sync pulls new data the app redraws itself; keep the header in step with it
  document.addEventListener("DOMContentLoaded", () => {
    apply();
    if (typeof window.renderAll === "function" && !window.renderAll._branded) {
      const orig = window.renderAll;
      window.renderAll = function () { const r = orig.apply(this, arguments); apply(); return r; };
      window.renderAll._branded = true;
    }
  });
  return { apply: apply, cardHtml: cardHtml, wire: wire };
})();
