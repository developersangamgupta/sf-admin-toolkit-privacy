/**
 * Developer & SLDS Studio Panels
 * Integrates cleanly alongside popup.js without modifying existing admin flows.
 */
document.addEventListener("DOMContentLoaded", () => {
  /* ───────── INSTANT HOVER TOOLTIPS ───────── */
  const popupTip = document.createElement("div");
  popupTip.className = "popup-hover-tip";
  document.body.appendChild(popupTip);
  let popupTipTimer = null;

  document.addEventListener("mouseover", (e) => {
    const target = e.target?.closest?.("[data-tip]");
    if (!target) return;
    clearTimeout(popupTipTimer);
    popupTipTimer = setTimeout(() => {
      popupTip.textContent = target.dataset.tip;
      popupTip.classList.add("show");
      const r = target.getBoundingClientRect();
      const w = popupTip.offsetWidth || 200;
      const h = popupTip.offsetHeight || 36;
      const left = Math.min(window.innerWidth - w - 8, Math.max(6, r.left));
      const top = r.bottom + h + 8 < window.innerHeight ? r.bottom + 5 : Math.max(6, r.top - h - 5);
      popupTip.style.left = `${left}px`;
      popupTip.style.top = `${top}px`;
    }, 150);
  });
  document.addEventListener("mouseout", (e) => {
    if (e.target?.closest?.("[data-tip]")) {
      clearTimeout(popupTipTimer);
      popupTip.classList.remove("show");
    }
  });
  document.addEventListener("mousedown", () => {
    clearTimeout(popupTipTimer);
    popupTip.classList.remove("show");
  });

  /* ───────── TOAST & THEME SYNC ───────── */
  const popupToast = document.createElement("div");
  popupToast.className = "popup-toast";
  document.body.appendChild(popupToast);
  let popupToastTimer = null;
  function showPopupToast(msg) {
    popupToast.textContent = msg;
    popupToast.classList.add("show");
    clearTimeout(popupToastTimer);
    popupToastTimer = setTimeout(() => popupToast.classList.remove("show"), 1600);
  }

  function applyPopupTheme(isDark) {
    document.body.classList.toggle("dark-theme", Boolean(isDark));
    const btn = document.getElementById("toggleThemeBtn");
    if (btn) btn.textContent = isDark ? "☀" : "☾";
  }

  chrome.storage.local.get(["sfToolkitDarkMode"], (st) => applyPopupTheme(Boolean(st.sfToolkitDarkMode)));
  document.getElementById("toggleThemeBtn")?.addEventListener("click", () => {
    const next = !document.body.classList.contains("dark-theme");
    chrome.storage.local.set({ sfToolkitDarkMode: next }, () => applyPopupTheme(next));
  });

  /* ───────── AUTO-UPDATE BANNER & WHAT'S NEW ───────── */
  chrome.storage.local.get(["sfToolkitPendingUpdate", "sfToolkitJustUpdated"], (st) => {
    const updBtn = document.getElementById("popupUpdateBtn");
    if (st.sfToolkitPendingUpdate && updBtn) {
      updBtn.style.display = "inline-flex";
      updBtn.textContent = `Update v${st.sfToolkitPendingUpdate.version}`;
      updBtn.addEventListener("click", () => {
        chrome.runtime.sendMessage({ type: "DEV_APPLY_UPDATE" });
      });
    }
    if (st.sfToolkitJustUpdated) {
      showPopupToast(`Updated to v${st.sfToolkitJustUpdated.version}!`);
      chrome.storage.local.remove(["sfToolkitJustUpdated"]);
    }
  });

  /* ───────── SHARED HELPERS ───────── */
  const esc = (s) =>
    String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  function deriveMainDomain(rawOrigin) {
    if (!rawOrigin) return rawOrigin;
    try {
      const url = new URL(rawOrigin);
      let host = url.hostname;
      if (host.includes(".lightning.force.com")) {
        host = host.replace(".lightning.force.com", ".my.salesforce.com");
      } else if (host.includes(".salesforce-setup.com")) {
        host = host.replace(".salesforce-setup.com", ".salesforce.com");
      }
      host = host.replace(".my.my.", ".my.");
      return `${url.protocol}//${host}`;
    } catch {
      return rawOrigin;
    }
  }

  function deriveSetupOrigin(rawOrigin) {
    if (!rawOrigin) return rawOrigin;
    if (rawOrigin.includes("salesforce-setup.com")) return rawOrigin;
    if (rawOrigin.includes(".sandbox.lightning.force.com")) {
      return rawOrigin.replace(/\.sandbox\.lightning\.force\.com$/, ".sandbox.my.salesforce-setup.com");
    }
    if (rawOrigin.includes(".lightning.force.com")) {
      return rawOrigin.replace(/\.lightning\.force\.com$/, ".my.salesforce-setup.com");
    }
    if (rawOrigin.includes(".my.salesforce.com")) {
      return rawOrigin.replace(/\.my\.salesforce\.com$/, ".my.salesforce-setup.com");
    }
    return rawOrigin.replace("salesforce.com", "salesforce-setup.com");
  }

  function getActiveSfContext() {
    return new Promise((resolve, reject) => {
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (!tabs || !tabs.length || !tabs[0].url) {
          reject(new Error("No active browser tab found."));
          return;
        }
        const tab = tabs[0];
        let parsed;
        try {
          parsed = new URL(tab.url);
        } catch {
          reject(new Error("Active tab does not have a valid URL."));
          return;
        }
        if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
          reject(new Error("Open a Salesforce org tab first."));
          return;
        }
        const rawOrigin = parsed.origin;
        const origin = deriveMainDomain(rawOrigin);
        const setupOrigin = deriveSetupOrigin(rawOrigin);

        const tryCookies = [origin, rawOrigin.replace("salesforce-setup.com", "salesforce.com"), setupOrigin, rawOrigin];
        const lookupNext = (idx) => {
          if (idx >= tryCookies.length) {
            chrome.cookies.getAll({ name: "sid" }, (cookies) => {
              const found = (cookies || []).find(
                (c) =>
                  c.domain.endsWith(".my.salesforce.com") ||
                  c.domain.endsWith(".sandbox.my.salesforce.com") ||
                  c.domain.endsWith(".salesforce.com") ||
                  c.domain.endsWith(".lightning.force.com")
              );
              if (found?.value) {
                resolve({ tab, tabUrl: parsed, origin, setupOrigin, sid: found.value });
              } else {
                reject(new Error("No active Salesforce Session ID found. Log in to a Salesforce org tab."));
              }
            });
            return;
          }
          chrome.cookies.get({ url: tryCookies[idx], name: "sid" }, (cookie) => {
            if (chrome.runtime.lastError) {
              lookupNext(idx + 1);
              return;
            }
            if (cookie?.value) {
              resolve({ tab, tabUrl: parsed, origin, setupOrigin, sid: cookie.value });
            } else {
              lookupNext(idx + 1);
            }
          });
        };
        lookupNext(0);
      });
    });
  }

  function sendBg(type, payload = {}) {
    return new Promise((resolve, reject) => {
      chrome.runtime.sendMessage({ type, ...payload }, (res) => {
        if (chrome.runtime.lastError) {
          reject(new Error(chrome.runtime.lastError.message));
          return;
        }
        if (!res || !res.ok) {
          reject(new Error(res?.error || "Request failed"));
          return;
        }
        resolve(res);
      });
    });
  }

  function setStatus(el, msg, kind = "info") {
    if (!el) return;
    if (!msg) {
      el.style.display = "none";
      return;
    }
    el.style.display = "block";
    el.className = `dev-status-msg ${kind === "err" ? "err" : kind === "ok" ? "ok" : ""}`;
    el.textContent = msg;
  }

  function copyClip(text, statusEl, label = "Copied to clipboard") {
    navigator.clipboard.writeText(text).then(() => {
      if (statusEl) setStatus(statusEl, `✓ ${label}`, "ok");
      showPopupToast(`✓ ${label}`);
    });
  }

  /* ───────── PANEL OPENING / CLOSING ───────── */
  function closeDevPanels() {
    document.querySelectorAll(".dev-panel.visible").forEach((p) => p.classList.remove("visible"));
  }
  window.__sfCloseDevPanels = closeDevPanels;

  function openDevPanel(panelId) {
    if (typeof window.__sfCloseAdminPanels === "function") {
      window.__sfCloseAdminPanels();
    }
    closeDevPanels();
    document.body.classList.add("expanded");
    const panel = document.getElementById(panelId);
    if (panel) panel.classList.add("visible");
  }

  document.querySelectorAll("[data-dev-close]").forEach((btn) => {
    btn.addEventListener("click", () => {
      closeDevPanels();
      document.body.classList.remove("expanded");
    });
  });

  document.getElementById("sidePanelBackBtn")?.addEventListener("click", () => {
    if (typeof window.__sfCloseAdminPanels === "function") window.__sfCloseAdminPanels();
    closeDevPanels();
    document.body.classList.remove("expanded", "popup-sidebar-hidden");
  });

  /* ───────── POPUP SIDEBAR SHOW / HIDE ───────── */
  const togglePopupSidebarBtn = document.getElementById("togglePopupSidebarBtn");
  const showMenuFab = document.createElement("button");
  showMenuFab.className = "hdr-mini-btn popup-show-menu-fab";
  showMenuFab.textContent = "▶ Show Menu";
  showMenuFab.title = "Show sidebar menu";
  document.body.appendChild(showMenuFab);

  const syncPopupSidebarBtn = () => {
    const isExpanded = document.body.classList.contains("expanded") && !document.body.classList.contains("side-panel-mode");
    if (togglePopupSidebarBtn) {
      togglePopupSidebarBtn.style.display = isExpanded ? "inline-flex" : "none";
    }
    if (!document.body.classList.contains("expanded")) {
      document.body.classList.remove("popup-sidebar-hidden");
    }
  };
  new MutationObserver(syncPopupSidebarBtn).observe(document.body, { attributes: true, attributeFilter: ["class"] });

  togglePopupSidebarBtn?.addEventListener("click", () => document.body.classList.add("popup-sidebar-hidden"));
  showMenuFab.addEventListener("click", () => document.body.classList.remove("popup-sidebar-hidden"));

  /* ───────── SIDE PANEL MODE DETECTION & TOGGLE ───────── */
  function syncSidePanelLayout() {
    let isPopupView = true;
    try {
      if (chrome.extension && typeof chrome.extension.getViews === "function") {
        isPopupView = chrome.extension.getViews({ type: "popup" }).includes(window);
      }
    } catch {
      isPopupView = window.innerHeight <= 560;
    }
    const isSideOrTab = window.location.search.includes("sidepanel=1") || !isPopupView || window.innerHeight > 560;
    document.body.classList.toggle("side-panel-mode", isSideOrTab);
  }
  syncSidePanelLayout();
  window.addEventListener("resize", syncSidePanelLayout);

  async function openDevWorkspaceTab(tool = "soql") {
    let originParam = "";
    try {
      const ctx = await getActiveSfContext();
      originParam = `&origin=${encodeURIComponent(ctx.origin)}`;
    } catch {
      // dev-workspace.js will discover open Salesforce tabs automatically
    }
    const url = chrome.runtime.getURL(`dev-workspace.html?tool=${encodeURIComponent(tool)}${originParam}`);
    chrome.tabs.create({ url });
  }

  document.querySelectorAll("[data-open-full-tab]").forEach((btn) => {
    btn.addEventListener("click", () => openDevWorkspaceTab(btn.dataset.openFullTab || "soql"));
  });

  const sidePanelBtn = document.getElementById("openSidePanelBtn");
  if (sidePanelBtn) {
    sidePanelBtn.addEventListener("click", async () => {
      if (chrome.sidePanel && chrome.sidePanel.open) {
        try {
          await chrome.sidePanel.setOptions({ path: "popup.html?sidepanel=1", enabled: true });
          const win = await chrome.windows.getCurrent();
          await chrome.sidePanel.open({ windowId: win.id });
          window.close();
          return;
        } catch {
          // fallback to opening full tab
        }
      }
      chrome.tabs.create({ url: chrome.runtime.getURL("popup.html?sidepanel=1") });
    });
  }

  /* ───────── ORG INFO, SAFETY BADGE & SAVED ORGS ───────── */
  let cachedOrgInfo = null;
  let cachedUser = null;

  async function refreshOrgInfo() {
    const pill = document.getElementById("orgEnvPill");
    try {
      const ctx = await getActiveSfContext();
      const res = await sendBg("DEV_GET_ORG_INFO", { origin: ctx.origin, sid: ctx.sid });
      cachedOrgInfo = res.org;
      cachedUser = res.user;

      if (pill && res.org) {
        const isProd = !res.org.IsSandbox && res.org.OrganizationType !== "Developer Edition";
        pill.className = `env-pill ${isProd ? "prod" : "sandbox"}`;
        pill.textContent = `${isProd ? "PROD" : res.org.IsSandbox ? "SANDBOX" : "DEV"} • ${res.org.Name}`;
        pill.title = `${res.org.Name} (${res.org.OrganizationType} / ${res.org.InstanceName})`;
      }

      // Update debug mode label if visible
      updateDebugModeButton();

      // Save org to history for Org Switcher
      if (res.org) {
        chrome.storage.local.get(["sfToolkitSavedOrgs"], (st) => {
          const list = Array.isArray(st.sfToolkitSavedOrgs) ? st.sfToolkitSavedOrgs : [];
          const entry = {
            id: res.org.Id,
            name: res.org.Name,
            origin: ctx.origin,
            isSandbox: res.org.IsSandbox,
            orgType: res.org.OrganizationType,
            instance: res.org.InstanceName,
            username: res.user?.Username || "",
            lastVisited: Date.now()
          };
          const filtered = list.filter((x) => x.origin !== entry.origin);
          filtered.unshift(entry);
          chrome.storage.local.set({ sfToolkitSavedOrgs: filtered.slice(0, 20) });
        });
      }

      // Show/hide Prod warnings
      document.querySelectorAll(".js-prod-warning").forEach((el) => {
        const isProd = res.org && !res.org.IsSandbox && res.org.OrganizationType !== "Developer Edition";
        el.style.display = isProd ? "block" : "none";
      });
    } catch {
      if (pill) {
        pill.className = "env-pill";
        pill.textContent = "No Salesforce Tab";
      }
    }
  }
  refreshOrgInfo();

  /* ───────── COMMAND PALETTE (Ctrl+K / Cmd+K) ───────── */
  const cmdBackdrop = document.getElementById("cmdPaletteBackdrop");
  const cmdInput = document.getElementById("cmdPaletteInput");
  const cmdList = document.getElementById("cmdPaletteList");
  let cmdSelectedIdx = 0;

  function buildCmdItems() {
    const items = [];
    document.querySelectorAll("#menuTree .parent").forEach((parent) => {
      const cat = parent.querySelector(".ph-text")?.textContent?.trim() || "";
      parent.querySelectorAll(".child").forEach((child) => {
        items.push({
          id: child.id,
          label: child.textContent.trim(),
          category: cat,
          el: child
        });
      });
    });
    return items;
  }

  function renderCmdPalette(filter = "") {
    if (!cmdList) return;
    const q = filter.toLowerCase().trim();
    const matches = buildCmdItems().filter(
      (i) => !q || i.label.toLowerCase().includes(q) || i.category.toLowerCase().includes(q)
    );
    if (cmdSelectedIdx >= matches.length) cmdSelectedIdx = 0;
    cmdList.innerHTML = matches.length
      ? matches
          .map(
            (m, idx) => `
        <div class="cmd-item ${idx === cmdSelectedIdx ? "selected" : ""}" data-cmd-id="${esc(m.id)}">
          <span>${esc(m.label)}</span>
          <span class="dev-badge">${esc(m.category)}</span>
        </div>`
          )
          .join("")
      : `<div style="padding:14px;text-align:center;color:#64748b;font-size:12px;">No matching command</div>`;

    cmdList.querySelectorAll(".cmd-item").forEach((row) => {
      row.addEventListener("click", () => {
        const target = document.getElementById(row.dataset.cmdId);
        closeCmdPalette();
        if (target) target.click();
      });
    });
  }

  function openCmdPalette() {
    if (!cmdBackdrop) return;
    cmdBackdrop.classList.add("open");
    cmdSelectedIdx = 0;
    cmdInput.value = "";
    renderCmdPalette("");
    setTimeout(() => cmdInput.focus(), 20);
  }

  function closeCmdPalette() {
    if (cmdBackdrop) cmdBackdrop.classList.remove("open");
  }

  document.getElementById("openCmdPaletteBtn")?.addEventListener("click", openCmdPalette);
  cmdBackdrop?.addEventListener("click", (e) => {
    if (e.target === cmdBackdrop) closeCmdPalette();
  });
  cmdInput?.addEventListener("input", () => {
    cmdSelectedIdx = 0;
    renderCmdPalette(cmdInput.value);
  });
  cmdInput?.addEventListener("keydown", (e) => {
    const rows = cmdList.querySelectorAll(".cmd-item");
    if (e.key === "ArrowDown") {
      e.preventDefault();
      cmdSelectedIdx = Math.min(cmdSelectedIdx + 1, Math.max(0, rows.length - 1));
      renderCmdPalette(cmdInput.value);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      cmdSelectedIdx = Math.max(0, cmdSelectedIdx - 1);
      renderCmdPalette(cmdInput.value);
    } else if (e.key === "Enter") {
      e.preventDefault();
      rows[cmdSelectedIdx]?.click();
    } else if (e.key === "Escape") {
      closeCmdPalette();
    }
  });

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (cmdBackdrop?.classList.contains("open")) closeCmdPalette();
      else openCmdPalette();
    } else if ((e.altKey || e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === "e") {
      e.preventDefault();
      openDevWorkspaceTab("editor");
    }
  });

  /* ════════════════════════════════════════
     1. SLDS & LWC STUDIO
  ════════════════════════════════════════ */
  const SLDS_SNIPPETS = [
    {
      title: "SLDS 2-Column Responsive Grid",
      desc: "Wrap fields or cards cleanly across screen sizes",
      code: `<div class="slds-grid slds-wrap slds-gutters">\n  <div class="slds-col slds-size_1-of-1 slds-medium-size_1-of-2">\n    <div class="slds-box slds-theme_default">Left Column</div>\n  </div>\n  <div class="slds-col slds-size_1-of-1 slds-medium-size_1-of-2">\n    <div class="slds-box slds-theme_default">Right Column</div>\n  </div>\n</div>`
    },
    {
      title: "SLDS Card Wrapper",
      desc: "Standard Lightning card header + body",
      code: `<article class="slds-card">\n  <div class="slds-card__header slds-grid">\n    <header class="slds-media slds-media_center slds-has-flexi-truncate">\n      <div class="slds-media__body">\n        <h2 class="slds-card__header-title">Card Title</h2>\n      </div>\n    </header>\n  </div>\n  <div class="slds-card__body slds-card__body_inner">Content</div>\n</article>`
    },
    {
      title: "SLDS Styling Hooks (:host)",
      desc: "Override LWC base component styles safely",
      code: `:host {\n  --slds-c-button-brand-color-background: #0176d3;\n  --slds-c-button-brand-color-border: #0176d3;\n  --slds-c-card-radius-border: 0.75rem;\n  --slds-c-badge-color-background: #eef4ff;\n}`
    },
    {
      title: "SLDS Spacing & Flex Utilities",
      desc: "Common spacing, alignment, and text helpers",
      code: `<div class="slds-flex slds-align_absolute-center slds-p-around_medium slds-m-bottom_small slds-text-heading_small">Centered Content</div>`
    },
    {
      title: "LWC Lightning Datatable",
      desc: "Standard data table markup with row actions",
      code: `<lightning-datatable\n  key-field="Id"\n  data={records}\n  columns={columns}\n  hide-checkbox-column\n  onrowaction={handleRowAction}>\n</lightning-datatable>`
    },
    {
      title: "SLDS Toast / Scoped Notification",
      desc: "Inline info/warning banner in LWC",
      code: `<div class="slds-scoped-notification slds-media slds-media_center slds-theme_info" role="status">\n  <div class="slds-media__body">\n    <p>Informational notification message.</p>\n  </div>\n</div>`
    }
  ];

  const SLDS_ICONS = [
    "utility:search", "utility:add", "utility:edit", "utility:delete", "utility:copy",
    "utility:check", "utility:close", "utility:refresh", "utility:settings", "utility:info",
    "utility:warning", "utility:error", "utility:download", "utility:upload", "utility:filterList",
    "utility:chevronright", "utility:chevrondown", "utility:lock", "utility:unlock", "utility:user",
    "standard:account", "standard:contact", "standard:opportunity", "standard:case", "standard:lead",
    "standard:task", "standard:flow", "standard:apex", "standard:custom", "standard:dashboard",
    "action:new", "action:edit", "action:delete", "action:approval", "action:email"
  ];

  let cachedLwcData = null;

  function updateDebugModeButton() {
    const btn = document.getElementById("toggleDebugModeBtn");
    if (!btn) return;
    if (!cachedUser) {
      btn.textContent = "Debug Mode: Unknown";
      return;
    }
    const on = Boolean(cachedUser.UserPreferencesUserDebugModePref);
    btn.textContent = on ? "LWC Debug Mode: ON" : "LWC Debug Mode: OFF";
    btn.className = `dev-btn ${on ? "success" : ""}`;
  }

  function renderSldsReference(filter = "") {
    const snBox = document.getElementById("sldsSnippetsList");
    const iconBox = document.getElementById("sldsIconsList");
    const status = document.getElementById("sldsStudioStatus");
    const q = filter.toLowerCase().trim();

    if (snBox) {
      const items = SLDS_SNIPPETS.filter(
        (s) => !q || s.title.toLowerCase().includes(q) || s.desc.toLowerCase().includes(q) || s.code.toLowerCase().includes(q)
      );
      snBox.innerHTML = items
        .map(
          (s, i) => `
        <div class="slds-snippet-card" data-snippet-idx="${i}">
          <strong style="font-size:11px;color:#0969da;">${esc(s.title)}</strong>
          <span style="font-size:10px;color:#57606a;">${esc(s.desc)}</span>
        </div>`
        )
        .join("");
      snBox.querySelectorAll("[data-snippet-idx]").forEach((el) => {
        el.addEventListener("click", () => {
          const item = items[Number(el.dataset.snippetIdx)];
          if (item) copyClip(item.code, status, `Copied "${item.title}"`);
        });
      });
    }

    if (iconBox) {
      const icons = SLDS_ICONS.filter((ic) => !q || ic.includes(q));
      iconBox.innerHTML = icons
        .map(
          (ic) => `
        <button class="dev-btn" style="font-size:10px;padding:4px 7px;" data-icon="${esc(ic)}">${esc(ic)}</button>`
        )
        .join("");
      iconBox.querySelectorAll("[data-icon]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const name = btn.dataset.icon;
          copyClip(`<lightning-icon icon-name="${name}" size="small" alternative-text="${name.split(":")[1]}"></lightning-icon>`, status, `Copied ${name}`);
        });
      });
    }
  }

  async function loadLwcAuraExplorer() {
    const listEl = document.getElementById("lwcExplorerList");
    const status = document.getElementById("sldsStudioStatus");
    if (!listEl) return;
    setStatus(status, "Loading LWC, Aura & FlexiPage bundles...", "info");
    try {
      const ctx = await getActiveSfContext();
      const res = await sendBg("DEV_FETCH_LWC_AURA", { origin: ctx.origin, sid: ctx.sid });
      cachedLwcData = { ...res, origin: ctx.origin, sid: ctx.sid };
      setStatus(status, `Loaded ${res.lwc.length} LWC, ${res.aura.length} Aura, ${res.flexipages.length} FlexiPages.`, "ok");
      renderLwcExplorerList();
    } catch (err) {
      setStatus(status, err.message, "err");
    }
  }

  function renderLwcExplorerList() {
    const listEl = document.getElementById("lwcExplorerList");
    const q = (document.getElementById("lwcSearchInput")?.value || "").toLowerCase().trim();
    if (!listEl || !cachedLwcData) return;

    const rows = [
      ...cachedLwcData.lwc.map((r) => ({ ...r, _kind: "LWC", _label: r.DeveloperName })),
      ...cachedLwcData.aura.map((r) => ({ ...r, _kind: "AURA", _label: r.DeveloperName })),
      ...cachedLwcData.flexipages.map((r) => ({ ...r, _kind: "FLEXI", _label: r.MasterLabel || r.DeveloperName }))
    ].filter((r) => !q || (r._label || "").toLowerCase().includes(q) || (r.DeveloperName || "").toLowerCase().includes(q));

    listEl.innerHTML = rows.slice(0, 150).map(
      (r) => `
      <div class="dev-list-item" data-btype="${esc(r._kind)}" data-bid="${esc(r.Id)}" data-bname="${esc(r._label)}">
        <div>
          <div style="font-weight:600;font-size:12px;">${esc(r._label)}</div>
          <div style="font-size:10px;color:#57606a;">v${esc(r.ApiVersion || "—")} ${r.NamespacePrefix ? `• ${esc(r.NamespacePrefix)}` : ""}</div>
        </div>
        <span class="dev-badge ${r._kind === "LWC" ? "blue" : r._kind === "AURA" ? "warn" : ""}">${esc(r._kind)}</span>
      </div>`
    ).join("") || `<div class="sites-empty">No matching components found.</div>`;

    listEl.querySelectorAll(".dev-list-item").forEach((item) => {
      item.addEventListener("click", async () => {
        const status = document.getElementById("sldsStudioStatus");
        const srcBox = document.getElementById("lwcSourceViewer");
        setStatus(status, `Fetching source for ${item.dataset.bname}...`, "info");
        try {
          const res = await sendBg("DEV_FETCH_BUNDLE_RESOURCES", {
            origin: cachedLwcData.origin,
            sid: cachedLwcData.sid,
            bundleType: item.dataset.btype,
            bundleId: item.dataset.bid
          });
          setStatus(status, "", "ok");
          if (srcBox) {
            srcBox.style.display = "block";
            srcBox.innerHTML = `
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                <strong style="font-size:12px;">${esc(item.dataset.bname)} (${res.files.length} files)</strong>
                <button class="dev-btn" id="closeLwcSourceBtn">Hide</button>
              </div>
              ${res.files
                .map(
                  (f, idx) => `
                <div style="margin-bottom:8px;">
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:3px;">
                    <span style="font-size:11px;font-weight:600;">${esc(f.FilePath || f.DefType)}</span>
                    <button class="dev-btn" data-copy-file="${idx}">Copy</button>
                  </div>
                  <pre class="dev-pre">${esc(f.Source || "")}</pre>
                </div>`
                )
                .join("")}`;
            srcBox.querySelector("#closeLwcSourceBtn")?.addEventListener("click", () => {
              srcBox.style.display = "none";
            });
            srcBox.querySelectorAll("[data-copy-file]").forEach((btn) => {
              btn.addEventListener("click", () => {
                const f = res.files[Number(btn.dataset.copyFile)];
                copyClip(f?.Source || "", status, `Copied ${f?.FilePath || f?.DefType}`);
              });
            });
          }
        } catch (err) {
          setStatus(status, err.message, "err");
        }
      });
    });
  }

  document.getElementById("devSldsStudioBtn")?.addEventListener("click", () => {
    openDevPanel("devSldsStudioPanel");
    renderSldsReference();
    updateDebugModeButton();
  });

  document.getElementById("launchSldsInspectorBtn")?.addEventListener("click", async () => {
    const status = document.getElementById("sldsStudioStatus");
    try {
      const ctx = await getActiveSfContext();
      await chrome.scripting.executeScript({ target: { tabId: ctx.tab.id }, files: ["dev-content.js"] });
      setStatus(status, "✓ SLDS Inspector toggled on active page! Hover & click any element.", "ok");
    } catch (err) {
      setStatus(status, `Cannot inject inspector: ${err.message}`, "err");
    }
  });

  document.getElementById("launchApiNamesBtn")?.addEventListener("click", async () => {
    const status = document.getElementById("sldsStudioStatus");
    try {
      const ctx = await getActiveSfContext();
      await chrome.scripting.executeScript({
        target: { tabId: ctx.tab.id },
        func: (p) => { window.__sfToolkitContentPayload = p; },
        args: [{ mode: "api" }],
      });
      await chrome.scripting.executeScript({ target: { tabId: ctx.tab.id }, files: ["dev-content-api.js"] });
      setStatus(status, "✓ Field API Name badges toggled on active Lightning page! Click any badge to copy.", "ok");
    } catch (err) {
      setStatus(status, `Cannot inject API badges: ${err.message}`, "err");
    }
  });

  document.getElementById("toggleEnvRibbonBtn")?.addEventListener("click", async () => {
    const status = document.getElementById("sldsStudioStatus");
    try {
      const ctx = await getActiveSfContext();
      if (!cachedOrgInfo) await refreshOrgInfo();
      const isProd = cachedOrgInfo ? (!cachedOrgInfo.IsSandbox && cachedOrgInfo.OrganizationType !== "Developer Edition") : false;
      const orgName = cachedOrgInfo?.Name || "";
      await chrome.scripting.executeScript({
        target: { tabId: ctx.tab.id },
        func: (p) => { window.__sfToolkitContentPayload = p; },
        args: [{ mode: "ribbon", isProd, orgName }],
      });
      await chrome.scripting.executeScript({ target: { tabId: ctx.tab.id }, files: ["dev-content-api.js"] });
      setStatus(status, `✓ Environment safety ribbon toggled (${isProd ? "PRODUCTION" : "SANDBOX / DEV"}).`, "ok");
    } catch (err) {
      setStatus(status, `Cannot toggle safety ribbon: ${err.message}`, "err");
    }
  });

  document.getElementById("toggleDebugModeBtn")?.addEventListener("click", async () => {
    const status = document.getElementById("sldsStudioStatus");
    try {
      const ctx = await getActiveSfContext();
      if (!cachedUser?.Id) await refreshOrgInfo();
      if (!cachedUser?.Id) throw new Error("Unable to detect current user ID.");
      const nextState = !cachedUser.UserPreferencesUserDebugModePref;
      await sendBg("DEV_TOGGLE_DEBUG_MODE", { origin: ctx.origin, sid: ctx.sid, userId: cachedUser.Id, enabled: nextState });
      cachedUser.UserPreferencesUserDebugModePref = nextState;
      updateDebugModeButton();
      setStatus(status, `✓ Lightning Debug Mode turned ${nextState ? "ON" : "OFF"}. Refresh Salesforce tab to apply.`, "ok");
    } catch (err) {
      setStatus(status, err.message, "err");
    }
  });

  document.querySelectorAll("[data-slds-tab]").forEach((tabBtn) => {
    tabBtn.addEventListener("click", () => {
      document.querySelectorAll("[data-slds-tab]").forEach((b) => b.classList.remove("active"));
      tabBtn.classList.add("active");
      const tab = tabBtn.dataset.sldsTab;
      document.getElementById("sldsRefSection").style.display = tab === "ref" ? "flex" : "none";
      document.getElementById("lwcExplorerSection").style.display = tab === "lwc" ? "flex" : "none";
      if (tab === "lwc" && !cachedLwcData) loadLwcAuraExplorer();
    });
  });

  document.getElementById("sldsRefSearchInput")?.addEventListener("input", (e) => renderSldsReference(e.target.value));
  document.getElementById("lwcSearchInput")?.addEventListener("input", renderLwcExplorerList);
  document.getElementById("refreshLwcBtn")?.addEventListener("click", loadLwcAuraExplorer);

  /* ════════════════════════════════════════
     2. SOQL & SOSL QUERY EDITOR
  ════════════════════════════════════════ */
  let lastSoqlRecords = [];
  let lastSoqlNextUrl = null;
  let lastSoqlOrigin = "";

  function renderSoqlTable(records, origin) {
    const wrap = document.getElementById("soqlResultsWrap");
    if (!wrap) return;
    if (!records || !records.length) {
      wrap.innerHTML = `<div class="sites-empty">0 records returned.</div>`;
      return;
    }
    const cols = [];
    records.forEach((r) => {
      Object.keys(r).forEach((k) => {
        if (k !== "attributes" && !cols.includes(k)) cols.push(k);
      });
    });

    const formatCell = (val) => {
      if (val === null || val === undefined) return `<span style="color:#94a3b8;">null</span>`;
      if (typeof val === "object") {
        const sub = { ...val };
        delete sub.attributes;
        return esc(JSON.stringify(sub));
      }
      const str = String(val);
      if (/^[a-zA-Z0-9]{15,18}$/.test(str)) {
        return `<span class="dev-link" data-open-id="${esc(str)}">${esc(str)}</span>`;
      }
      return esc(str);
    };

    wrap.innerHTML = `
      <table class="dev-table">
        <thead><tr>${cols.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead>
        <tbody>
          ${records
            .map(
              (r) =>
                `<tr>${cols.map((c) => `<td title="${esc(typeof r[c] === "object" ? JSON.stringify(r[c]) : r[c])}">${formatCell(r[c])}</td>`).join("")}</tr>`
            )
            .join("")}
        </tbody>
      </table>`;

    wrap.querySelectorAll("[data-open-id]").forEach((el) => {
      el.addEventListener("click", () => {
        chrome.tabs.create({ url: `${origin}/${el.dataset.openId}` });
      });
    });
  }

  function loadSoqlHistory() {
    const sel = document.getElementById("soqlHistorySelect");
    if (!sel) return;
    chrome.storage.local.get(["sfToolkitSoqlHistory"], (st) => {
      const hist = Array.isArray(st.sfToolkitSoqlHistory) ? st.sfToolkitSoqlHistory : [];
      sel.innerHTML = `<option value="">Recent queries (${hist.length})...</option>` +
        hist.map((q) => `<option value="${esc(q)}">${esc(q.slice(0, 75))}</option>`).join("");
    });
  }

  function saveSoqlHistory(query) {
    chrome.storage.local.get(["sfToolkitSoqlHistory"], (st) => {
      const hist = Array.isArray(st.sfToolkitSoqlHistory) ? st.sfToolkitSoqlHistory : [];
      const next = [query, ...hist.filter((x) => x !== query)].slice(0, 20);
      chrome.storage.local.set({ sfToolkitSoqlHistory: next }, loadSoqlHistory);
    });
  }

  document.getElementById("quickOpenEditorBtn")?.addEventListener("click", () => openDevWorkspaceTab("editor"));
  document.getElementById("quickOpenSoqlBtn")?.addEventListener("click", () => openDevWorkspaceTab("soql"));
  document.getElementById("quickOpenDeployBtn")?.addEventListener("click", () => openDevWorkspaceTab("deploy"));
  document.getElementById("quickOpenAuditBtn")?.addEventListener("click", () => openDevWorkspaceTab("audit"));

  document.getElementById("devSoqlBtn")?.addEventListener("click", () => {
    openDevWorkspaceTab("soql");
  });
  document.getElementById("devDataExportBtn")?.addEventListener("click", () => {
    openDevWorkspaceTab("export");
  });
  document.getElementById("devDataImportBtn")?.addEventListener("click", () => {
    openDevWorkspaceTab("import");
  });
  document.getElementById("devDeployHubBtn")?.addEventListener("click", () => {
    openDevWorkspaceTab("deploy");
  });
  document.getElementById("devCodeEditorBtn")?.addEventListener("click", () => {
    openDevWorkspaceTab("editor");
  });
  document.getElementById("devSchemaBtn")?.addEventListener("click", () => {
    openDevWorkspaceTab("schema");
  });
  document.getElementById("devAuditBtn")?.addEventListener("click", () => {
    openDevWorkspaceTab("audit");
  });

  document.getElementById("devSoqlInlineTrigger")?.addEventListener("click", async () => {
    openDevPanel("devSoqlPanel");
    loadSoqlHistory();
    // Populate object selector if empty
    const objSel = document.getElementById("soqlObjectSelect");
    if (objSel && objSel.options.length <= 1) {
      try {
        const ctx = await getActiveSfContext();
        const res = await sendBg("FETCH_ALL_SOBJECTS", { origin: ctx.origin, sid: ctx.sid });
        const sorted = (res.records || []).sort((a, b) => a.name.localeCompare(b.name));
        objSel.innerHTML = `<option value="">Pick SObject to build query...</option>` +
          sorted.map((o) => `<option value="${esc(o.name)}">${esc(o.name)} (${esc(o.label)})</option>`).join("");
      } catch {
        // ignore if no org tab open yet
      }
    }
  });

  document.getElementById("soqlObjectSelect")?.addEventListener("change", async (e) => {
    const obj = e.target.value;
    const fieldSel = document.getElementById("soqlFieldSelect");
    const box = document.getElementById("soqlQueryInput");
    if (!obj) return;
    if (box) box.value = `SELECT Id, Name FROM ${obj} LIMIT 50`;
    if (fieldSel) {
      try {
        const ctx = await getActiveSfContext();
        const res = await sendBg("FETCH_OBJECT_FIELDS", { origin: ctx.origin, sid: ctx.sid, objectName: obj });
        const fields = (res.fields || []).sort((a, b) => a.name.localeCompare(b.name));
        fieldSel.innerHTML = `<option value="">+ Add Field...</option>` +
          fields.map((f) => `<option value="${esc(f.name)}">${esc(f.name)} (${esc(f.type)})</option>`).join("");
      } catch {
        // ignore
      }
    }
  });

  document.getElementById("soqlFieldSelect")?.addEventListener("change", (e) => {
    const field = e.target.value;
    const box = document.getElementById("soqlQueryInput");
    if (!field || !box) return;
    const q = box.value;
    const fromIdx = q.search(/\s+FROM\s+/i);
    if (fromIdx > 0 && !new RegExp(`\\b${field}\\b`).test(q.slice(0, fromIdx))) {
      box.value = `${q.slice(0, fromIdx)}, ${field}${q.slice(fromIdx)}`;
    }
    e.target.value = "";
  });

  document.getElementById("soqlHistorySelect")?.addEventListener("change", (e) => {
    if (e.target.value) {
      document.getElementById("soqlQueryInput").value = e.target.value;
    }
  });

  document.getElementById("runSoqlBtn")?.addEventListener("click", async () => {
    const q = document.getElementById("soqlQueryInput").value.trim();
    const mode = document.getElementById("soqlModeSelect").value;
    const status = document.getElementById("soqlStatus");
    const moreBtn = document.getElementById("soqlLoadMoreBtn");
    if (!q) return setStatus(status, "Enter a SOQL or SOSL query.", "err");

    setStatus(status, "Executing query...", "info");
    try {
      const ctx = await getActiveSfContext();
      lastSoqlOrigin = ctx.origin;
      if (mode === "sosl") {
        const res = await sendBg("DEV_EXECUTE_SOSL", { origin: ctx.origin, sid: ctx.sid, sosl: q });
        lastSoqlRecords = res.data?.searchRecords || [];
        lastSoqlNextUrl = null;
      } else {
        const res = await sendBg("DEV_EXECUTE_SOQL", {
          origin: ctx.origin,
          sid: ctx.sid,
          soql: q,
          tooling: mode === "tooling"
        });
        lastSoqlRecords = res.data?.records || [];
        lastSoqlNextUrl = res.data?.nextRecordsUrl || null;
      }
      saveSoqlHistory(q);
      renderSoqlTable(lastSoqlRecords, ctx.origin);
      if (moreBtn) moreBtn.style.display = lastSoqlNextUrl ? "inline-flex" : "none";
      setStatus(status, `✓ Returned ${lastSoqlRecords.length} record(s).`, "ok");
    } catch (err) {
      setStatus(status, err.message, "err");
    }
  });

  document.getElementById("soqlLoadMoreBtn")?.addEventListener("click", async () => {
    if (!lastSoqlNextUrl) return;
    const status = document.getElementById("soqlStatus");
    try {
      const ctx = await getActiveSfContext();
      const res = await sendBg("DEV_EXECUTE_SOQL", { origin: ctx.origin, sid: ctx.sid, nextRecordsUrl: lastSoqlNextUrl });
      lastSoqlRecords = lastSoqlRecords.concat(res.data?.records || []);
      lastSoqlNextUrl = res.data?.nextRecordsUrl || null;
      renderSoqlTable(lastSoqlRecords, ctx.origin);
      document.getElementById("soqlLoadMoreBtn").style.display = lastSoqlNextUrl ? "inline-flex" : "none";
      setStatus(status, `✓ Total loaded: ${lastSoqlRecords.length} record(s).`, "ok");
    } catch (err) {
      setStatus(status, err.message, "err");
    }
  });

  document.getElementById("soqlExportCsvBtn")?.addEventListener("click", () => {
    const status = document.getElementById("soqlStatus");
    if (!lastSoqlRecords.length) return setStatus(status, "No query results to export.", "err");
    const cols = Array.from(new Set(lastSoqlRecords.flatMap((r) => Object.keys(r).filter((k) => k !== "attributes"))));
    const csvRows = [
      cols.join(","),
      ...lastSoqlRecords.map((r) =>
        cols
          .map((c) => {
            const v = r[c];
            const s = v === null || v === undefined ? "" : typeof v === "object" ? JSON.stringify(v) : String(v);
            return `"${s.replace(/"/g, '""')}"`;
          })
          .join(",")
      )
    ];
    const blob = new Blob([csvRows.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `soql-export-${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById("soqlCopyJsonBtn")?.addEventListener("click", () => {
    const status = document.getElementById("soqlStatus");
    if (!lastSoqlRecords.length) return setStatus(status, "No query results to copy.", "err");
    const clean = lastSoqlRecords.map(({ attributes, ...rest }) => rest);
    copyClip(JSON.stringify(clean, null, 2), status, "Copied JSON results");
  });

  /* ════════════════════════════════════════
     3. ACTIVE RECORD "SHOW ALL DATA" INSPECTOR
  ════════════════════════════════════════ */
  let currentInspectedRecord = null;

  function extractRecordFromUrl(urlObj) {
    const path = urlObj.pathname || "";
    const lightningMatch = path.match(/\/lightning\/r\/([^/]+)\/([a-zA-Z0-9]{15,18})\//);
    if (lightningMatch) {
      return { sObjectName: lightningMatch[1], recordId: lightningMatch[2] };
    }
    const idParam = urlObj.searchParams.get("id");
    if (idParam && /^[a-zA-Z0-9]{15,18}$/.test(idParam)) {
      return { sObjectName: null, recordId: idParam };
    }
    const classicMatch = path.match(/^\/([a-zA-Z0-9]{15,18})$/);
    if (classicMatch) {
      return { sObjectName: null, recordId: classicMatch[1] };
    }
    return null;
  }

  function renderRecordFields() {
    const wrap = document.getElementById("recordInspectorTableWrap");
    if (!wrap || !currentInspectedRecord) return;
    const q = (document.getElementById("recordFieldSearch")?.value || "").toLowerCase().trim();
    const nonEmptyOnly = document.getElementById("recordNonEmptyOnly")?.checked;

    const fields = currentInspectedRecord.fields.filter((f) => {
      if (nonEmptyOnly && (f.value === null || f.value === "" || f.value === undefined)) return false;
      if (!q) return true;
      return (
        f.name.toLowerCase().includes(q) ||
        f.label.toLowerCase().includes(q) ||
        String(f.value ?? "").toLowerCase().includes(q)
      );
    });

    wrap.innerHTML = `
      <table class="dev-table">
        <thead><tr><th>Field (API / Label)</th><th>Type</th><th>Value</th><th>Action</th></tr></thead>
        <tbody>
          ${fields
            .map(
              (f) => `
            <tr>
              <td title="${esc(f.label)}">
                <div style="font-weight:600;font-family:monospace;">${esc(f.name)}</div>
                <div style="font-size:10px;color:#57606a;">${esc(f.label)}</div>
              </td>
              <td>${esc(f.type)}</td>
              <td style="white-space:normal;word-break:break-word;max-width:160px;">${f.value === null ? '<span style="color:#94a3b8;">null</span>' : esc(typeof f.value === "object" ? JSON.stringify(f.value) : f.value)}</td>
              <td>
                ${f.updateable ? `<button class="dev-btn" style="padding:2px 6px;font-size:10px;" data-edit-field="${esc(f.name)}">Edit</button>` : ""}
              </td>
            </tr>`
            )
            .join("")}
        </tbody>
      </table>`;

    wrap.querySelectorAll("[data-edit-field]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const fieldName = btn.dataset.editField;
        const fieldObj = currentInspectedRecord.fields.find((x) => x.name === fieldName);
        const nextVal = window.prompt(`New value for ${fieldName} (${fieldObj?.type}):`, fieldObj?.value ?? "");
        if (nextVal === null) return;
        const status = document.getElementById("recordInspectorStatus");
        try {
          const ctx = await getActiveSfContext();
          let parsedVal = nextVal;
          if (fieldObj?.type === "boolean") parsedVal = nextVal.toLowerCase() === "true";
          else if (["double", "currency", "percent", "int"].includes(fieldObj?.type)) parsedVal = nextVal === "" ? null : Number(nextVal);
          else if (nextVal === "") parsedVal = null;

          await sendBg("DEV_UPDATE_RECORD_FIELD", {
            origin: ctx.origin,
            sid: ctx.sid,
            sObjectName: currentInspectedRecord.sObjectName,
            recordId: currentInspectedRecord.recordId,
            fieldName,
            value: parsedVal
          });
          if (fieldObj) fieldObj.value = parsedVal;
          renderRecordFields();
          setStatus(status, `✓ Updated ${fieldName}`, "ok");
        } catch (err) {
          setStatus(status, err.message, "err");
        }
      });
    });
  }

  async function inspectRecordId(recordId, sObjectName = null) {
    const status = document.getElementById("recordInspectorStatus");
    if (!recordId || !/^[a-zA-Z0-9]{15,18}$/.test(recordId.trim())) {
      return setStatus(status, "Enter a valid 15 or 18-character Salesforce Record ID.", "err");
    }
    setStatus(status, "Loading all fields...", "info");
    try {
      const ctx = await getActiveSfContext();
      const res = await sendBg("DEV_FETCH_RECORD_DATA", {
        origin: ctx.origin,
        sid: ctx.sid,
        recordId: recordId.trim(),
        sObjectName
      });
      currentInspectedRecord = res;
      document.getElementById("recordIdInput").value = res.recordId;
      setStatus(status, `✓ ${res.sObjectLabel} (${res.sObjectName}) — ${res.fields.length} fields`, "ok");
      renderRecordFields();
    } catch (err) {
      setStatus(status, err.message, "err");
    }
  }

  document.getElementById("devRecordInspectorBtn")?.addEventListener("click", async () => {
    openDevPanel("devRecordInspectorPanel");
    try {
      const ctx = await getActiveSfContext();
      const detected = extractRecordFromUrl(ctx.tabUrl);
      if (detected) {
        inspectRecordId(detected.recordId, detected.sObjectName);
      } else {
        setStatus(document.getElementById("recordInspectorStatus"), "Open a Salesforce record page or paste a Record ID below.", "info");
      }
    } catch (err) {
      setStatus(document.getElementById("recordInspectorStatus"), err.message, "err");
    }
  });

  document.getElementById("inspectRecordBtn")?.addEventListener("click", () => {
    inspectRecordId(document.getElementById("recordIdInput").value);
  });
  document.getElementById("recordFieldSearch")?.addEventListener("input", renderRecordFields);
  document.getElementById("recordNonEmptyOnly")?.addEventListener("change", renderRecordFields);

  /* ════════════════════════════════════════
     4. EXECUTE ANONYMOUS APEX
  ════════════════════════════════════════ */
  document.getElementById("devAnonApexBtn")?.addEventListener("click", () => {
    openDevPanel("devAnonApexPanel");
    refreshOrgInfo();
  });

  document.getElementById("runAnonApexBtn")?.addEventListener("click", async () => {
    const code = document.getElementById("anonApexInput").value;
    const captureLog = document.getElementById("anonCaptureLogChk").checked;
    const status = document.getElementById("anonApexStatus");
    const out = document.getElementById("anonApexOutput");
    if (!code.trim()) return setStatus(status, "Enter Apex code to execute.", "err");

    setStatus(status, "Compiling & executing Anonymous Apex...", "info");
    try {
      const ctx = await getActiveSfContext();
      if (!cachedUser?.Id) await refreshOrgInfo();
      const res = await sendBg("DEV_EXECUTE_ANON", {
        origin: ctx.origin,
        sid: ctx.sid,
        code,
        captureLog,
        userId: cachedUser?.Id || null
      });
      const r = res.result || {};
      if (!r.compiled) {
        setStatus(status, `Compile error at line ${r.line}, col ${r.column}: ${r.compileProblem}`, "err");
        out.textContent = r.compileProblem || "Compilation failed.";
      } else if (!r.success) {
        setStatus(status, `Runtime exception: ${r.exceptionMessage}`, "err");
        out.textContent = `${r.exceptionMessage || ""}\n${r.exceptionStackTrace || ""}\n\n${res.logBody || ""}`;
      } else {
        setStatus(status, "✓ Executed successfully!", "ok");
        if (res.logBody) {
          const debugLines = res.logBody
            .split("\n")
            .filter((l) => l.includes("|USER_DEBUG|"))
            .map((l) => l.split("|USER_DEBUG|")[1] || l);
          out.textContent = debugLines.length
            ? `── USER_DEBUG OUTPUT ──\n${debugLines.join("\n")}\n\n── FULL LOG ──\n${res.logBody}`
            : res.logBody;
        } else {
          out.textContent = "Executed cleanly (enable 'Capture Debug Log' to see System.debug output).";
        }
      }
    } catch (err) {
      setStatus(status, err.message, "err");
    }
  });

  /* ════════════════════════════════════════
     5. DEBUG LOGS & TRACEFLAGS
  ════════════════════════════════════════ */
  let currentLogBody = "";

  function renderLogBodyFiltered() {
    const out = document.getElementById("debugLogBodyPre");
    if (!out) return;
    const filterKind = document.querySelector("[data-log-filter].active")?.dataset.logFilter || "all";
    const q = (document.getElementById("debugLogSearchInput")?.value || "").toLowerCase().trim();
    const lines = currentLogBody.split("\n").filter((line) => {
      if (filterKind === "debug" && !line.includes("|USER_DEBUG|")) return false;
      if (filterKind === "err" && !/EXCEPTION|FATAL_ERROR|ERROR/.test(line)) return false;
      if (filterKind === "soql" && !/SOQL_EXECUTE|LIMIT_USAGE|Number of SOQL/.test(line)) return false;
      if (q && !line.toLowerCase().includes(q)) return false;
      return true;
    });
    out.textContent = lines.join("\n") || "(No matching log lines)";
  }

  async function loadDebugLogs() {
    const status = document.getElementById("debugLogsStatus");
    const listEl = document.getElementById("debugLogsList");
    const tfInfo = document.getElementById("traceFlagSummary");
    setStatus(status, "Fetching ApexLogs & TraceFlags...", "info");
    try {
      const ctx = await getActiveSfContext();
      const res = await sendBg("DEV_FETCH_DEBUG_LOGS", { origin: ctx.origin, sid: ctx.sid });
      setStatus(status, `✓ Loaded ${res.logs.length} log(s).`, "ok");

      if (tfInfo) {
        const activeTfs = (res.traceFlags || []).filter((t) => new Date(t.ExpirationDate) > new Date());
        tfInfo.textContent = activeTfs.length
          ? `Active TraceFlags: ${activeTfs.map((t) => `${t.TracedEntity?.Name || t.TracedEntityId} (exp ${new Date(t.ExpirationDate).toLocaleTimeString()})`).join(", ")}`
          : "No active TraceFlag — click 'Enable My TraceFlag (30m)' to capture logs.";
      }

      if (listEl) {
        listEl.innerHTML = res.logs.length
          ? res.logs
              .map(
                (l) => `
            <div class="dev-list-item" data-log-id="${esc(l.Id)}">
              <div>
                <div style="font-weight:600;font-size:12px;">${esc(l.Operation || "ApexLog")}</div>
                <div style="font-size:10px;color:#57606a;">${esc(l.LogUser?.Name || "")} • ${esc(l.DurationMilliseconds)} ms • ${Math.round((l.LogLength || 0) / 1024)} KB • ${new Date(l.StartTime).toLocaleTimeString()}</div>
              </div>
              <span class="dev-badge ${l.Status === "Success" ? "ok" : "err"}">${esc(l.Status)}</span>
            </div>`
              )
              .join("")
          : `<div class="sites-empty">No ApexLog records found.</div>`;

        listEl.querySelectorAll("[data-log-id]").forEach((row) => {
          row.addEventListener("click", async () => {
            setStatus(status, "Downloading log body...", "info");
            try {
              const bodyRes = await sendBg("DEV_FETCH_LOG_BODY", { origin: ctx.origin, sid: ctx.sid, logId: row.dataset.logId });
              currentLogBody = bodyRes.body || "";
              document.getElementById("debugLogViewerWrap").style.display = "flex";
              renderLogBodyFiltered();
              setStatus(status, "", "ok");
            } catch (err) {
              setStatus(status, err.message, "err");
            }
          });
        });
      }
    } catch (err) {
      setStatus(status, err.message, "err");
    }
  }

  document.getElementById("devDebugLogsBtn")?.addEventListener("click", () => {
    openDevPanel("devDebugLogsPanel");
    loadDebugLogs();
  });
  document.getElementById("refreshDebugLogsBtn")?.addEventListener("click", loadDebugLogs);

  document.getElementById("enableTraceFlagBtn")?.addEventListener("click", async () => {
    const status = document.getElementById("debugLogsStatus");
    try {
      const ctx = await getActiveSfContext();
      if (!cachedUser?.Id) await refreshOrgInfo();
      if (!cachedUser?.Id) throw new Error("Could not detect active user ID.");
      await sendBg("DEV_ENABLE_TRACE_FLAG", { origin: ctx.origin, sid: ctx.sid, userId: cachedUser.Id, minutes: 30 });
      setStatus(status, "✓ TraceFlag enabled for 30 minutes!", "ok");
      loadDebugLogs();
    } catch (err) {
      setStatus(status, err.message, "err");
    }
  });

  document.getElementById("deleteAllLogsBtn")?.addEventListener("click", async () => {
    const status = document.getElementById("debugLogsStatus");
    try {
      const ctx = await getActiveSfContext();
      const ids = Array.from(document.querySelectorAll("#debugLogsList [data-log-id]")).map((el) => el.dataset.logId);
      if (!ids.length) return;
      await sendBg("DEV_DELETE_APEX_LOGS", { origin: ctx.origin, sid: ctx.sid, logIds: ids });
      document.getElementById("debugLogViewerWrap").style.display = "none";
      setStatus(status, `✓ Deleted ${ids.length} log(s).`, "ok");
      loadDebugLogs();
    } catch (err) {
      setStatus(status, err.message, "err");
    }
  });

  document.querySelectorAll("[data-log-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-log-filter]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderLogBodyFiltered();
    });
  });
  document.getElementById("debugLogSearchInput")?.addEventListener("input", renderLogBodyFiltered);

  /* ════════════════════════════════════════
     6. REST API EXPLORER
  ════════════════════════════════════════ */
  let lastRestResponseText = "";

  document.getElementById("devRestExplorerBtn")?.addEventListener("click", () => {
    openDevPanel("devRestExplorerPanel");
    refreshOrgInfo();
  });

  document.getElementById("restPresetSelect")?.addEventListener("change", (e) => {
    if (e.target.value) document.getElementById("restEndpointInput").value = e.target.value;
  });

  document.getElementById("sendRestBtn")?.addEventListener("click", async () => {
    const method = document.getElementById("restMethodSelect").value;
    const endpoint = document.getElementById("restEndpointInput").value.trim();
    const body = document.getElementById("restBodyInput").value;
    const status = document.getElementById("restStatus");
    const out = document.getElementById("restResponsePre");
    if (!endpoint) return setStatus(status, "Enter a REST endpoint path.", "err");

    setStatus(status, `${method} ${endpoint}...`, "info");
    try {
      const ctx = await getActiveSfContext();
      const res = await sendBg("DEV_REST_EXPLORER", { origin: ctx.origin, sid: ctx.sid, method, endpoint, body });
      lastRestResponseText = typeof res.data === "string" ? res.data : JSON.stringify(res.data, null, 2);
      out.textContent = lastRestResponseText || "(Empty response)";
      setStatus(status, `${res.status} ${res.statusText} • ${res.elapsedMs} ms`, res.status >= 200 && res.status < 300 ? "ok" : "err");
    } catch (err) {
      setStatus(status, err.message, "err");
    }
  });

  document.getElementById("copyRestJsonBtn")?.addEventListener("click", () => {
    copyClip(lastRestResponseText, document.getElementById("restStatus"), "Copied response");
  });

  document.getElementById("copyRestCurlBtn")?.addEventListener("click", async () => {
    const status = document.getElementById("restStatus");
    try {
      const ctx = await getActiveSfContext();
      const method = document.getElementById("restMethodSelect").value;
      const endpoint = document.getElementById("restEndpointInput").value.trim();
      const body = document.getElementById("restBodyInput").value.trim();
      const curl = `curl -X ${method} "${ctx.origin}${endpoint}" \\\n  -H "Authorization: Bearer <SESSION_ID>" \\\n  -H "Content-Type: application/json"${body && method !== "GET" ? ` \\\n  -d '${body}'` : ""}`;
      copyClip(curl, status, "Copied cURL snippet");
    } catch (err) {
      setStatus(status, err.message, "err");
    }
  });

  /* ════════════════════════════════════════
     7. APEX CLASSES, TRIGGERS & COVERAGE
  ════════════════════════════════════════ */
  let cachedApexCode = null;

  async function loadApexCode() {
    const status = document.getElementById("apexCodeStatus");
    setStatus(status, "Fetching Apex Classes, Triggers & Coverage...", "info");
    try {
      const ctx = await getActiveSfContext();
      const res = await sendBg("DEV_FETCH_APEX_CODE", { origin: ctx.origin, sid: ctx.sid });
      cachedApexCode = { ...res, origin: ctx.origin, sid: ctx.sid };
      setStatus(status, `✓ ${res.classes.length} Classes, ${res.triggers.length} Triggers`, "ok");
      renderApexCodeList();
    } catch (err) {
      setStatus(status, err.message, "err");
    }
  }

  function renderApexCodeList() {
    const listEl = document.getElementById("apexCodeList");
    if (!listEl || !cachedApexCode) return;
    const activeTab = document.querySelector("[data-apex-tab].active")?.dataset.apexTab || "classes";
    const q = (document.getElementById("apexCodeSearchInput")?.value || "").toLowerCase().trim();

    const covMap = {};
    (cachedApexCode.coverage || []).forEach((c) => {
      const covered = c.NumLinesCovered || 0;
      const uncovered = c.NumLinesUncovered || 0;
      const total = covered + uncovered;
      covMap[c.ApexClassOrTriggerId] = {
        covered,
        uncovered,
        pct: total > 0 ? Math.round((covered / total) * 100) : null
      };
    });

    const items = activeTab === "triggers" ? cachedApexCode.triggers : cachedApexCode.classes;
    const filtered = items.filter((it) => !q || it.Name.toLowerCase().includes(q));

    listEl.innerHTML = filtered.slice(0, 150).map((it) => {
      const cov = covMap[it.Id];
      const covBadge = cov && cov.pct !== null
        ? `<span class="dev-badge ${cov.pct >= 75 ? "ok" : "err"}">${cov.pct}% cov</span>`
        : "";
      return `
        <div class="dev-list-item" data-apex-id="${esc(it.Id)}" data-apex-type="${activeTab === "triggers" ? "Trigger" : "Class"}">
          <div>
            <div style="font-weight:600;font-size:12px;">${esc(it.Name)}</div>
            <div style="font-size:10px;color:#57606a;">v${esc(it.ApiVersion)} • ${esc(it.Status)}${it.TableEnumOrId ? ` • On ${esc(it.TableEnumOrId)}` : ""}</div>
          </div>
          <div style="display:flex;gap:4px;align-items:center;">${covBadge}</div>
        </div>`;
    }).join("") || `<div class="sites-empty">No matching Apex items.</div>`;

    listEl.querySelectorAll("[data-apex-id]").forEach((row) => {
      row.addEventListener("click", async () => {
        const status = document.getElementById("apexCodeStatus");
        const viewer = document.getElementById("apexSourceViewer");
        setStatus(status, "Loading source...", "info");
        try {
          const res = await sendBg("DEV_FETCH_APEX_SOURCE", {
            origin: cachedApexCode.origin,
            sid: cachedApexCode.sid,
            itemType: row.dataset.apexType,
            itemId: row.dataset.apexId
          });
          setStatus(status, "", "ok");
          if (viewer && res.record) {
            viewer.style.display = "block";
            viewer.querySelector("#apexSourceTitle").textContent = `${res.record.Name} (v${res.record.ApiVersion})`;
            viewer.querySelector("#apexSourcePre").textContent = res.record.Body || "(Hidden / Managed Package)";
          }
        } catch (err) {
          setStatus(status, err.message, "err");
        }
      });
    });
  }

  document.getElementById("devApexCodeBtn")?.addEventListener("click", () => {
    openDevPanel("devApexCodePanel");
    if (!cachedApexCode) loadApexCode();
  });
  document.getElementById("refreshApexCodeBtn")?.addEventListener("click", loadApexCode);
  document.getElementById("apexCodeSearchInput")?.addEventListener("input", renderApexCodeList);
  document.querySelectorAll("[data-apex-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-apex-tab]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderApexCodeList();
    });
  });
  document.getElementById("copyApexSourceBtn")?.addEventListener("click", () => {
    copyClip(document.getElementById("apexSourcePre")?.textContent || "", document.getElementById("apexCodeStatus"), "Copied Apex source");
  });
  document.getElementById("closeApexSourceBtn")?.addEventListener("click", () => {
    document.getElementById("apexSourceViewer").style.display = "none";
  });

  /* ════════════════════════════════════════
     8. GOVERNOR LIMITS, ASYNC JOBS & DEPLOYMENTS
  ════════════════════════════════════════ */
  async function loadLimitsAndJobs() {
    const status = document.getElementById("limitsJobsStatus");
    const limitsBox = document.getElementById("limitsBarsWrap");
    const jobsBox = document.getElementById("asyncJobsWrap");
    setStatus(status, "Fetching Org Limits, Async Jobs & Deployments...", "info");
    try {
      const ctx = await getActiveSfContext();
      const res = await sendBg("DEV_FETCH_LIMITS_JOBS", { origin: ctx.origin, sid: ctx.sid });
      setStatus(status, "✓ Updated.", "ok");

      const keyLimits = [
        "DailyApiRequests",
        "DailyAsyncApexExecutions",
        "DailyBulkApiBatches",
        "DataStorageMB",
        "FileStorageMB",
        "HourlyTimeBasedWorkflow",
        "SingleEmail"
      ];
      const allLimits = res.limits || {};
      const orderedKeys = [...keyLimits.filter((k) => allLimits[k]), ...Object.keys(allLimits).filter((k) => !keyLimits.includes(k)).slice(0, 10)];

      if (limitsBox) {
        limitsBox.innerHTML = orderedKeys.map((k) => {
          const obj = allLimits[k];
          if (!obj || typeof obj.Max !== "number") return "";
          const used = obj.Max - obj.Remaining;
          const pct = obj.Max > 0 ? Math.min(100, Math.round((used / obj.Max) * 100)) : 0;
          const barClass = pct >= 85 ? "danger" : pct >= 60 ? "warn" : "";
          return `
            <div class="dev-card" style="padding:7px 9px;">
              <div style="display:flex;justify-content:space-between;font-size:11px;">
                <strong>${esc(k)}</strong>
                <span>${used.toLocaleString()} / ${obj.Max.toLocaleString()} (${pct}%)</span>
              </div>
              <div class="limit-bar-bg"><div class="limit-bar-fill ${barClass}" style="width:${pct}%"></div></div>
            </div>`;
        }).join("");
      }

      if (jobsBox) {
        const jobsHtml = (res.jobs || []).map((j) => `
          <div class="dev-list-item" style="cursor:default;">
            <div>
              <div style="font-weight:600;font-size:11px;">${esc(j.JobType)} — ${esc(j.ApexClass?.Name || "System")}</div>
              <div style="font-size:10px;color:#57606a;">Items: ${j.JobItemsProcessed}/${j.TotalJobItems} • Errors: ${j.NumberOfErrors}</div>
            </div>
            <span class="dev-badge ${j.Status === "Completed" ? "ok" : j.Status === "Failed" ? "err" : "blue"}">${esc(j.Status)}</span>
          </div>`).join("");

        const depHtml = (res.deployments || []).map((d) => `
          <div class="dev-list-item" style="cursor:default;">
            <div>
              <div style="font-weight:600;font-size:11px;">Deploy ${esc(d.Id)}</div>
              <div style="font-size:10px;color:#57606a;">${d.NumberComponentsDeployed}/${d.NumberComponentsTotal} components • ${esc(d.CreatedBy?.Name || "")}</div>
            </div>
            <span class="dev-badge ${d.Status === "Succeeded" ? "ok" : d.Status === "Failed" ? "err" : "warn"}">${esc(d.Status)}</span>
          </div>`).join("");

        jobsBox.innerHTML = `
          <div style="font-size:11px;font-weight:700;color:#24292f;">Recent Deployments (${res.deployments.length})</div>
          ${depHtml || `<div class="sites-empty">No recent DeployRequests</div>`}
          <div style="font-size:11px;font-weight:700;color:#24292f;margin-top:6px;">Async Apex Jobs (${res.jobs.length})</div>
          ${jobsHtml || `<div class="sites-empty">No recent AsyncApexJobs</div>`}`;
      }
    } catch (err) {
      setStatus(status, err.message, "err");
    }
  }

  document.getElementById("devLimitsJobsBtn")?.addEventListener("click", () => {
    openDevPanel("devLimitsJobsPanel");
    loadLimitsAndJobs();
  });
  document.getElementById("refreshLimitsJobsBtn")?.addEventListener("click", loadLimitsAndJobs);

  /* ════════════════════════════════════════
     9. SAVED ORGS QUICK SWITCHER (PIN, FILTER, QUICK JUMP, BACKUP)
  ════════════════════════════════════════ */
  function getOrgEnvKind(o) {
    if (o.isSandbox) return "sandbox";
    if (o.orgType === "Developer Edition") return "dev";
    return "prod";
  }

  function renderSavedOrgs() {
    const listEl = document.getElementById("savedOrgsList");
    if (!listEl) return;
    const q = (document.getElementById("orgSwitcherSearchInput")?.value || "").toLowerCase().trim();
    const envFilter = document.querySelector("[data-org-env-filter].active")?.dataset.orgEnvFilter || "all";

    chrome.tabs.query({}, (allTabs) => {
      const openHosts = new Set();
      (allTabs || []).forEach((t) => {
        try {
          if (t.url) openHosts.add(deriveMainDomain(new URL(t.url).origin));
        } catch {}
      });

      chrome.storage.local.get(["sfToolkitSavedOrgs"], (st) => {
        const orgs = Array.isArray(st.sfToolkitSavedOrgs) ? st.sfToolkitSavedOrgs : [];
        const sorted = [...orgs].sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || (b.lastVisited || 0) - (a.lastVisited || 0));
        const filtered = sorted.filter((o) => {
          const kind = getOrgEnvKind(o);
          if (envFilter === "pinned" && !o.pinned) return false;
          if (["prod", "sandbox", "dev"].includes(envFilter) && kind !== envFilter) return false;
          if (q && !(o.name || "").toLowerCase().includes(q) && !(o.origin || "").toLowerCase().includes(q) && !(o.username || "").toLowerCase().includes(q)) {
            return false;
          }
          return true;
        });

        listEl.innerHTML = filtered.length
          ? filtered
              .map((o) => {
                const kind = getOrgEnvKind(o);
                const isLive = openHosts.has(o.origin);
                return `
                  <div class="dev-card" style="padding:8px 10px;gap:6px;">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                      <div style="min-width:0;flex:1;">
                        <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;">
                          <button class="dev-btn" style="padding:1px 5px;font-size:11px;color:${o.pinned ? "#d97706" : "#8c959f"};" data-pin-org="${esc(o.origin)}" title="Pin/Unpin">${o.pinned ? "★" : "☆"}</button>
                          <strong style="font-size:12px;">${esc(o.name)}</strong>
                          <span class="dev-badge ${kind === "prod" ? "err" : kind === "sandbox" ? "ok" : "blue"}">${kind.toUpperCase()}</span>
                          ${isLive ? `<span class="dev-badge ok" title="Open in a Chrome tab right now">OPEN</span>` : ""}
                        </div>
                        <div style="font-size:10px;color:#57606a;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;margin-top:2px;">${esc(o.origin)}${o.username ? ` • ${esc(o.username)}` : ""}</div>
                      </div>
                      <div style="display:flex;gap:3px;">
                        <button class="dev-btn" style="padding:2px 6px;" data-rename-org="${esc(o.origin)}" title="Rename Alias">✎</button>
                        <button class="dev-btn" style="padding:2px 6px;" data-del-org="${esc(o.origin)}" title="Remove">✕</button>
                      </div>
                    </div>
                    <div style="display:flex;gap:4px;flex-wrap:wrap;">
                      <button class="dev-btn primary" style="padding:3px 7px;font-size:10.5px;" data-open-org="${esc(o.origin)}">Home</button>
                      <button class="dev-btn" style="padding:3px 7px;font-size:10.5px;" data-open-setup="${esc(deriveSetupOrigin(o.origin))}">Setup</button>
                      <button class="dev-btn" style="padding:3px 7px;font-size:10.5px;" data-open-console="${esc(o.origin)}">Dev Console</button>
                      <button class="dev-btn" style="padding:3px 7px;font-size:10.5px;" data-open-objmgr="${esc(deriveSetupOrigin(o.origin))}">Obj Mgr</button>
                      <button class="dev-btn" style="padding:3px 7px;font-size:10.5px;" data-open-ws-tool="soql" data-ws-origin="${esc(o.origin)}">SOQL</button>
                      <button class="dev-btn" style="padding:3px 7px;font-size:10.5px;" data-open-ws-tool="editor" data-ws-origin="${esc(o.origin)}">Code</button>
                    </div>
                  </div>`;
              })
              .join("")
          : `<div class="sites-empty">No matching orgs. Visited Salesforce orgs appear here automatically.</div>`;

        listEl.querySelectorAll("[data-open-org]").forEach((b) =>
          b.addEventListener("click", () => chrome.tabs.create({ url: b.dataset.openOrg }))
        );
        listEl.querySelectorAll("[data-open-setup]").forEach((b) =>
          b.addEventListener("click", () => chrome.tabs.create({ url: `${b.dataset.openSetup}/lightning/setup/SetupOneHome/home` }))
        );
        listEl.querySelectorAll("[data-open-console]").forEach((b) =>
          b.addEventListener("click", () => chrome.tabs.create({ url: `${b.dataset.openConsole}/_ui/common/apex/debug/ApexCSIPage` }))
        );
        listEl.querySelectorAll("[data-open-objmgr]").forEach((b) =>
          b.addEventListener("click", () => chrome.tabs.create({ url: `${b.dataset.openObjmgr}/lightning/setup/ObjectManager/home` }))
        );
        listEl.querySelectorAll("[data-open-ws-tool]").forEach((b) =>
          b.addEventListener("click", () => {
            const url = chrome.runtime.getURL(`dev-workspace.html?tool=${encodeURIComponent(b.dataset.openWsTool)}&origin=${encodeURIComponent(b.dataset.wsOrigin)}`);
            chrome.tabs.create({ url });
          })
        );
        listEl.querySelectorAll("[data-pin-org]").forEach((b) =>
          b.addEventListener("click", () => {
            const next = orgs.map((x) => (x.origin === b.dataset.pinOrg ? { ...x, pinned: !x.pinned } : x));
            chrome.storage.local.set({ sfToolkitSavedOrgs: next }, renderSavedOrgs);
          })
        );
        listEl.querySelectorAll("[data-rename-org]").forEach((b) =>
          b.addEventListener("click", () => {
            const cur = orgs.find((x) => x.origin === b.dataset.renameOrg);
            const nextName = window.prompt("Enter custom alias for this org:", cur?.name || "");
            if (!nextName) return;
            const next = orgs.map((x) => (x.origin === b.dataset.renameOrg ? { ...x, name: nextName.trim() } : x));
            chrome.storage.local.set({ sfToolkitSavedOrgs: next }, renderSavedOrgs);
          })
        );
        listEl.querySelectorAll("[data-del-org]").forEach((b) =>
          b.addEventListener("click", () => {
            const next = orgs.filter((x) => x.origin !== b.dataset.delOrg);
            chrome.storage.local.set({ sfToolkitSavedOrgs: next }, renderSavedOrgs);
          })
        );
      });
    });
  }

  document.getElementById("devOrgSwitcherBtn")?.addEventListener("click", () => {
    openDevPanel("devOrgSwitcherPanel");
    renderSavedOrgs();
  });
  document.getElementById("orgSwitcherSearchInput")?.addEventListener("input", renderSavedOrgs);
  document.querySelectorAll("[data-org-env-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-org-env-filter]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderSavedOrgs();
    });
  });

  document.getElementById("exportOrgsJsonBtn")?.addEventListener("click", () => {
    chrome.storage.local.get(["sfToolkitSavedOrgs"], (st) => {
      const orgs = Array.isArray(st.sfToolkitSavedOrgs) ? st.sfToolkitSavedOrgs : [];
      const blob = new Blob([JSON.stringify(orgs, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `sf-toolkit-orgs-${Date.now()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showPopupToast(`Exported ${orgs.length} org(s)`);
    });
  });

  document.getElementById("importOrgsJsonBtn")?.addEventListener("click", () => {
    document.getElementById("importOrgsFileInput")?.click();
  });
  document.getElementById("importOrgsFileInput")?.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(String(reader.result || "[]"));
        if (!Array.isArray(imported)) throw new Error("Invalid JSON");
        chrome.storage.local.get(["sfToolkitSavedOrgs"], (st) => {
          const existing = Array.isArray(st.sfToolkitSavedOrgs) ? st.sfToolkitSavedOrgs : [];
          const map = new Map(existing.map((o) => [o.origin, o]));
          imported.forEach((o) => {
            if (o && o.origin) map.set(o.origin, { ...map.get(o.origin), ...o });
          });
          chrome.storage.local.set({ sfToolkitSavedOrgs: Array.from(map.values()) }, () => {
            renderSavedOrgs();
            showPopupToast(`Imported ${imported.length} org(s)`);
          });
        });
      } catch {
        showPopupToast("Invalid org backup JSON");
      }
    };
    reader.readAsText(file);
  });

  document.getElementById("addCustomOrgBtn")?.addEventListener("click", () => {
    const name = document.getElementById("customOrgNameInput").value.trim();
    const urlRaw = document.getElementById("customOrgUrlInput").value.trim();
    const env = document.getElementById("customOrgEnvSelect").value;
    if (!name || !urlRaw) return;
    let origin = urlRaw;
    if (!origin.startsWith("http")) origin = `https://${origin}`;
    try {
      origin = new URL(origin).origin;
    } catch {
      return;
    }
    chrome.storage.local.get(["sfToolkitSavedOrgs"], (st) => {
      const list = Array.isArray(st.sfToolkitSavedOrgs) ? st.sfToolkitSavedOrgs : [];
      const entry = {
        id: origin,
        name,
        origin,
        isSandbox: env === "sandbox",
        orgType: env === "dev" ? "Developer Edition" : "Production",
        lastVisited: Date.now()
      };
      chrome.storage.local.set(
        { sfToolkitSavedOrgs: [entry, ...list.filter((x) => x.origin !== origin)] },
        renderSavedOrgs
      );
      document.getElementById("customOrgNameInput").value = "";
      document.getElementById("customOrgUrlInput").value = "";
    });
  });
});
