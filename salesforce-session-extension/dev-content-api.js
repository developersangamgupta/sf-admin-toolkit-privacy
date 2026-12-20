/**
 * On-demand In-Page Lightning Utilities:
 * 1) Field API Name Badges (mode = 'api')
 * 2) Prod / Sandbox Safety Ribbon (mode = 'ribbon')
 */
(() => {
  const payload = window.__sfToolkitContentPayload || { mode: "api" };
  delete window.__sfToolkitContentPayload;

  /* ───────── MODE 1: ENV SAFETY RIBBON ───────── */
  if (payload.mode === "ribbon") {
    const RIBBON_ID = "sf-toolkit-env-ribbon";
    const existing = document.getElementById(RIBBON_ID);
    if (existing) {
      existing.remove();
      return;
    }
    const bar = document.createElement("div");
    bar.id = RIBBON_ID;
    const isProd = Boolean(payload.isProd);
    bar.style.cssText = `
      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      z-index: 2147483646;
      padding: 3px 14px;
      border-radius: 0 0 8px 8px;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.04em;
      color: #ffffff;
      background: ${isProd ? "#cf222e" : "#116329"};
      box-shadow: 0 4px 14px rgba(0,0,0,0.22);
      display: flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
    `;
    bar.textContent = `${isProd ? "PRODUCTION ORG" : "SANDBOX / DEV"}${payload.orgName ? ` • ${payload.orgName}` : ""} (click to hide)`;
    bar.addEventListener("click", () => bar.remove());
    document.documentElement.appendChild(bar);
    return;
  }

  /* ───────── MODE 2: FIELD API NAME BADGES ON LIGHTNING PAGE ───────── */
  const BADGE_CLASS = "sf-toolkit-api-badge";
  const existingBadges = document.querySelectorAll(`.${BADGE_CLASS}`);
  if (existingBadges.length > 0) {
    existingBadges.forEach((b) => b.remove());
    return;
  }

  let count = 0;

  function collectElements(root, out = []) {
    if (!root) return out;
    const els = root.querySelectorAll ? root.querySelectorAll("[data-target-selection-name], [field-name]") : [];
    els.forEach((el) => out.push(el));
    const all = root.querySelectorAll ? root.querySelectorAll("*") : [];
    all.forEach((el) => {
      if (el.shadowRoot) collectElements(el.shadowRoot, out);
    });
    return out;
  }

  function injectBadge(hostEl, apiName) {
    if (!apiName || hostEl.querySelector(`.${BADGE_CLASS}`)) return;
    const badge = document.createElement("span");
    badge.className = BADGE_CLASS;
    badge.textContent = apiName;
    badge.title = `Click to copy API Name: ${apiName}`;
    badge.style.cssText = `
      display: inline-block;
      margin: 2px 4px;
      padding: 1px 6px;
      border-radius: 4px;
      background: #eef4ff;
      color: #0176d3;
      border: 1px solid #93c5fd;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 10.5px;
      font-weight: 700;
      cursor: pointer;
      vertical-align: middle;
      z-index: 100;
    `;
    badge.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      navigator.clipboard.writeText(apiName);
      const orig = badge.textContent;
      badge.textContent = "Copied!";
      badge.style.background = "#dafbe1";
      badge.style.color = "#116329";
      setTimeout(() => {
        badge.textContent = orig;
        badge.style.background = "#eef4ff";
        badge.style.color = "#0176d3";
      }, 1000);
    });

    const labelTarget =
      hostEl.querySelector(".test-id__field-label, .slds-form-element__label, label") ||
      (hostEl.shadowRoot && hostEl.shadowRoot.querySelector(".slds-form-element__label, label"));
    if (labelTarget && labelTarget.parentElement) {
      labelTarget.parentElement.insertBefore(badge, labelTarget.nextSibling);
    } else {
      hostEl.insertBefore(badge, hostEl.firstChild);
    }
    count++;
  }

  const targets = collectElements(document);
  targets.forEach((el) => {
    const sel = el.getAttribute("data-target-selection-name") || "";
    if (sel.includes("RecordField.")) {
      const apiName = sel.split("RecordField.")[1];
      if (apiName) injectBadge(el, apiName);
      return;
    }
    const fn = el.getAttribute("field-name");
    if (fn) injectBadge(el, fn);
  });

  if (count === 0) {
    const notice = document.createElement("div");
    notice.className = BADGE_CLASS;
    notice.textContent = "Open a Lightning Record page to display Field API Names.";
    notice.style.cssText = "position:fixed;bottom:16px;right:16px;z-index:2147483647;background:#1f2328;color:#fff;padding:8px 12px;border-radius:8px;font-size:12px;";
    document.documentElement.appendChild(notice);
    setTimeout(() => notice.remove(), 2500);
  }
})();
