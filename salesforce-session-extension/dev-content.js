/**
 * In-Page SLDS & Lightning Component Inspector
 * Injected on demand into the active Salesforce tab via chrome.scripting.executeScript.
 */
(() => {
  const ROOT_ID = "sf-slds-inspector-root";

  // Toggle off if already mounted
  const existing = document.getElementById(ROOT_ID);
  if (existing) {
    existing.dispatchEvent(new CustomEvent("sf-inspector-destroy"));
    return;
  }

  let locked = false;
  let currentEl = null;

  const root = document.createElement("div");
  root.id = ROOT_ID;
  root.style.cssText = "all: initial; position: fixed; inset: 0; pointer-events: none; z-index: 2147483647;";
  const shadow = root.attachShadow({ mode: "open" });

  const style = document.createElement("style");
  style.textContent = `
    * { box-sizing: border-box; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
    .highlight {
      position: fixed;
      pointer-events: none;
      border: 2px solid #0176d3;
      background: rgba(1, 118, 211, 0.10);
      border-radius: 3px;
      transition: all 0.06s ease;
      z-index: 1;
    }
    .highlight.locked {
      border-color: #d97706;
      background: rgba(217, 119, 6, 0.10);
    }
    .panel {
      position: fixed;
      right: 16px;
      bottom: 16px;
      width: 390px;
      max-height: 78vh;
      overflow-y: auto;
      background: #ffffff;
      color: #181818;
      border: 1px solid #d0d7de;
      border-radius: 10px;
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.22);
      pointer-events: auto;
      z-index: 2;
      font-size: 12px;
    }
    .hd {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 10px 12px;
      background: linear-gradient(135deg, #0176d3, #0b5cab);
      color: #fff;
      border-radius: 9px 9px 0 0;
      position: sticky;
      top: 0;
    }
    .hd-title { font-weight: 700; font-size: 12px; display: flex; align-items: center; gap: 6px; }
    .bp-badge {
      background: rgba(255,255,255,0.2);
      padding: 2px 6px;
      border-radius: 999px;
      font-size: 10px;
      font-weight: 600;
    }
    .hd-actions { display: flex; gap: 6px; }
    .hd-btn {
      background: rgba(255,255,255,0.18);
      color: #fff;
      border: none;
      border-radius: 4px;
      padding: 3px 7px;
      font-size: 11px;
      cursor: pointer;
      font-weight: 600;
    }
    .hd-btn:hover { background: rgba(255,255,255,0.3); }
    .body { padding: 10px 12px; display: flex; flex-direction: column; gap: 10px; }
    .hint {
      background: #f3f6f9;
      border: 1px solid #e5e7eb;
      border-radius: 6px;
      padding: 6px 8px;
      font-size: 11px;
      color: #444;
    }
    .sec-title {
      font-size: 10px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: #0176d3;
      margin-bottom: 4px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .chips { display: flex; flex-wrap: wrap; gap: 4px; }
    .chip {
      background: #eef4ff;
      color: #0b5cab;
      border: 1px solid #c7d9f8;
      padding: 2px 6px;
      border-radius: 4px;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 11px;
      cursor: pointer;
    }
    .chip.comp { background: #ecfdf5; color: #047857; border-color: #a7f3d0; }
    .chip.hook { background: #fef3c7; color: #92400e; border-color: #fde68a; }
    .kv-grid {
      display: grid;
      grid-template-columns: 110px 1fr;
      gap: 4px 8px;
      font-size: 11px;
      background: #f8fafc;
      padding: 8px;
      border-radius: 6px;
      border: 1px solid #e5e7eb;
    }
    .kv-k { color: #64748b; font-weight: 600; }
    .kv-v {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      color: #0f172a;
      word-break: break-word;
      display: flex;
      align-items: center;
      gap: 5px;
    }
    .swatch {
      width: 11px;
      height: 11px;
      border-radius: 2px;
      border: 1px solid rgba(0,0,0,0.2);
      display: inline-block;
      flex-shrink: 0;
    }
    .mini-btn {
      background: #fff;
      border: 1px solid #cbd5e1;
      border-radius: 4px;
      padding: 2px 6px;
      font-size: 10px;
      cursor: pointer;
      color: #334155;
      font-weight: 600;
    }
    .mini-btn:hover { border-color: #0176d3; color: #0176d3; }
    .toast {
      position: fixed;
      bottom: 16px;
      left: 50%;
      transform: translateX(-50%);
      background: #181818;
      color: #fff;
      padding: 6px 12px;
      border-radius: 6px;
      font-size: 11px;
      display: none;
    }
  `;

  const highlight = document.createElement("div");
  highlight.className = "highlight";

  const panel = document.createElement("div");
  panel.className = "panel";
  panel.innerHTML = `
    <div class="hd">
      <div class="hd-title">
        <span>SLDS Inspector</span>
        <span class="bp-badge" id="bpBadge"></span>
      </div>
      <div class="hd-actions">
        <button class="hd-btn" id="parentBtn" title="Inspect Parent">↑ Parent</button>
        <button class="hd-btn" id="lockBtn">Click to Lock</button>
        <button class="hd-btn" id="closeBtn" title="Close (ESC)">✕</button>
      </div>
    </div>
    <div class="body" id="inspectorBody">
      <div class="hint">Hover over any Lightning / SLDS element to inspect classes, LWC hosts, and styling hooks. Click element to lock. Press <b>ESC</b> to exit.</div>
    </div>
  `;

  const toast = document.createElement("div");
  toast.className = "toast";

  shadow.appendChild(style);
  shadow.appendChild(highlight);
  shadow.appendChild(panel);
  shadow.appendChild(toast);
  document.documentElement.appendChild(root);

  function showToast(msg) {
    toast.textContent = msg;
    toast.style.display = "block";
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => { toast.style.display = "none"; }, 1600);
  }

  function copyText(text, label) {
    navigator.clipboard.writeText(text).then(() => showToast(`Copied ${label}`));
  }

  function getBreakpoint() {
    const w = window.innerWidth;
    if (w < 768) return `Small (${w}px)`;
    if (w < 1024) return `Medium (${w}px)`;
    if (w < 1280) return `Large (${w}px)`;
    return `X-Large (${w}px)`;
  }

  function getComponentChain(el) {
    const hosts = [];
    let cur = el;
    let depth = 0;
    while (cur && depth < 20) {
      const tag = cur.tagName ? cur.tagName.toLowerCase() : "";
      if (tag.includes("-") || /^(lightning|force|one|records|flexipage|c)-/.test(tag)) {
        if (!hosts.includes(tag)) hosts.push(tag);
      }
      cur = cur.parentElement || (cur.getRootNode && cur.getRootNode().host) || null;
      depth++;
    }
    return hosts;
  }

  function collectSldsHooks(el) {
    const hooks = new Map();
    if (el.style) {
      for (let i = 0; i < el.style.length; i++) {
        const prop = el.style[i];
        if (prop.startsWith("--slds-") || prop.startsWith("--lwc-")) {
          hooks.set(prop, el.style.getPropertyValue(prop).trim());
        }
      }
    }
    try {
      for (const sheet of document.styleSheets) {
        let rules;
        try { rules = sheet.cssRules; } catch { continue; }
        if (!rules) continue;
        for (const rule of rules) {
          if (rule.selectorText && rule.style && el.matches(rule.selectorText)) {
            for (let i = 0; i < rule.style.length; i++) {
              const prop = rule.style[i];
              if (prop.startsWith("--slds-") || prop.startsWith("--lwc-")) {
                hooks.set(prop, rule.style.getPropertyValue(prop).trim());
              }
            }
          }
          if (hooks.size >= 14) break;
        }
        if (hooks.size >= 14) break;
      }
    } catch {
      // cross-origin stylesheet safety
    }
    return Array.from(hooks.entries());
  }

  function escapeHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function renderElement(el) {
    if (!el || el === root || root.contains(el)) return;
    currentEl = el;

    const rect = el.getBoundingClientRect();
    highlight.style.left = `${rect.left}px`;
    highlight.style.top = `${rect.top}px`;
    highlight.style.width = `${rect.width}px`;
    highlight.style.height = `${rect.height}px`;
    highlight.classList.toggle("locked", locked);

    shadow.getElementById("bpBadge").textContent = getBreakpoint();
    shadow.getElementById("lockBtn").textContent = locked ? "Unlock" : "Click to Lock";

    const tag = el.tagName.toLowerCase();
    const allClasses = Array.from(el.classList || []);
    const sldsClasses = allClasses.filter(c => c.startsWith("slds-"));
    const otherClasses = allClasses.filter(c => !c.startsWith("slds-"));
    const components = getComponentChain(el);
    const cs = window.getComputedStyle(el);
    const hooks = collectSldsHooks(el);

    const body = shadow.getElementById("inspectorBody");
    body.innerHTML = `
      <div>
        <div class="sec-title">
          <span>Element &amp; LWC Host Chain</span>
          <button class="mini-btn" id="copySelectorBtn">Copy Tag</button>
        </div>
        <div class="chips">
          <span class="chip">&lt;${escapeHtml(tag)}&gt; (${Math.round(rect.width)}×${Math.round(rect.height)})</span>
          ${components.map(c => `<span class="chip comp">&lt;${escapeHtml(c)}&gt;</span>`).join("")}
        </div>
      </div>

      <div>
        <div class="sec-title">
          <span>SLDS Classes (${sldsClasses.length})</span>
          ${sldsClasses.length ? `<button class="mini-btn" id="copySldsBtn">Copy SLDS</button>` : ""}
        </div>
        <div class="chips">
          ${sldsClasses.length
            ? sldsClasses.map(c => `<span class="chip" data-copy="${escapeHtml(c)}">.${escapeHtml(c)}</span>`).join("")
            : `<span style="color:#64748b;font-size:11px;">No direct slds-* class on this element</span>`}
        </div>
        ${otherClasses.length ? `<div class="chips" style="margin-top:4px;">${otherClasses.slice(0, 8).map(c => `<span class="chip" style="background:#f1f5f9;color:#475569;border-color:#cbd5e1;" data-copy="${escapeHtml(c)}">.${escapeHtml(c)}</span>`).join("")}</div>` : ""}
      </div>

      <div>
        <div class="sec-title"><span>Computed Tokens &amp; Box</span></div>
        <div class="kv-grid">
          <div class="kv-k">Color</div>
          <div class="kv-v"><span class="swatch" style="background:${escapeHtml(cs.color)}"></span>${escapeHtml(cs.color)}</div>
          <div class="kv-k">Background</div>
          <div class="kv-v"><span class="swatch" style="background:${escapeHtml(cs.backgroundColor)}"></span>${escapeHtml(cs.backgroundColor)}</div>
          <div class="kv-k">Font</div>
          <div class="kv-v">${escapeHtml(cs.fontSize)} / ${escapeHtml(cs.fontWeight)}</div>
          <div class="kv-k">Padding</div>
          <div class="kv-v">${escapeHtml(cs.padding)}</div>
          <div class="kv-k">Margin</div>
          <div class="kv-v">${escapeHtml(cs.margin)}</div>
          <div class="kv-k">Display / Radius</div>
          <div class="kv-v">${escapeHtml(cs.display)} | ${escapeHtml(cs.borderRadius)}</div>
        </div>
      </div>

      <div>
        <div class="sec-title">
          <span>SLDS / LWC Styling Hooks (${hooks.length})</span>
          ${hooks.length ? `<button class="mini-btn" id="copyHooksBtn">Copy CSS</button>` : ""}
        </div>
        <div class="chips">
          ${hooks.length
            ? hooks.map(([k, v]) => `<span class="chip hook" data-copy="${escapeHtml(`${k}: ${v};`)}">${escapeHtml(k)}: ${escapeHtml(v)}</span>`).join("")
            : `<span style="color:#64748b;font-size:11px;">No custom --slds-c-* / --lwc-* hooks matched on this node</span>`}
        </div>
      </div>
    `;

    body.querySelectorAll("[data-copy]").forEach(chip => {
      chip.addEventListener("click", () => copyText(chip.getAttribute("data-copy"), "token"));
    });
    const copySel = body.querySelector("#copySelectorBtn");
    if (copySel) copySel.addEventListener("click", () => copyText(tag, "tag"));
    const copySlds = body.querySelector("#copySldsBtn");
    if (copySlds) copySlds.addEventListener("click", () => copyText(sldsClasses.join(" "), "SLDS classes"));
    const copyHooks = body.querySelector("#copyHooksBtn");
    if (copyHooks) {
      copyHooks.addEventListener("click", () => {
        const css = `:host {\n${hooks.map(([k, v]) => `  ${k}: ${v};`).join("\n")}\n}`;
        copyText(css, "CSS styling hooks");
      });
    }
  }

  function onMouseMove(e) {
    if (locked) return;
    const path = e.composedPath ? e.composedPath() : [];
    const target = path.find(n => n && n.nodeType === 1 && n !== root && !root.contains(n)) || e.target;
    if (target && target !== currentEl) {
      renderElement(target);
    }
  }

  function onClick(e) {
    const path = e.composedPath ? e.composedPath() : [];
    if (path.some(n => n === panel || (n && root.contains(n)))) return;
    e.preventDefault();
    e.stopPropagation();
    locked = !locked;
    const target = path.find(n => n && n.nodeType === 1 && n !== root && !root.contains(n)) || e.target;
    if (target) renderElement(target);
  }

  function onKeyDown(e) {
    if (e.key === "Escape") destroy();
  }

  function destroy() {
    document.removeEventListener("mousemove", onMouseMove, true);
    document.removeEventListener("click", onClick, true);
    document.removeEventListener("keydown", onKeyDown, true);
    root.remove();
  }

  shadow.getElementById("closeBtn").addEventListener("click", destroy);
  shadow.getElementById("lockBtn").addEventListener("click", () => {
    locked = !locked;
    if (currentEl) renderElement(currentEl);
  });
  shadow.getElementById("parentBtn").addEventListener("click", () => {
    if (!currentEl) return;
    const parent = currentEl.parentElement || (currentEl.getRootNode && currentEl.getRootNode().host);
    if (parent && parent !== document.documentElement) {
      locked = true;
      renderElement(parent);
    }
  });
  root.addEventListener("sf-inspector-destroy", destroy);

  document.addEventListener("mousemove", onMouseMove, true);
  document.addEventListener("click", onClick, true);
  document.addEventListener("keydown", onKeyDown, true);
})();
