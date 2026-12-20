# Salesforce Session Extension – Interview Overview

## 📌 Purpose
This Chrome extension provides Salesforce administrators with quick tools to retrieve the current session ID and perform common admin actions directly from the browser toolbar. It streamlines day‑to‑day tasks such as:
- Extracting the **session ID** for API calls.
- Opening frequently used Salesforce pages (Setup, Lightning, etc.) with a single click.
- Storing the session ID securely using Chrome's `storage` API.

## 📂 Core Files & Their Roles
| File | Description | Key APIs Used |
|------|-------------|---------------|
| `manifest.json` | Declares extension metadata, permissions, and ties together other components. | Chrome extension manifest v3, `host_permissions`, `permissions` |
| `background.js` | Service worker that runs in the background, handles messaging, fetches the session ID, and stores it. | `chrome.scripting.executeScript`, `chrome.storage.local`, `chrome.runtime.onMessage` |
| `popup.html` | Minimal UI displayed when the toolbar icon is clicked. Contains buttons for actions like **Copy Session ID** and **Open Setup**. | Standard HTML, linked to `popup.js` |
| `popup.js` | UI logic for the popup – registers button click handlers, communicates with `background.js` via `chrome.runtime.sendMessage`, updates UI based on responses. | `chrome.runtime.sendMessage`, DOM manipulation |
| `IMPLEMENTATION_GUIDE.md` | Existing documentation (reference) – outlines installation steps and usage scenarios. |
| `salesforce.png` (icons) | Provides the extension icon at various resolutions (16‑128px). |

## 🛡️ Permissions & Host Access
- **`cookies`** – Required to read the `sid` cookie from Salesforce domains.
- **`tabs`, `activeTab`, `scripting`** – Enables the extension to inject scripts into the active Salesforce tab to extract the session ID.
- **`storage`** – Persists the session ID locally for reuse across tabs.
- **Host permissions** – Wildcard URLs for all Salesforce domains (e.g., `https://*.salesforce.com/*`). This gives the extension permission to run scripts on any Salesforce page, both production and sandboxes.

## ⚙️ How the Session ID Retrieval Works
1. **User clicks the toolbar icon** → `popup.html` opens.
2. `popup.js` sends a message to `background.js` asking for the session ID.
3. `background.js` uses `chrome.scripting.executeScript` to run a small content script in the active tab that reads the `sid` cookie.
4. The retrieved session ID is stored via `chrome.storage.local.set`.
5. The ID is sent back to the popup, where it can be copied to the clipboard or displayed.

## 🎨 UI Design (Popup)
- Simple, clean layout with a **Copy** button and **Open Setup** button.
- Uses the same Salesforce icon for brand consistency.
- Responsive enough to fit within the default Chrome popup dimensions (≈300 × 200 px).

## 🗂️ Folder Structure
```
salesforce-session-extension/
│   manifest.json
│   background.js
│   popup.html
│   popup.js
│   IMPLEMENTATION_GUIDE.md
│   INTERVIEW_OVERVIEW.md   ← *this file*
│   salesforce.png (icons)
└── ... (other assets)
```

## 🚀 Extending the Extension
- **Add more admin shortcuts** (e.g., open *Object Manager*, *Apex Classes* pages).
- **Support OAuth** to retrieve a token instead of a cookie.
- **Add a settings page** using Chrome’s `chrome.storage.sync` for user‑specific preferences.

## 📚 References
- Chrome Extension Manifest V3 docs.
- Salesforce Cookie (`sid`) security considerations.
- Existing `IMPLEMENTATION_GUIDE.md` for installation steps.

---
*Prepared for interview discussions to clearly convey the architecture, used APIs, and potential future enhancements of the Salesforce Session Extension.*
