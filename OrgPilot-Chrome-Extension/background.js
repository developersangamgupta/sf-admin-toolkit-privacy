chrome.runtime.onInstalled.addListener(() => {
  console.log('OrgPilot Installed');
});

// Listener for messages from popup.js
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'startOAuth') {
    // Store org details temporarily in local storage
    chrome.storage.local.set({
      pendingOrg: {
        orgName: request.orgName,
        environment: request.environment
      }
    }, () => {
      const clientId = 'PlatformCLI';
      const redirectUri = 'http://localhost:1717/OauthRedirect';
      const authUrl = `${request.environment}/services/oauth2/authorize?` +
        `response_type=code` +
        `&client_id=${clientId}` +
        `&redirect_uri=${encodeURIComponent(redirectUri)}` +
        `&prompt=login`;

      // Open a new browser tab for Salesforce login
      chrome.tabs.create({ url: authUrl });
    });
  }
  return true;
});

// Listen to tab URL updates to capture OAuth code
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.url && changeInfo.url.startsWith('http://localhost:1717/OauthRedirect')) {
    try {
      const redirectUrl = new URL(changeInfo.url);
      const code = redirectUrl.searchParams.get('code');
      
      if (code) {
        // Immediately redirect the callback tab to a success page inside the extension
        const successPageUrl = chrome.runtime.getURL('success.html');
        chrome.tabs.update(tabId, { url: successPageUrl });
        
        // Exchange authorization code for tokens in background
        handleOAuthCallback(code);
      }
    } catch (e) {
      console.error('Error parsing redirect URL:', e);
    }
  }
});

async function handleOAuthCallback(code) {
  try {
    const result = await chrome.storage.local.get(['pendingOrg']);
    const pendingOrg = result.pendingOrg;
    if (!pendingOrg) {
      console.error('No pending org authorization found.');
      return;
    }

    const { orgName, environment } = pendingOrg;
    const clientId = 'PlatformCLI';
    const redirectUri = 'http://localhost:1717/OauthRedirect';
    const tokenUrl = `${environment}/services/oauth2/token`;

    const bodyParams = new URLSearchParams({
      grant_type: 'authorization_code',
      code: code,
      client_id: clientId,
      redirect_uri: redirectUri
    });

    const response = await fetch(tokenUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: bodyParams.toString()
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.error_description || `HTTP ${response.status}`);
    }

    const tokenData = await response.json();

    const newOrg = {
      id: Date.now(),
      orgName: orgName,
      loginUrl: environment,
      instanceUrl: tokenData.instance_url,
      clientId: clientId,
      refreshToken: tokenData.refresh_token,
      sessionId: tokenData.access_token,
      createdDate: new Date().toISOString()
    };

    // Save newly authorized org into local storage
    const storageResult = await chrome.storage.local.get(['orgs']);
    const orgs = storageResult.orgs || [];
    orgs.push(newOrg);
    
    await chrome.storage.local.set({ orgs });
    
    // Clear pending authorization info
    await chrome.storage.local.remove(['pendingOrg']);
    
    // Notify active popup that the org list has changed
    chrome.runtime.sendMessage({ action: 'orgAdded' }).catch(() => {});
    
    console.log('Org pilot authorized and saved successfully:', orgName);
  } catch (err) {
    console.error('OAuth Callback exchange failed:', err);
  }
}