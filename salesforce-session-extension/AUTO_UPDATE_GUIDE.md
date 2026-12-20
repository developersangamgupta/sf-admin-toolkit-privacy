# Auto-Update Setup Guide (For 70+ Active Users)

`SF Admin Toolkit v1.5` includes built-in auto-update detection (`chrome.runtime.requestUpdateCheck`, `chrome.runtime.onUpdateAvailable`, `chrome.alarms`, and "What's New" update notifications).

## Option A: Chrome Web Store (Recommended — 100% Automatic)
If your 70 users installed **SF Admin Toolkit** from the Chrome Web Store:
1. Bump `"version"` in `manifest.json` (e.g., `"1.5"` -> `"1.6"`).
2. Remove the local `.sfdx/` folder from the `.zip` before uploading so the package stays lightweight (~300 KB).
3. Upload the new `.zip` to the **Chrome Web Store Developer Dashboard** and publish.
4. Chrome automatically checks and downloads updates every few hours — AND our background `chrome.alarms` + `chrome.runtime.onUpdateAvailable` listener detects pending updates and shows a **"New Update Ready — Reload Now"** banner in the extension so users apply it immediately.

## Option B: Company Internal / Managed Chrome Policy (`update.xml` + `.crx`)
If your 70 users are on managed Google Workspace / company Chrome browsers without using the public Chrome Web Store:
1. Pack the extension in `chrome://extensions/` → **Pack extension** (keep your `.pem` private key safe!).
2. Host `sf-admin-toolkit.crx` and an `update.xml` file on an internal HTTPS server or GitHub Releases:
```xml
<?xml version='1.0' encoding='UTF-8'?>
<gupdate xmlns='http://www.google.com/update2/response' protocol='2.0'>
  <app appid='YOUR_EXTENSION_ID_HERE'>
    <updatecheck codebase='https://your-host.example.com/sf-admin-toolkit.crx' version='1.5' />
  </app>
</gupdate>
```
3. Point Chrome Enterprise Policy (`ExtensionInstallForcelist` / `ExtensionSettings`) to that `update.xml` URL. Every time you bump `version` in `update.xml` and `.crx`, all 70 users update automatically with zero manual steps.
