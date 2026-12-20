# Salesforce Admin & Developer Toolkit — Documentation (v1.5)

Welcome to the official documentation for **SF Admin Toolkit**, a high-speed productivity workbench and chrome extension for Salesforce Administrators, Architects, and Developers.

---

## Core Modules & Features

### 1. Session, Org Switcher & Side Panel
*   **Instant Session Inspector:** Retrieve your active Salesforce Session ID (`sid`), Instance URL, and API Version with one-click copy.
*   **Visual Org Switcher:** Save and switch across Production, Sandbox, and Developer orgs cleanly, with colored environment pills and quick login/deep-link actions.
*   **Docked Chrome Side Panel (`Ctrl+Shift+K` / Side button):** Keep the Admin & Developer sidebar pinned alongside any Salesforce Lightning or Setup page.

### 2. SLDS & LWC Studio (`SLDS & LWC Studio`)
*   **Inspect SLDS on Page:** On-demand page overlay (`dev-content.js`) that highlights DOM & open Shadow DOM elements, showing SLDS classes and `--slds-c-*` styling hooks with one-click copy.
*   **API Names on Page:** Inject clickable API Field Name badges directly onto Lightning Record pages (`dev-content-api.js`) to copy exact field API names in one click.
*   **Env Safety Ribbon:** Display a subtle top banner (`PRODUCTION ORG` in red or `SANDBOX / DEV` in green) on active tabs to prevent accidental production edits.
*   **LWC Debug Mode & Snippets:** Toggle User Lightning Debug Mode in 1 click, search SLDS utility snippets & `<lightning-icon>` names, and browse LWC / Aura / FlexiPage bundles.

### 3. Developer Workbench (Full-Tab IDE & Data Suite)
*   **SOQL & SOSL Query Workbench:** Syntax-highlighted query editor with live SObject & Relationship field autocomplete, visual WHERE/ORDER/LIMIT builder, Query Plan analyzer, row checkboxes, Record ID action menu, inline cell inspection, CSV/JSON export, and Saved Favorites with JSON Export/Import backup.
*   **Data Export:** Auto-paginated bulk export to Excel CSV or JSON, blank import template generator, and optional **Sensitive Data Masking** (`Mask Emails & Phones`) for safe sandbox seeding.
*   **Data Import:** Insert, Update, Upsert, or Delete from CSV/JSON with smart header auto-mapping, type validation, pre-import Production safety warnings, and automatic pre-update backup CSV export.
*   **Code Editor & Local Backup IDE:** Multi-tab Apex, Trigger, LWC, and Aura code editor with collapsible explorer sidebar, line numbers, syntax highlighting, `Format` prettier-style indentation, `Find` & `Replace / Replace All`, live `Ln / Col` cursor counter, auto-closing brackets/quotes (`() {} [] "" ''`), local snapshot history, local disk file open, 1-click full-org `.zip` retrieve, and direct Tooling API deploy.
*   **Deployment & Release Hub:** Live deployment monitor (exact component failures & Apex test stack traces), `package.xml` + `sf` CLI command builder, and **Org-to-Org Diff** comparing `ApexClass`, `ApexTrigger`, `LWC`, and `Flow` against a target org.
*   **Schema Dictionary & ER Explorer:** Inspect all SObject fields, relationships, Picklist values, Validation Rules, Apex Triggers, and Record Types, and export Schema Dictionary CSVs.
*   **Security & Audit Center:**
    *   **Setup Audit Trail:** Searchable, filterable view of `SetupAuditTrail` changes with CSV export.
    *   **Who Has Access? Matrix:** Instantly check which Profiles and Permission Sets grant Object CRUD (`Read/Create/Edit/Delete`), Field-Level Security (`Readable/Editable`), or Apex Class access.
    *   **Profile / PermSet Diff:** Side-by-side Object CRUD permission comparison between any two Profiles or Permission Sets.
*   **Limits, Jobs & Health:** Check Org API/Storage Governor Limits, running AsyncApexJobs, and Deployment Requests.

### 4. Admin Management Modules
*   **Users, Profiles & Permission Sets:** Instant lookup, Permission Set assignment/removal, and User Login As deep links.
*   **Automation, Flows, Triggers & Metadata:** Filter active/inactive Flows, Process Builders, Triggers, Custom Metadata Types, and manage Custom Labels.
*   **Experience Cloud (Communities):** View all sites with Experience Builder, Workspace, and Site Administration deep links across `*.my.site.com` and `*.site.com`.

---

## Meet the Developer

SF Admin Toolkit is developed and maintained by **Sangam Gupta**, a Salesforce Developer and Solution Architect. Designed to help Admins and Developers save hours of navigation time every week.

*   LinkedIn: [Sangam Gupta - LinkedIn](https://www.linkedin.com/in/sangam-gupta-b83848265)
*   Facebook: [Sangam Gupta - Facebook](https://www.facebook.com/share/1B4YBrXaJV/)
*   Instagram: [Sangam Gupta - Instagram](https://www.instagram.com/_sangam__gupta?igsh=OG01d3c2Y2djM3k0)
*   X (Twitter): [Sangam Gupta - X](https://x.com/SSangam586732)
*   Email: [developersangamgupta@gmail.com](mailto:developersangamgupta@gmail.com)

---

## Security & Privacy

*   **Zero External Data Collection:** SF Admin Toolkit never transmits your Session ID, code, or org data to external servers.
*   **Direct Browser-to-Salesforce APIs:** All REST, Tooling, and Metadata API calls run locally from your Chrome browser directly to your Salesforce org.
*   **Local Backup & Storage:** SOQL favorites, org bookmarks, and code snapshots stay in local Chrome extension storage (`chrome.storage`).

---

## Installation & Updating

1.  Download or clone the extension source folder (`extension/salesforce-session-extension`).
2.  Open `chrome://extensions/` in Google Chrome and enable **Developer mode**.
3.  Click **Load unpacked** (or **Reload** after updating files) and select `extension/salesforce-session-extension`.
4.  Pin the toolkit icon in Chrome for instant popup & Side Panel access.

---

*Handcrafted for the Salesforce Community by Sangam Gupta.*
