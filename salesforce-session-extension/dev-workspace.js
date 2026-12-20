/**
 * Full-Tab SF Developer & SOQL Workbench
 * Uses dev-background.js message handlers against any open Salesforce org tab.
 */
document.addEventListener("DOMContentLoaded", async () => {
  const params = new URLSearchParams(window.location.search);
  const initialOrigin = params.get("origin") || "";
  const initialTool = params.get("tool") || "soql";

  const esc = (s) =>
    String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  function deriveMainDomain(rawOrigin) {
    if (!rawOrigin) return rawOrigin;
    try {
      const u = new URL(rawOrigin);
      let host = u.hostname;
      if (host.includes(".lightning.force.com")) host = host.replace(".lightning.force.com", ".my.salesforce.com");
      else if (host.includes(".salesforce-setup.com")) host = host.replace(".salesforce-setup.com", ".salesforce.com");
      host = host.replace(".my.my.", ".my.");
      return `${u.protocol}//${host}`;
    } catch {
      return rawOrigin;
    }
  }

  function sendBg(type, payload = {}) {
    return new Promise((resolve, reject) => {
      chrome.runtime.sendMessage({ type, ...payload }, (res) => {
        if (chrome.runtime.lastError) return reject(new Error(chrome.runtime.lastError.message));
        if (!res || !res.ok) return reject(new Error(res?.error || "Request failed"));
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
    el.className = `status-bar ${kind === "ok" ? "ok" : kind === "err" ? "err" : ""}`;
    el.textContent = msg;
    if (kind === "ok" && typeof showWsToast === "function") showWsToast(msg);
  }

  const wsToastEl = document.getElementById("wsToast");
  let wsToastTimer = null;
  function showWsToast(msg) {
    if (!wsToastEl) return;
    wsToastEl.textContent = msg;
    wsToastEl.classList.add("show");
    clearTimeout(wsToastTimer);
    wsToastTimer = setTimeout(() => wsToastEl.classList.remove("show"), 1800);
  }

  function applyWsTheme(isDark) {
    document.body.classList.toggle("dark-theme", Boolean(isDark));
    const btn = document.getElementById("wsThemeToggleBtn");
    if (btn) btn.textContent = isDark ? "Light" : "Dark";
  }
  chrome.storage.local.get(["sfToolkitDarkMode"], (st) => applyWsTheme(Boolean(st.sfToolkitDarkMode)));
  document.getElementById("wsThemeToggleBtn")?.addEventListener("click", () => {
    const next = !document.body.classList.contains("dark-theme");
    chrome.storage.local.set({ sfToolkitDarkMode: next }, () => applyWsTheme(next));
  });

  function applyWsSidebarState(hidden) {
    document.body.classList.toggle("ws-sidebar-hidden", Boolean(hidden));
    const topBtn = document.getElementById("wsToggleSidebarBtn");
    const edBtn = document.getElementById("edToggleTreeBtn");
    if (topBtn) topBtn.textContent = hidden ? "Show Sidebar" : "Hide Sidebar";
    if (edBtn) edBtn.textContent = hidden ? "▶ Show Tree" : "◀ Hide Tree";
  }

  function toggleWsSidebar() {
    const next = !document.body.classList.contains("ws-sidebar-hidden");
    chrome.storage.local.set({ sfToolkitWsSidebarHidden: next }, () => applyWsSidebarState(next));
  }

  chrome.storage.local.get(["sfToolkitWsSidebarHidden"], (st) => applyWsSidebarState(Boolean(st.sfToolkitWsSidebarHidden)));
  document.getElementById("wsToggleSidebarBtn")?.addEventListener("click", toggleWsSidebar);
  document.getElementById("edToggleTreeBtn")?.addEventListener("click", toggleWsSidebar);
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "b") {
      e.preventDefault();
      toggleWsSidebar();
    }
  });

  const hoverTip = document.getElementById("wsHoverTip");
  let tipTimer = null;
  document.addEventListener("mouseover", (e) => {
    const target = e.target?.closest?.("[data-tip]");
    if (!target || !hoverTip) return;
    clearTimeout(tipTimer);
    tipTimer = setTimeout(() => {
      hoverTip.textContent = target.dataset.tip;
      const rect = target.getBoundingClientRect();
      hoverTip.classList.add("show");
      const tipW = hoverTip.offsetWidth || 240;
      const tipH = hoverTip.offsetHeight || 40;
      const left = Math.min(window.innerWidth - tipW - 10, Math.max(8, rect.left));
      const top = rect.bottom + tipH + 10 < window.innerHeight ? rect.bottom + 6 : Math.max(8, rect.top - tipH - 6);
      hoverTip.style.left = `${left}px`;
      hoverTip.style.top = `${top}px`;
    }, 140);
  });
  document.addEventListener("mouseout", (e) => {
    if (e.target?.closest?.("[data-tip]")) {
      clearTimeout(tipTimer);
      hoverTip?.classList.remove("show");
    }
  });
  document.addEventListener("mousedown", () => {
    clearTimeout(tipTimer);
    hoverTip?.classList.remove("show");
  });

  /* ───────── DISCOVER OPEN SALESFORCE ORGS ───────── */
  let availableOrgs = [];
  let activeOrg = null;
  let activeUser = null;

  async function getSidForOrigin(origin) {
    const main = deriveMainDomain(origin);
    const tryUrls = [main, origin];
    for (const u of tryUrls) {
      try {
        const c = await chrome.cookies.get({ url: u, name: "sid" });
        if (c?.value) return c.value;
      } catch {
        // ignore missing host permission on non-matching site URLs
      }
    }
    const all = await chrome.cookies.getAll({ name: "sid" });
    const host = new URL(main).hostname;
    const match = all.find((c) => host.endsWith(c.domain.replace(/^\./, "")) || c.domain.includes(host.split(".")[0]));
    return match?.value || all[0]?.value || null;
  }

  async function discoverSalesforceOrgs() {
    const tabs = await chrome.tabs.query({});
    const seen = new Map();

    for (const t of tabs) {
      if (!t.url || (!t.url.includes("salesforce.com") && !t.url.includes("force.com") && !t.url.includes("salesforce-setup.com"))) {
        continue;
      }
      try {
        const u = new URL(t.url);
        const origin = deriveMainDomain(u.origin);
        if (!seen.has(origin)) {
          const sid = await getSidForOrigin(origin);
          if (sid) seen.set(origin, { origin, sid, title: t.title || origin });
        }
      } catch {
        // ignore invalid URL
      }
    }

    if (initialOrigin && !seen.has(deriveMainDomain(initialOrigin))) {
      const origin = deriveMainDomain(initialOrigin);
      const sid = await getSidForOrigin(origin);
      if (sid) seen.set(origin, { origin, sid, title: origin });
    }

    availableOrgs = Array.from(seen.values());
    const sel = document.getElementById("wsOrgSelect");
    if (sel) {
      sel.innerHTML = availableOrgs.length
        ? availableOrgs.map((o) => `<option value="${esc(o.origin)}">${esc(o.origin)}</option>`).join("")
        : `<option value="">No logged-in Salesforce org tab found</option>`;
      if (initialOrigin && seen.has(deriveMainDomain(initialOrigin))) {
        sel.value = deriveMainDomain(initialOrigin);
      }
    }
    await selectOrg(sel?.value || availableOrgs[0]?.origin || "");
  }

  async function selectOrg(origin) {
    activeOrg = availableOrgs.find((o) => o.origin === origin) || null;
    const pill = document.getElementById("wsEnvPill");
    if (!activeOrg) {
      if (pill) {
        pill.className = "env-pill";
        pill.textContent = "No Salesforce session";
      }
      return;
    }

    try {
      const res = await sendBg("DEV_GET_ORG_INFO", { origin: activeOrg.origin, sid: activeOrg.sid });
      activeUser = res.user;
      const isProd = res.org && !res.org.IsSandbox && res.org.OrganizationType !== "Developer Edition";
      if (pill && res.org) {
        pill.className = `env-pill ${isProd ? "prod" : "sandbox"}`;
        pill.textContent = `${isProd ? "PROD" : res.org.IsSandbox ? "SANDBOX" : "DEV"} • ${res.org.Name}`;
      }
      document.querySelectorAll(".js-ws-prod-warn").forEach((el) => {
        el.style.display = isProd ? "block" : "none";
      });
      window.__wsIsProdOrg = Boolean(isProd);
      loadSObjects();
    } catch (err) {
      if (pill) {
        pill.className = "env-pill";
        pill.textContent = err.message;
      }
    }
  }

  document.getElementById("wsOrgSelect")?.addEventListener("change", (e) => selectOrg(e.target.value));
  document.getElementById("wsRefreshOrgBtn")?.addEventListener("click", discoverSalesforceOrgs);

  /* ───────── TAB NAVIGATION ───────── */
  function switchTab(tabKey) {
    document.querySelectorAll("[data-ws-tab]").forEach((b) => b.classList.toggle("active", b.dataset.wsTab === tabKey));
    document.querySelectorAll(".tool-section").forEach((s) => s.classList.toggle("active", s.id === `ws-${tabKey}`));
    if (tabKey === "logs") loadLogs();
    if (tabKey === "apex" && !cachedApex) loadApex();
    if (tabKey === "limits") loadLimits();
    if (tabKey === "deploy") {
      if (typeof loadDeployments === "function") loadDeployments();
      if (typeof populateDiffOrgs === "function") populateDiffOrgs();
    }
    if (tabKey === "editor" && typeof loadEditorTree === "function") loadEditorTree();
    if (tabKey === "orgs" && typeof renderWsOrgsGrid === "function") renderWsOrgsGrid();
    if (tabKey === "schema" && typeof renderSchemaObjectDropdown === "function") renderSchemaObjectDropdown();
    if (tabKey === "audit" && typeof initAuditCenter === "function") initAuditCenter();
  }

  document.querySelectorAll("[data-ws-tab]").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.wsTab));
  });

  /* ───────── 1. SOQL & SOSL WORKBENCH (BEGINNER + PRO INTELLISENSE) ───────── */
  let allSObjects = [];
  let currentFields = [];
  let activeSoqlDescribe = null;
  const describeCache = new Map();
  const pendingDescribes = new Map();
  let lastRecords = [];
  let lastNextUrl = null;
  let activeSchemaTab = "fields";

  const SOQL_DATE_LITERALS = [
    "TODAY", "YESTERDAY", "TOMORROW", "THIS_WEEK", "LAST_WEEK", "NEXT_WEEK",
    "THIS_MONTH", "LAST_MONTH", "NEXT_MONTH", "THIS_QUARTER", "LAST_QUARTER",
    "THIS_YEAR", "LAST_YEAR", "LAST_N_DAYS:7", "LAST_N_DAYS:30", "LAST_N_DAYS:90"
  ];
  const SOQL_KEYWORDS = [
    "SELECT", "FROM", "WHERE", "AND", "OR", "NOT", "IN", "LIKE", "ORDER BY",
    "ASC", "DESC", "NULLS FIRST", "NULLS LAST", "GROUP BY", "HAVING", "LIMIT",
    "OFFSET", "COUNT()", "COUNT(Id)", "FIELDS(ALL)", "FIELDS(STANDARD)", "FIELDS(CUSTOM)"
  ];

  async function getDescribeCached(objName) {
    if (!objName || !activeOrg) return null;
    const key = objName.toLowerCase();
    if (describeCache.has(key)) return describeCache.get(key);
    if (pendingDescribes.has(key)) return pendingDescribes.get(key);

    const p = sendBg("DEV_DESCRIBE_SOBJECT", {
      origin: activeOrg.origin,
      sid: activeOrg.sid,
      sObjectName: objName
    })
      .then((res) => {
        if (res?.describe) {
          describeCache.set(res.describe.name.toLowerCase(), res.describe);
          return res.describe;
        }
        return null;
      })
      .catch(() => null)
      .finally(() => pendingDescribes.delete(key));

    pendingDescribes.set(key, p);
    return p;
  }

  function detectFromObject(soqlText) {
    // Match top-level FROM <Object> (ignoring subqueries before main FROM where possible)
    const stripped = String(soqlText || "").replace(/\([^()]*\)/g, " ");
    const m = stripped.match(/\bFROM\s+([A-Za-z][A-Za-z0-9_]*)\b/i);
    if (!m) return null;
    const candidate = m[1];
    const known = allSObjects.find((o) => o.name.toLowerCase() === candidate.toLowerCase());
    return known ? known.name : candidate;
  }

  async function syncActiveSoqlObject(objName) {
    const badge = document.getElementById("wsActiveObjBadge");
    if (!objName || !activeOrg) {
      if (badge) badge.textContent = "No Object";
      return;
    }
    if (activeSoqlDescribe && activeSoqlDescribe.name.toLowerCase() === objName.toLowerCase()) {
      return;
    }
    if (badge) badge.textContent = `${objName}...`;
    const desc = await getDescribeCached(objName);
    if (!desc) {
      if (badge) badge.textContent = objName;
      return;
    }
    activeSoqlDescribe = desc;
    currentFields = [...(desc.fields || [])].sort((a, b) => a.name.localeCompare(b.name));
    if (badge) badge.textContent = desc.name;
    const objSel = document.getElementById("wsObjSelect");
    if (objSel && objSel.value !== desc.name) objSel.value = desc.name;
    renderSchemaList();
    populateWhereBuilderFields();
  }

  async function loadSObjects() {
    if (!activeOrg) return;
    const sel = document.getElementById("wsObjSelect");
    try {
      const res = await sendBg("FETCH_ALL_SOBJECTS", { origin: activeOrg.origin, sid: activeOrg.sid });
      allSObjects = (res.records || []).sort((a, b) => a.name.localeCompare(b.name));
      renderSObjectDropdown();
      if (typeof renderExportObjectDropdown === "function") renderExportObjectDropdown();
      if (typeof renderImportObjectDropdown === "function") renderImportObjectDropdown();
      if (typeof renderSchemaObjectDropdown === "function") renderSchemaObjectDropdown();
      const detected = detectFromObject(document.getElementById("wsSoqlInput")?.value);
      if (detected) syncActiveSoqlObject(detected);
    } catch (err) {
      if (sel) sel.innerHTML = `<option value="">Error: ${esc(err.message)}</option>`;
    }
  }

  function renderSObjectDropdown() {
    const sel = document.getElementById("wsObjSelect");
    const q = (document.getElementById("wsObjFilter")?.value || "").toLowerCase().trim();
    const list = allSObjects.filter((o) => !q || o.name.toLowerCase().includes(q) || o.label.toLowerCase().includes(q));
    sel.innerHTML = `<option value="">Select SObject (${list.length})...</option>` +
      list.map((o) => `<option value="${esc(o.name)}">${esc(o.name)} — ${esc(o.label)}</option>`).join("");
    if (activeSoqlDescribe && list.some((o) => o.name === activeSoqlDescribe.name)) {
      sel.value = activeSoqlDescribe.name;
    }
  }

  document.getElementById("wsObjFilter")?.addEventListener("input", renderSObjectDropdown);

  document.getElementById("wsObjSelect")?.addEventListener("change", async (e) => {
    const obj = e.target.value;
    if (!obj || !activeOrg) return;
    document.getElementById("wsSoqlInput").value = `SELECT Id, Name FROM ${obj} LIMIT 50`;
    await syncActiveSoqlObject(obj);
  });

  function renderSchemaList() {
    const listEl = document.getElementById("wsFieldList");
    if (!listEl) return;
    if (!activeSoqlDescribe) {
      listEl.innerHTML = `<div style="color:#64748b;font-size:11px;padding:8px;">Pick an SObject or type <code>FROM Account</code> in the query box.</div>`;
      return;
    }
    const q = (document.getElementById("wsFieldFilter")?.value || "").toLowerCase().trim();

    if (activeSchemaTab === "lookups") {
      const lookups = currentFields.filter((f) => f.relationshipName && f.referenceTo?.length);
      const filtered = lookups.filter((f) => !q || f.relationshipName.toLowerCase().includes(q) || f.label.toLowerCase().includes(q));
      listEl.innerHTML = filtered.length
        ? filtered.map((f) => `
          <div class="field-item" data-add-lookup="${esc(f.relationshipName)}" title="${esc(f.label)} -> ${esc(f.referenceTo.join(", "))}">
            <div>
              <div style="font-family:monospace;font-weight:600;">${esc(f.relationshipName)}.</div>
              <div style="font-size:10px;color:#57606a;">&rarr; ${esc(f.referenceTo.join(", "))}</div>
            </div>
            <span class="badge blue">Lookup</span>
          </div>`).join("")
        : `<div style="padding:10px;color:#64748b;">No parent lookups matched.</div>`;

      listEl.querySelectorAll("[data-add-lookup]").forEach((row) => {
        row.addEventListener("click", () => {
          insertAtSoqlSelectOrCursor(`${row.dataset.addLookup}.`);
          document.getElementById("wsSoqlInput").focus();
          triggerSoqlAutocomplete();
        });
      });
      return;
    }

    if (activeSchemaTab === "children") {
      const children = [...(activeSoqlDescribe.childRelationships || [])].sort((a, b) =>
        a.relationshipName.localeCompare(b.relationshipName)
      );
      const filtered = children.filter(
        (c) => !q || c.relationshipName.toLowerCase().includes(q) || c.childSObject.toLowerCase().includes(q)
      );
      listEl.innerHTML = filtered.length
        ? filtered.map((c) => `
          <div class="field-item" data-add-child="${esc(c.relationshipName)}" title="Child object: ${esc(c.childSObject)} (${esc(c.field)})">
            <div>
              <div style="font-family:monospace;font-weight:600;">${esc(c.relationshipName)}</div>
              <div style="font-size:10px;color:#57606a;">${esc(c.childSObject)}.${esc(c.field)}</div>
            </div>
            <span class="badge">Subquery</span>
          </div>`).join("")
        : `<div style="padding:10px;color:#64748b;">No child relationships matched.</div>`;

      listEl.querySelectorAll("[data-add-child]").forEach((row) => {
        row.addEventListener("click", () => {
          insertFieldIntoSelectClause(`(SELECT Id, Name FROM ${row.dataset.addChild})`);
        });
      });
      return;
    }

    const filtered = currentFields.filter((f) => !q || f.name.toLowerCase().includes(q) || f.label.toLowerCase().includes(q));
    listEl.innerHTML = filtered.map((f) => `
      <div class="field-item" data-add-field="${esc(f.name)}" title="${esc(f.label)}">
        <div style="min-width:0;">
          <div style="font-family:monospace;font-weight:600;overflow:hidden;text-overflow:ellipsis;">${esc(f.name)}</div>
          <div style="font-size:10px;color:#57606a;">${esc(f.label)}</div>
        </div>
        <span class="badge">${esc(f.type)}</span>
      </div>`).join("");
    listEl.querySelectorAll("[data-add-field]").forEach((row) => {
      row.addEventListener("click", () => insertFieldIntoSelectClause(row.dataset.addField));
    });
  }

  document.querySelectorAll("[data-schema-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeSchemaTab = btn.dataset.schemaTab;
      document.querySelectorAll("[data-schema-tab]").forEach((b) => b.classList.toggle("primary", b === btn));
      renderSchemaList();
    });
  });

  function insertFieldIntoSelectClause(fieldExpr) {
    const box = document.getElementById("wsSoqlInput");
    const q = box.value;
    const fromIdx = q.search(/\s+FROM\s+/i);
    if (fromIdx > 0) {
      const selPart = q.slice(0, fromIdx);
      if (selPart.includes(fieldExpr)) return;
      box.value = `${selPart}, ${fieldExpr}${q.slice(fromIdx)}`;
    } else {
      box.value = `${q} ${fieldExpr}`;
    }
  }

  function insertAtSoqlSelectOrCursor(snippet) {
    const box = document.getElementById("wsSoqlInput");
    const start = box.selectionStart ?? box.value.length;
    const end = box.selectionEnd ?? start;
    const before = box.value.slice(0, start);
    const after = box.value.slice(end);
    const needsComma = /\bSELECT\b/i.test(before) && !/\bFROM\b/i.test(before) && !/[,\s(]$/.test(before);
    const insert = (needsComma ? ", " : "") + snippet;
    box.value = before + insert + after;
    const nextPos = before.length + insert.length;
    box.setSelectionRange(nextPos, nextPos);
  }

  document.getElementById("wsFieldFilter")?.addEventListener("input", renderSchemaList);
  document.getElementById("wsSelectAllFieldsBtn")?.addEventListener("click", () => {
    const obj = activeSoqlDescribe?.name || document.getElementById("wsObjSelect").value;
    if (!obj || !currentFields.length) return;
    const safe = currentFields.filter((f) => f.type !== "address" && f.type !== "location" && f.type !== "base64");
    const names = safe.slice(0, 25).map((f) => f.name).join(", ");
    document.getElementById("wsSoqlInput").value = `SELECT ${names} FROM ${obj} LIMIT 50`;
  });

  /* ───────── BEGINNER VISUAL WHERE BUILDER + TEMPLATES + FAVORITES ───────── */
  function populateWhereBuilderFields() {
    const sel = document.getElementById("wsWhereFieldSel");
    if (!sel) return;
    sel.innerHTML = `<option value="">Field...</option>` +
      currentFields.map((f) => `<option value="${esc(f.name)}">${esc(f.name)} (${esc(f.type)})</option>`).join("");
  }

  document.getElementById("wsWhereFieldSel")?.addEventListener("change", (e) => {
    const fieldName = e.target.value;
    const dl = document.getElementById("wsWhereValDatalist");
    if (!dl) return;
    const meta = currentFields.find((f) => f.name === fieldName);
    if (!meta) { dl.innerHTML = ""; return; }
    if (meta.picklistValues?.length) {
      dl.innerHTML = meta.picklistValues.map((v) => `<option value="${esc(v)}">`).join("");
    } else if (meta.type === "date" || meta.type === "datetime") {
      dl.innerHTML = SOQL_DATE_LITERALS.map((d) => `<option value="${esc(d)}">`).join("");
    } else if (meta.type === "boolean") {
      dl.innerHTML = `<option value="true"><option value="false">`;
    } else {
      dl.innerHTML = "";
    }
  });

  document.getElementById("wsAddWhereBtn")?.addEventListener("click", () => {
    const field = document.getElementById("wsWhereFieldSel").value;
    const op = document.getElementById("wsWhereOpSel").value.trim();
    const rawVal = document.getElementById("wsWhereValInput").value.trim();
    const box = document.getElementById("wsSoqlInput");
    if (!field) return;

    const meta = currentFields.find((f) => f.name === field);
    let cond = "";
    if (op === "= null" || op === "!= null") {
      cond = `${field} ${op}`;
    } else if (op === "IN") {
      const items = rawVal.split(",").map((s) => s.trim()).filter(Boolean).map((s) => {
        if (meta && ["int", "double", "currency", "percent", "boolean"].includes(meta.type)) return s;
        return `'${s.replace(/'/g, "\\'")}'`;
      });
      cond = `${field} IN (${items.join(", ") || "''"})`;
    } else if (op === "LIKE") {
      const v = rawVal.includes("%") ? rawVal : `%${rawVal}%`;
      cond = `${field} LIKE '${v.replace(/'/g, "\\'")}'`;
    } else {
      const isDateLit = SOQL_DATE_LITERALS.includes(rawVal.toUpperCase()) || /^LAST_N_DAYS:\d+$/i.test(rawVal);
      const isNumOrBool = meta && ["int", "double", "currency", "percent", "boolean"].includes(meta.type);
      const formattedVal = isDateLit || isNumOrBool ? rawVal : `'${rawVal.replace(/'/g, "\\'")}'`;
      cond = `${field} ${op} ${formattedVal}`;
    }

    let q = box.value.trim();
    const tailMatch = q.match(/\s+(ORDER\s+BY|GROUP\s+BY|LIMIT|OFFSET)\b/i);
    const insertIdx = tailMatch ? tailMatch.index : q.length;
    const head = q.slice(0, insertIdx);
    const tail = q.slice(insertIdx);
    if (/\bWHERE\b/i.test(head)) {
      box.value = `${head} AND ${cond}${tail}`;
    } else {
      box.value = `${head} WHERE ${cond}${tail}`;
    }
  });

  document.getElementById("wsQuickLimitSel")?.addEventListener("change", (e) => {
    const lim = e.target.value;
    if (!lim) return;
    const box = document.getElementById("wsSoqlInput");
    let q = box.value.trim();
    if (/\bLIMIT\s+\d+/i.test(q)) {
      q = q.replace(/\bLIMIT\s+\d+/i, `LIMIT ${lim}`);
    } else {
      q = `${q} LIMIT ${lim}`;
    }
    box.value = q;
    e.target.value = "";
  });

  document.getElementById("wsSoqlTemplates")?.addEventListener("change", (e) => {
    const tpl = e.target.value;
    if (!tpl) return;
    const obj = activeSoqlDescribe?.name || document.getElementById("wsObjSelect").value || "Account";
    const hasName = currentFields.some((f) => f.name === "Name");
    const mainField = hasName ? "Id, Name" : "Id";
    const box = document.getElementById("wsSoqlInput");
    if (tpl === "recent") box.value = `SELECT ${mainField}, CreatedDate FROM ${obj} ORDER BY CreatedDate DESC LIMIT 25`;
    else if (tpl === "today") box.value = `SELECT ${mainField}, CreatedDate FROM ${obj} WHERE CreatedDate = TODAY ORDER BY CreatedDate DESC LIMIT 50`;
    else if (tpl === "week") box.value = `SELECT ${mainField}, LastModifiedDate FROM ${obj} WHERE LastModifiedDate = THIS_WEEK ORDER BY LastModifiedDate DESC LIMIT 50`;
    else if (tpl === "count") box.value = `SELECT COUNT() FROM ${obj}`;
    else if (tpl === "mine") box.value = `SELECT ${mainField}, CreatedDate FROM ${obj} WHERE OwnerId = '${activeUser?.Id || ""}' LIMIT 50`;
    else if (tpl === "fields_all") box.value = `SELECT FIELDS(STANDARD) FROM ${obj} LIMIT 25`;
    e.target.value = "";
  });

  document.getElementById("wsFormatSoqlBtn")?.addEventListener("click", () => {
    const box = document.getElementById("wsSoqlInput");
    let q = box.value.replace(/\s+/g, " ").trim();
    q = q
      .replace(/\s+\bFROM\b\s+/i, "\nFROM ")
      .replace(/\s+\bWHERE\b\s+/i, "\nWHERE ")
      .replace(/\s+\bAND\b\s+/gi, "\n  AND ")
      .replace(/\s+\bOR\b\s+/gi, "\n  OR ")
      .replace(/\s+\bGROUP BY\b\s+/i, "\nGROUP BY ")
      .replace(/\s+\bORDER BY\b\s+/i, "\nORDER BY ")
      .replace(/\s+\bLIMIT\b\s+/i, "\nLIMIT ");
    box.value = q;
  });

  function loadFavorites() {
    const sel = document.getElementById("wsSoqlFavorites");
    if (!sel) return;
    chrome.storage.local.get(["sfToolkitSoqlFavorites"], (st) => {
      const favs = Array.isArray(st.sfToolkitSoqlFavorites) ? st.sfToolkitSoqlFavorites : [];
      sel.innerHTML = `<option value="">Saved Favorites (${favs.length})...</option>` +
        favs.map((f) => `<option value="${esc(f.query)}">${esc(f.label)}</option>`).join("");
    });
  }

  document.getElementById("wsSaveFavBtn")?.addEventListener("click", () => {
    const q = document.getElementById("wsSoqlInput").value.trim();
    if (!q) return;
    const label = window.prompt("Favorite query name:", `${activeSoqlDescribe?.name || "SOQL"} Query`);
    if (!label) return;
    chrome.storage.local.get(["sfToolkitSoqlFavorites"], (st) => {
      const favs = Array.isArray(st.sfToolkitSoqlFavorites) ? st.sfToolkitSoqlFavorites : [];
      const next = [{ label: label.trim(), query: q }, ...favs.filter((f) => f.label !== label.trim())].slice(0, 30);
      chrome.storage.local.set({ sfToolkitSoqlFavorites: next }, () => {
        loadFavorites();
        setStatus(document.getElementById("wsSoqlStatus"), `Saved "${label.trim()}" to Favorites.`, "ok");
      });
    });
  });

  document.getElementById("wsSoqlFavorites")?.addEventListener("change", (e) => {
    if (e.target.value) {
      document.getElementById("wsSoqlInput").value = e.target.value;
      const obj = detectFromObject(e.target.value);
      if (obj) syncActiveSoqlObject(obj);
    }
  });

  document.getElementById("wsExportFavsBtn")?.addEventListener("click", () => {
    chrome.storage.local.get(["sfToolkitSoqlFavorites"], (st) => {
      const favs = Array.isArray(st.sfToolkitSoqlFavorites) ? st.sfToolkitSoqlFavorites : [];
      downloadFile(`sf-toolkit-soql-favorites-${Date.now()}.json`, JSON.stringify(favs, null, 2), "application/json");
      showWsToast(`Exported ${favs.length} favorite query(s)`);
    });
  });

  document.getElementById("wsImportFavsBtn")?.addEventListener("click", () => {
    document.getElementById("wsImportFavsInput")?.click();
  });

  document.getElementById("wsImportFavsInput")?.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const arr = JSON.parse(String(reader.result || "[]"));
        if (!Array.isArray(arr)) throw new Error("Invalid JSON");
        chrome.storage.local.get(["sfToolkitSoqlFavorites"], (st) => {
          const existing = Array.isArray(st.sfToolkitSoqlFavorites) ? st.sfToolkitSoqlFavorites : [];
          const map = new Map(existing.map((f) => [f.label, f]));
          arr.forEach((f) => {
            if (f?.label && f?.query) map.set(f.label, f);
          });
          chrome.storage.local.set({ sfToolkitSoqlFavorites: Array.from(map.values()) }, () => {
            loadFavorites();
            showWsToast(`Imported ${arr.length} favorite(s)`);
          });
        });
      } catch {
        showWsToast("Invalid favorites JSON");
      }
    };
    reader.readAsText(file);
  });

  /* ───────── LIVE CONTEXT-AWARE SOQL INTELLISENSE ───────── */
  const suggestBox = document.getElementById("wsSoqlSuggestBox");
  let currentSuggestions = [];
  let suggestIndex = 0;

  function hideSuggestions() {
    if (suggestBox) suggestBox.classList.remove("open");
    currentSuggestions = [];
  }

  async function resolveDotWalkDescribe(baseDesc, relParts) {
    let curDesc = baseDesc;
    for (const rel of relParts) {
      if (!curDesc) return null;
      const match = (curDesc.fields || []).find(
        (f) => f.relationshipName && f.relationshipName.toLowerCase() === rel.toLowerCase()
      );
      if (!match || !match.referenceTo?.length) return null;
      curDesc = await getDescribeCached(match.referenceTo[0]);
    }
    return curDesc;
  }

  async function computeSoqlSuggestions(text, cursorPos) {
    const mode = document.getElementById("wsSoqlMode")?.value || "soql";
    if (mode === "sosl") return [];

    const before = text.slice(0, cursorPos);
    const tokMatch = before.match(/([A-Za-z0-9_.']*)$/);
    const token = tokMatch ? tokMatch[1] : "";
    const tokenStart = cursorPos - token.length;
    const prefixBeforeToken = before.slice(0, tokenStart);

    // 1. Subquery FROM (SELECT ... FROM <child>)
    const openSubq = before.match(/\(\s*SELECT\b[\s\S]*\bFROM\s+([A-Za-z0-9_]*)$/i);
    if (openSubq && activeSoqlDescribe?.childRelationships?.length) {
      const q = openSubq[1].toLowerCase();
      return activeSoqlDescribe.childRelationships
        .filter((c) => c.relationshipName.toLowerCase().includes(q) || c.childSObject.toLowerCase().includes(q))
        .slice(0, 20)
        .map((c) => ({
          kind: "CHILD",
          kindCls: "lookup",
          label: c.relationshipName,
          meta: `${c.childSObject}.${c.field}`,
          insertText: c.relationshipName,
          replaceStart: cursorPos - openSubq[1].length,
          replaceEnd: cursorPos
        }));
    }

    // 2. Top-level FROM <SObject>
    const fromMatch = before.match(/\bFROM\s+([A-Za-z0-9_]*)$/i);
    if (fromMatch) {
      const q = fromMatch[1].toLowerCase();
      return allSObjects
        .filter((o) => o.name.toLowerCase().includes(q) || o.label.toLowerCase().includes(q))
        .sort((a, b) => {
          const ap = a.name.toLowerCase().startsWith(q) ? 0 : 1;
          const bp = b.name.toLowerCase().startsWith(q) ? 0 : 1;
          return ap - bp || a.name.localeCompare(b.name);
        })
        .slice(0, 20)
        .map((o) => ({
          kind: "OBJ",
          kindCls: "obj",
          label: o.name,
          meta: o.label,
          insertText: o.name,
          replaceStart: cursorPos - fromMatch[1].length,
          replaceEnd: cursorPos
        }));
    }

    // Ensure active FROM object is described
    const detectedObj = detectFromObject(text);
    if (detectedObj && (!activeSoqlDescribe || activeSoqlDescribe.name.toLowerCase() !== detectedObj.toLowerCase())) {
      await syncActiveSoqlObject(detectedObj);
    }

    // 3. Dot-Walk Relationship (e.g. Account.Ind or Owner.Email)
    if (token.includes(".") && activeSoqlDescribe) {
      const parts = token.split(".");
      const partialField = parts.pop() || "";
      const targetDesc = await resolveDotWalkDescribe(activeSoqlDescribe, parts);
      if (targetDesc) {
        const q = partialField.toLowerCase();
        const fMatches = (targetDesc.fields || [])
          .filter((f) => f.name.toLowerCase().includes(q) || f.label.toLowerCase().includes(q))
          .sort((a, b) => (a.name.toLowerCase().startsWith(q) ? 0 : 1) - (b.name.toLowerCase().startsWith(q) ? 0 : 1) || a.name.localeCompare(b.name))
          .slice(0, 22)
          .map((f) => ({
            kind: f.type,
            kindCls: "",
            label: f.name,
            meta: `${targetDesc.name} • ${f.label}`,
            insertText: f.name,
            replaceStart: cursorPos - partialField.length,
            replaceEnd: cursorPos
          }));
        return fMatches;
      }
    }

    // 4. WHERE <Field> <OP> <Value> -> suggest Picklist values / Date Literals / Booleans
    const whereValMatch = before.match(/\bWHERE\b[\s\S]*\b([A-Za-z0-9_.]+)\s*(=|!=|LIKE|>=|<=|>|<|IN)\s*('?[^'\s,()]*)$/i);
    if (whereValMatch && activeSoqlDescribe) {
      const fName = whereValMatch[1];
      const typed = whereValMatch[3].replace(/^'/, "").toLowerCase();
      const meta = (activeSoqlDescribe.fields || []).find((f) => f.name.toLowerCase() === fName.toLowerCase());
      const repStart = cursorPos - whereValMatch[3].length;
      if (meta?.picklistValues?.length) {
        return meta.picklistValues
          .filter((v) => v.toLowerCase().includes(typed))
          .slice(0, 20)
          .map((v) => ({
            kind: "VAL",
            kindCls: "val",
            label: `'${v}'`,
            meta: `Picklist (${meta.name})`,
            insertText: `'${v}'`,
            replaceStart: repStart,
            replaceEnd: cursorPos
          }));
      }
      if (meta && (meta.type === "date" || meta.type === "datetime")) {
        return SOQL_DATE_LITERALS
          .filter((d) => d.toLowerCase().includes(typed))
          .slice(0, 16)
          .map((d) => ({
            kind: "DATE",
            kindCls: "val",
            label: d,
            meta: `SOQL Date Literal`,
            insertText: d,
            replaceStart: repStart,
            replaceEnd: cursorPos
          }));
      }
      if (meta?.type === "boolean") {
        return ["true", "false"]
          .filter((b) => b.includes(typed))
          .map((b) => ({
            kind: "BOOL",
            kindCls: "val",
            label: b,
            meta: "Boolean",
            insertText: b,
            replaceStart: repStart,
            replaceEnd: cursorPos
          }));
      }
    }

    // 5. WHERE <Field> <space> -> suggest Operators
    const afterWhereField = before.match(/\b(?:WHERE|AND|OR)\s+([A-Za-z0-9_.]+)\s+$/i);
    if (afterWhereField && !/^(AND|OR|NOT)$/i.test(afterWhereField[1])) {
      return ["=", "!=", "LIKE '%'", "IN ('')", "= null", "!= null", ">", "<"].map((op) => ({
        kind: "OP",
        kindCls: "kw",
        label: op,
        meta: "Operator",
        insertText: op,
        replaceStart: cursorPos,
        replaceEnd: cursorPos
      }));
    }

    // 6. General Field / Relationship / Keyword Suggestions
    const q = token.toLowerCase();
    const items = [];

    if (activeSoqlDescribe) {
      const fields = activeSoqlDescribe.fields || [];
      // Parent lookups first if typing prefix matches relationshipName
      fields
        .filter((f) => f.relationshipName && f.referenceTo?.length && f.relationshipName.toLowerCase().includes(q))
        .slice(0, 8)
        .forEach((f) => {
          items.push({
            kind: "LOOKUP",
            kindCls: "lookup",
            label: `${f.relationshipName}.`,
            meta: `-> ${f.referenceTo.join(", ")}`,
            insertText: `${f.relationshipName}.`,
            replaceStart: tokenStart,
            replaceEnd: cursorPos,
            keepOpen: true
          });
        });

      fields
        .filter((f) => f.name.toLowerCase().includes(q) || f.label.toLowerCase().includes(q))
        .sort((a, b) => (a.name.toLowerCase().startsWith(q) ? 0 : 1) - (b.name.toLowerCase().startsWith(q) ? 0 : 1) || a.name.localeCompare(b.name))
        .slice(0, 20)
        .forEach((f) => {
          items.push({
            kind: f.type,
            kindCls: "",
            label: f.name,
            meta: f.label,
            insertText: f.name,
            replaceStart: tokenStart,
            replaceEnd: cursorPos
          });
        });
    }

    if (token.length > 0 || /\s$/.test(prefixBeforeToken)) {
      SOQL_KEYWORDS.filter((kw) => !q || kw.toLowerCase().startsWith(q))
        .slice(0, 6)
        .forEach((kw) => {
          items.push({
            kind: "KEY",
            kindCls: "kw",
            label: kw,
            meta: "SOQL Keyword",
            insertText: kw,
            replaceStart: tokenStart,
            replaceEnd: cursorPos
          });
        });
    }

    return items.slice(0, 25);
  }

  function renderSuggestions() {
    if (!suggestBox) return;
    if (!currentSuggestions.length) {
      hideSuggestions();
      return;
    }
    if (suggestIndex >= currentSuggestions.length) suggestIndex = 0;

    suggestBox.innerHTML =
      currentSuggestions
        .map(
          (item, i) => `
        <div class="soql-suggest-item ${i === suggestIndex ? "active" : ""}" data-sugg-idx="${i}">
          <div class="soql-suggest-main">
            <span class="soql-kind ${esc(item.kindCls)}">${esc(item.kind)}</span>
            <span class="soql-suggest-name">${esc(item.label)}</span>
          </div>
          <span class="soql-suggest-meta">${esc(item.meta)}</span>
        </div>`
        )
        .join("") +
      `<div class="soql-suggest-footer">${esc(currentSuggestions[suggestIndex]?.meta || "")} &bull; ↑↓ Navigate &bull; Tab/Enter Accept &bull; Esc Close</div>`;

    suggestBox.classList.add("open");
    const activeRow = suggestBox.querySelector(".soql-suggest-item.active");
    if (activeRow) activeRow.scrollIntoView({ block: "nearest" });

    suggestBox.querySelectorAll("[data-sugg-idx]").forEach((row) => {
      row.addEventListener("mousedown", (e) => {
        e.preventDefault();
        acceptSuggestion(currentSuggestions[Number(row.dataset.suggIdx)]);
      });
    });
  }

  function acceptSuggestion(item) {
    if (!item) return;
    const box = document.getElementById("wsSoqlInput");
    const val = box.value;
    const nextVal = val.slice(0, item.replaceStart) + item.insertText + val.slice(item.replaceEnd);
    box.value = nextVal;
    const pos = item.replaceStart + item.insertText.length;
    box.setSelectionRange(pos, pos);
    box.focus();

    if (item.kind === "OBJ") {
      syncActiveSoqlObject(item.insertText);
    }
    if (item.keepOpen) {
      triggerSoqlAutocomplete();
    } else {
      hideSuggestions();
    }
  }

  async function triggerSoqlAutocomplete() {
    const box = document.getElementById("wsSoqlInput");
    if (!box) return;
    const suggestions = await computeSoqlSuggestions(box.value, box.selectionStart ?? box.value.length);
    currentSuggestions = suggestions;
    suggestIndex = 0;
    renderSuggestions();
  }

  function updateSoqlHintBar(q) {
    const bar = document.getElementById("wsSoqlHintBar");
    if (!bar) return;
    const mode = document.getElementById("wsSoqlMode")?.value || "soql";
    if (mode === "sosl") {
      bar.style.display = "none";
      return;
    }
    const hints = [];
    if (/\bSELECT\s+\*/i.test(q)) hints.push("SOQL does not support SELECT *. Use FIELDS(ALL) LIMIT 200 or pick fields from the left panel.");
    if (/\bSELECT\b/i.test(q) && !/\bFROM\b/i.test(q)) hints.push("Add FROM <ObjectName> (e.g. FROM Account) so field suggestions know which object to load.");
    if (/\bWHERE\b[\s\S]*==/.test(q)) hints.push("SOQL uses single '=' for equality, not '=='.");
    if (/\bWHERE\b[\s\S]*"[^"]*"/.test(q)) hints.push("SOQL string values must use single quotes ('value'), not double quotes.");
    if (/\bLIKE\s+'[^%_']+'/i.test(q)) hints.push("Tip: Add % wildcards with LIKE (e.g. LIKE '%Acme%') for partial text matching.");

    if (hints.length) {
      bar.style.display = "block";
      bar.textContent = `Tip: ${hints[0]}`;
    } else {
      bar.style.display = "none";
    }
  }

  const wsSoqlInput = document.getElementById("wsSoqlInput");
  wsSoqlInput?.addEventListener("input", () => {
    updateSoqlHintBar(wsSoqlInput.value);
    const obj = detectFromObject(wsSoqlInput.value);
    if (obj) syncActiveSoqlObject(obj);
    triggerSoqlAutocomplete();
  });
  wsSoqlInput?.addEventListener("blur", () => setTimeout(hideSuggestions, 150));

  function loadHistory() {
    const sel = document.getElementById("wsSoqlHistory");
    chrome.storage.local.get(["sfToolkitSoqlHistory"], (st) => {
      const hist = Array.isArray(st.sfToolkitSoqlHistory) ? st.sfToolkitSoqlHistory : [];
      sel.innerHTML = `<option value="">Recent queries (${hist.length})...</option>` +
        hist.map((q) => `<option value="${esc(q)}">${esc(q.slice(0, 90))}</option>`).join("");
    });
  }

  function saveHistory(q) {
    chrome.storage.local.get(["sfToolkitSoqlHistory"], (st) => {
      const hist = Array.isArray(st.sfToolkitSoqlHistory) ? st.sfToolkitSoqlHistory : [];
      const next = [q, ...hist.filter((x) => x !== q)].slice(0, 25);
      chrome.storage.local.set({ sfToolkitSoqlHistory: next }, loadHistory);
    });
  }

  document.getElementById("wsSoqlHistory")?.addEventListener("change", (e) => {
    if (e.target.value) {
      document.getElementById("wsSoqlInput").value = e.target.value;
      const obj = detectFromObject(e.target.value);
      if (obj) syncActiveSoqlObject(obj);
    }
  });

  let soqlSortCol = null;
  let soqlSortAsc = true;
  let selectedSoqlIndices = new Set();

  /* ───────── FLOATING ID ACTION MENU (HOVER / CLICK) ───────── */
  const idActionMenu = document.getElementById("wsIdActionMenu");
  let idMenuTargetId = null;
  let idMenuCloseTimer = null;

  function openIdActionMenu(anchorEl, recordId) {
    if (!idActionMenu || !anchorEl || !recordId) return;
    clearTimeout(idMenuCloseTimer);
    idMenuTargetId = recordId;
    const rect = anchorEl.getBoundingClientRect();
    idActionMenu.classList.add("open");
    const mw = idActionMenu.offsetWidth || 195;
    const mh = idActionMenu.offsetHeight || 160;
    const left = Math.min(window.innerWidth - mw - 10, Math.max(8, rect.left));
    const top = rect.bottom + mh + 10 < window.innerHeight ? rect.bottom + 4 : Math.max(8, rect.top - mh - 4);
    idActionMenu.style.left = `${left}px`;
    idActionMenu.style.top = `${top}px`;
  }

  function scheduleIdMenuClose() {
    clearTimeout(idMenuCloseTimer);
    idMenuCloseTimer = setTimeout(() => {
      idActionMenu?.classList.remove("open");
    }, 220);
  }

  idActionMenu?.addEventListener("mouseenter", () => clearTimeout(idMenuCloseTimer));
  idActionMenu?.addEventListener("mouseleave", scheduleIdMenuClose);
  document.addEventListener("click", (e) => {
    if (!e.target?.closest?.("#wsIdActionMenu") && !e.target?.closest?.("[data-sf-id]")) {
      idActionMenu?.classList.remove("open");
    }
  });

  idActionMenu?.querySelectorAll("[data-id-act]").forEach((item) => {
    item.addEventListener("click", async () => {
      const act = item.dataset.idAct;
      const id = idMenuTargetId;
      idActionMenu.classList.remove("open");
      if (!id) return;

      if (act === "copy") {
        navigator.clipboard.writeText(id);
        showWsToast(`Copied ID: ${id}`);
      } else if (act === "open") {
        if (activeOrg) chrome.tabs.create({ url: `${activeOrg.origin}/${id}` });
      } else if (act === "show") {
        switchTab("record");
        const inp = document.getElementById("wsRecordIdInput");
        if (inp) inp.value = id;
        document.getElementById("wsInspectRecordBtn")?.click();
      } else if (act === "query") {
        const prefix = id.slice(0, 3);
        let objName = allSObjects.find((o) => o.keyPrefix === prefix)?.name || null;
        if (!objName && activeOrg) {
          try {
            const res = await sendBg("DEV_FETCH_RECORD_DATA", { origin: activeOrg.origin, sid: activeOrg.sid, recordId: id });
            objName = res.sObjectName;
          } catch {}
        }
        if (objName) {
          const desc = await getDescribeCached(objName);
          const hasName = desc?.fields?.some((f) => f.name === "Name");
          const fields = hasName ? "Id, Name, CreatedDate, LastModifiedDate" : "Id, CreatedDate, LastModifiedDate";
          const box = document.getElementById("wsSoqlInput");
          if (box) {
            box.value = `SELECT ${fields} FROM ${objName} WHERE Id = '${id}'`;
            syncActiveSoqlObject(objName);
            runSoql();
          }
        } else {
          showWsToast(`Could not resolve SObject for prefix ${prefix}`);
        }
      }
    });
  });

  function updateSoqlSelectionBar() {
    const bar = document.getElementById("wsSoqlSelectionBar");
    const cnt = document.getElementById("wsSoqlSelCount");
    if (!bar || !cnt) return;
    const count = selectedSoqlIndices.size;
    bar.classList.toggle("show", count > 0);
    cnt.textContent = `${count} record(s) selected`;
  }

  function getSelectedSoqlRecords() {
    return Array.from(selectedSoqlIndices)
      .sort((a, b) => a - b)
      .map((i) => lastRecords[i])
      .filter(Boolean);
  }

  document.getElementById("wsSelExportCsvBtn")?.addEventListener("click", () => {
    const sel = getSelectedSoqlRecords();
    if (!sel.length) return;
    const flat = sel.map((r) => flattenRecord(r));
    const cols = Array.from(new Set(flat.flatMap((r) => Object.keys(r))));
    downloadFile(`selected-records-${Date.now()}.csv`, toExcelCsv(flat, cols), "text/csv;charset=utf-8;");
    showWsToast(`Exported ${sel.length} selected record(s)`);
  });

  document.getElementById("wsSelCopyIdsBtn")?.addEventListener("click", () => {
    const ids = getSelectedSoqlRecords().map((r) => r.Id).filter(Boolean);
    if (!ids.length) return showWsToast("No Id column in selected rows");
    navigator.clipboard.writeText(ids.join("\n"));
    showWsToast(`Copied ${ids.length} ID(s)`);
  });

  document.getElementById("wsSelCopyInBtn")?.addEventListener("click", () => {
    const ids = getSelectedSoqlRecords().map((r) => r.Id).filter(Boolean);
    if (!ids.length) return showWsToast("No Id column in selected rows");
    navigator.clipboard.writeText(`(${ids.map((id) => `'${id}'`).join(", ")})`);
    showWsToast(`Copied IN (${ids.length} IDs) clause`);
  });

  document.getElementById("wsSelDeleteBtn")?.addEventListener("click", async () => {
    if (!activeOrg) return;
    const sel = getSelectedSoqlRecords();
    const ids = sel.map((r) => r.Id).filter(Boolean);
    if (!ids.length) return showWsToast("Query must include Id column to delete");
    if (window.__wsIsProdOrg) {
      const typed = window.prompt(`PRODUCTION WARNING: Type DELETE to permanently delete ${ids.length} record(s):`);
      if (typed !== "DELETE") return;
    } else if (!window.confirm(`Delete ${ids.length} selected record(s)?`)) {
      return;
    }

    const status = document.getElementById("wsSoqlStatus");
    setStatus(status, `Deleting ${ids.length} record(s)...`, "info");
    try {
      let deleted = 0;
      let failed = 0;
      for (let i = 0; i < ids.length; i += 200) {
        const chunk = ids.slice(i, i + 200).map((Id) => ({ Id }));
        const res = await sendBg("DEV_DATA_IMPORT_BATCH", {
          origin: activeOrg.origin,
          sid: activeOrg.sid,
          operation: "delete",
          sObjectName: activeSoqlDescribe?.name || "",
          allOrNone: false,
          records: chunk
        });
        (res.results || []).forEach((r) => (r.success ? deleted++ : failed++));
      }
      setStatus(status, `Deleted ${deleted} record(s)${failed ? `, ${failed} failed` : ""}.`, failed ? "err" : "ok");
      runSoql();
    } catch (err) {
      setStatus(status, err.message, "err");
    }
  });

  function openRowJsonModal(record, rowNum) {
    const bd = document.getElementById("wsRowModalBackdrop");
    const pre = document.getElementById("wsRowModalPre");
    const title = document.getElementById("wsRowModalTitle");
    if (!bd || !pre) return;
    const clean = { ...record };
    delete clean.attributes;
    title.textContent = `Record #${rowNum}${record.Id ? ` (${record.Id})` : ""}`;
    pre.textContent = JSON.stringify(clean, null, 2);
    bd.classList.add("open");
  }

  document.getElementById("wsRowModalCloseBtn")?.addEventListener("click", () => {
    document.getElementById("wsRowModalBackdrop")?.classList.remove("open");
  });
  document.getElementById("wsRowModalBackdrop")?.addEventListener("click", (e) => {
    if (e.target.id === "wsRowModalBackdrop") e.target.classList.remove("open");
  });
  document.getElementById("wsRowModalCopyBtn")?.addEventListener("click", () => {
    navigator.clipboard.writeText(document.getElementById("wsRowModalPre")?.textContent || "");
  });

  function renderSoqlResults() {
    const wrap = document.getElementById("wsSoqlTableWrap");
    const filter = (document.getElementById("wsResultFilter")?.value || "").toLowerCase().trim();
    let rows = filter
      ? lastRecords.filter((r) => JSON.stringify(r).toLowerCase().includes(filter))
      : [...lastRecords];

    if (soqlSortCol) {
      rows.sort((a, b) => {
        const av = a[soqlSortCol] ?? "";
        const bv = b[soqlSortCol] ?? "";
        const cmp = String(av).localeCompare(String(bv), undefined, { numeric: true });
        return soqlSortAsc ? cmp : -cmp;
      });
    }

    if (!rows.length) {
      wrap.innerHTML = `<div style="padding:20px;text-align:center;color:#64748b;">0 records to display.</div>`;
      updateSoqlSelectionBar();
      return;
    }
    const cols = Array.from(new Set(rows.flatMap((r) => Object.keys(r).filter((k) => k !== "attributes"))));
    const fmt = (val) => {
      if (val === null || val === undefined) return `<span style="color:#94a3b8;">null</span>`;
      if (typeof val === "object") {
        if (Array.isArray(val.records)) {
          return esc(`[${val.totalSize ?? val.records.length} child record(s)]`);
        }
        const sub = { ...val };
        delete sub.attributes;
        return esc(JSON.stringify(sub));
      }
      const str = String(val);
      if (/^[a-zA-Z0-9]{15,18}$/.test(str)) {
        return `<span class="sf-link" data-sf-id="${esc(str)}">${esc(str)}</span>`;
      }
      return esc(str);
    };

    const allChecked = rows.length > 0 && rows.every((r) => selectedSoqlIndices.has(lastRecords.indexOf(r)));

    wrap.innerHTML = `
      <table>
        <thead>
          <tr>
            <th style="width:32px;text-align:center;"><input type="checkbox" id="wsSoqlSelectAll" ${allChecked ? "checked" : ""} data-tip="Select / deselect all visible rows."></th>
            <th data-tip="Click any row number to inspect its full JSON.">Row</th>
            ${cols.map((c) => `<th class="sortable" data-sort-col="${esc(c)}" data-tip="Click to sort by ${esc(c)}">${esc(c)}${soqlSortCol === c ? (soqlSortAsc ? " ▲" : " ▼") : ""}</th>`).join("")}
          </tr>
        </thead>
        <tbody>
          ${rows
            .map((r, idx) => {
              const origIdx = lastRecords.indexOf(r);
              const chk = selectedSoqlIndices.has(origIdx) ? "checked" : "";
              return `<tr>
                <td style="text-align:center;"><input type="checkbox" data-row-chk="${origIdx}" ${chk}></td>
                <td><span class="sf-link" data-view-row="${idx}">${idx + 1}</span></td>
                ${cols.map((c) => `<td title="${esc(typeof r[c] === "object" ? JSON.stringify(r[c]) : r[c])}">${fmt(r[c])}</td>`).join("")}
              </tr>`;
            })
            .join("")}
        </tbody>
      </table>`;

    updateSoqlSelectionBar();

    const selAllEl = wrap.querySelector("#wsSoqlSelectAll");
    selAllEl?.addEventListener("change", () => {
      rows.forEach((r) => {
        const origIdx = lastRecords.indexOf(r);
        if (origIdx >= 0) {
          if (selAllEl.checked) selectedSoqlIndices.add(origIdx);
          else selectedSoqlIndices.delete(origIdx);
        }
      });
      renderSoqlResults();
    });

    wrap.querySelectorAll("[data-row-chk]").forEach((chk) => {
      chk.addEventListener("change", () => {
        const idx = Number(chk.dataset.rowChk);
        if (chk.checked) selectedSoqlIndices.add(idx);
        else selectedSoqlIndices.delete(idx);
        updateSoqlSelectionBar();
      });
    });

    wrap.querySelectorAll("[data-sort-col]").forEach((th) => {
      th.addEventListener("click", () => {
        const col = th.dataset.sortCol;
        if (soqlSortCol === col) soqlSortAsc = !soqlSortAsc;
        else { soqlSortCol = col; soqlSortAsc = true; }
        renderSoqlResults();
      });
    });
    wrap.querySelectorAll("[data-view-row]").forEach((el) => {
      el.addEventListener("click", () => openRowJsonModal(rows[Number(el.dataset.viewRow)], Number(el.dataset.viewRow) + 1));
    });
    wrap.querySelectorAll("[data-sf-id]").forEach((el) => {
      let hoverDelay = null;
      el.addEventListener("mouseenter", () => {
        clearTimeout(hoverDelay);
        hoverDelay = setTimeout(() => openIdActionMenu(el, el.dataset.sfId), 150);
      });
      el.addEventListener("mouseleave", () => {
        clearTimeout(hoverDelay);
        scheduleIdMenuClose();
      });
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        clearTimeout(hoverDelay);
        openIdActionMenu(el, el.dataset.sfId);
      });
    });
  }

  async function runSoql() {
    hideSuggestions();
    selectedSoqlIndices.clear();
    updateSoqlSelectionBar();
    const q = document.getElementById("wsSoqlInput").value.trim();
    const mode = document.getElementById("wsSoqlMode").value;
    const status = document.getElementById("wsSoqlStatus");
    const planBox = document.getElementById("wsQueryPlanBox");
    if (planBox) planBox.style.display = "none";
    if (!activeOrg) return setStatus(status, "No active Salesforce org session found.", "err");
    if (!q) return setStatus(status, "Enter a query first.", "err");

    setStatus(status, "Executing query...", "info");
    try {
      if (mode === "sosl") {
        const res = await sendBg("DEV_EXECUTE_SOSL", { origin: activeOrg.origin, sid: activeOrg.sid, sosl: q });
        lastRecords = res.data?.searchRecords || [];
        lastNextUrl = null;
      } else {
        const res = await sendBg("DEV_EXECUTE_SOQL", { origin: activeOrg.origin, sid: activeOrg.sid, soql: q, tooling: mode === "tooling" });
        lastRecords = res.data?.records || [];
        lastNextUrl = res.data?.nextRecordsUrl || null;
      }
      saveHistory(q);
      renderSoqlResults();
      document.getElementById("wsLoadMoreBtn").style.display = lastNextUrl ? "inline-block" : "none";
      const totalInfo = lastRecords.length === 0 ? "0 records" : `${lastRecords.length} record(s)`;
      setStatus(status, `Returned ${totalInfo}.`, "ok");
    } catch (err) {
      setStatus(status, err.message, "err");
    }
  }

  document.getElementById("wsExplainSoqlBtn")?.addEventListener("click", async () => {
    const q = document.getElementById("wsSoqlInput").value.trim();
    const status = document.getElementById("wsSoqlStatus");
    const planBox = document.getElementById("wsQueryPlanBox");
    if (!activeOrg || !q) return;
    setStatus(status, "Analyzing Query Plan...", "info");
    try {
      const res = await sendBg("DEV_SOQL_EXPLAIN", { origin: activeOrg.origin, sid: activeOrg.sid, soql: q });
      const plans = res.plans || [];
      planBox.style.display = "block";
      planBox.innerHTML = plans.length
        ? `<table><thead><tr><th>Operation</th><th>SObject</th><th>Fields</th><th>Cardinality</th><th>Total Rows</th><th>Relative Cost</th></tr></thead><tbody>
            ${plans.map((p) => `<tr>
              <td><span class="badge ${p.leadingOperationType === "TableScan" ? "err" : "ok"}">${esc(p.leadingOperationType)}</span></td>
              <td>${esc(p.sobjectType)}</td>
              <td>${esc((p.fields || []).join(", ") || "—")}</td>
              <td>${esc(p.cardinality)}</td>
              <td>${esc(p.sobjectCardinality)}</td>
              <td><strong>${esc(Number(p.relativeCost).toFixed(3))}</strong></td>
            </tr>`).join("")}
          </tbody></table>`
        : `<div style="padding:10px;color:#64748b;">No query plan returned.</div>`;
      setStatus(status, `Query Plan analyzed (${plans.length} plan option(s)).`, "ok");
    } catch (err) {
      setStatus(status, err.message, "err");
    }
  });

  document.getElementById("wsRunSoqlBtn")?.addEventListener("click", runSoql);
  wsSoqlInput?.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      runSoql();
      return;
    }
    if ((e.ctrlKey || e.metaKey) && e.code === "Space") {
      e.preventDefault();
      triggerSoqlAutocomplete();
      return;
    }
    if (suggestBox?.classList.contains("open") && currentSuggestions.length) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        suggestIndex = (suggestIndex + 1) % currentSuggestions.length;
        renderSuggestions();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        suggestIndex = (suggestIndex - 1 + currentSuggestions.length) % currentSuggestions.length;
        renderSuggestions();
      } else if (e.key === "Tab" || e.key === "Enter") {
        e.preventDefault();
        acceptSuggestion(currentSuggestions[suggestIndex]);
      } else if (e.key === "Escape") {
        e.preventDefault();
        hideSuggestions();
      }
    }
  });
  document.getElementById("wsResultFilter")?.addEventListener("input", renderSoqlResults);

  document.getElementById("wsLoadMoreBtn")?.addEventListener("click", async () => {
    if (!lastNextUrl || !activeOrg) return;
    const status = document.getElementById("wsSoqlStatus");
    try {
      const res = await sendBg("DEV_EXECUTE_SOQL", { origin: activeOrg.origin, sid: activeOrg.sid, nextRecordsUrl: lastNextUrl });
      lastRecords = lastRecords.concat(res.data?.records || []);
      lastNextUrl = res.data?.nextRecordsUrl || null;
      renderSoqlResults();
      document.getElementById("wsLoadMoreBtn").style.display = lastNextUrl ? "inline-block" : "none";
      setStatus(status, `Loaded ${lastRecords.length} total record(s).`, "ok");
    } catch (err) {
      setStatus(status, err.message, "err");
    }
  });

  function downloadFile(filename, content, mime) {
    const blob = content instanceof Blob ? content : new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  document.getElementById("wsExportCsvBtn")?.addEventListener("click", () => {
    if (!lastRecords.length) return;
    const cols = Array.from(new Set(lastRecords.flatMap((r) => Object.keys(r).filter((k) => k !== "attributes"))));
    const lines = [
      cols.join(","),
      ...lastRecords.map((r) =>
        cols.map((c) => `"${String(r[c] === null || r[c] === undefined ? "" : typeof r[c] === "object" ? JSON.stringify(r[c]) : r[c]).replace(/"/g, '""')}"`).join(",")
      )
    ];
    downloadFile(`soql-export-${Date.now()}.csv`, lines.join("\n"), "text/csv;charset=utf-8;");
  });

  document.getElementById("wsExportJsonBtn")?.addEventListener("click", () => {
    if (!lastRecords.length) return;
    const clean = lastRecords.map(({ attributes, ...rest }) => rest);
    downloadFile(`soql-export-${Date.now()}.json`, JSON.stringify(clean, null, 2), "application/json");
  });

  document.getElementById("wsCopyJsonBtn")?.addEventListener("click", () => {
    if (!lastRecords.length) return;
    const clean = lastRecords.map(({ attributes, ...rest }) => rest);
    navigator.clipboard.writeText(JSON.stringify(clean, null, 2));
    setStatus(document.getElementById("wsSoqlStatus"), "Copied JSON to clipboard.", "ok");
  });

  /* ───────── 2. EXECUTE ANONYMOUS ───────── */
  document.getElementById("wsRunAnonBtn")?.addEventListener("click", async () => {
    const status = document.getElementById("wsAnonStatus");
    const out = document.getElementById("wsAnonOutput");
    const code = document.getElementById("wsAnonInput").value;
    if (!activeOrg) return setStatus(status, "No active Salesforce org.", "err");
    setStatus(status, "Executing Anonymous Apex...", "info");
    try {
      const res = await sendBg("DEV_EXECUTE_ANON", {
        origin: activeOrg.origin,
        sid: activeOrg.sid,
        code,
        captureLog: document.getElementById("wsAnonLogChk").checked,
        userId: activeUser?.Id || null
      });
      const r = res.result || {};
      if (!r.compiled) {
        setStatus(status, `Compile error line ${r.line}: ${r.compileProblem}`, "err");
        out.textContent = r.compileProblem || "Compilation failed.";
      } else if (!r.success) {
        setStatus(status, `Runtime exception: ${r.exceptionMessage}`, "err");
        out.textContent = `${r.exceptionMessage}\n${r.exceptionStackTrace || ""}\n\n${res.logBody || ""}`;
      } else {
        setStatus(status, "Executed successfully.", "ok");
        out.textContent = res.logBody || "Executed cleanly.";
      }
    } catch (err) {
      setStatus(status, err.message, "err");
    }
  });

  /* ───────── 3. DEBUG LOGS ───────── */
  let wsCurrentLog = "";

  function renderWsLogBody() {
    const pre = document.getElementById("wsLogBodyPre");
    const kind = document.querySelector("[data-ws-log-filter].primary")?.dataset.wsLogFilter || "all";
    const q = (document.getElementById("wsLogSearch")?.value || "").toLowerCase().trim();
    const lines = wsCurrentLog.split("\n").filter((l) => {
      if (kind === "debug" && !l.includes("|USER_DEBUG|")) return false;
      if (kind === "err" && !/EXCEPTION|FATAL_ERROR|ERROR/.test(l)) return false;
      if (kind === "soql" && !/SOQL_EXECUTE|LIMIT_USAGE|Number of SOQL/.test(l)) return false;
      if (q && !l.toLowerCase().includes(q)) return false;
      return true;
    });
    pre.textContent = lines.join("\n");
  }

  async function loadLogs() {
    if (!activeOrg) return;
    const status = document.getElementById("wsLogsStatus");
    const listEl = document.getElementById("wsLogsList");
    const tfInfo = document.getElementById("wsTfInfo");
    setStatus(status, "Loading ApexLogs...", "info");
    try {
      const res = await sendBg("DEV_FETCH_DEBUG_LOGS", { origin: activeOrg.origin, sid: activeOrg.sid });
      setStatus(status, `Loaded ${res.logs.length} log(s).`, "ok");
      const activeTfs = (res.traceFlags || []).filter((t) => new Date(t.ExpirationDate) > new Date());
      tfInfo.textContent = activeTfs.length
        ? `Active TraceFlags: ${activeTfs.map((t) => `${t.TracedEntity?.Name || t.TracedEntityId} (until ${new Date(t.ExpirationDate).toLocaleTimeString()})`).join(", ")}`
        : "No active TraceFlag.";
      listEl.innerHTML = res.logs.map((l) => `
        <div class="field-item" data-log-id="${esc(l.Id)}">
          <div>
            <div style="font-weight:600;">${esc(l.Operation || "ApexLog")}</div>
            <div style="font-size:10px;color:#57606a;">${esc(l.LogUser?.Name || "")} • ${l.DurationMilliseconds}ms • ${Math.round((l.LogLength || 0) / 1024)}KB</div>
          </div>
          <span class="badge ${l.Status === "Success" ? "ok" : "err"}">${esc(l.Status)}</span>
        </div>`).join("");
      listEl.querySelectorAll("[data-log-id]").forEach((row) => {
        row.addEventListener("click", async () => {
          const bRes = await sendBg("DEV_FETCH_LOG_BODY", { origin: activeOrg.origin, sid: activeOrg.sid, logId: row.dataset.logId });
          wsCurrentLog = bRes.body || "";
          renderWsLogBody();
        });
      });
    } catch (err) {
      setStatus(status, err.message, "err");
    }
  }

  document.getElementById("wsRefreshLogsBtn")?.addEventListener("click", loadLogs);
  document.getElementById("wsEnableTfBtn")?.addEventListener("click", async () => {
    if (!activeOrg || !activeUser?.Id) return;
    await sendBg("DEV_ENABLE_TRACE_FLAG", { origin: activeOrg.origin, sid: activeOrg.sid, userId: activeUser.Id, minutes: 30 });
    loadLogs();
  });
  document.getElementById("wsClearLogsBtn")?.addEventListener("click", async () => {
    if (!activeOrg) return;
    const ids = Array.from(document.querySelectorAll("#wsLogsList [data-log-id]")).map((el) => el.dataset.logId);
    if (!ids.length) return;
    await sendBg("DEV_DELETE_APEX_LOGS", { origin: activeOrg.origin, sid: activeOrg.sid, logIds: ids });
    wsCurrentLog = "";
    renderWsLogBody();
    loadLogs();
  });
  document.querySelectorAll("[data-ws-log-filter]").forEach((b) => {
    b.addEventListener("click", () => {
      document.querySelectorAll("[data-ws-log-filter]").forEach((x) => x.classList.remove("primary"));
      b.classList.add("primary");
      renderWsLogBody();
    });
  });
  document.getElementById("wsLogSearch")?.addEventListener("input", renderWsLogBody);

  /* ───────── 4. REST EXPLORER ───────── */
  document.getElementById("wsRestPreset")?.addEventListener("change", (e) => {
    if (e.target.value) document.getElementById("wsRestEndpoint").value = e.target.value;
  });
  document.getElementById("wsSendRestBtn")?.addEventListener("click", async () => {
    if (!activeOrg) return;
    const status = document.getElementById("wsRestStatus");
    const method = document.getElementById("wsRestMethod").value;
    const endpoint = document.getElementById("wsRestEndpoint").value.trim();
    const body = document.getElementById("wsRestBody").value;
    setStatus(status, `${method} ${endpoint}...`, "info");
    try {
      const res = await sendBg("DEV_REST_EXPLORER", { origin: activeOrg.origin, sid: activeOrg.sid, method, endpoint, body });
      document.getElementById("wsRestOutput").textContent = typeof res.data === "string" ? res.data : JSON.stringify(res.data, null, 2);
      setStatus(status, `${res.status} ${res.statusText} (${res.elapsedMs} ms)`, res.status >= 200 && res.status < 300 ? "ok" : "err");
    } catch (err) {
      setStatus(status, err.message, "err");
    }
  });
  document.getElementById("wsCopyRestBtn")?.addEventListener("click", () => {
    navigator.clipboard.writeText(document.getElementById("wsRestOutput").textContent || "");
  });

  /* ───────── 5. RECORD INSPECTOR ───────── */
  let wsRecord = null;
  function renderWsRecord() {
    const wrap = document.getElementById("wsRecordTableWrap");
    if (!wsRecord) return;
    const q = (document.getElementById("wsRecordFieldFilter")?.value || "").toLowerCase().trim();
    const nonEmpty = document.getElementById("wsRecordNonEmpty")?.checked;
    const fields = wsRecord.fields.filter((f) => {
      if (nonEmpty && (f.value === null || f.value === "" || f.value === undefined)) return false;
      return !q || f.name.toLowerCase().includes(q) || f.label.toLowerCase().includes(q) || String(f.value ?? "").toLowerCase().includes(q);
    });
    wrap.innerHTML = `<table><thead><tr><th>API Name</th><th>Label</th><th>Type</th><th>Value</th></tr></thead><tbody>
      ${fields.map((f) => `<tr><td style="font-family:monospace;font-weight:600;">${esc(f.name)}</td><td>${esc(f.label)}</td><td>${esc(f.type)}</td><td>${f.value === null ? '<span style="color:#94a3b8;">null</span>' : esc(typeof f.value === "object" ? JSON.stringify(f.value) : f.value)}</td></tr>`).join("")}
    </tbody></table>`;
  }
  document.getElementById("wsInspectRecordBtn")?.addEventListener("click", async () => {
    if (!activeOrg) return;
    const status = document.getElementById("wsRecordStatus");
    const id = document.getElementById("wsRecordIdInput").value.trim();
    setStatus(status, "Fetching record...", "info");
    try {
      wsRecord = await sendBg("DEV_FETCH_RECORD_DATA", { origin: activeOrg.origin, sid: activeOrg.sid, recordId: id });
      setStatus(status, `${wsRecord.sObjectLabel} (${wsRecord.sObjectName}) — ${wsRecord.fields.length} fields`, "ok");
      renderWsRecord();
    } catch (err) {
      setStatus(status, err.message, "err");
    }
  });
  document.getElementById("wsRecordFieldFilter")?.addEventListener("input", renderWsRecord);
  document.getElementById("wsRecordNonEmpty")?.addEventListener("change", renderWsRecord);

  /* ───────── 6. APEX CODE & COVERAGE ───────── */
  let cachedApex = null;
  async function loadApex() {
    if (!activeOrg) return;
    const status = document.getElementById("wsApexStatus");
    setStatus(status, "Loading Apex classes & triggers...", "info");
    try {
      cachedApex = await sendBg("DEV_FETCH_APEX_CODE", { origin: activeOrg.origin, sid: activeOrg.sid });
      setStatus(status, `${cachedApex.classes.length} classes, ${cachedApex.triggers.length} triggers`, "ok");
      renderApexList();
    } catch (err) {
      setStatus(status, err.message, "err");
    }
  }
  function renderApexList() {
    if (!cachedApex) return;
    const kind = document.querySelector("[data-ws-apex-kind].primary")?.dataset.wsApexKind || "classes";
    const q = (document.getElementById("wsApexFilter")?.value || "").toLowerCase().trim();
    const covMap = {};
    (cachedApex.coverage || []).forEach((c) => {
      const tot = (c.NumLinesCovered || 0) + (c.NumLinesUncovered || 0);
      covMap[c.ApexClassOrTriggerId] = tot ? Math.round((c.NumLinesCovered / tot) * 100) : null;
    });
    const items = (kind === "triggers" ? cachedApex.triggers : cachedApex.classes).filter((x) => !q || x.Name.toLowerCase().includes(q));
    const listEl = document.getElementById("wsApexList");
    listEl.innerHTML = items.map((x) => {
      const pct = covMap[x.Id];
      return `<div class="field-item" data-id="${esc(x.Id)}" data-type="${kind === "triggers" ? "Trigger" : "Class"}">
        <span>${esc(x.Name)}</span>
        ${pct !== undefined && pct !== null ? `<span class="badge ${pct >= 75 ? "ok" : "err"}">${pct}%</span>` : `<span class="badge">v${esc(x.ApiVersion)}</span>`}
      </div>`;
    }).join("");
    listEl.querySelectorAll("[data-id]").forEach((row) => {
      row.addEventListener("click", async () => {
        const res = await sendBg("DEV_FETCH_APEX_SOURCE", { origin: activeOrg.origin, sid: activeOrg.sid, itemType: row.dataset.type, itemId: row.dataset.id });
        if (res.record) {
          document.getElementById("wsApexTitle").textContent = `${res.record.Name} (v${res.record.ApiVersion})`;
          document.getElementById("wsApexPre").textContent = res.record.Body || "(Managed / Hidden)";
        }
      });
    });
  }
  document.getElementById("wsRefreshApexBtn")?.addEventListener("click", loadApex);
  document.getElementById("wsApexFilter")?.addEventListener("input", renderApexList);
  document.querySelectorAll("[data-ws-apex-kind]").forEach((b) => {
    b.addEventListener("click", () => {
      document.querySelectorAll("[data-ws-apex-kind]").forEach((x) => x.classList.remove("primary"));
      b.classList.add("primary");
      renderApexList();
    });
  });
  document.getElementById("wsCopyApexBtn")?.addEventListener("click", () => {
    navigator.clipboard.writeText(document.getElementById("wsApexPre").textContent || "");
  });

  /* ───────── 7. LIMITS & JOBS ───────── */
  async function loadLimits() {
    if (!activeOrg) return;
    const status = document.getElementById("wsLimitsStatus");
    const box = document.getElementById("wsLimitsContent");
    setStatus(status, "Fetching org limits...", "info");
    try {
      const res = await sendBg("DEV_FETCH_LIMITS_JOBS", { origin: activeOrg.origin, sid: activeOrg.sid });
      setStatus(status, "Updated.", "ok");
      const entries = Object.entries(res.limits || {}).filter(([, v]) => v && typeof v.Max === "number");
      box.innerHTML = entries.map(([k, v]) => {
        const used = v.Max - v.Remaining;
        const pct = v.Max > 0 ? Math.min(100, Math.round((used / v.Max) * 100)) : 0;
        return `<div class="card"><div style="display:flex;justify-content:space-between;font-size:12px;"><strong>${esc(k)}</strong><span>${used}/${v.Max} (${pct}%)</span></div><div style="height:7px;background:#eaeef2;border-radius:999px;overflow:hidden;"><div style="height:100%;width:${pct}%;background:${pct >= 85 ? "#cf222e" : pct >= 60 ? "#d29922" : "#0176d3"};"></div></div></div>`;
      }).join("");
    } catch (err) {
      setStatus(status, err.message, "err");
    }
  }
  document.getElementById("wsRefreshLimitsBtn")?.addEventListener("click", loadLimits);

  /* ───────── 8. SHARED CSV / FLATTEN HELPERS ───────── */
  function flattenRecord(obj, prefix = "", out = {}) {
    if (!obj || typeof obj !== "object") return out;
    for (const [k, v] of Object.entries(obj)) {
      if (k === "attributes") continue;
      const key = prefix ? `${prefix}.${k}` : k;
      if (v && typeof v === "object" && !Array.isArray(v)) {
        flattenRecord(v, key, out);
      } else {
        out[key] = v;
      }
    }
    return out;
  }

  function toExcelCsv(rows, headers) {
    const lines = [
      headers.map((h) => `"${String(h).replace(/"/g, '""')}"`).join(","),
      ...rows.map((r) =>
        headers
          .map((h) => {
            const val = r[h];
            const s = val === null || val === undefined ? "" : typeof val === "object" ? JSON.stringify(val) : String(val);
            return `"${s.replace(/"/g, '""')}"`;
          })
          .join(",")
      )
    ];
    return "\uFEFF" + lines.join("\r\n");
  }

  function parseCsvText(raw) {
    const text = String(raw || "").replace(/^\uFEFF/, "");
    const rows = [];
    let row = [];
    let cell = "";
    let inQuotes = false;

    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      const next = text[i + 1];
      if (inQuotes) {
        if (ch === '"' && next === '"') {
          cell += '"';
          i++;
        } else if (ch === '"') {
          inQuotes = false;
        } else {
          cell += ch;
        }
      } else if (ch === '"') {
        inQuotes = true;
      } else if (ch === ",") {
        row.push(cell);
        cell = "";
      } else if (ch === "\r" && next === "\n") {
        row.push(cell);
        rows.push(row);
        row = [];
        cell = "";
        i++;
      } else if (ch === "\n" || ch === "\r") {
        row.push(cell);
        rows.push(row);
        row = [];
        cell = "";
      } else {
        cell += ch;
      }
    }
    if (cell.length > 0 || row.length > 0) {
      row.push(cell);
      rows.push(row);
    }

    const cleanRows = rows.filter((r) => r.some((c) => c.trim() !== ""));
    if (!cleanRows.length) return { headers: [], records: [] };
    const headers = cleanRows[0].map((h) => h.trim());
    const records = cleanRows.slice(1).map((r) => {
      const obj = {};
      headers.forEach((h, idx) => {
        obj[h] = r[idx] !== undefined ? r[idx] : "";
      });
      return obj;
    });
    return { headers, records };
  }

  /* ───────── 9. DATA EXPORT WIZARD ───────── */
  let expDescribe = null;
  let expSelectedFields = new Set(["Id"]);
  let expSoqlManualEdit = false;

  function renderExportObjectDropdown() {
    const sel = document.getElementById("expObjSelect");
    if (!sel) return;
    const q = (document.getElementById("expObjFilter")?.value || "").toLowerCase().trim();
    const list = allSObjects.filter((o) => !q || o.name.toLowerCase().includes(q) || o.label.toLowerCase().includes(q));
    const prev = sel.value;
    sel.innerHTML = `<option value="">Select SObject (${list.length})...</option>` +
      list.map((o) => `<option value="${esc(o.name)}">${esc(o.name)} — ${esc(o.label)}</option>`).join("");
    if (prev && list.some((o) => o.name === prev)) sel.value = prev;
  }

  function isQueryableSafeField(f) {
    return f.type !== "address" && f.type !== "location" && f.type !== "base64";
  }

  function updateExportSoqlPreview() {
    if (!expDescribe) return;
    const countEl = document.getElementById("expFieldCount");
    if (countEl) countEl.textContent = `${expSelectedFields.size} field(s) selected`;
    if (expSoqlManualEdit) return;

    const fields = expSelectedFields.size ? Array.from(expSelectedFields) : ["Id"];
    const where = document.getElementById("expWhereInput")?.value?.trim();
    const order = document.getElementById("expOrderInput")?.value?.trim();
    const limit = document.getElementById("expLimitInput")?.value?.trim();

    let soql = `SELECT ${fields.join(", ")} FROM ${expDescribe.name}`;
    if (where) soql += ` WHERE ${where}`;
    if (order) soql += ` ORDER BY ${order}`;
    if (limit && /^\d+$/.test(limit)) soql += ` LIMIT ${limit}`;
    document.getElementById("expSoqlPreview").value = soql;
  }

  function renderExportFieldList() {
    const listEl = document.getElementById("expFieldList");
    if (!listEl || !expDescribe) return;
    const q = (document.getElementById("expFieldFilter")?.value || "").toLowerCase().trim();
    const fields = expDescribe.fields
      .filter((f) => isQueryableSafeField(f))
      .filter((f) => !q || f.name.toLowerCase().includes(q) || f.label.toLowerCase().includes(q))
      .sort((a, b) => a.name.localeCompare(b.name));

    listEl.innerHTML = fields.map((f) => {
      const checked = expSelectedFields.has(f.name) ? "checked" : "";
      const reqMark = !f.nillable && !f.defaultedOnCreate && f.createable ? `<span style="color:#cf222e;">*</span>` : "";
      return `
        <label class="field-item" style="justify-content:flex-start;gap:8px;">
          <input type="checkbox" data-exp-field="${esc(f.name)}" ${checked}>
          <div style="flex:1;min-width:0;">
            <div style="font-family:monospace;font-weight:600;overflow:hidden;text-overflow:ellipsis;">${esc(f.name)}${reqMark}</div>
            <div style="font-size:10px;color:#57606a;">${esc(f.label)}</div>
          </div>
          <span class="badge">${esc(f.type)}</span>
        </label>`;
    }).join("");

    listEl.querySelectorAll("[data-exp-field]").forEach((chk) => {
      chk.addEventListener("change", () => {
        expSoqlManualEdit = false;
        if (chk.checked) expSelectedFields.add(chk.dataset.expField);
        else expSelectedFields.delete(chk.dataset.expField);
        updateExportSoqlPreview();
      });
    });
  }

  function applyExportPreset(mode) {
    if (!expDescribe) return;
    expSoqlManualEdit = false;
    expSelectedFields = new Set(["Id"]);
    const safeFields = expDescribe.fields.filter(isQueryableSafeField);
    if (mode === "key") {
      ["Id", "Name", "Subject", "CaseNumber", "DeveloperName", "Email", "CreatedDate", "LastModifiedDate", "OwnerId"].forEach((n) => {
        if (safeFields.some((f) => f.name === n)) expSelectedFields.add(n);
      });
    } else if (mode === "create") {
      safeFields.filter((f) => f.createable).forEach((f) => expSelectedFields.add(f.name));
    } else if (mode === "custom") {
      safeFields.filter((f) => f.name.endsWith("__c")).forEach((f) => expSelectedFields.add(f.name));
    } else if (mode === "all") {
      safeFields.forEach((f) => expSelectedFields.add(f.name));
    } else if (mode === "none") {
      expSelectedFields = new Set(["Id"]);
    }
    renderExportFieldList();
    updateExportSoqlPreview();
  }

  document.getElementById("expObjFilter")?.addEventListener("input", renderExportObjectDropdown);
  document.getElementById("expFieldFilter")?.addEventListener("input", renderExportFieldList);
  document.getElementById("expWhereInput")?.addEventListener("input", () => { expSoqlManualEdit = false; updateExportSoqlPreview(); });
  document.getElementById("expOrderInput")?.addEventListener("input", () => { expSoqlManualEdit = false; updateExportSoqlPreview(); });
  document.getElementById("expLimitInput")?.addEventListener("input", () => { expSoqlManualEdit = false; updateExportSoqlPreview(); });
  document.getElementById("expSoqlPreview")?.addEventListener("input", () => { expSoqlManualEdit = true; });

  document.getElementById("expPresetKeyBtn")?.addEventListener("click", () => applyExportPreset("key"));
  document.getElementById("expPresetCreateBtn")?.addEventListener("click", () => applyExportPreset("create"));
  document.getElementById("expPresetCustomBtn")?.addEventListener("click", () => applyExportPreset("custom"));
  document.getElementById("expPresetAllBtn")?.addEventListener("click", () => applyExportPreset("all"));
  document.getElementById("expPresetNoneBtn")?.addEventListener("click", () => applyExportPreset("none"));

  document.getElementById("expObjSelect")?.addEventListener("change", async (e) => {
    const obj = e.target.value;
    if (!obj || !activeOrg) return;
    const status = document.getElementById("expStatus");
    setStatus(status, `Describing ${obj}...`, "info");
    try {
      const res = await sendBg("DEV_DESCRIBE_SOBJECT", { origin: activeOrg.origin, sid: activeOrg.sid, sObjectName: obj });
      expDescribe = res.describe;
      applyExportPreset("key");
      setStatus(status, `Loaded ${expDescribe.fields.length} fields for ${expDescribe.label}.`, "ok");
    } catch (err) {
      setStatus(status, err.message, "err");
    }
  });

  async function runFullDataExport(mode) {
    const status = document.getElementById("expStatus");
    const progWrap = document.getElementById("expProgWrap");
    const progFill = document.getElementById("expProgFill");
    const tableWrap = document.getElementById("expTableWrap");
    const rawSoql = document.getElementById("expSoqlPreview").value.trim();
    const includeDeleted = document.getElementById("expIncludeDeleted").checked;

    if (!activeOrg) return setStatus(status, "No active Salesforce org.", "err");
    if (!rawSoql) return setStatus(status, "Build or enter a SOQL query first.", "err");

    let soql = rawSoql;
    if (mode === "preview" && !/\bLIMIT\s+\d+/i.test(soql)) {
      soql += " LIMIT 50";
    }

    progWrap.style.display = "block";
    progFill.style.width = "10%";
    setStatus(status, "Fetching records from Salesforce...", "info");

    try {
      let allRows = [];
      let totalSize = 0;
      let nextUrl = null;
      let pageCount = 0;

      do {
        const res = await sendBg("DEV_EXPORT_QUERY_PAGE", {
          origin: activeOrg.origin,
          sid: activeOrg.sid,
          soql: nextUrl ? null : soql,
          includeDeleted,
          nextRecordsUrl: nextUrl
        });
        totalSize = res.totalSize || totalSize;
        allRows = allRows.concat(res.records || []);
        nextUrl = res.nextRecordsUrl;
        pageCount++;
        const pct = totalSize > 0 ? Math.min(95, Math.round((allRows.length / totalSize) * 100)) : 50;
        progFill.style.width = `${pct}%`;
        setStatus(status, `Fetched ${allRows.length.toLocaleString()}${totalSize ? ` / ${totalSize.toLocaleString()}` : ""} records (page ${pageCount})...`, "info");
        if (mode === "preview") break;
      } while (nextUrl);

      progFill.style.width = "100%";
      const maskSensitive = document.getElementById("expMaskSensitiveChk")?.checked;
      const flat = allRows.map((r) => {
        const obj = flattenRecord(r);
        if (maskSensitive) {
          Object.keys(obj).forEach((k) => {
            const val = obj[k];
            if (typeof val !== "string" || !val) return;
            if (/email/i.test(k) || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
              const [u, dom] = val.split("@");
              obj[k] = dom ? `${u.slice(0, 1)}***@${dom}` : "***@masked.invalid";
            } else if (/phone|mobile|fax/i.test(k)) {
              obj[k] = val.length > 4 ? `${"*".repeat(val.length - 4)}${val.slice(-4)}` : "****";
            }
          });
        }
        return obj;
      });
      const cols = Array.from(new Set(flat.flatMap((r) => Object.keys(r))));

      // Render preview of first 100 rows
      const previewRows = flat.slice(0, 100);
      tableWrap.innerHTML = previewRows.length
        ? `<table><thead><tr><th>#</th>${cols.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>
            ${previewRows.map((r, i) => `<tr><td>${i + 1}</td>${cols.map((c) => `<td title="${esc(r[c])}">${r[c] === null || r[c] === undefined ? '<span style="color:#94a3b8;">null</span>' : esc(r[c])}</td>`).join("")}</tr>`).join("")}
          </tbody></table>`
        : `<div style="padding:20px;text-align:center;color:#64748b;">0 records matched.</div>`;

      const stamp = new Date().toISOString().slice(0, 19).replace(/[:T]/g, "-");
      const objName = expDescribe?.name || "salesforce-export";
      if (mode === "csv") {
        downloadFile(`${objName}-${stamp}.csv`, toExcelCsv(flat, cols), "text/csv;charset=utf-8;");
        setStatus(status, `Exported ${flat.length.toLocaleString()} record(s) to CSV.`, "ok");
      } else if (mode === "json") {
        downloadFile(`${objName}-${stamp}.json`, JSON.stringify(flat, null, 2), "application/json");
        setStatus(status, `Exported ${flat.length.toLocaleString()} record(s) to JSON.`, "ok");
      } else {
        setStatus(status, `Preview showing ${previewRows.length} of ${flat.length} fetched record(s).`, "ok");
      }
    } catch (err) {
      setStatus(status, err.message, "err");
    }
  }

  document.getElementById("expPreviewBtn")?.addEventListener("click", () => runFullDataExport("preview"));
  document.getElementById("expCsvBtn")?.addEventListener("click", () => runFullDataExport("csv"));
  document.getElementById("expJsonBtn")?.addEventListener("click", () => runFullDataExport("json"));

  document.getElementById("expTemplateBtn")?.addEventListener("click", () => {
    const status = document.getElementById("expStatus");
    if (!expDescribe) return setStatus(status, "Select an SObject first.", "err");
    const createable = expDescribe.fields
      .filter((f) => f.createable && isQueryableSafeField(f))
      .sort((a, b) => {
        const reqA = !a.nillable && !a.defaultedOnCreate ? 0 : 1;
        const reqB = !b.nillable && !b.defaultedOnCreate ? 0 : 1;
        return reqA - reqB || a.name.localeCompare(b.name);
      });
    const headers = createable.map((f) => f.name);
    downloadFile(`${expDescribe.name}-import-template.csv`, toExcelCsv([], headers), "text/csv;charset=utf-8;");
    setStatus(status, `Downloaded blank import template with ${headers.length} createable fields.`, "ok");
  });

  /* ───────── 10. DATA IMPORT WIZARD (ZERO-MISMATCH) ───────── */
  let impDescribe = null;
  let impHeaders = [];
  let impRawRows = [];
  let impFieldMapping = {}; // csvHeader -> sfFieldName | ""
  let impLastResults = [];

  function renderImportObjectDropdown() {
    const sel = document.getElementById("impObjSelect");
    if (!sel) return;
    const q = (document.getElementById("impObjFilter")?.value || "").toLowerCase().trim();
    const list = allSObjects.filter((o) => !q || o.name.toLowerCase().includes(q) || o.label.toLowerCase().includes(q));
    const prev = sel.value;
    sel.innerHTML = `<option value="">Select Target SObject (${list.length})...</option>` +
      list.map((o) => `<option value="${esc(o.name)}">${esc(o.name)} — ${esc(o.label)}</option>`).join("");
    if (prev && list.some((o) => o.name === prev)) sel.value = prev;
  }

  function updateImportOperationUi() {
    const op = document.getElementById("impOpSelect").value;
    document.getElementById("impExtIdWrap").style.display = op === "upsert" ? "block" : "none";
    document.getElementById("impBackupBtn").style.display = (op === "update" || op === "delete") && impRawRows.length ? "block" : "none";
  }

  function autoMapImportColumns() {
    if (!impDescribe || !impHeaders.length) {
      renderMappingTable();
      return;
    }
    const op = document.getElementById("impOpSelect").value;
    const extId = document.getElementById("impExtIdSelect").value;
    const eligibleFields = impDescribe.fields.filter((f) => {
      if (op === "delete") return f.name === "Id";
      if (op === "insert") return f.createable && isQueryableSafeField(f);
      if (op === "update") return (f.name === "Id" || f.updateable) && isQueryableSafeField(f);
      if (op === "upsert") return (f.name === extId || f.createable || f.updateable) && f.name !== "Id" && isQueryableSafeField(f);
      return true;
    });

    const norm = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9]/g, "");
    impFieldMapping = {};

    impHeaders.forEach((h) => {
      const exactApi = eligibleFields.find((f) => f.name.toLowerCase() === h.toLowerCase());
      if (exactApi) { impFieldMapping[h] = exactApi.name; return; }
      const exactLabel = eligibleFields.find((f) => f.label.toLowerCase() === h.toLowerCase());
      if (exactLabel) { impFieldMapping[h] = exactLabel.name; return; }
      const fuzzy = eligibleFields.find((f) => norm(f.name) === norm(h) || norm(f.label) === norm(h));
      impFieldMapping[h] = fuzzy ? fuzzy.name : "";
    });

    renderMappingTable();
    validateImportData();
  }

  function coerceImportValue(raw, field, nullBlanks) {
    if (raw === undefined || raw === null) return { skip: true };
    const str = String(raw).trim();
    if (str === "") {
      return nullBlanks ? { value: null } : { skip: true };
    }
    if (!field) return { value: str };

    switch (field.type) {
      case "boolean": {
        const lower = str.toLowerCase();
        if (["true", "1", "yes", "y"].includes(lower)) return { value: true };
        if (["false", "0", "no", "n"].includes(lower)) return { value: false };
        return { error: `Invalid boolean "${str}"` };
      }
      case "int": {
        const cleaned = str.replace(/,/g, "");
        if (!/^-?\d+$/.test(cleaned)) return { error: `Invalid integer "${str}"` };
        return { value: parseInt(cleaned, 10) };
      }
      case "double":
      case "currency":
      case "percent": {
        const cleaned = str.replace(/,/g, "");
        const num = Number(cleaned);
        if (Number.isNaN(num)) return { error: `Invalid number "${str}"` };
        return { value: num };
      }
      case "date": {
        if (/^\d{4}-\d{2}-\d{2}/.test(str)) return { value: str.slice(0, 10) };
        const parsed = new Date(str);
        if (Number.isNaN(parsed.getTime())) return { error: `Invalid date "${str}" (use YYYY-MM-DD)` };
        return { value: parsed.toISOString().slice(0, 10) };
      }
      case "id":
      case "reference": {
        if (!/^[a-zA-Z0-9]{15,18}$/.test(str)) return { error: `Invalid Salesforce ID "${str}"` };
        return { value: str };
      }
      case "picklist": {
        const warn = field.picklistValues?.length && !field.picklistValues.includes(str)
          ? `"${str}" not in active picklist`
          : null;
        return { value: str, warn };
      }
      default: {
        const warn = field.length && str.length > field.length ? `Exceeds max length (${field.length})` : null;
        return { value: str, warn };
      }
    }
  }

  function validateImportData() {
    const status = document.getElementById("impValidationStatus");
    if (!impDescribe || !impRawRows.length) {
      setStatus(status, "Select an SObject and upload/paste CSV or JSON data to validate.", "info");
      return { ok: false, errors: ["Missing object or data"], payloadRows: [] };
    }

    const op = document.getElementById("impOpSelect").value;
    const extIdField = document.getElementById("impExtIdSelect").value;
    const nullBlanks = document.getElementById("impNullBlanks").checked;
    const fieldMap = new Map(impDescribe.fields.map((f) => [f.name, f]));
    const mappedTargets = Object.values(impFieldMapping).filter(Boolean);

    const errors = [];
    const warnings = [];

    // Check duplicate target mappings
    const dupCheck = new Set();
    for (const t of mappedTargets) {
      if (dupCheck.has(t)) errors.push(`Duplicate mapping to field "${t}"`);
      dupCheck.add(t);
    }

    if (op === "update" || op === "delete") {
      if (!mappedTargets.includes("Id")) errors.push(`"Id" field must be mapped for ${op.toUpperCase()}.`);
    } else if (op === "upsert") {
      if (!extIdField) errors.push("Select an External ID field for Upsert.");
      else if (!mappedTargets.includes(extIdField)) errors.push(`External ID "${extIdField}" must be mapped.`);
    } else if (op === "insert") {
      const reqMissing = impDescribe.fields
        .filter((f) => f.createable && !f.nillable && !f.defaultedOnCreate && isQueryableSafeField(f) && !mappedTargets.includes(f.name))
        .map((f) => f.name);
      if (reqMissing.length) warnings.push(`Required fields not mapped: ${reqMissing.join(", ")}`);
    }

    const payloadRows = [];
    let rowErrors = 0;

    impRawRows.forEach((rawRow, idx) => {
      const rec = {};
      let rowHasErr = false;
      for (const [csvCol, sfField] of Object.entries(impFieldMapping)) {
        if (!sfField) continue;
        const fMeta = fieldMap.get(sfField);
        if (op === "delete" && sfField !== "Id") continue;
        const coerced = coerceImportValue(rawRow[csvCol], fMeta, op === "insert" ? false : nullBlanks);
        if (coerced.error) {
          rowHasErr = true;
          if (errors.length < 8) errors.push(`Row ${idx + 1} (${sfField}): ${coerced.error}`);
        } else if (!coerced.skip) {
          rec[sfField] = coerced.value;
          if (coerced.warn && warnings.length < 5) warnings.push(`Row ${idx + 1} (${sfField}): ${coerced.warn}`);
        }
      }
      if ((op === "update" || op === "delete") && !rec.Id) {
        rowHasErr = true;
        if (errors.length < 8) errors.push(`Row ${idx + 1}: Missing Id value.`);
      }
      if (op === "upsert" && extIdField && !rec[extIdField]) {
        rowHasErr = true;
        if (errors.length < 8) errors.push(`Row ${idx + 1}: Missing ${extIdField} value.`);
      }
      if (rowHasErr) rowErrors++;
      payloadRows.push(rec);
    });

    if (errors.length) {
      setStatus(status, `Validation found ${rowErrors ? rowErrors + " invalid row(s): " : ""}${errors.slice(0, 3).join(" | ")}`, "err");
      return { ok: false, errors, warnings, payloadRows };
    }
    if (warnings.length) {
      setStatus(status, `Ready (${payloadRows.length} rows) with warnings: ${warnings.slice(0, 2).join(" | ")}`, "info");
      return { ok: true, errors: [], warnings, payloadRows };
    }
    setStatus(status, `All ${payloadRows.length} row(s) validated cleanly for ${op.toUpperCase()} on ${impDescribe.name}!`, "ok");
    return { ok: true, errors: [], warnings: [], payloadRows };
  }

  function renderMappingTable() {
    const wrap = document.getElementById("impMappingWrap");
    if (!wrap) return;
    if (!impHeaders.length) {
      wrap.innerHTML = `<div style="padding:20px;text-align:center;color:#64748b;">Upload or paste a CSV / JSON file on the left to map columns.</div>`;
      return;
    }

    const op = document.getElementById("impOpSelect").value;
    const extId = document.getElementById("impExtIdSelect").value;
    const sfFields = (impDescribe?.fields || []).filter((f) => {
      if (op === "delete") return f.name === "Id";
      if (op === "insert") return f.createable && isQueryableSafeField(f);
      if (op === "update") return (f.name === "Id" || f.updateable) && isQueryableSafeField(f);
      if (op === "upsert") return (f.name === extId || f.createable || f.updateable) && f.name !== "Id" && isQueryableSafeField(f);
      return true;
    }).sort((a, b) => a.name.localeCompare(b.name));

    const sampleRow = impRawRows[0] || {};
    wrap.innerHTML = `
      <table>
        <thead><tr><th>CSV / JSON Column</th><th>Sample (Row 1)</th><th>Target Salesforce Field</th><th>Field Info</th></tr></thead>
        <tbody>
          ${impHeaders.map((h) => {
            const mapped = impFieldMapping[h] || "";
            const meta = sfFields.find((f) => f.name === mapped);
            const info = meta
              ? `<span class="badge ${!meta.nillable && !meta.defaultedOnCreate && meta.createable ? "err" : "blue"}">${esc(meta.type)}${!meta.nillable && !meta.defaultedOnCreate && meta.createable ? " *req" : ""}</span>`
              : `<span class="badge">Skipped</span>`;
            return `
              <tr>
                <td style="font-weight:600;">${esc(h)}</td>
                <td style="color:#57606a;" title="${esc(sampleRow[h])}">${esc(sampleRow[h] ?? "")}</td>
                <td>
                  <select class="ctrl" style="width:100%;padding:4px 6px;" data-map-col="${esc(h)}">
                    <option value="">-- Skip Column --</option>
                    ${sfFields.map((f) => `<option value="${esc(f.name)}" ${f.name === mapped ? "selected" : ""}>${esc(f.name)} (${esc(f.label)} - ${esc(f.type)})</option>`).join("")}
                  </select>
                </td>
                <td>${info}</td>
              </tr>`;
          }).join("")}
        </tbody>
      </table>`;

    wrap.querySelectorAll("[data-map-col]").forEach((sel) => {
      sel.addEventListener("change", () => {
        impFieldMapping[sel.dataset.mapCol] = sel.value;
        renderMappingTable();
        validateImportData();
      });
    });

    // Render data preview tab
    const prevWrap = document.getElementById("impPreviewWrap");
    if (prevWrap) {
      const sample = impRawRows.slice(0, 50);
      prevWrap.innerHTML = `<table><thead><tr><th>#</th>${impHeaders.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>
        ${sample.map((r, i) => `<tr><td>${i + 1}</td>${impHeaders.map((h) => `<td>${esc(r[h])}</td>`).join("")}</tr>`).join("")}
      </tbody></table>`;
    }
  }

  function loadParsedImportData(headers, records, sourceLabel) {
    impHeaders = headers;
    impRawRows = records;
    const sum = document.getElementById("impFileSummary");
    setStatus(sum, `Loaded ${records.length.toLocaleString()} row(s), ${headers.length} column(s) from ${sourceLabel}.`, records.length ? "ok" : "err");
    updateImportOperationUi();
    autoMapImportColumns();
  }

  function handleImportFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || "");
      if (file.name.toLowerCase().endsWith(".json") || text.trim().startsWith("[")) {
        try {
          const arr = JSON.parse(text);
          if (!Array.isArray(arr) || !arr.length) throw new Error("JSON must be a non-empty array of objects.");
          const flat = arr.map((r) => flattenRecord(r));
          const headers = Array.from(new Set(flat.flatMap((r) => Object.keys(r))));
          loadParsedImportData(headers, flat, file.name);
        } catch (err) {
          setStatus(document.getElementById("impFileSummary"), `JSON parse error: ${err.message}`, "err");
        }
      } else {
        const parsed = parseCsvText(text);
        loadParsedImportData(parsed.headers, parsed.records, file.name);
      }
    };
    reader.readAsText(file);
  }

  document.getElementById("impObjFilter")?.addEventListener("input", renderImportObjectDropdown);
  document.getElementById("impObjSelect")?.addEventListener("change", async (e) => {
    const obj = e.target.value;
    if (!obj || !activeOrg) return;
    const status = document.getElementById("impValidationStatus");
    setStatus(status, `Describing ${obj}...`, "info");
    try {
      const res = await sendBg("DEV_DESCRIBE_SOBJECT", { origin: activeOrg.origin, sid: activeOrg.sid, sObjectName: obj });
      impDescribe = res.describe;
      const extSel = document.getElementById("impExtIdSelect");
      const extFields = impDescribe.fields.filter((f) => f.externalId || (f.idLookup && f.name !== "Id"));
      extSel.innerHTML = `<option value="">Select External ID field (${extFields.length})...</option>` +
        extFields.map((f) => `<option value="${esc(f.name)}">${esc(f.name)} (${esc(f.label)})</option>`).join("");
      autoMapImportColumns();
    } catch (err) {
      setStatus(status, err.message, "err");
    }
  });

  document.getElementById("impOpSelect")?.addEventListener("change", () => {
    updateImportOperationUi();
    autoMapImportColumns();
  });
  document.getElementById("impExtIdSelect")?.addEventListener("change", autoMapImportColumns);
  document.getElementById("impNullBlanks")?.addEventListener("change", validateImportData);

  const dropZone = document.getElementById("impDropZone");
  const fileInput = document.getElementById("impFileInput");
  dropZone?.addEventListener("click", () => fileInput?.click());
  dropZone?.addEventListener("dragover", (e) => { e.preventDefault(); dropZone.classList.add("dragover"); });
  dropZone?.addEventListener("dragleave", () => dropZone.classList.remove("dragover"));
  dropZone?.addEventListener("drop", (e) => {
    e.preventDefault();
    dropZone.classList.remove("dragover");
    handleImportFile(e.dataTransfer?.files?.[0]);
  });
  fileInput?.addEventListener("change", (e) => handleImportFile(e.target.files?.[0]));

  document.getElementById("impParsePasteBtn")?.addEventListener("click", () => {
    const text = document.getElementById("impPasteBox").value.trim();
    if (!text) return;
    if (text.startsWith("[")) {
      try {
        const arr = JSON.parse(text);
        const flat = arr.map((r) => flattenRecord(r));
        const headers = Array.from(new Set(flat.flatMap((r) => Object.keys(r))));
        loadParsedImportData(headers, flat, "pasted JSON");
      } catch (err) {
        setStatus(document.getElementById("impFileSummary"), `JSON parse error: ${err.message}`, "err");
      }
    } else {
      const parsed = parseCsvText(text);
      loadParsedImportData(parsed.headers, parsed.records, "pasted CSV");
    }
  });

  document.querySelectorAll("[data-imp-view]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const view = btn.dataset.impView;
      document.querySelectorAll("[data-imp-view]").forEach((b) => b.classList.toggle("primary", b === btn));
      document.getElementById("impMappingWrap").style.display = view === "mapping" ? "block" : "none";
      document.getElementById("impPreviewWrap").style.display = view === "preview" ? "block" : "none";
      document.getElementById("impResultsWrap").style.display = view === "results" ? "block" : "none";
    });
  });

  document.getElementById("impAutoMapBtn")?.addEventListener("click", autoMapImportColumns);
  document.getElementById("impValidateBtn")?.addEventListener("click", validateImportData);

  // Backup existing records before Update/Delete
  document.getElementById("impBackupBtn")?.addEventListener("click", async () => {
    const status = document.getElementById("impValidationStatus");
    if (!activeOrg || !impDescribe) return setStatus(status, "Select an SObject first.", "err");
    const idCol = Object.keys(impFieldMapping).find((k) => impFieldMapping[k] === "Id");
    if (!idCol) return setStatus(status, "Map the Id column first to back up existing records.", "err");
    const ids = Array.from(new Set(impRawRows.map((r) => String(r[idCol] || "").trim()).filter((id) => /^[a-zA-Z0-9]{15,18}$/.test(id))));
    if (!ids.length) return setStatus(status, "No valid Salesforce IDs found to back up.", "err");

    const fields = impDescribe.fields.filter(isQueryableSafeField).map((f) => f.name);
    setStatus(status, `Backing up ${ids.length} existing ${impDescribe.name} record(s)...`, "info");
    try {
      let backedUp = [];
      for (let i = 0; i < ids.length; i += 200) {
        const chunk = ids.slice(i, i + 200).map((id) => `'${id}'`).join(",");
        const soql = `SELECT ${fields.join(", ")} FROM ${impDescribe.name} WHERE Id IN (${chunk})`;
        const res = await sendBg("DEV_EXPORT_QUERY_PAGE", { origin: activeOrg.origin, sid: activeOrg.sid, soql });
        backedUp = backedUp.concat((res.records || []).map((r) => flattenRecord(r)));
      }
      const cols = Array.from(new Set(backedUp.flatMap((r) => Object.keys(r))));
      downloadFile(`BACKUP-${impDescribe.name}-${Date.now()}.csv`, toExcelCsv(backedUp, cols), "text/csv;charset=utf-8;");
      setStatus(status, `Downloaded backup CSV for ${backedUp.length} record(s).`, "ok");
    } catch (err) {
      setStatus(status, `Backup failed: ${err.message}`, "err");
    }
  });

  // Execute batch import
  document.getElementById("impRunBtn")?.addEventListener("click", async () => {
    const status = document.getElementById("impValidationStatus");
    if (window.__wsIsProdOrg && !document.getElementById("impProdConfirmChk")?.checked) {
      return setStatus(status, "Production safety lock: check 'I confirm modifying Production' at the top first.", "err");
    }

    const check = validateImportData();
    if (!check.ok) return;

    const op = document.getElementById("impOpSelect").value;
    const extIdField = document.getElementById("impExtIdSelect").value;
    const batchSize = parseInt(document.getElementById("impBatchSizeSelect").value, 10) || 200;
    const allOrNone = document.getElementById("impAllOrNone").checked;

    const progWrap = document.getElementById("impProgWrap");
    const progFill = document.getElementById("impProgFill");
    progWrap.style.display = "block";
    progFill.style.width = "0%";

    impLastResults = [];
    let successCount = 0;
    let failCount = 0;
    const total = check.payloadRows.length;

    try {
      for (let i = 0; i < total; i += batchSize) {
        const slice = check.payloadRows.slice(i, i + batchSize);
        setStatus(status, `Running ${op.toUpperCase()} batch ${Math.floor(i / batchSize) + 1} (${Math.min(i + batchSize, total)}/${total})...`, "info");

        const res = await sendBg("DEV_DATA_IMPORT_BATCH", {
          origin: activeOrg.origin,
          sid: activeOrg.sid,
          operation: op,
          sObjectName: impDescribe.name,
          externalIdField: extIdField,
          allOrNone,
          records: slice
        });

        (res.results || []).forEach((r, idx) => {
          const rowNum = i + idx + 1;
          const ok = Boolean(r.success);
          if (ok) successCount++;
          else failCount++;
          const errMsg = ok
            ? (r.created === true ? "Created" : r.created === false ? "Updated" : "Success")
            : (r.errors || []).map((e) => `${e.statusCode}: ${e.message}`).join(" | ") || "Failed";
          impLastResults.push({
            rowNum,
            success: ok,
            id: r.id || slice[idx]?.Id || "",
            message: errMsg,
            rawRow: impRawRows[i + idx]
          });
        });

        progFill.style.width = `${Math.round((Math.min(i + batchSize, total) / total) * 100)}%`;
      }

      const resWrap = document.getElementById("impResultsWrap");
      resWrap.innerHTML = `
        <table>
          <thead><tr><th>Row #</th><th>Status</th><th>Salesforce ID</th><th>Details</th></tr></thead>
          <tbody>
            ${impLastResults.map((r) => `
              <tr>
                <td>${r.rowNum}</td>
                <td><span class="badge ${r.success ? "ok" : "err"}">${r.success ? "SUCCESS" : "FAILED"}</span></td>
                <td style="font-family:monospace;">${esc(r.id)}</td>
                <td style="white-space:normal;">${esc(r.message)}</td>
              </tr>`).join("")}
          </tbody>
        </table>`;

      document.querySelector('[data-imp-view="results"]')?.click();
      document.getElementById("impDownloadResultsBtn").style.display = "inline-block";
      document.getElementById("impDownloadFailedBtn").style.display = failCount > 0 ? "inline-block" : "none";
      setStatus(status, `Import complete: ${successCount} succeeded, ${failCount} failed.`, failCount ? "err" : "ok");
    } catch (err) {
      setStatus(status, `Batch error: ${err.message}`, "err");
    }
  });

  document.getElementById("impDownloadResultsBtn")?.addEventListener("click", () => {
    if (!impLastResults.length) return;
    const rows = impLastResults.map((r) => ({
      ...r.rawRow,
      _ImportStatus: r.success ? "SUCCESS" : "FAILED",
      _SalesforceId: r.id,
      _Message: r.message
    }));
    const cols = [...impHeaders, "_ImportStatus", "_SalesforceId", "_Message"];
    downloadFile(`${impDescribe?.name || "import"}-results-${Date.now()}.csv`, toExcelCsv(rows, cols), "text/csv;charset=utf-8;");
  });

  document.getElementById("impDownloadFailedBtn")?.addEventListener("click", () => {
    const failed = impLastResults.filter((r) => !r.success);
    if (!failed.length) return;
    const rows = failed.map((r) => ({ ...r.rawRow, _Error: r.message }));
    const cols = [...impHeaders, "_Error"];
    downloadFile(`${impDescribe?.name || "import"}-failed-${Date.now()}.csv`, toExcelCsv(rows, cols), "text/csv;charset=utf-8;");
  });

  /* ───────── 11. DEPLOYMENT & RELEASE HUB ───────── */
  let selectedDeployId = null;
  let deployPollTimer = null;
  let pkgInventory = [];
  const pkgSelectedKeys = new Set();

  document.querySelectorAll("[data-deploy-sub]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const sub = btn.dataset.deploySub;
      document.querySelectorAll("[data-deploy-sub]").forEach((b) => b.classList.toggle("primary", b === btn));
      document.getElementById("depSub-monitor").style.display = sub === "monitor" ? "grid" : "none";
      document.getElementById("depSub-pkg").style.display = sub === "pkg" ? "grid" : "none";
      document.getElementById("depSub-diff").style.display = sub === "diff" ? "flex" : "none";
      if (sub === "pkg" && !pkgInventory.length) loadMetadataInventory();
      if (sub === "diff") populateDiffOrgs();
    });
  });

  document.querySelectorAll("[data-open-setup-path]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!activeOrg) return;
      const setupOrigin = activeOrg.origin.replace(".my.salesforce.com", ".my.salesforce-setup.com").replace(".salesforce.com", ".salesforce-setup.com");
      chrome.tabs.create({ url: `${setupOrigin}${btn.dataset.openSetupPath}` });
    });
  });

  async function loadDeployments() {
    if (!activeOrg) return;
    const status = document.getElementById("depMonitorStatus");
    const listEl = document.getElementById("depRequestsList");
    setStatus(status, "Fetching DeployRequests...", "info");
    try {
      const res = await sendBg("DEV_FETCH_DEPLOYMENTS", { origin: activeOrg.origin, sid: activeOrg.sid });
      const deps = res.deployments || [];
      setStatus(status, `Loaded ${deps.length} deployment(s).`, "ok");
      listEl.innerHTML = deps.length
        ? deps
            .map((d) => {
              const badgeCls =
                d.Status === "Succeeded"
                  ? "ok"
                  : d.Status === "Failed" || d.Status === "Canceled"
                  ? "err"
                  : "blue";
              const typeBadge = d.CheckOnly ? `<span class="badge">Validate</span>` : `<span class="badge blue">Deploy</span>`;
              return `
                <div class="field-item" data-dep-id="${esc(d.Id)}" data-dep-status="${esc(d.Status)}">
                  <div style="min-width:0;">
                    <div style="font-weight:600;display:flex;align-items:center;gap:5px;">
                      <span style="font-family:monospace;">${esc(d.Id)}</span>
                      ${typeBadge}
                    </div>
                    <div style="font-size:10.5px;color:#57606a;">
                      Comp: ${d.NumberComponentsDeployed}/${d.NumberComponentsTotal} (Err: ${d.NumberComponentErrors}) &bull; Tests: ${d.NumberTestsCompleted}/${d.NumberTestsTotal}
                    </div>
                    <div style="font-size:10px;color:#64748b;">
                      By ${esc(d.CreatedBy?.Name || "Unknown")} &bull; ${d.StartDate ? new Date(d.StartDate).toLocaleString() : ""}
                    </div>
                  </div>
                  <span class="badge ${badgeCls}">${esc(d.Status)}</span>
                </div>`;
            })
            .join("")
        : `<div style="padding:14px;color:#64748b;">No DeployRequests found in this org.</div>`;

      listEl.querySelectorAll("[data-dep-id]").forEach((row) => {
        row.addEventListener("click", () => inspectDeployDetails(row.dataset.depId, row.dataset.depStatus));
      });
    } catch (err) {
      setStatus(status, err.message, "err");
    }
  }

  function xmlTexts(parent, tag) {
    return Array.from(parent.getElementsByTagNameNS("*", tag)).map((el) => el.textContent?.trim() || "");
  }

  async function inspectDeployDetails(deployId, statusStr) {
    if (!activeOrg) return;
    selectedDeployId = deployId;
    const titleEl = document.getElementById("depDetailTitle");
    const bodyEl = document.getElementById("depDetailBody");
    const cancelBtn = document.getElementById("depCancelActiveBtn");

    titleEl.textContent = `Deployment ${deployId} (${statusStr})`;
    cancelBtn.style.display = ["InProgress", "Pending"].includes(statusStr) ? "inline-block" : "none";
    bodyEl.innerHTML = `<div style="padding:12px;color:#57606a;">Loading Metadata SOAP checkDeployStatus details...</div>`;

    try {
      const res = await sendBg("DEV_CHECK_DEPLOY_DETAILS", { origin: activeOrg.origin, sid: activeOrg.sid, deployId });
      const doc = new DOMParser().parseFromString(res.xml, "text/xml");

      const compFailures = Array.from(doc.getElementsByTagNameNS("*", "componentFailures")).map((n) => ({
        file: xmlTexts(n, "fileName")[0] || xmlTexts(n, "fullName")[0] || "Component",
        line: xmlTexts(n, "lineNumber")[0] || "",
        problem: xmlTexts(n, "problem")[0] || "Unknown error"
      }));

      const testFailures = Array.from(doc.getElementsByTagNameNS("*", "failures")).map((n) => ({
        cls: xmlTexts(n, "name")[0] || "ApexClass",
        method: xmlTexts(n, "methodName")[0] || "",
        msg: xmlTexts(n, "message")[0] || "",
        stack: xmlTexts(n, "stackTrace")[0] || ""
      }));

      const covWarnings = Array.from(doc.getElementsByTagNameNS("*", "codeCoverageWarnings")).map((n) => ({
        name: xmlTexts(n, "name")[0] || "Org Coverage",
        msg: xmlTexts(n, "message")[0] || ""
      }));

      const deployStatus = xmlTexts(doc, "status")[0] || statusStr;
      const errMsg = xmlTexts(doc, "errorMessage")[0] || "";

      bodyEl.innerHTML = `
        <div style="display:flex;flex-direction:column;gap:10px;">
          <div class="row">
            <span class="badge ${deployStatus === "Succeeded" ? "ok" : deployStatus === "Failed" ? "err" : "blue"}">Status: ${esc(deployStatus)}</span>
            <span class="badge">Component Errors: ${compFailures.length}</span>
            <span class="badge">Test Failures: ${testFailures.length}</span>
          </div>
          ${errMsg ? `<div class="status-bar err" style="display:block;">${esc(errMsg)}</div>` : ""}
          ${compFailures.length ? `
            <div>
              <strong style="font-size:12px;color:#cf222e;">Component Failures (${compFailures.length})</strong>
              <table><thead><tr><th>File / Component</th><th>Line</th><th>Problem</th></tr></thead><tbody>
                ${compFailures.map((f) => `<tr><td style="font-family:monospace;">${esc(f.file)}</td><td>${esc(f.line)}</td><td style="white-space:normal;">${esc(f.problem)}</td></tr>`).join("")}
              </tbody></table>
            </div>` : ""}
          ${testFailures.length ? `
            <div>
              <strong style="font-size:12px;color:#cf222e;">Apex Test Failures (${testFailures.length})</strong>
              <table><thead><tr><th>Class.Method</th><th>Message &amp; Stack</th></tr></thead><tbody>
                ${testFailures.map((t) => `<tr><td style="font-family:monospace;">${esc(t.cls)}.${esc(t.method)}</td><td style="white-space:normal;">${esc(t.msg)}${t.stack ? `<br><span style="color:#64748b;font-size:10.5px;">${esc(t.stack)}</span>` : ""}</td></tr>`).join("")}
              </tbody></table>
            </div>` : ""}
          ${covWarnings.length ? `
            <div>
              <strong style="font-size:12px;color:#9a6700;">Code Coverage Warnings (${covWarnings.length})</strong>
              ${covWarnings.map((w) => `<div style="font-size:11.5px;padding:4px 0;"><b>${esc(w.name)}:</b> ${esc(w.msg)}</div>`).join("")}
            </div>` : ""}
          ${!compFailures.length && !testFailures.length && !covWarnings.length && !errMsg ? `<div class="status-bar ok" style="display:block;">No component or test errors reported for this deployment.</div>` : ""}
        </div>`;
    } catch (err) {
      bodyEl.innerHTML = `<div class="status-bar err" style="display:block;">${esc(err.message)}</div>`;
    }
  }

  document.getElementById("depRefreshBtn")?.addEventListener("click", loadDeployments);
  document.getElementById("depCancelActiveBtn")?.addEventListener("click", async () => {
    if (!activeOrg || !selectedDeployId) return;
    if (!window.confirm(`Cancel deployment ${selectedDeployId}?`)) return;
    const status = document.getElementById("depMonitorStatus");
    try {
      await sendBg("DEV_CANCEL_DEPLOY", { origin: activeOrg.origin, sid: activeOrg.sid, deployId: selectedDeployId });
      setStatus(status, `Cancel requested for ${selectedDeployId}.`, "ok");
      loadDeployments();
    } catch (err) {
      setStatus(status, err.message, "err");
    }
  });

  document.getElementById("depAutoPollChk")?.addEventListener("change", (e) => {
    clearInterval(deployPollTimer);
    if (e.target.checked) {
      deployPollTimer = setInterval(() => {
        if (document.getElementById("ws-deploy")?.classList.contains("active")) {
          loadDeployments();
        }
      }, 5000);
    }
  });

  /* ── PACKAGE.XML & CLI BUILDER ── */
  async function loadMetadataInventory() {
    if (!activeOrg) return;
    const status = document.getElementById("pkgStatus");
    setStatus(status, "Loading metadata inventory from org...", "info");
    try {
      const res = await sendBg("DEV_FETCH_METADATA_INVENTORY", { origin: activeOrg.origin, sid: activeOrg.sid });
      pkgInventory = (res.items || []).sort((a, b) => new Date(b.lastModifiedDate || 0) - new Date(a.lastModifiedDate || 0));
      setStatus(status, `Loaded ${pkgInventory.length} metadata component(s).`, "ok");
      renderPkgInventory();
      generatePackageXml();
    } catch (err) {
      setStatus(status, err.message, "err");
    }
  }

  function getFilteredPkgItems() {
    const typeF = document.getElementById("pkgTypeFilter")?.value || "ALL";
    const dateF = document.getElementById("pkgDateFilter")?.value || "all";
    const q = (document.getElementById("pkgSearchInput")?.value || "").toLowerCase().trim();
    const cutoff = dateF !== "all" ? Date.now() - Number(dateF) * 86400000 : 0;

    return pkgInventory.filter((it) => {
      if (typeF !== "ALL" && it.metadataType !== typeF) return false;
      if (cutoff && (!it.lastModifiedDate || new Date(it.lastModifiedDate).getTime() < cutoff)) return false;
      if (q && !it.member.toLowerCase().includes(q) && !it.lastModifiedBy.toLowerCase().includes(q) && !it.metadataType.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }

  function pkgKey(it) {
    return `${it.metadataType}::${it.member}`;
  }

  function renderPkgInventory() {
    const wrap = document.getElementById("pkgInventoryWrap");
    if (!wrap) return;
    const items = getFilteredPkgItems().slice(0, 300);
    wrap.innerHTML = items.length
      ? `<table><thead><tr><th style="width:32px;"></th><th>Component</th><th>Type</th><th>Last Modified</th></tr></thead><tbody>
          ${items
            .map((it) => {
              const key = pkgKey(it);
              return `<tr>
                <td><input type="checkbox" data-pkg-key="${esc(key)}" ${pkgSelectedKeys.has(key) ? "checked" : ""}></td>
                <td style="font-family:monospace;font-weight:600;">${esc(it.member)}</td>
                <td><span class="badge">${esc(it.metadataType)}</span></td>
                <td style="font-size:11px;color:#57606a;">${it.lastModifiedDate ? new Date(it.lastModifiedDate).toLocaleDateString() : ""} (${esc(it.lastModifiedBy)})</td>
              </tr>`;
            })
            .join("")}
        </tbody></table>`
      : `<div style="padding:16px;text-align:center;color:#64748b;">No matching metadata items.</div>`;

    wrap.querySelectorAll("[data-pkg-key]").forEach((chk) => {
      chk.addEventListener("change", () => {
        if (chk.checked) pkgSelectedKeys.add(chk.dataset.pkgKey);
        else pkgSelectedKeys.delete(chk.dataset.pkgKey);
        generatePackageXml();
      });
    });
  }

  function generatePackageXml() {
    const countEl = document.getElementById("pkgSelCount");
    const out = document.getElementById("pkgXmlOutput");
    if (countEl) countEl.textContent = `${pkgSelectedKeys.size} selected`;
    if (!out) return;

    const grouped = new Map();
    pkgSelectedKeys.forEach((k) => {
      const idx = k.indexOf("::");
      const type = k.slice(0, idx);
      const member = k.slice(idx + 2);
      if (!grouped.has(type)) grouped.set(type, []);
      grouped.get(type).push(member);
    });

    const typesXml = Array.from(grouped.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([type, members]) => {
        const memLines = members.sort().map((m) => `    <members>${esc(m)}</members>`).join("\n");
        return `  <types>\n${memLines}\n    <name>${esc(type)}</name>\n  </types>`;
      })
      .join("\n");

    out.value = `<?xml version="1.0" encoding="UTF-8"?>\n<Package xmlns="http://soap.sforce.com/2006/04/metadata">\n${typesXml || "  <!-- Select metadata components on the left -->"}\n  <version>59.0</version>\n</Package>`;
  }

  document.getElementById("pkgLoadInventoryBtn")?.addEventListener("click", loadMetadataInventory);
  document.getElementById("pkgTypeFilter")?.addEventListener("change", renderPkgInventory);
  document.getElementById("pkgDateFilter")?.addEventListener("change", renderPkgInventory);
  document.getElementById("pkgSearchInput")?.addEventListener("input", renderPkgInventory);
  document.getElementById("pkgSelectVisibleBtn")?.addEventListener("click", () => {
    getFilteredPkgItems().slice(0, 300).forEach((it) => pkgSelectedKeys.add(pkgKey(it)));
    renderPkgInventory();
    generatePackageXml();
  });
  document.getElementById("pkgClearSelBtn")?.addEventListener("click", () => {
    pkgSelectedKeys.clear();
    renderPkgInventory();
    generatePackageXml();
  });
  document.getElementById("pkgCopyXmlBtn")?.addEventListener("click", () => {
    navigator.clipboard.writeText(document.getElementById("pkgXmlOutput").value);
    setStatus(document.getElementById("pkgStatus"), "Copied package.xml to clipboard.", "ok");
  });
  document.getElementById("pkgDownloadXmlBtn")?.addEventListener("click", () => {
    downloadFile("package.xml", document.getElementById("pkgXmlOutput").value, "application/xml");
  });
  document.getElementById("pkgCopyRetrieveCliBtn")?.addEventListener("click", () => {
    navigator.clipboard.writeText("sf project retrieve start --manifest package.xml");
    setStatus(document.getElementById("pkgStatus"), "Copied retrieve CLI command.", "ok");
  });
  document.getElementById("pkgCopyValidateCliBtn")?.addEventListener("click", () => {
    navigator.clipboard.writeText("sf project deploy start --manifest package.xml --dry-run --test-level RunLocalTests");
    setStatus(document.getElementById("pkgStatus"), "Copied dry-run validation CLI command.", "ok");
  });

  /* ── ORG-TO-ORG METADATA DIFF ── */
  function populateDiffOrgs() {
    const selA = document.getElementById("diffOrgASelect");
    const selB = document.getElementById("diffOrgBSelect");
    if (!selA || !selB) return;
    const opts = availableOrgs.map((o) => `<option value="${esc(o.origin)}">${esc(o.origin)}</option>`).join("");
    selA.innerHTML = opts || `<option value="">Open Salesforce org tabs...</option>`;
    selB.innerHTML = opts || `<option value="">Open Salesforce org tabs...</option>`;
    if (availableOrgs.length > 1) {
      selA.value = availableOrgs[0].origin;
      selB.value = availableOrgs[1].origin;
    }
  }

  document.getElementById("diffLoadNamesBtn")?.addEventListener("click", async () => {
    const orgAOrigin = document.getElementById("diffOrgASelect").value;
    const orgA = availableOrgs.find((o) => o.origin === orgAOrigin);
    const kind = document.getElementById("diffTypeSelect").value;
    const status = document.getElementById("diffStatus");
    const sel = document.getElementById("diffItemSelect");
    if (!orgA) return setStatus(status, "Select Source Org first.", "err");

    setStatus(status, `Loading ${kind} list from ${orgA.origin}...`, "info");
    try {
      if (kind === "LWC") {
        const res = await sendBg("DEV_FETCH_LWC_AURA", { origin: orgA.origin, sid: orgA.sid });
        const items = res.lwc || [];
        sel.innerHTML = items.map((x) => `<option value="${esc(x.DeveloperName)}">${esc(x.DeveloperName)}</option>`).join("");
        setStatus(status, `Loaded ${items.length} LWC bundle(s).`, "ok");
      } else if (kind === "Flow") {
        const res = await sendBg("DEV_EXECUTE_SOQL", {
          origin: orgA.origin,
          sid: orgA.sid,
          tooling: true,
          soql: "SELECT DeveloperName FROM FlowDefinition ORDER BY DeveloperName LIMIT 400"
        });
        const items = res.data?.records || [];
        sel.innerHTML = items.map((x) => `<option value="${esc(x.DeveloperName)}">${esc(x.DeveloperName)}</option>`).join("");
        setStatus(status, `Loaded ${items.length} Flow(s).`, "ok");
      } else {
        const res = await sendBg("DEV_FETCH_APEX_CODE", { origin: orgA.origin, sid: orgA.sid });
        const items = kind === "Trigger" ? res.triggers : res.classes;
        sel.innerHTML = items.map((x) => `<option value="${esc(x.Name)}">${esc(x.Name)}</option>`).join("");
        setStatus(status, `Loaded ${items.length} ${kind}(es).`, "ok");
      }
    } catch (err) {
      setStatus(status, err.message, "err");
    }
  });

  function buildLineDiff(aText, bText) {
    const a = String(aText || "").split("\n");
    const b = String(bText || "").split("\n");
    const bSet = new Set(b);
    const aSet = new Set(a);
    const max = Math.max(a.length, b.length);
    const out = [];
    let diffs = 0;

    for (let i = 0; i < max; i++) {
      const la = a[i];
      const lb = b[i];
      if (la === lb) {
        if (la !== undefined) out.push({ cls: "same", prefix: " ", text: la, num: i + 1 });
      } else {
        diffs++;
        if (la !== undefined && !bSet.has(la)) out.push({ cls: "del", prefix: "-", text: la, num: i + 1 });
        else if (la !== undefined) out.push({ cls: "del", prefix: "<", text: la, num: i + 1 });
        if (lb !== undefined && !aSet.has(lb)) out.push({ cls: "add", prefix: "+", text: lb, num: i + 1 });
        else if (lb !== undefined) out.push({ cls: "add", prefix: ">", text: lb, num: i + 1 });
      }
    }
    return { diffs, lines: out };
  }

  document.getElementById("diffCompareBtn")?.addEventListener("click", async () => {
    const orgA = availableOrgs.find((o) => o.origin === document.getElementById("diffOrgASelect").value);
    const orgB = availableOrgs.find((o) => o.origin === document.getElementById("diffOrgBSelect").value);
    const kind = document.getElementById("diffTypeSelect").value;
    const name = document.getElementById("diffItemSelect").value;
    const status = document.getElementById("diffStatus");
    const wrap = document.getElementById("diffOutputWrap");
    if (!orgA || !orgB || !name) return setStatus(status, "Select Source Org, Target Org, and Component name.", "err");

    setStatus(status, `Fetching ${name} from both orgs...`, "info");
    try {
      const safeName = name.replace(/'/g, "\\'");
      let textA = "";
      let textB = "";

      if (kind === "LWC") {
        const q = `SELECT FilePath, Source FROM LightningComponentResource WHERE LightningComponentBundle.DeveloperName = '${safeName}' ORDER BY FilePath`;
        const [resA, resB] = await Promise.all([
          sendBg("DEV_EXECUTE_SOQL", { origin: orgA.origin, sid: orgA.sid, tooling: true, soql: q }),
          sendBg("DEV_EXECUTE_SOQL", { origin: orgB.origin, sid: orgB.sid, tooling: true, soql: q })
        ]);
        const fmtBundle = (recs) =>
          (recs || []).map((r) => `// === ${r.FilePath} ===\n${r.Source || ""}`).join("\n\n") || "// Not present in org";
        textA = fmtBundle(resA.data?.records);
        textB = fmtBundle(resB.data?.records);
      } else if (kind === "Flow") {
        const q = `SELECT MasterLabel, VersionNumber, Status, Metadata FROM Flow WHERE Definition.DeveloperName = '${safeName}' ORDER BY VersionNumber DESC LIMIT 1`;
        const [resA, resB] = await Promise.all([
          sendBg("DEV_EXECUTE_SOQL", { origin: orgA.origin, sid: orgA.sid, tooling: true, soql: q }),
          sendBg("DEV_EXECUTE_SOQL", { origin: orgB.origin, sid: orgB.sid, tooling: true, soql: q })
        ]);
        const fA = resA.data?.records?.[0];
        const fB = resB.data?.records?.[0];
        textA = fA ? JSON.stringify(fA.Metadata, null, 2) : "// Flow not present in Source Org";
        textB = fB ? JSON.stringify(fB.Metadata, null, 2) : "// Flow not present in Target Org";
      } else {
        const obj = kind === "Trigger" ? "ApexTrigger" : "ApexClass";
        const q = `SELECT Name, Body FROM ${obj} WHERE Name = '${safeName}' LIMIT 1`;
        const [resA, resB] = await Promise.all([
          sendBg("DEV_EXECUTE_SOQL", { origin: orgA.origin, sid: orgA.sid, soql: q }),
          sendBg("DEV_EXECUTE_SOQL", { origin: orgB.origin, sid: orgB.sid, soql: q })
        ]);
        textA = resA.data?.records?.[0]?.Body || "// Not present in Source Org";
        textB = resB.data?.records?.[0]?.Body || "// Not present in Target Org";
      }

      const diff = buildLineDiff(textA, textB);
      if (diff.diffs === 0) {
        setStatus(status, `${name} is IDENTICAL across both orgs.`, "ok");
      } else {
        setStatus(status, `Found ${diff.diffs} differing line(s) between Source (-) and Target (+).`, "info");
      }
      wrap.innerHTML = diff.lines
        .map((l) => `<div class="diff-line ${l.cls}">${esc(String(l.num).padStart(4, " "))} ${esc(l.prefix)} ${esc(l.text)}</div>`)
        .join("");
    } catch (err) {
      setStatus(status, err.message, "err");
    }
  });

  /* ───────── 12. VS CODE MULTI-TAB EDITOR, EXPANDABLE TREE, ... MENU & ZIP BACKUP ───────── */
  const edTextarea = document.getElementById("edTextarea");
  const edGutter = document.getElementById("edGutter");
  const edHighlight = document.getElementById("edHighlight");
  const edTabsBar = document.getElementById("edTabsBar");
  const treeMenu = document.getElementById("wsTreeMenu");

  let edOpenTabs = []; // [{ key, kind, name, fileName, entityId, resourceId, originalContent, currentContent }]
  let edActiveTabKey = null;
  let edActiveFile = null;
  let edListCache = null;
  const edExpandedBundles = new Set();
  const edBundleFilesCache = new Map();

  const CODE_KW_SET = new Set([
    "public", "private", "protected", "global", "with", "without", "inherited", "sharing",
    "class", "interface", "enum", "trigger", "on", "extends", "implements", "static", "final",
    "void", "virtual", "abstract", "override", "if", "else", "for", "while", "do", "switch",
    "case", "default", "break", "continue", "return", "try", "catch", "finally", "throw",
    "new", "this", "super", "instanceof", "var", "let", "const", "function", "import",
    "export", "from", "async", "await", "true", "false", "null", "undefined", "typeof",
    "insert", "update", "upsert", "delete", "undelete", "merge", "select", "where", "limit"
  ]);
  const CODE_TYPE_SET = new Set([
    "String", "Integer", "Long", "Decimal", "Double", "Boolean", "Date", "Datetime", "Time",
    "Blob", "Id", "Object", "List", "Map", "Set", "SObject", "System", "Database", "Trigger",
    "Test", "ApexPages", "Schema", "UserInfo", "JSON", "AuraHandledException", "Exception",
    "LightningElement", "Account", "Contact", "Opportunity", "Case", "Lead", "User",
    "Promise", "Array", "Math", "Date", "console", "window", "document", "$A"
  ]);

  function highlightCode(code, fileName = "") {
    const raw = String(code || "");
    const lower = fileName.toLowerCase();
    const isMarkup = /\.(html|cmp|xml|page|design|auradoc)$/.test(lower) || (!fileName && raw.trimStart().startsWith("<"));
    const isCss = lower.endsWith(".css");

    if (isMarkup) {
      const re = /(<!--[\s\S]*?-->)|(<\/?[A-Za-z0-9_:-]+)|(\/?>)|(\s+[A-Za-z0-9_:-]+)(?==)|("[^"]*"|'[^']*')|(\{[^}]*\})/g;
      let out = "";
      let last = 0;
      let m;
      while ((m = re.exec(raw)) !== null) {
        if (m.index > last) out += esc(raw.slice(last, m.index));
        if (m[1]) out += `<span class="tok-cmt">${esc(m[1])}</span>`;
        else if (m[2]) out += `<span class="tok-tag">${esc(m[2])}</span>`;
        else if (m[3]) out += `<span class="tok-tag">${esc(m[3])}</span>`;
        else if (m[4]) out += `<span class="tok-attr">${esc(m[4])}</span>`;
        else if (m[5]) out += `<span class="tok-str">${esc(m[5])}</span>`;
        else if (m[6]) out += `<span class="tok-fn">${esc(m[6])}</span>`;
        last = re.lastIndex;
      }
      if (last < raw.length) out += esc(raw.slice(last));
      return out + (raw.endsWith("\n") ? " " : "");
    }

    if (isCss) {
      const re = /(\/\*[\s\S]*?\*\/)|("[^"]*"|'[^']*')|(--[A-Za-z0-9_-]+)|([.#@:][A-Za-z0-9_-]+)|([a-z-]+(?=\s*:))|(#[0-9a-fA-F]{3,8}\b|\b\d+(?:\.\d+)?(?:px|rem|em|%|vh|vw)?\b)/g;
      let out = "";
      let last = 0;
      let m;
      while ((m = re.exec(raw)) !== null) {
        if (m.index > last) out += esc(raw.slice(last, m.index));
        if (m[1]) out += `<span class="tok-cmt">${esc(m[1])}</span>`;
        else if (m[2]) out += `<span class="tok-str">${esc(m[2])}</span>`;
        else if (m[3]) out += `<span class="tok-var">${esc(m[3])}</span>`;
        else if (m[4]) out += `<span class="tok-tag">${esc(m[4])}</span>`;
        else if (m[5]) out += `<span class="tok-attr">${esc(m[5])}</span>`;
        else if (m[6]) out += `<span class="tok-num">${esc(m[6])}</span>`;
        last = re.lastIndex;
      }
      if (last < raw.length) out += esc(raw.slice(last));
      return out + (raw.endsWith("\n") ? " " : "");
    }

    // Apex / JS single-pass tokenizer
    const re = /(\/\*[\s\S]*?\*\/|\/\/[^\n]*)|('(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|`(?:\\.|[^`\\])*`)|(@[A-Za-z_][A-Za-z0-9_]*)|(\$[A-Za-z_][A-Za-z0-9_]*|\b[A-Za-z_][A-Za-z0-9_]*\b(?=\s*\())|(\b\d+(?:\.\d+)?[LlDd]?\b)|(\b[A-Za-z_][A-Za-z0-9_]*\b)/g;
    let out = "";
    let last = 0;
    let m;
    while ((m = re.exec(raw)) !== null) {
      if (m.index > last) out += esc(raw.slice(last, m.index));
      if (m[1]) out += `<span class="tok-cmt">${esc(m[1])}</span>`;
      else if (m[2]) out += `<span class="tok-str">${esc(m[2])}</span>`;
      else if (m[3]) out += `<span class="tok-ann">${esc(m[3])}</span>`;
      else if (m[4]) {
        const w = m[4];
        if (CODE_KW_SET.has(w)) out += `<span class="tok-kw">${esc(w)}</span>`;
        else if (w === "$A") out += `<span class="tok-type">${esc(w)}</span>`;
        else out += `<span class="tok-fn">${esc(w)}</span>`;
      } else if (m[5]) out += `<span class="tok-num">${esc(m[5])}</span>`;
      else if (m[6]) {
        const w = m[6];
        if (CODE_KW_SET.has(w)) out += `<span class="tok-kw">${esc(w)}</span>`;
        else if (CODE_TYPE_SET.has(w)) out += `<span class="tok-type">${esc(w)}</span>`;
        else out += esc(w);
      }
      last = re.lastIndex;
    }
    if (last < raw.length) out += esc(raw.slice(last));
    return out + (raw.endsWith("\n") ? " " : "");
  }

  function formatCodeText(code, fileName = "") {
    const raw = String(code || "").replace(/\r\n/g, "\n");
    const lower = fileName.toLowerCase();

    if (lower.endsWith(".json")) {
      return JSON.stringify(JSON.parse(raw), null, 2);
    }

    if (/\.(html|cmp|xml|page|design|auradoc)$/.test(lower)) {
      const tokens = raw.replace(/>\s+</g, ">\n<").split("\n");
      let indent = 0;
      return tokens
        .map((line) => {
          const t = line.trim();
          if (!t) return "";
          if (/^<\//.test(t)) indent = Math.max(0, indent - 1);
          const out = "  ".repeat(indent) + t;
          if (/^<[A-Za-z][^>]*[^/]>$/.test(t) && !/<\/[A-Za-z0-9_:-]+>$/.test(t) && !/^<\?/.test(t) && !/^<!--/.test(t)) {
            indent++;
          }
          return out;
        })
        .filter((l, i, arr) => l !== "" || (i > 0 && arr[i - 1] !== ""))
        .join("\n");
    }

    // Brace-based formatter (JS / Apex / CSS)
    const lines = raw.split("\n");
    let indent = 0;
    const out = [];
    for (let rawLine of lines) {
      let t = rawLine.trim();
      if (!t) {
        if (out.length && out[out.length - 1] !== "") out.push("");
        continue;
      }
      // Fix common spacing outside strings/comments
      if (!t.startsWith("//") && !t.startsWith("*") && !t.startsWith("/*")) {
        t = t
          .replace(/\b(if|for|while|catch|switch)\(/g, "$1 (")
          .replace(/\)\{/g, ") {")
          .replace(/\}\s*else\s*\{/g, "} else {");
      }
      const startsWithClose = /^[}\])]/.test(t);
      if (startsWithClose) indent = Math.max(0, indent - 1);
      out.push("  ".repeat(indent) + t);

      // Count net braces outside strings
      const stripped = t
        .replace(/'(?:\\.|[^'\\])*'/g, "")
        .replace(/"(?:\\.|[^"\\])*"/g, "")
        .replace(/\/\/.*$/, "");
      const opens = (stripped.match(/\{/g) || []).length;
      const closes = (stripped.match(/\}/g) || []).length;
      if (startsWithClose) {
        indent = Math.max(0, indent + opens - Math.max(0, closes - 1));
      } else {
        indent = Math.max(0, indent + opens - closes);
      }
    }
    while (out.length && out[out.length - 1] === "") out.pop();
    return out.join("\n") + "\n";
  }

  function syncEditorGutter() {
    if (!edTextarea || !edGutter) return;
    if (edActiveFile) {
      edActiveFile.currentContent = edTextarea.value;
    }
    const stage = edTextarea.parentElement;
    if (edHighlight) {
      try {
        const html = highlightCode(edTextarea.value, edActiveFile?.fileName || "");
        edHighlight.innerHTML = html;
        edHighlight.scrollTop = edTextarea.scrollTop;
        edHighlight.scrollLeft = edTextarea.scrollLeft;
        stage?.classList.toggle("syntax-ready", Boolean(edTextarea.value.length && html.length));
      } catch {
        stage?.classList.remove("syntax-ready");
      }
    }
    const count = (edTextarea.value || "").split("\n").length;
    let lines = "";
    for (let i = 1; i <= count; i++) lines += i + "\n";
    edGutter.textContent = lines;
    edGutter.scrollTop = edTextarea.scrollTop;
    const dirty = edActiveFile && edTextarea.value !== edActiveFile.originalContent;
    const badge = document.getElementById("edDirtyBadge");
    if (badge) badge.style.display = dirty ? "inline-block" : "none";
    renderEditorTabsBar();
  }

  function renderEditorTabsBar() {
    if (!edTabsBar) return;
    if (!edOpenTabs.length) {
      edTabsBar.innerHTML = `<span style="font-size:11px;color:#64748b;">Open any file from the left tree — each file opens as a tab here with its file name.</span>`;
      return;
    }
    edTabsBar.innerHTML =
      edOpenTabs
        .map((t) => {
          const isDirty = t.currentContent !== t.originalContent;
          const shortName = t.fileName.split("/").pop();
          const fb = getFileBadge(shortName);
          return `
            <div class="ed-tab ${t.key === edActiveTabKey ? "active" : ""}" data-tab-key="${esc(t.key)}" title="${esc(t.fileName)}">
              <span class="badge ${t.key === edActiveTabKey ? "" : fb.cls}" style="font-size:9px;padding:1px 4px;${t.key === edActiveTabKey ? "background:rgba(255,255,255,0.22);color:#fff;" : ""}">${esc(fb.label)}</span>
              <span>${esc(shortName)}${isDirty ? " ●" : ""}</span>
              <span class="ed-tab-close" data-close-tab="${esc(t.key)}" title="Close tab">&times;</span>
            </div>`;
        })
        .join("") +
      (edOpenTabs.length > 1
        ? `<button class="btn" id="edCloseAllTabsBtn" style="margin-left:auto;padding:3px 7px;font-size:10.5px;">Close All</button>`
        : "");

    edTabsBar.querySelectorAll("[data-tab-key]").forEach((el) => {
      el.addEventListener("click", (e) => {
        if (e.target?.dataset?.closeTab) return;
        activateEditorTab(el.dataset.tabKey);
      });
    });
    edTabsBar.querySelectorAll("[data-close-tab]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        closeEditorTab(btn.dataset.closeTab);
      });
    });
    edTabsBar.querySelector("#edCloseAllTabsBtn")?.addEventListener("click", () => {
      edOpenTabs = [];
      edActiveTabKey = null;
      edActiveFile = null;
      document.getElementById("edActiveFileTitle").textContent = "No file opened";
      edTextarea.value = "";
      syncEditorGutter();
    });
  }

  function activateEditorTab(key) {
    const tab = edOpenTabs.find((t) => t.key === key);
    if (!tab) return;
    edActiveTabKey = key;
    edActiveFile = tab;
    document.getElementById("edActiveFileTitle").textContent = `${tab.fileName} (${tab.kind})`;
    edTextarea.value = tab.currentContent ?? tab.originalContent ?? "";
    document.getElementById("edDiffModalBox").style.display = "none";
    edLastFindIdx = 0;
    const runTestBtn = document.getElementById("edRunTestBtn");
    if (runTestBtn) {
      const isTest = tab.kind === "Class" && /@isTest|testMethod/i.test(edTextarea.value);
      runTestBtn.style.display = isTest ? "inline-block" : "none";
    }
    syncEditorGutter();
  }

  function closeEditorTab(key) {
    const idx = edOpenTabs.findIndex((t) => t.key === key);
    if (idx === -1) return;
    edOpenTabs.splice(idx, 1);
    if (edActiveTabKey === key) {
      const next = edOpenTabs[idx] || edOpenTabs[idx - 1] || null;
      if (next) {
        activateEditorTab(next.key);
      } else {
        edActiveTabKey = null;
        edActiveFile = null;
        document.getElementById("edActiveFileTitle").textContent = "No file opened";
        edTextarea.value = "";
        syncEditorGutter();
      }
    } else {
      renderEditorTabsBar();
    }
  }

  function openCodeInEditor(meta) {
    const key = meta.resourceId ? `${meta.kind}:${meta.resourceId}` : `${meta.kind}:${meta.fileName}`;
    const existing = edOpenTabs.find((t) => t.key === key);
    if (existing) {
      activateEditorTab(key);
      return;
    }
    const tabObj = {
      key,
      ...meta,
      currentContent: meta.originalContent || ""
    };
    edOpenTabs.push(tabObj);
    activateEditorTab(key);
  }

  function updateEditorCursorStatus() {
    const el = document.getElementById("edCursorStatus");
    if (!el || !edTextarea) return;
    const pos = edTextarea.selectionStart || 0;
    const before = edTextarea.value.slice(0, pos);
    const lines = before.split("\n");
    const ln = lines.length;
    const col = lines[lines.length - 1].length + 1;
    el.textContent = `Ln ${ln}, Col ${col}`;
  }

  edTextarea?.addEventListener("input", () => {
    syncEditorGutter();
    updateEditorCursorStatus();
  });
  edTextarea?.addEventListener("click", updateEditorCursorStatus);
  edTextarea?.addEventListener("keyup", updateEditorCursorStatus);
  edTextarea?.addEventListener("scroll", () => {
    if (edGutter) edGutter.scrollTop = edTextarea.scrollTop;
    if (edHighlight) {
      edHighlight.scrollTop = edTextarea.scrollTop;
      edHighlight.scrollLeft = edTextarea.scrollLeft;
    }
  });
  const AUTO_CLOSE_PAIRS = { "(": ")", "{": "}", "[": "]", '"': '"', "'": "'" };
  edTextarea?.addEventListener("keydown", (e) => {
    if (AUTO_CLOSE_PAIRS[e.key] && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const s = edTextarea.selectionStart;
      const end = edTextarea.selectionEnd;
      if (s === end) {
        e.preventDefault();
        const close = AUTO_CLOSE_PAIRS[e.key];
        edTextarea.value = edTextarea.value.slice(0, s) + e.key + close + edTextarea.value.slice(end);
        edTextarea.setSelectionRange(s + 1, s + 1);
        syncEditorGutter();
        updateEditorCursorStatus();
        return;
      }
    }
    if (e.key === "Tab") {
      e.preventDefault();
      const s = edTextarea.selectionStart;
      const end = edTextarea.selectionEnd;
      edTextarea.value = edTextarea.value.slice(0, s) + "  " + edTextarea.value.slice(end);
      edTextarea.setSelectionRange(s + 2, s + 2);
      syncEditorGutter();
    } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
      e.preventDefault();
      saveSnapshotToLocal("Manual Save");
    } else if (e.shiftKey && e.altKey && e.key.toLowerCase() === "f") {
      e.preventDefault();
      document.getElementById("edFormatBtn")?.click();
    }
  });

  document.getElementById("edReplaceOneBtn")?.addEventListener("click", () => {
    const findVal = document.getElementById("edFindInput")?.value || "";
    const repVal = document.getElementById("edReplaceInput")?.value ?? "";
    if (!findVal || !edTextarea) return;
    const s = edTextarea.selectionStart;
    const end = edTextarea.selectionEnd;
    if (edTextarea.value.slice(s, end).toLowerCase() === findVal.toLowerCase()) {
      edTextarea.value = edTextarea.value.slice(0, s) + repVal + edTextarea.value.slice(end);
      edTextarea.setSelectionRange(s + repVal.length, s + repVal.length);
      syncEditorGutter();
      showWsToast("Replaced 1 occurrence");
    } else {
      document.getElementById("edFindNextBtn")?.click();
    }
  });

  document.getElementById("edReplaceAllBtn")?.addEventListener("click", () => {
    const findVal = document.getElementById("edFindInput")?.value || "";
    const repVal = document.getElementById("edReplaceInput")?.value ?? "";
    if (!findVal || !edTextarea) return;
    const escaped = findVal.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const re = new RegExp(escaped, "g");
    const matches = (edTextarea.value.match(re) || []).length;
    if (!matches) return showWsToast(`"${findVal}" not found`);
    edTextarea.value = edTextarea.value.replace(re, repVal);
    syncEditorGutter();
    showWsToast(`Replaced ${matches} occurrence(s)`);
  });

  document.getElementById("edFormatBtn")?.addEventListener("click", () => {
    if (!edTextarea || !edTextarea.value.trim()) return;
    try {
      edTextarea.value = formatCodeText(edTextarea.value, edActiveFile?.fileName || "");
      syncEditorGutter();
      showWsToast("Code formatted!");
    } catch (err) {
      setStatus(document.getElementById("edStatus"), `Format failed: ${err.message}`, "err");
    }
  });

  document.getElementById("edWrapChk")?.addEventListener("change", (e) => {
    edTextarea?.classList.toggle("wrap", e.target.checked);
    edHighlight?.classList.toggle("wrap", e.target.checked);
  });

  document.getElementById("edPopOutBtn")?.addEventListener("click", () => {
    const originParam = activeOrg ? `&origin=${encodeURIComponent(activeOrg.origin)}` : "";
    const url = chrome.runtime.getURL(`dev-workspace.html?tool=editor${originParam}`);
    if (chrome.windows && chrome.windows.create) {
      chrome.windows.create({ url, type: "popup", width: 1260, height: 820 });
    } else {
      window.open(url, "_blank", "width=1260,height=820");
    }
  });

  let edLastFindIdx = 0;
  document.getElementById("edFindNextBtn")?.addEventListener("click", () => {
    const q = document.getElementById("edFindInput")?.value || "";
    if (!q || !edTextarea) return;
    const text = edTextarea.value.toLowerCase();
    let idx = text.indexOf(q.toLowerCase(), edLastFindIdx);
    if (idx === -1) idx = text.indexOf(q.toLowerCase(), 0);
    if (idx !== -1) {
      edTextarea.focus();
      edTextarea.setSelectionRange(idx, idx + q.length);
      edLastFindIdx = idx + q.length;
    } else {
      setStatus(document.getElementById("edStatus"), `"${q}" not found in file.`, "info");
    }
  });

  document.querySelectorAll("[data-ed-source]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const src = btn.dataset.edSource;
      document.querySelectorAll("[data-ed-source]").forEach((b) => b.classList.toggle("primary", b === btn));
      document.getElementById("edOrgPane").style.display = src === "org" ? "flex" : "none";
      document.getElementById("edSnapshotsPane").style.display = src === "snapshots" ? "flex" : "none";
      if (src === "snapshots") renderSnapshotsList();
    });
  });

  /* ── THREE-DOT (...) CONTEXT MENU FOR BUNDLES & FILES ── */
  function hideTreeMenu() {
    treeMenu?.classList.remove("open");
  }
  document.addEventListener("click", (e) => {
    if (!e.target?.closest?.("#wsTreeMenu") && !e.target?.closest?.(".tree-more-btn")) {
      hideTreeMenu();
    }
  });

  function showTreeMenu(anchorEl, actions) {
    if (!treeMenu || !anchorEl) return;
    treeMenu.innerHTML = actions
      .map((a, idx) => `<div class="id-action-item" data-tm-idx="${idx}">${a.icon || ""}<span>${esc(a.label)}</span></div>`)
      .join("");
    const rect = anchorEl.getBoundingClientRect();
    treeMenu.classList.add("open");
    const mw = treeMenu.offsetWidth || 195;
    const mh = treeMenu.offsetHeight || 180;
    const left = Math.min(window.innerWidth - mw - 10, Math.max(8, rect.right - mw));
    const top = rect.bottom + mh + 10 < window.innerHeight ? rect.bottom + 4 : Math.max(8, rect.top - mh - 4);
    treeMenu.style.left = `${left}px`;
    treeMenu.style.top = `${top}px`;

    treeMenu.querySelectorAll("[data-tm-idx]").forEach((row) => {
      row.addEventListener("click", () => {
        const fn = actions[Number(row.dataset.tmIdx)]?.onClick;
        hideTreeMenu();
        if (fn) fn();
      });
    });
  }

  async function ensureBundleFiles(bundleType, bundleId) {
    const cacheKey = `${bundleType}:${bundleId}`;
    if (edBundleFilesCache.has(cacheKey)) return edBundleFilesCache.get(cacheKey);
    const res = await sendBg("DEV_FETCH_BUNDLE_RESOURCES", {
      origin: activeOrg.origin,
      sid: activeOrg.sid,
      bundleType,
      bundleId
    });
    const files = res.files || [];
    edBundleFilesCache.set(cacheKey, files);
    return files;
  }

  function getFileDisplayName(bundleType, bundleName, f) {
    if (bundleType === "LWC") return (f.FilePath || "").split("/").pop() || `${bundleName}.js`;
    const auraExt = {
      COMPONENT: ".cmp",
      CONTROLLER: "Controller.js",
      HELPER: "Helper.js",
      STYLE: ".css",
      RENDERER: "Renderer.js",
      DESIGN: ".design",
      SVG: ".svg",
      DOCUMENTATION: ".auradoc"
    };
    return `${bundleName}${auraExt[f.DefType] || `.${(f.DefType || "txt").toLowerCase()}`}`;
  }

  function getFileBadge(fileName) {
    if (fileName.endsWith(".cls")) return { label: "CLS", cls: "blue" };
    if (fileName.endsWith(".trigger")) return { label: "TRG", cls: "warn" };
    if (fileName.endsWith(".js")) return { label: "JS", cls: "warn" };
    if (fileName.endsWith(".css")) return { label: "CSS", cls: "blue" };
    if (fileName.endsWith(".html") || fileName.endsWith(".cmp")) return { label: fileName.endsWith(".cmp") ? "CMP" : "HTML", cls: "ok" };
    if (fileName.endsWith(".xml")) return { label: "XML", cls: "" };
    return { label: "FILE", cls: "" };
  }

  async function createNewFileInBundle(bundleType, bundleId, bundleName, fileKind) {
    const status = document.getElementById("edStatus");
    let customFileName = null;
    if (bundleType === "LWC" && fileKind === "js") {
      customFileName = window.prompt("New JS file name (leave default for main controller):", `${bundleName}.js`);
      if (!customFileName) return;
    }
    setStatus(status, `Creating new ${fileKind.toUpperCase()} file in ${bundleName}...`, "info");
    try {
      const res = await sendBg("DEV_CREATE_BUNDLE_RESOURCE", {
        origin: activeOrg.origin,
        sid: activeOrg.sid,
        bundleType,
        bundleId,
        bundleName,
        fileKind,
        customFileName
      });
      const cacheKey = `${bundleType}:${bundleId}`;
      edBundleFilesCache.delete(cacheKey);
      edExpandedBundles.add(cacheKey);
      const files = await ensureBundleFiles(bundleType, bundleId);
      const createdFile = files.find((f) => f.Id === res.resource?.Id) || res.resource;
      if (createdFile) {
        const display = getFileDisplayName(bundleType, bundleName, createdFile);
        openCodeInEditor({
          kind: bundleType,
          name: bundleName,
          fileName: createdFile.FilePath || display,
          entityId: bundleId,
          resourceId: createdFile.Id,
          originalContent: createdFile.Source || ""
        });
      }
      await loadEditorTree(false);
      setStatus(status, `Created new ${fileKind.toUpperCase()} file in ${bundleName}!`, "ok");
    } catch (err) {
      setStatus(status, `Create failed: ${err.message}`, "err");
    }
  }

  async function loadEditorTree(force = false) {
    if (!activeOrg) return;
    const treeEl = document.getElementById("edTreeList");
    const type = document.getElementById("edTypeFilter")?.value || "ApexClass";
    const status = document.getElementById("edStatus");

    if (!edListCache || force) {
      if (force) edBundleFilesCache.clear();
      treeEl.innerHTML = `<div style="padding:10px;color:#64748b;">Loading org code...</div>`;
      try {
        const [apexRes, lwcRes] = await Promise.all([
          sendBg("DEV_FETCH_APEX_CODE", { origin: activeOrg.origin, sid: activeOrg.sid }),
          sendBg("DEV_FETCH_LWC_AURA", { origin: activeOrg.origin, sid: activeOrg.sid })
        ]);
        edListCache = {
          ApexClass: apexRes.classes || [],
          ApexTrigger: apexRes.triggers || [],
          LWC: lwcRes.lwc || [],
          Aura: lwcRes.aura || []
        };
      } catch (err) {
        setStatus(status, err.message, "err");
        return;
      }
    }

    const q = (document.getElementById("edSearchInput")?.value || "").toLowerCase().trim();
    const list = (edListCache[type] || []).filter((x) => {
      const n = (x.Name || x.DeveloperName || "").toLowerCase();
      return !q || n.includes(q);
    });

    if (!list.length) {
      treeEl.innerHTML = `<div style="padding:12px;color:#64748b;">No matching files.</div>`;
      return;
    }

    const isBundleType = type === "LWC" || type === "Aura";
    const bType = type === "LWC" ? "LWC" : "AURA";

    treeEl.innerHTML = list
      .slice(0, 200)
      .map((x) => {
        const name = x.Name || x.DeveloperName;
        if (!isBundleType) {
          const ext = type === "ApexTrigger" ? "trigger" : "cls";
          const fileKey = `${type === "ApexTrigger" ? "Trigger" : "Class"}:${x.Id}`;
          return `
            <div class="tree-bundle-row ${edActiveTabKey === fileKey ? "expanded" : ""}" data-single-id="${esc(x.Id)}" data-single-name="${esc(name)}" data-single-type="${esc(type)}">
              <span style="font-family:monospace;font-weight:600;overflow:hidden;text-overflow:ellipsis;">${esc(name)}.${ext}</span>
              <div style="display:flex;align-items:center;gap:4px;">
                <span class="badge">${ext}</span>
                <button class="tree-more-btn" data-single-more="${esc(x.Id)}" title="More actions">...</button>
              </div>
            </div>`;
        }

        const cacheKey = `${bType}:${x.Id}`;
        const isOpen = edExpandedBundles.has(cacheKey);
        const subFiles = isOpen ? edBundleFilesCache.get(cacheKey) || [] : [];
        const childrenHtml = isOpen
          ? `<div class="tree-children">
              ${
                subFiles.length
                  ? subFiles
                      .map((f, fIdx) => {
                        const disp = getFileDisplayName(bType, name, f);
                        const fb = getFileBadge(disp);
                        const fKey = `${bType}:${f.Id}`;
                        return `
                          <div class="tree-file-row ${edActiveTabKey === fKey ? "active" : ""}" data-btype="${esc(bType)}" data-bid="${esc(x.Id)}" data-bname="${esc(name)}" data-fidx="${fIdx}">
                            <span style="font-family:monospace;overflow:hidden;text-overflow:ellipsis;">${esc(disp)}</span>
                            <div style="display:flex;align-items:center;gap:4px;">
                              <span class="badge ${fb.cls}">${esc(fb.label)}</span>
                              <button class="tree-more-btn" data-file-more="${esc(x.Id)}:${fIdx}" title="File actions">...</button>
                            </div>
                          </div>`;
                      })
                      .join("")
                  : `<div style="font-size:11px;color:#64748b;padding:4px;">Loading files...</div>`
              }
            </div>`
          : "";

        return `
          <div>
            <div class="tree-bundle-row ${isOpen ? "expanded" : ""}" data-bundle-id="${esc(x.Id)}" data-bundle-name="${esc(name)}" data-btype="${esc(bType)}">
              <div style="display:flex;align-items:center;gap:6px;min-width:0;">
                <span style="font-size:10px;color:#57606a;">${isOpen ? "▼" : "▶"}</span>
                <span style="font-family:monospace;font-weight:600;overflow:hidden;text-overflow:ellipsis;">${esc(name)}</span>
              </div>
              <div style="display:flex;align-items:center;gap:4px;">
                <span class="badge">${esc(type)}</span>
                <button class="tree-more-btn" data-bundle-more="${esc(x.Id)}" title="Bundle options (Download, New JS/CSS/HTML)">...</button>
              </div>
            </div>
            ${childrenHtml}
          </div>`;
      })
      .join("");

    // Single ApexClass / ApexTrigger clicks + ... menu
    treeEl.querySelectorAll("[data-single-id]").forEach((row) => {
      const id = row.dataset.singleId;
      const name = row.dataset.singleName;
      const t = row.dataset.singleType;
      const kind = t === "ApexTrigger" ? "Trigger" : "Class";
      const ext = t === "ApexTrigger" ? "trigger" : "cls";

      const openSingle = async () => {
        setStatus(status, `Opening ${name}.${ext}...`, "info");
        try {
          const res = await sendBg("DEV_FETCH_APEX_SOURCE", { origin: activeOrg.origin, sid: activeOrg.sid, itemType: kind, itemId: id });
          openCodeInEditor({
            kind,
            name,
            fileName: `${name}.${ext}`,
            entityId: id,
            resourceId: id,
            originalContent: res.record?.Body || ""
          });
          setStatus(status, `Opened ${name}.${ext}`, "ok");
        } catch (err) {
          setStatus(status, err.message, "err");
        }
      };

      row.addEventListener("click", (e) => {
        if (e.target?.closest?.(".tree-more-btn")) return;
        openSingle();
      });

      row.querySelector("[data-single-more]")?.addEventListener("click", (e) => {
        e.stopPropagation();
        showTreeMenu(e.currentTarget, [
          { label: "Open in Editor Tab", onClick: openSingle },
          {
            label: "Download File",
            onClick: async () => {
              const res = await sendBg("DEV_FETCH_APEX_SOURCE", { origin: activeOrg.origin, sid: activeOrg.sid, itemType: kind, itemId: id });
              downloadFile(`${name}.${ext}`, res.record?.Body || "", "text/plain;charset=utf-8;");
              showWsToast(`Downloaded ${name}.${ext}`);
            }
          },
          {
            label: "Copy File Source",
            onClick: async () => {
              const res = await sendBg("DEV_FETCH_APEX_SOURCE", { origin: activeOrg.origin, sid: activeOrg.sid, itemType: kind, itemId: id });
              navigator.clipboard.writeText(res.record?.Body || "");
              showWsToast(`Copied ${name}.${ext}`);
            }
          }
        ]);
      });
    });

    // Inline Expand / Collapse Bundle + ... Bundle Menu
    treeEl.querySelectorAll("[data-bundle-id]").forEach((row) => {
      const id = row.dataset.bundleId;
      const name = row.dataset.bundleName;
      const bt = row.dataset.btype;
      const cacheKey = `${bt}:${id}`;

      row.addEventListener("click", async (e) => {
        if (e.target?.closest?.(".tree-more-btn")) return;
        if (edExpandedBundles.has(cacheKey)) {
          edExpandedBundles.delete(cacheKey);
          loadEditorTree(false);
          return;
        }
        edExpandedBundles.add(cacheKey);
        loadEditorTree(false);
        try {
          await ensureBundleFiles(bt, id);
          loadEditorTree(false);
        } catch (err) {
          setStatus(status, err.message, "err");
        }
      });

      row.querySelector("[data-bundle-more]")?.addEventListener("click", (e) => {
        e.stopPropagation();
        const items = [
          {
            label: "Open All Files in Tabs",
            onClick: async () => {
              const files = await ensureBundleFiles(bt, id);
              files.forEach((f) => {
                openCodeInEditor({
                  kind: bt,
                  name,
                  fileName: f.FilePath || getFileDisplayName(bt, name, f),
                  entityId: id,
                  resourceId: f.Id,
                  originalContent: f.Source || ""
                });
              });
              edExpandedBundles.add(cacheKey);
              loadEditorTree(false);
            }
          },
          { label: "+ New JS File", onClick: () => createNewFileInBundle(bt, id, name, "js") },
          { label: "+ New CSS File", onClick: () => createNewFileInBundle(bt, id, name, "css") },
          { label: bt === "LWC" ? "+ New HTML File" : "+ New CMP File", onClick: () => createNewFileInBundle(bt, id, name, "html") },
          {
            label: bt === "LWC" ? "+ New Meta XML" : "+ New Helper JS",
            onClick: () => createNewFileInBundle(bt, id, name, bt === "LWC" ? "xml" : "helper")
          },
          {
            label: "Download Bundle (.zip)",
            onClick: async () => {
              const files = await ensureBundleFiles(bt, id);
              const zipEntries = files.map((f) => ({
                path: `${name}/${getFileDisplayName(bt, name, f)}`,
                content: f.Source || ""
              }));
              downloadFile(`${name}-bundle.zip`, buildZipBlob(zipEntries), "application/zip");
              showWsToast(`Downloaded ${name}-bundle.zip`);
            }
          }
        ];
        showTreeMenu(e.currentTarget, items);
      });
    });

    // Subfile clicks + ... File Menu
    treeEl.querySelectorAll("[data-fidx]").forEach((fRow) => {
      const bt = fRow.dataset.btype;
      const id = fRow.dataset.bid;
      const name = fRow.dataset.bname;
      const fIdx = Number(fRow.dataset.fidx);
      const files = edBundleFilesCache.get(`${bt}:${id}`) || [];
      const f = files[fIdx];
      if (!f) return;
      const disp = getFileDisplayName(bt, name, f);

      const openSub = () => {
        openCodeInEditor({
          kind: bt,
          name,
          fileName: f.FilePath || disp,
          entityId: id,
          resourceId: f.Id,
          originalContent: f.Source || ""
        });
        loadEditorTree(false);
        setStatus(status, `Opened ${disp}`, "ok");
      };

      fRow.addEventListener("click", (e) => {
        if (e.target?.closest?.(".tree-more-btn")) return;
        openSub();
      });

      fRow.querySelector("[data-file-more]")?.addEventListener("click", (e) => {
        e.stopPropagation();
        showTreeMenu(e.currentTarget, [
          { label: "Open in Editor Tab", onClick: openSub },
          {
            label: "Download File",
            onClick: () => {
              downloadFile(disp, f.Source || "", "text/plain;charset=utf-8;");
              showWsToast(`Downloaded ${disp}`);
            }
          },
          {
            label: "Save Local Snapshot",
            onClick: () => {
              openSub();
              saveSnapshotToLocal("Tree Snapshot");
            }
          },
          {
            label: "Copy File Source",
            onClick: () => {
              navigator.clipboard.writeText(f.Source || "");
              showWsToast(`Copied ${disp}`);
            }
          }
        ]);
      });
    });
  }

  document.getElementById("edTypeFilter")?.addEventListener("change", () => loadEditorTree(false));
  document.getElementById("edSearchInput")?.addEventListener("input", () => loadEditorTree(false));
  document.getElementById("edRefreshListBtn")?.addEventListener("click", () => loadEditorTree(true));

  /* ── LOCAL BACKUP SNAPSHOTS ── */
  function saveSnapshotToLocal(note = "Snapshot") {
    const content = edTextarea?.value || "";
    const fileName = edActiveFile?.fileName || "untitled.cls";
    chrome.storage.local.get(["sfToolkitCodeSnapshots"], (st) => {
      const snaps = Array.isArray(st.sfToolkitCodeSnapshots) ? st.sfToolkitCodeSnapshots : [];
      snaps.unshift({
        id: `snap_${Date.now()}`,
        fileName,
        kind: edActiveFile?.kind || "Local",
        org: activeOrg?.origin || "Local",
        note,
        savedAt: Date.now(),
        content
      });
      chrome.storage.local.set({ sfToolkitCodeSnapshots: snaps.slice(0, 40) }, () => {
        setStatus(document.getElementById("edStatus"), `Saved local backup snapshot for ${fileName}.`, "ok");
        renderSnapshotsList();
      });
    });
  }

  function renderSnapshotsList() {
    const listEl = document.getElementById("edSnapshotsList");
    if (!listEl) return;
    const q = (document.getElementById("edSnapSearch")?.value || "").toLowerCase().trim();
    chrome.storage.local.get(["sfToolkitCodeSnapshots"], (st) => {
      const snaps = (Array.isArray(st.sfToolkitCodeSnapshots) ? st.sfToolkitCodeSnapshots : []).filter(
        (s) => !q || s.fileName.toLowerCase().includes(q) || (s.note || "").toLowerCase().includes(q)
      );
      listEl.innerHTML = snaps.length
        ? snaps
            .map(
              (s) => `
          <div class="field-item" data-snap-id="${esc(s.id)}">
            <div style="min-width:0;">
              <div style="font-family:monospace;font-weight:600;overflow:hidden;text-overflow:ellipsis;">${esc(s.fileName)}</div>
              <div style="font-size:10px;color:#57606a;">${esc(s.note)} &bull; ${new Date(s.savedAt).toLocaleString()}</div>
            </div>
            <span class="badge">Restore</span>
          </div>`
            )
            .join("")
        : `<div style="padding:12px;color:#64748b;">No local backup snapshots yet.</div>`;

      listEl.querySelectorAll("[data-snap-id]").forEach((row) => {
        row.addEventListener("click", () => {
          const snap = snaps.find((x) => x.id === row.dataset.snapId);
          if (!snap) return;
          openCodeInEditor({
            kind: snap.kind || "Local",
            name: snap.fileName,
            fileName: snap.fileName,
            entityId: edActiveFile?.entityId || null,
            resourceId: edActiveFile?.resourceId || null,
            originalContent: snap.content
          });
          setStatus(document.getElementById("edStatus"), `Restored snapshot of ${snap.fileName}.`, "ok");
        });
      });
    });
  }

  document.getElementById("edSnapSearch")?.addEventListener("input", renderSnapshotsList);
  document.getElementById("edClearSnapsBtn")?.addEventListener("click", () => {
    chrome.storage.local.set({ sfToolkitCodeSnapshots: [] }, renderSnapshotsList);
  });
  document.getElementById("edSaveSnapBtn")?.addEventListener("click", () => saveSnapshotToLocal("Manual Backup"));

  document.getElementById("edDownloadFileBtn")?.addEventListener("click", () => {
    const name = edActiveFile?.fileName || "code.cls";
    downloadFile(name.split("/").pop(), edTextarea.value, "text/plain;charset=utf-8;");
    setStatus(document.getElementById("edStatus"), `Downloaded ${name.split("/").pop()}`, "ok");
  });

  document.getElementById("edOpenLocalBtn")?.addEventListener("click", () => {
    document.getElementById("edLocalFileInput")?.click();
  });
  document.getElementById("edLocalFileInput")?.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      openCodeInEditor({
        kind: "Local",
        name: file.name,
        fileName: file.name,
        entityId: null,
        resourceId: null,
        originalContent: String(reader.result || "")
      });
      setStatus(document.getElementById("edStatus"), `Opened local file ${file.name}`, "ok");
    };
    reader.readAsText(file);
  });

  document.getElementById("edDiffOrigBtn")?.addEventListener("click", () => {
    const box = document.getElementById("edDiffModalBox");
    if (!edActiveFile) return;
    const diff = buildLineDiff(edActiveFile.originalContent, edTextarea.value);
    box.style.display = "block";
    box.innerHTML = diff.diffs === 0
      ? `<div style="padding:8px;color:#116329;">No changes compared to original loaded version.</div>`
      : diff.lines.map((l) => `<div class="diff-line ${l.cls}">${esc(String(l.num).padStart(4, " "))} ${esc(l.prefix)} ${esc(l.text)}</div>`).join("");
  });

  const edConfirmBackdrop = document.getElementById("edConfirmModalBackdrop");

  function closeEdConfirmModal() {
    edConfirmBackdrop?.classList.remove("open");
  }

  async function performEditorSaveToOrg() {
    const status = document.getElementById("edStatus");
    if (!activeOrg || !edActiveFile || !edActiveFile.resourceId) return;

    // Auto-backup original org content before overwriting
    chrome.storage.local.get(["sfToolkitCodeSnapshots"], (st) => {
      const snaps = Array.isArray(st.sfToolkitCodeSnapshots) ? st.sfToolkitCodeSnapshots : [];
      snaps.unshift({
        id: `pre_${Date.now()}`,
        fileName: edActiveFile.fileName,
        kind: edActiveFile.kind,
        org: activeOrg.origin,
        note: "Auto-backup before Save",
        savedAt: Date.now(),
        content: edActiveFile.originalContent
      });
      chrome.storage.local.set({ sfToolkitCodeSnapshots: snaps.slice(0, 40) });
    });

    setStatus(status, `Compiling & saving ${edActiveFile.fileName} to org...`, "info");
    try {
      const res = await sendBg("DEV_SAVE_CODE_RESOURCE", {
        origin: activeOrg.origin,
        sid: activeOrg.sid,
        kind: edActiveFile.kind,
        resourceId: edActiveFile.resourceId,
        entityId: edActiveFile.entityId,
        body: edTextarea.value
      });
      edActiveFile.originalContent = edTextarea.value;
      syncEditorGutter();
      setStatus(status, res.message || "Saved to org!", "ok");
    } catch (err) {
      setStatus(status, `Save/Compile failed: ${err.message}`, "err");
    }
  }

  document.getElementById("edConfirmCloseBtn")?.addEventListener("click", closeEdConfirmModal);
  document.getElementById("edConfirmCancelBtn")?.addEventListener("click", closeEdConfirmModal);
  edConfirmBackdrop?.addEventListener("click", (e) => {
    if (e.target === edConfirmBackdrop) closeEdConfirmModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && edConfirmBackdrop?.classList.contains("open")) {
      closeEdConfirmModal();
    }
  });
  document.getElementById("edConfirmProceedBtn")?.addEventListener("click", async () => {
    closeEdConfirmModal();
    await performEditorSaveToOrg();
  });

  document.getElementById("edSaveOrgBtn")?.addEventListener("click", () => {
    const status = document.getElementById("edStatus");
    if (!activeOrg) return setStatus(status, "No active Salesforce org.", "err");
    if (!edActiveFile || edActiveFile.kind === "Local" || !edActiveFile.resourceId) {
      return setStatus(status, "Open an org ApexClass, Trigger, LWC, or Aura file first to deploy changes back.", "err");
    }
    if (window.__wsIsProdOrg && !document.getElementById("edProdConfirmChk")?.checked) {
      return setStatus(status, "Production lock: check 'Allow Production Save' at the top first.", "err");
    }

    const diff = buildLineDiff(edActiveFile.originalContent, edTextarea.value);
    const isProd = Boolean(window.__wsIsProdOrg);

    const badgeEl = document.getElementById("edConfirmEnvBadge");
    if (badgeEl) {
      badgeEl.className = `env-pill ${isProd ? "prod" : "sandbox"}`;
      badgeEl.textContent = isProd ? "PRODUCTION ORG" : "SANDBOX / DEV";
    }

    const metaEl = document.getElementById("edConfirmMeta");
    if (metaEl) {
      metaEl.innerHTML = `
        <div><strong>File:</strong> ${esc(edActiveFile.fileName)} <span class="badge">${esc(edActiveFile.kind)}</span></div>
        <div><strong>Target Org:</strong> ${esc(activeOrg.origin)}</div>
        <div><strong>Changes:</strong> ${diff.diffs === 0 ? "No content changes (will recompile/save)" : `${diff.diffs} line change(s) detected`}</div>
      `;
    }

    const diffBox = document.getElementById("edConfirmDiffBox");
    if (diffBox) {
      const changed = diff.lines.filter((l) => l.cls !== "same");
      if (changed.length > 0) {
        diffBox.style.display = "block";
        diffBox.innerHTML = changed
          .slice(0, 60)
          .map((l) => `<div class="diff-line ${l.cls}">${esc(String(l.num).padStart(4, " "))} ${esc(l.prefix)} ${esc(l.text)}</div>`)
          .join("") + (changed.length > 60 ? `<div style="padding:4px 8px;font-size:11px;color:#64748b;">... and ${changed.length - 60} more changed line(s)</div>` : "");
      } else {
        diffBox.style.display = "none";
        diffBox.innerHTML = "";
      }
    }

    const proceedBtn = document.getElementById("edConfirmProceedBtn");
    if (proceedBtn) {
      proceedBtn.className = isProd ? "btn danger" : "btn primary";
      proceedBtn.textContent = isProd ? "Yes, Deploy to PRODUCTION" : "Yes, Save & Deploy";
    }

    edConfirmBackdrop?.classList.add("open");
  });

  /* ── PURE OFFLINE ZIP BUILDER (CRC32 + STORE) FOR LOCAL ORG BACKUP ── */
  const CRC_TABLE = (() => {
    const t = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
      let c = i;
      for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
      t[i] = c >>> 0;
    }
    return t;
  })();

  function crc32(bytes) {
    let c = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  }

  function buildZipBlob(entries) {
    const enc = new TextEncoder();
    const localParts = [];
    const centralParts = [];
    let offset = 0;

    for (const entry of entries) {
      const nameBytes = enc.encode(entry.path);
      const dataBytes = enc.encode(entry.content || "");
      const crc = crc32(dataBytes);

      const lh = new Uint8Array(30 + nameBytes.length);
      const dv = new DataView(lh.buffer);
      dv.setUint32(0, 0x04034b50, true);
      dv.setUint16(4, 20, true);
      dv.setUint16(6, 0x0800, true); // UTF-8 flag
      dv.setUint16(8, 0, true); // STORE
      dv.setUint16(10, 0, true);
      dv.setUint16(12, 0, true);
      dv.setUint32(14, crc, true);
      dv.setUint32(18, dataBytes.length, true);
      dv.setUint32(22, dataBytes.length, true);
      dv.setUint16(26, nameBytes.length, true);
      dv.setUint16(28, 0, true);
      lh.set(nameBytes, 30);

      localParts.push(lh, dataBytes);

      const cd = new Uint8Array(46 + nameBytes.length);
      const cdv = new DataView(cd.buffer);
      cdv.setUint32(0, 0x02014b50, true);
      cdv.setUint16(4, 20, true);
      cdv.setUint16(6, 20, true);
      cdv.setUint16(8, 0x0800, true);
      cdv.setUint16(10, 0, true);
      cdv.setUint16(12, 0, true);
      cdv.setUint16(14, 0, true);
      cdv.setUint32(16, crc, true);
      cdv.setUint32(20, dataBytes.length, true);
      cdv.setUint32(24, dataBytes.length, true);
      cdv.setUint16(28, nameBytes.length, true);
      cdv.setUint16(30, 0, true);
      cdv.setUint16(32, 0, true);
      cdv.setUint16(34, 0, true);
      cdv.setUint16(36, 0, true);
      cdv.setUint32(38, 0, true);
      cdv.setUint32(42, offset, true);
      cd.set(nameBytes, 46);

      centralParts.push(cd);
      offset += lh.length + dataBytes.length;
    }

    const centralSize = centralParts.reduce((s, p) => s + p.length, 0);
    const eocd = new Uint8Array(22);
    const ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(4, 0, true);
    ev.setUint16(6, 0, true);
    ev.setUint16(8, entries.length, true);
    ev.setUint16(10, entries.length, true);
    ev.setUint32(12, centralSize, true);
    ev.setUint32(16, offset, true);
    ev.setUint16(20, 0, true);

    return new Blob([...localParts, ...centralParts, eocd], { type: "application/zip" });
  }

  document.getElementById("edRetrieveZipBtn")?.addEventListener("click", async () => {
    const status = document.getElementById("edStatus");
    if (!activeOrg) return setStatus(status, "No active Salesforce org.", "err");
    setStatus(status, "Retrieving Apex, Triggers, LWC, Aura & VF Pages for local .zip backup...", "info");
    try {
      const res = await sendBg("DEV_RETRIEVE_BULK_BACKUP", { origin: activeOrg.origin, sid: activeOrg.sid });
      const files = res.files || [];
      if (!files.length) throw new Error("No custom code files found to retrieve.");

      // Also generate manifest/package.xml inside the zip!
      const grouped = new Map();
      files.forEach((f) => {
        if (!f.type || !f.member) return;
        if (!grouped.has(f.type)) grouped.set(f.type, new Set());
        grouped.get(f.type).add(f.member);
      });
      const typesXml = Array.from(grouped.entries())
        .map(([t, set]) => `  <types>\n${Array.from(set).sort().map((m) => `    <members>${m}</members>`).join("\n")}\n    <name>${t}</name>\n  </types>`)
        .join("\n");
      files.push({
        path: "manifest/package.xml",
        content: `<?xml version="1.0" encoding="UTF-8"?>\n<Package xmlns="http://soap.sforce.com/2006/04/metadata">\n${typesXml}\n  <version>59.0</version>\n</Package>\n`
      });

      const blob = buildZipBlob(files);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      const hostSlug = new URL(activeOrg.origin).hostname.split(".")[0];
      a.download = `${hostSlug}-sfdx-backup-${new Date().toISOString().slice(0, 10)}.zip`;
      a.click();
      URL.revokeObjectURL(url);
      setStatus(status, `Downloaded local SFDX backup .zip (${files.length} files)!`, "ok");
    } catch (err) {
      setStatus(status, `Retrieve failed: ${err.message}`, "err");
    }
  });

  /* ───────── 13. FULL-TAB ORG SWITCHER ───────── */
  function renderWsOrgsGrid() {
    const grid = document.getElementById("wsOrgsGrid");
    if (!grid) return;
    const q = (document.getElementById("wsOrgsSearchInput")?.value || "").toLowerCase().trim();
    const envF = document.querySelector("[data-ws-org-filter].primary")?.dataset.wsOrgFilter || "all";
    const openOrigins = new Set(availableOrgs.map((o) => o.origin));

    chrome.storage.local.get(["sfToolkitSavedOrgs"], (st) => {
      const orgs = Array.isArray(st.sfToolkitSavedOrgs) ? st.sfToolkitSavedOrgs : [];
      const sorted = [...orgs].sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || (b.lastVisited || 0) - (a.lastVisited || 0));
      const filtered = sorted.filter((o) => {
        const kind = o.isSandbox ? "sandbox" : o.orgType === "Developer Edition" ? "dev" : "prod";
        if (envF === "pinned" && !o.pinned) return false;
        if (["prod", "sandbox", "dev"].includes(envF) && kind !== envF) return false;
        if (q && !(o.name || "").toLowerCase().includes(q) && !(o.origin || "").toLowerCase().includes(q) && !(o.username || "").toLowerCase().includes(q)) return false;
        return true;
      });

      grid.innerHTML = filtered.length
        ? filtered
            .map((o) => {
              const kind = o.isSandbox ? "sandbox" : o.orgType === "Developer Edition" ? "dev" : "prod";
              const isOpen = openOrigins.has(o.origin);
              const setupOrigin = o.origin.replace(".my.salesforce.com", ".my.salesforce-setup.com").replace(".salesforce.com", ".salesforce-setup.com");
              return `
                <div class="card" style="gap:8px;">
                  <div class="row" style="justify-content:space-between;">
                    <div class="row">
                      <button class="btn" style="padding:2px 7px;color:${o.pinned ? "#d97706" : "#8c959f"};" data-ws-pin="${esc(o.origin)}">${o.pinned ? "★" : "☆"}</button>
                      <strong>${esc(o.name)}</strong>
                      <span class="badge ${kind === "prod" ? "err" : kind === "sandbox" ? "ok" : "blue"}">${kind.toUpperCase()}</span>
                      ${isOpen ? `<span class="badge ok">OPEN</span>` : ""}
                    </div>
                    <div class="row">
                      <button class="btn" style="padding:3px 7px;" data-ws-rename="${esc(o.origin)}">✎</button>
                      <button class="btn" style="padding:3px 7px;" data-ws-del="${esc(o.origin)}">✕</button>
                    </div>
                  </div>
                  <div style="font-size:11.5px;color:#57606a;word-break:break-all;">${esc(o.origin)}${o.username ? `<br>${esc(o.username)}` : ""}</div>
                  <div class="row">
                    <button class="btn primary" style="padding:4px 9px;font-size:11px;" data-ws-open="${esc(o.origin)}">Home</button>
                    <button class="btn" style="padding:4px 9px;font-size:11px;" data-ws-open="${esc(setupOrigin)}/lightning/setup/SetupOneHome/home">Setup</button>
                    <button class="btn" style="padding:4px 9px;font-size:11px;" data-ws-open="${esc(o.origin)}/_ui/common/apex/debug/ApexCSIPage">Dev Console</button>
                    <button class="btn" style="padding:4px 9px;font-size:11px;" data-ws-switch-tab="soql" data-ws-switch-org="${esc(o.origin)}">SOQL</button>
                    <button class="btn" style="padding:4px 9px;font-size:11px;" data-ws-switch-tab="editor" data-ws-switch-org="${esc(o.origin)}">Code</button>
                  </div>
                </div>`;
            })
            .join("")
        : `<div style="padding:20px;color:#64748b;">No matching saved orgs.</div>`;

      grid.querySelectorAll("[data-ws-open]").forEach((b) => b.addEventListener("click", () => chrome.tabs.create({ url: b.dataset.wsOpen })));
      grid.querySelectorAll("[data-ws-switch-tab]").forEach((b) =>
        b.addEventListener("click", async () => {
          const orgSel = document.getElementById("wsOrgSelect");
          if (orgSel && Array.from(orgSel.options).some((op) => op.value === b.dataset.wsSwitchOrg)) {
            orgSel.value = b.dataset.wsSwitchOrg;
            await selectOrg(b.dataset.wsSwitchOrg);
          }
          switchTab(b.dataset.wsSwitchTab);
        })
      );
      grid.querySelectorAll("[data-ws-pin]").forEach((b) =>
        b.addEventListener("click", () => {
          const next = orgs.map((x) => (x.origin === b.dataset.wsPin ? { ...x, pinned: !x.pinned } : x));
          chrome.storage.local.set({ sfToolkitSavedOrgs: next }, renderWsOrgsGrid);
        })
      );
      grid.querySelectorAll("[data-ws-rename]").forEach((b) =>
        b.addEventListener("click", () => {
          const cur = orgs.find((x) => x.origin === b.dataset.wsRename);
          const nextName = window.prompt("Rename org alias:", cur?.name || "");
          if (!nextName) return;
          const next = orgs.map((x) => (x.origin === b.dataset.wsRename ? { ...x, name: nextName.trim() } : x));
          chrome.storage.local.set({ sfToolkitSavedOrgs: next }, renderWsOrgsGrid);
        })
      );
      grid.querySelectorAll("[data-ws-del]").forEach((b) =>
        b.addEventListener("click", () => {
          const next = orgs.filter((x) => x.origin !== b.dataset.wsDel);
          chrome.storage.local.set({ sfToolkitSavedOrgs: next }, renderWsOrgsGrid);
        })
      );
    });
  }

  document.getElementById("wsOrgsSearchInput")?.addEventListener("input", renderWsOrgsGrid);
  document.querySelectorAll("[data-ws-org-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-ws-org-filter]").forEach((b) => b.classList.toggle("primary", b === btn));
      renderWsOrgsGrid();
    });
  });
  document.getElementById("wsOrgsExportBtn")?.addEventListener("click", () => {
    chrome.storage.local.get(["sfToolkitSavedOrgs"], (st) => {
      downloadFile(`sf-toolkit-orgs-${Date.now()}.json`, JSON.stringify(st.sfToolkitSavedOrgs || [], null, 2), "application/json");
      showWsToast("Exported saved orgs JSON");
    });
  });
  document.getElementById("wsOrgsImportBtn")?.addEventListener("click", () => document.getElementById("wsOrgsImportInput")?.click());
  document.getElementById("wsOrgsImportInput")?.addEventListener("change", (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      try {
        const arr = JSON.parse(String(r.result || "[]"));
        if (!Array.isArray(arr)) throw new Error("Invalid JSON");
        chrome.storage.local.get(["sfToolkitSavedOrgs"], (st) => {
          const map = new Map((st.sfToolkitSavedOrgs || []).map((o) => [o.origin, o]));
          arr.forEach((o) => { if (o?.origin) map.set(o.origin, { ...map.get(o.origin), ...o }); });
          chrome.storage.local.set({ sfToolkitSavedOrgs: Array.from(map.values()) }, () => {
            renderWsOrgsGrid();
            showWsToast(`Imported ${arr.length} org(s)`);
          });
        });
      } catch {
        showWsToast("Invalid JSON file");
      }
    };
    r.readAsText(f);
  });

  /* ───────── 14. SOQL -> APEX + @WIRE GENERATOR, LINTER, TEST RUNNER & SCHEMA DICTIONARY ───────── */
  // Update banner check
  chrome.storage.local.get(["sfToolkitPendingUpdate", "sfToolkitJustUpdated"], (st) => {
    const btn = document.getElementById("wsUpdateBannerBtn");
    if (st.sfToolkitPendingUpdate && btn) {
      btn.style.display = "inline-block";
      btn.textContent = `Update v${st.sfToolkitPendingUpdate.version} Ready — Reload`;
      btn.addEventListener("click", () => chrome.runtime.sendMessage({ type: "DEV_APPLY_UPDATE" }));
    }
    if (st.sfToolkitJustUpdated) {
      showWsToast(`Updated to v${st.sfToolkitJustUpdated.version}!`);
      chrome.storage.local.remove(["sfToolkitJustUpdated"]);
    }
  });

  // SOQL -> Apex @AuraEnabled + LWC @wire Generator
  document.getElementById("wsGenWireBtn")?.addEventListener("click", () => {
    const q = document.getElementById("wsSoqlInput").value.trim().replace(/\s+/g, " ");
    const obj = detectFromObject(q) || "Account";
    const bd = document.getElementById("wsRowModalBackdrop");
    const pre = document.getElementById("wsRowModalPre");
    const title = document.getElementById("wsRowModalTitle");
    if (!bd || !pre) return;

    const methodName = `get${obj.replace(/__c$/i, "").replace(/[^A-Za-z0-9]/g, "")}Records`;
    const ctrlName = `${obj.replace(/__c$/i, "").replace(/[^A-Za-z0-9]/g, "")}Controller`;
    title.textContent = `Generated Apex + LWC @wire for ${obj}`;
    pre.textContent = `// ── 1. APEX CONTROLLER (${ctrlName}.cls) ──
public with sharing class ${ctrlName} {
    @AuraEnabled(cacheable=true)
    public static List<${obj}> ${methodName}() {
        return [
            ${q}
        ];
    }
}

// ── 2. LWC JAVASCRIPT ──
import { LightningElement, wire } from 'lwc';
import ${methodName} from '@salesforce/apex/${ctrlName}.${methodName}';

export default class MyComponent extends LightningElement {
    records = [];
    error;

    @wire(${methodName})
    wiredRecords({ data, error }) {
        if (data) {
            this.records = data;
            this.error = undefined;
        } else if (error) {
            this.error = error;
            this.records = [];
        }
    }
}`;
    bd.classList.add("open");
  });

  // + New ApexClass / Trigger / LWC / Aura directly from Code Editor (clean modal UI)
  const edNewCompBackdrop = document.getElementById("edNewCompModalBackdrop");
  const edNewCompKindSel = document.getElementById("edNewCompKindSelect");
  const edNewCompNameInput = document.getElementById("edNewCompNameInput");
  const edNewCompObjInput = document.getElementById("edNewCompObjInput");
  const edNewCompObjWrap = document.getElementById("edNewCompObjWrap");
  const edNewCompTestWrap = document.getElementById("edNewCompTestWrap");
  const edNewCompTestChk = document.getElementById("edNewCompTestChk");
  const edNewCompStatus = document.getElementById("edNewCompStatus");

  function syncNewCompModalFields() {
    const k = edNewCompKindSel?.value || "ApexClass";
    if (edNewCompObjWrap) edNewCompObjWrap.style.display = k === "ApexTrigger" ? "block" : "none";
    if (edNewCompTestWrap) edNewCompTestWrap.style.display = k === "ApexClass" ? "flex" : "none";
    if (edNewCompNameInput) {
      edNewCompNameInput.placeholder =
        k === "LWC" ? "e.g. accountSummaryCard (camelCase)" :
        k === "ApexTrigger" ? "e.g. AccountTrigger" :
        k === "Aura" ? "e.g. AccountQuickPanel" : "e.g. AccountService";
    }
  }

  function closeNewCompModal() {
    edNewCompBackdrop?.classList.remove("open");
  }

  edNewCompKindSel?.addEventListener("change", syncNewCompModalFields);
  document.getElementById("edNewCompCloseBtn")?.addEventListener("click", closeNewCompModal);
  document.getElementById("edNewCompCancelBtn")?.addEventListener("click", closeNewCompModal);
  edNewCompBackdrop?.addEventListener("click", (e) => {
    if (e.target === edNewCompBackdrop) closeNewCompModal();
  });

  document.getElementById("edNewCompBtn")?.addEventListener("click", () => {
    const status = document.getElementById("edStatus");
    if (!activeOrg) return setStatus(status, "No active Salesforce org.", "err");
    if (window.__wsIsProdOrg && !document.getElementById("edProdConfirmChk")?.checked) {
      return setStatus(status, "Production lock: check 'Allow Production Save' at the top first.", "err");
    }

    const typeSel = document.getElementById("edTypeFilter")?.value || "ApexClass";
    if (edNewCompKindSel) {
      edNewCompKindSel.value = ["ApexClass", "ApexTrigger", "LWC", "Aura"].includes(typeSel) ? typeSel : "ApexClass";
    }
    if (edNewCompNameInput) edNewCompNameInput.value = "";
    if (edNewCompTestChk) edNewCompTestChk.checked = false;
    setStatus(edNewCompStatus, "", "info");
    syncNewCompModalFields();
    edNewCompBackdrop?.classList.add("open");
    setTimeout(() => edNewCompNameInput?.focus(), 30);
  });

  async function submitNewComponentModal() {
    const status = document.getElementById("edStatus");
    const kind = edNewCompKindSel?.value || "ApexClass";
    const name = (edNewCompNameInput?.value || "").trim();
    const sObjectName = (edNewCompObjInput?.value || "Account").trim() || "Account";
    const isTest = Boolean(edNewCompTestChk?.checked);

    if (!name || !/^[A-Za-z][A-Za-z0-9_]*$/.test(name)) {
      return setStatus(edNewCompStatus, "Enter a valid API Name starting with a letter (letters, numbers, underscores only).", "err");
    }
    if (kind === "ApexTrigger" && !/^[A-Za-z][A-Za-z0-9_]*$/.test(sObjectName)) {
      return setStatus(edNewCompStatus, "Enter a valid SObject API Name (e.g. Account, Contact, Custom__c).", "err");
    }

    setStatus(edNewCompStatus, `Creating ${kind} "${name}" in org...`, "info");
    try {
      const res = await sendBg("DEV_CREATE_NEW_COMPONENT", {
        origin: activeOrg.origin,
        sid: activeOrg.sid,
        kind,
        name,
        sObjectName,
        isTest
      });
      closeNewCompModal();
      const typeFilter = document.getElementById("edTypeFilter");
      if (typeFilter) typeFilter.value = kind;
      await loadEditorTree(true);

      if (kind === "ApexClass" || kind === "ApexTrigger") {
        openCodeInEditor({
          kind: kind === "ApexTrigger" ? "Trigger" : "Class",
          name: res.name,
          fileName: `${res.name}.${kind === "ApexTrigger" ? "trigger" : "cls"}`,
          entityId: res.id,
          resourceId: res.id,
          originalContent: res.body
        });
      } else {
        const bType = kind === "LWC" ? "LWC" : "AURA";
        edExpandedBundles.add(`${bType}:${res.id}`);
        await ensureBundleFiles(bType, res.id);
        await loadEditorTree(false);
        if (res.mainFile?.resourceId) {
          openCodeInEditor({
            kind: bType,
            name: res.name,
            fileName: res.mainFile.fileName,
            entityId: res.id,
            resourceId: res.mainFile.resourceId,
            originalContent: res.mainFile.body
          });
        }
      }
      setStatus(status, `Created ${kind} "${res.name}" in org!`, "ok");
    } catch (err) {
      setStatus(edNewCompStatus, `Create failed: ${err.message}`, "err");
    }
  }

  document.getElementById("edNewCompCreateBtn")?.addEventListener("click", submitNewComponentModal);
  edNewCompNameInput?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") { e.preventDefault(); submitNewComponentModal(); }
    if (e.key === "Escape") closeNewCompModal();
  });

  // Static Code Analyzer / Linter
  document.getElementById("edAnalyzeBtn")?.addEventListener("click", () => {
    const box = document.getElementById("edDiffModalBox");
    const code = edTextarea?.value || "";
    if (!code.trim()) return;

    const lines = code.split("\n");
    const findings = [];
    let braceDepthInLoop = 0;
    let inLoop = false;

    lines.forEach((line, idx) => {
      const ln = idx + 1;
      const trimmed = line.trim();
      if (/^\s*\/\//.test(trimmed)) return;

      if (/\b(for|while)\s*\(/.test(trimmed)) {
        inLoop = true;
        braceDepthInLoop = 0;
      }
      if (inLoop) {
        braceDepthInLoop += (trimmed.match(/\{/g) || []).length - (trimmed.match(/\}/g) || []).length;
        if (/\[\s*SELECT\b/i.test(trimmed)) {
          findings.push({ sev: "err", line: ln, msg: "SOQL query inside loop — risk of hitting 100 SOQL governor limit!" });
        }
        if (/\b(insert|update|upsert|delete|Database\.(insert|update|delete))\b/i.test(trimmed)) {
          findings.push({ sev: "err", line: ln, msg: "DML operation inside loop — bulkify with a List before DML!" });
        }
        if (braceDepthInLoop <= 0 && trimmed.includes("}")) inLoop = false;
      }

      if (/'[a-zA-Z0-9]{15,18}'/.test(trimmed) && !/Id\s*=/.test(trimmed)) {
        findings.push({ sev: "warn", line: ln, msg: "Possible hardcoded Salesforce ID — prefer Custom Metadata / Custom Labels." });
      }
      if (/@isTest\s*\(\s*SeeAllData\s*=\s*true/i.test(trimmed)) {
        findings.push({ sev: "err", line: ln, msg: "SeeAllData=true breaks test isolation — create test data in @TestSetup." });
      }
      if (/\bSystem\.debug\s*\(/.test(trimmed)) {
        findings.push({ sev: "info", line: ln, msg: "System.debug found — remove or gate noisy debug logs before Production." });
      }
      if (/\bconsole\.log\s*\(/.test(trimmed)) {
        findings.push({ sev: "info", line: ln, msg: "console.log found in JS — consider removing before Production." });
      }
    });

    if (edActiveFile?.kind === "Class" && /\bclass\s+[A-Za-z0-9_]+/.test(code) && !/\b(with|without|inherited)\s+sharing\b/i.test(code) && !/@isTest/i.test(code)) {
      findings.unshift({ sev: "warn", line: 1, msg: "Class omits explicit sharing keyword — consider adding 'with sharing'." });
    }

    box.style.display = "block";
    box.innerHTML = findings.length
      ? findings
          .map(
            (f) => `
          <div class="field-item" data-jump-line="${f.line}" style="padding:5px 8px;">
            <div>
              <span class="badge ${f.sev === "err" ? "err" : f.sev === "warn" ? "warn" : "blue"}">${f.sev.toUpperCase()}</span>
              <strong style="font-family:monospace;margin:0 5px;">Line ${f.line}</strong>
              <span>${esc(f.msg)}</span>
            </div>
            <span style="font-size:10px;color:#0176d3;">Jump &rarr;</span>
          </div>`
          )
          .join("")
      : `<div style="padding:10px;color:#116329;font-weight:600;">No governor-limit or best-practice issues detected!</div>`;

    box.querySelectorAll("[data-jump-line]").forEach((row) => {
      row.addEventListener("click", () => {
        const targetLine = Number(row.dataset.jumpLine);
        const allLines = edTextarea.value.split("\n");
        const offset = allLines.slice(0, targetLine - 1).join("\n").length + (targetLine > 1 ? 1 : 0);
        edTextarea.focus();
        edTextarea.setSelectionRange(offset, offset + (allLines[targetLine - 1]?.length || 0));
      });
    });
  });

  // Run Apex Test directly from Code Editor
  document.getElementById("edRunTestBtn")?.addEventListener("click", async () => {
    const status = document.getElementById("edStatus");
    const box = document.getElementById("edDiffModalBox");
    if (!activeOrg || !edActiveFile?.entityId) return;
    setStatus(status, `Running Apex tests for ${edActiveFile.name}...`, "info");
    try {
      const res = await sendBg("DEV_RUN_EDITOR_TEST", {
        origin: activeOrg.origin,
        sid: activeOrg.sid,
        classId: edActiveFile.entityId,
        className: edActiveFile.name
      });
      const results = res.results || [];
      const passed = results.filter((r) => r.Outcome === "Pass").length;
      const failed = results.length - passed;
      box.style.display = "block";
      box.innerHTML = results.length
        ? `<table><thead><tr><th>Method</th><th>Outcome</th><th>Time (ms)</th><th>Message / Stack Trace</th></tr></thead><tbody>
            ${results
              .map(
                (r) => `<tr>
                <td style="font-family:monospace;font-weight:600;">${esc(r.MethodName)}</td>
                <td><span class="badge ${r.Outcome === "Pass" ? "ok" : "err"}">${esc(r.Outcome)}</span></td>
                <td>${esc(r.RunTime)}</td>
                <td style="white-space:normal;">${esc(r.Message || "")}${r.StackTrace ? `<div style="font-size:10.5px;color:#64748b;margin-top:2px;font-family:monospace;">${esc(r.StackTrace)}</div>` : ""}</td>
              </tr>`
              )
              .join("")}
          </tbody></table>`
        : `<div style="padding:10px;color:#64748b;">No test methods executed.</div>`;
      setStatus(status, `Tests finished: ${passed} passed, ${failed} failed.`, failed ? "err" : "ok");
    } catch (err) {
      setStatus(status, `Test run failed: ${err.message}`, "err");
    }
  });

  /* ── SCHEMA DICTIONARY EXPLORER ── */
  let schDescribe = null;
  let schExtras = { validationRules: [], triggers: [], recordTypes: [] };
  let schActiveSub = "fields";

  function renderSchemaObjectDropdown() {
    const sel = document.getElementById("schObjSelect");
    if (!sel) return;
    const q = (document.getElementById("schObjFilter")?.value || "").toLowerCase().trim();
    const list = allSObjects.filter((o) => !q || o.name.toLowerCase().includes(q) || o.label.toLowerCase().includes(q));
    const prev = sel.value;
    sel.innerHTML = `<option value="">Select SObject (${list.length})...</option>` +
      list.map((o) => `<option value="${esc(o.name)}">${esc(o.name)} — ${esc(o.label)}</option>`).join("");
    if (prev && list.some((o) => o.name === prev)) sel.value = prev;
  }

  function renderSchemaDictionary() {
    const wrap = document.getElementById("schContentWrap");
    if (!wrap || !schDescribe) return;
    const q = (document.getElementById("schSearchInput")?.value || "").toLowerCase().trim();
    const kind = document.getElementById("schFieldKindFilter")?.value || "all";

    document.getElementById("schCountFields").textContent = schDescribe.fields.length;
    document.getElementById("schCountVr").textContent = schExtras.validationRules.length;
    document.getElementById("schCountTrg").textContent = schExtras.triggers.length;
    document.getElementById("schCountRt").textContent = schExtras.recordTypes.length;

    if (schActiveSub === "vr") {
      wrap.innerHTML = schExtras.validationRules.length
        ? `<table><thead><tr><th>Name</th><th>Active</th><th>Error Field</th><th>Error Message</th></tr></thead><tbody>
            ${schExtras.validationRules.map((v) => `<tr><td style="font-family:monospace;font-weight:600;">${esc(v.ValidationName)}</td><td><span class="badge ${v.Active ? "ok" : ""}">${v.Active ? "Active" : "Inactive"}</span></td><td>${esc(v.ErrorDisplayField || "Top")}</td><td style="white-space:normal;">${esc(v.ErrorMessage)}</td></tr>`).join("")}
          </tbody></table>`
        : `<div style="padding:16px;color:#64748b;">No Validation Rules on ${esc(schDescribe.name)}.</div>`;
      return;
    }

    if (schActiveSub === "trg") {
      wrap.innerHTML = schExtras.triggers.length
        ? `<table><thead><tr><th>Trigger Name</th><th>Status</th><th>API Version</th></tr></thead><tbody>
            ${schExtras.triggers.map((t) => `<tr><td style="font-family:monospace;font-weight:600;">${esc(t.Name)}</td><td><span class="badge ${t.Status === "Active" ? "ok" : "err"}">${esc(t.Status)}</span></td><td>v${esc(t.ApiVersion)}</td></tr>`).join("")}
          </tbody></table>`
        : `<div style="padding:16px;color:#64748b;">No Apex Triggers on ${esc(schDescribe.name)}.</div>`;
      return;
    }

    if (schActiveSub === "rt") {
      wrap.innerHTML = schExtras.recordTypes.length
        ? `<table><thead><tr><th>Label</th><th>DeveloperName</th><th>Active</th><th>Id</th></tr></thead><tbody>
            ${schExtras.recordTypes.map((r) => `<tr><td>${esc(r.Name)}</td><td style="font-family:monospace;">${esc(r.DeveloperName)}</td><td><span class="badge ${r.IsActive ? "ok" : ""}">${r.IsActive ? "Active" : "Inactive"}</span></td><td style="font-family:monospace;">${esc(r.Id)}</td></tr>`).join("")}
          </tbody></table>`
        : `<div style="padding:16px;color:#64748b;">No Record Types on ${esc(schDescribe.name)}.</div>`;
      return;
    }

    const fields = schDescribe.fields.filter((f) => {
      if (kind === "custom" && !f.name.endsWith("__c")) return false;
      if (kind === "required" && !(!f.nillable && !f.defaultedOnCreate && f.createable)) return false;
      if (kind === "external" && !f.externalId && !f.referenceTo?.length) return false;
      if (kind === "formula" && !f.calculated) return false;
      if (q && !f.name.toLowerCase().includes(q) && !f.label.toLowerCase().includes(q) && !f.type.toLowerCase().includes(q)) return false;
      return true;
    });

    wrap.innerHTML = `<table><thead><tr><th>API Name</th><th>Label</th><th>Type</th><th>Length</th><th>Required</th><th>Reference / Picklist</th></tr></thead><tbody>
      ${fields.map((f) => {
        const req = !f.nillable && !f.defaultedOnCreate && f.createable;
        const extra = f.referenceTo?.length ? `-> ${f.referenceTo.join(", ")}` : f.picklistValues?.length ? `${f.picklistValues.slice(0, 4).join(", ")}${f.picklistValues.length > 4 ? "..." : ""}` : "";
        return `<tr>
          <td style="font-family:monospace;font-weight:600;">${esc(f.name)}</td>
          <td>${esc(f.label)}</td>
          <td><span class="badge">${esc(f.type)}</span></td>
          <td>${esc(f.length || "")}</td>
          <td>${req ? `<span class="badge err">Required</span>` : ""}</td>
          <td title="${esc(extra)}">${esc(extra)}</td>
        </tr>`;
      }).join("")}
    </tbody></table>`;
  }

  document.getElementById("schObjFilter")?.addEventListener("input", renderSchemaObjectDropdown);
  document.getElementById("schSearchInput")?.addEventListener("input", renderSchemaDictionary);
  document.getElementById("schFieldKindFilter")?.addEventListener("change", renderSchemaDictionary);
  document.querySelectorAll("[data-sch-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      schActiveSub = btn.dataset.schTab;
      document.querySelectorAll("[data-sch-tab]").forEach((b) => b.classList.toggle("primary", b === btn));
      renderSchemaDictionary();
    });
  });

  document.getElementById("schObjSelect")?.addEventListener("change", async (e) => {
    const obj = e.target.value;
    if (!obj || !activeOrg) return;
    const status = document.getElementById("schStatus");
    setStatus(status, `Loading Schema Dictionary for ${obj}...`, "info");
    try {
      const [desc, ext] = await Promise.all([
        getDescribeCached(obj),
        sendBg("DEV_FETCH_SCHEMA_EXTRAS", { origin: activeOrg.origin, sid: activeOrg.sid, sObjectName: obj })
      ]);
      schDescribe = desc;
      schExtras = ext;
      renderSchemaDictionary();
      setStatus(status, `Loaded ${desc.fields.length} fields, ${ext.validationRules.length} validation rules, ${ext.triggers.length} triggers.`, "ok");
    } catch (err) {
      setStatus(status, err.message, "err");
    }
  });

  document.getElementById("schExportCsvBtn")?.addEventListener("click", () => {
    if (!schDescribe) return;
    const rows = schDescribe.fields.map((f) => ({
      Object: schDescribe.name,
      ApiName: f.name,
      Label: f.label,
      Type: f.type,
      Length: f.length || "",
      RequiredOnCreate: !f.nillable && !f.defaultedOnCreate && f.createable,
      Createable: f.createable,
      Updateable: f.updateable,
      ExternalId: f.externalId,
      Calculated: f.calculated,
      ReferenceTo: (f.referenceTo || []).join("; "),
      PicklistValues: (f.picklistValues || []).join("; ")
    }));
    const cols = Object.keys(rows[0] || {});
    downloadFile(`${schDescribe.name}-schema-dictionary.csv`, toExcelCsv(rows, cols), "text/csv;charset=utf-8;");
    showWsToast(`Exported ${schDescribe.name} Schema Dictionary CSV`);
  });

  /* ───────── 15. SECURITY & AUDIT CENTER (AUDIT TRAIL, WHO HAS ACCESS, PERM COMPARE) ───────── */
  let audTrailRecords = [];
  let whoAccessRecords = [];
  let permSourcesLoaded = false;

  document.querySelectorAll("[data-audit-sub]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const sub = btn.dataset.auditSub;
      document.querySelectorAll("[data-audit-sub]").forEach((b) => b.classList.toggle("primary", b === btn));
      document.getElementById("audSub-trail").style.display = sub === "trail" ? "flex" : "none";
      document.getElementById("audSub-who").style.display = sub === "who" ? "flex" : "none";
      document.getElementById("audSub-compare").style.display = sub === "compare" ? "flex" : "none";
      if (sub === "compare" && !permSourcesLoaded) loadPermSources();
    });
  });

  function initAuditCenter() {
    if (!audTrailRecords.length) loadSetupAuditTrail();
  }

  async function loadSetupAuditTrail() {
    if (!activeOrg) return;
    const days = document.getElementById("audDaysSelect")?.value || "30";
    const status = document.getElementById("audTrailStatus");
    setStatus(status, `Loading Setup Audit Trail (last ${days} days)...`, "info");
    try {
      const res = await sendBg("DEV_FETCH_SETUP_AUDIT", { origin: activeOrg.origin, sid: activeOrg.sid, days });
      audTrailRecords = res.records || [];
      renderSetupAuditTrail();
      setStatus(status, `Loaded ${audTrailRecords.length} audit entry(s).`, "ok");
    } catch (err) {
      setStatus(status, err.message, "err");
    }
  }

  function renderSetupAuditTrail() {
    const wrap = document.getElementById("audTrailTableWrap");
    if (!wrap) return;
    const q = (document.getElementById("audTrailSearch")?.value || "").toLowerCase().trim();
    const rows = audTrailRecords.filter(
      (r) =>
        !q ||
        (r.Action || "").toLowerCase().includes(q) ||
        (r.Section || "").toLowerCase().includes(q) ||
        (r.Display || "").toLowerCase().includes(q) ||
        (r.CreatedBy?.Name || "").toLowerCase().includes(q)
    );
    wrap.innerHTML = rows.length
      ? `<table><thead><tr><th>Date</th><th>User</th><th>Section</th><th>Action</th><th>Details</th></tr></thead><tbody>
          ${rows
            .map(
              (r) => `<tr>
              <td style="white-space:nowrap;">${r.CreatedDate ? new Date(r.CreatedDate).toLocaleString() : ""}</td>
              <td>${esc(r.CreatedBy?.Name || "")}</td>
              <td><span class="badge blue">${esc(r.Section || "")}</span></td>
              <td style="font-family:monospace;">${esc(r.Action || "")}</td>
              <td style="white-space:normal;">${esc(r.Display || "")}</td>
            </tr>`
            )
            .join("")}
        </tbody></table>`
      : `<div style="padding:16px;color:#64748b;">No audit trail entries matched.</div>`;
  }

  document.getElementById("audLoadTrailBtn")?.addEventListener("click", loadSetupAuditTrail);
  document.getElementById("audDaysSelect")?.addEventListener("change", loadSetupAuditTrail);
  document.getElementById("audTrailSearch")?.addEventListener("input", renderSetupAuditTrail);
  document.getElementById("audExportTrailBtn")?.addEventListener("click", () => {
    if (!audTrailRecords.length) return;
    const flat = audTrailRecords.map((r) => ({
      Date: r.CreatedDate,
      User: r.CreatedBy?.Name || "",
      Section: r.Section || "",
      Action: r.Action || "",
      Display: r.Display || ""
    }));
    downloadFile(`setup-audit-trail-${Date.now()}.csv`, toExcelCsv(flat, ["Date", "User", "Section", "Action", "Display"]), "text/csv;charset=utf-8;");
    showWsToast("Exported Setup Audit Trail CSV");
  });

  document.getElementById("whoKindSelect")?.addEventListener("change", (e) => {
    const fInput = document.getElementById("whoFieldInput");
    if (fInput) fInput.style.display = e.target.value === "field" ? "inline-block" : "none";
  });

  document.getElementById("whoCheckBtn")?.addEventListener("click", async () => {
    if (!activeOrg) return;
    const targetKind = document.getElementById("whoKindSelect").value;
    const targetName = document.getElementById("whoTargetInput").value.trim();
    const fieldName = document.getElementById("whoFieldInput").value.trim();
    const status = document.getElementById("whoStatus");
    const wrap = document.getElementById("whoTableWrap");
    if (!targetName) return setStatus(status, "Enter an Object or Apex Class name.", "err");

    setStatus(status, "Checking Profiles & Permission Sets...", "info");
    try {
      const res = await sendBg("DEV_WHO_HAS_ACCESS", { origin: activeOrg.origin, sid: activeOrg.sid, targetKind, targetName, fieldName });
      whoAccessRecords = res.records || [];
      setStatus(status, `Found ${whoAccessRecords.length} Profile / Permission Set grant(s).`, "ok");

      if (!whoAccessRecords.length) {
        wrap.innerHTML = `<div style="padding:16px;color:#64748b;">No Profiles or Permission Sets grant access to ${esc(targetName)}.</div>`;
        return;
      }

      wrap.innerHTML = `<table><thead><tr><th>Type</th><th>Profile / Permission Set</th><th>Access</th></tr></thead><tbody>
        ${whoAccessRecords
          .map((r) => {
            const isProf = Boolean(r.Parent?.IsOwnedByProfile);
            const label = isProf ? r.Parent?.Profile?.Name || r.Parent?.Label : r.Parent?.Label || r.Parent?.Name;
            const perms =
              targetKind === "object"
                ? ["Read", "Create", "Edit", "Delete", "ViewAllRecords", "ModifyAllRecords"]
                    .filter((p) => r[`Permissions${p}`])
                    .map((p) => p.replace("Records", ""))
                    .join(", ") || "None"
                : targetKind === "field"
                ? `${r.PermissionsRead ? "Read" : ""}${r.PermissionsEdit ? " / Edit" : ""}`
                : "Enabled";
            return `<tr>
              <td><span class="badge ${isProf ? "blue" : "ok"}">${isProf ? "Profile" : "PermSet"}</span></td>
              <td style="font-weight:600;">${esc(label)}</td>
              <td>${esc(perms)}</td>
            </tr>`;
          })
          .join("")}
      </tbody></table>`;
    } catch (err) {
      setStatus(status, err.message, "err");
    }
  });

  document.getElementById("whoExportBtn")?.addEventListener("click", () => {
    if (!whoAccessRecords.length) return;
    const flat = whoAccessRecords.map((r) => flattenRecord(r));
    const cols = Array.from(new Set(flat.flatMap((r) => Object.keys(r))));
    downloadFile(`who-has-access-${Date.now()}.csv`, toExcelCsv(flat, cols), "text/csv;charset=utf-8;");
    showWsToast("Exported Access Matrix CSV");
  });

  async function loadPermSources() {
    if (!activeOrg) return;
    const selA = document.getElementById("cmpPermASelect");
    const selB = document.getElementById("cmpPermBSelect");
    try {
      const res = await sendBg("DEV_FETCH_PERM_SOURCES", { origin: activeOrg.origin, sid: activeOrg.sid });
      permSourcesLoaded = true;
      const opts = (res.records || [])
        .map((r) => {
          const tag = r.IsOwnedByProfile ? `[Profile] ${r.Profile?.Name || r.Label}` : `[PermSet] ${r.Label}`;
          return `<option value="${esc(r.Id)}">${esc(tag)}</option>`;
        })
        .join("");
      if (selA) selA.innerHTML = opts;
      if (selB) selB.innerHTML = opts;
      if (selB && selB.options.length > 1) selB.selectedIndex = 1;
    } catch {}
  }

  document.getElementById("cmpRunBtn")?.addEventListener("click", async () => {
    if (!activeOrg) return;
    const psIdA = document.getElementById("cmpPermASelect").value;
    const psIdB = document.getElementById("cmpPermBSelect").value;
    const diffOnly = document.getElementById("cmpDiffOnlyChk").checked;
    const status = document.getElementById("cmpStatus");
    const wrap = document.getElementById("cmpTableWrap");
    if (!psIdA || !psIdB) return;

    setStatus(status, "Comparing Object CRUD permissions...", "info");
    try {
      const res = await sendBg("DEV_COMPARE_PERMS", { origin: activeOrg.origin, sid: activeOrg.sid, psIdA, psIdB });
      const fmtCrud = (r) =>
        r
          ? `${r.PermissionsRead ? "R" : "-"}${r.PermissionsCreate ? "C" : "-"}${r.PermissionsEdit ? "E" : "-"}${r.PermissionsDelete ? "D" : "-"}${r.PermissionsViewAllRecords ? "V" : "-"}${r.PermissionsModifyAllRecords ? "M" : "-"}`
          : "------";
      const mapA = new Map((res.objA || []).map((r) => [r.SobjectType, r]));
      const mapB = new Map((res.objB || []).map((r) => [r.SobjectType, r]));
      const allObjs = Array.from(new Set([...mapA.keys(), ...mapB.keys()])).sort();
      const rows = allObjs
        .map((obj) => ({ obj, a: fmtCrud(mapA.get(obj)), b: fmtCrud(mapB.get(obj)) }))
        .filter((x) => !diffOnly || x.a !== x.b);

      setStatus(status, `Compared ${allObjs.length} objects (${rows.length} shown).`, "ok");
      wrap.innerHTML = rows.length
        ? `<table><thead><tr><th>SObject</th><th>Selection A (RCEDVM)</th><th>Selection B (RCEDVM)</th></tr></thead><tbody>
            ${rows
              .map(
                (r) => `<tr>
                <td style="font-family:monospace;font-weight:600;">${esc(r.obj)}</td>
                <td><span class="badge ${r.a !== r.b ? "blue" : ""}" style="font-family:monospace;">${esc(r.a)}</span></td>
                <td><span class="badge ${r.a !== r.b ? "warn" : ""}" style="font-family:monospace;">${esc(r.b)}</span></td>
              </tr>`
              )
              .join("")}
          </tbody></table>`
        : `<div style="padding:16px;color:#116329;">Both selections have identical Object CRUD permissions!</div>`;
    } catch (err) {
      setStatus(status, err.message, "err");
    }
  });

  /* ───────── INIT ───────── */
  loadHistory();
  loadFavorites();
  await discoverSalesforceOrgs();
  switchTab(initialTool);
});
