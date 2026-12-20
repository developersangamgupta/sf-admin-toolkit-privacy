const orgList = document.getElementById('orgList');
const toggleFormBtn = document.getElementById('toggleFormBtn');
const addOrgForm = document.getElementById('addOrgForm');

document.getElementById('saveOrg').addEventListener('click', saveOrg);
document.getElementById('searchOrg').addEventListener('input', loadOrgs);

toggleFormBtn.addEventListener('click', () => {
    if (addOrgForm.style.display === 'none') {
        addOrgForm.style.display = 'block';
        toggleFormBtn.textContent = 'Cancel';
        toggleFormBtn.classList.add('active');
    } else {
        addOrgForm.style.display = 'none';
        toggleFormBtn.textContent = '+ Add Org';
        toggleFormBtn.classList.remove('active');
    }
});

// Listen for updates from background.js (when authorization completes)
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'orgAdded') {
        loadOrgs();
    }
});

async function saveOrg() {
    const orgName = document.getElementById('orgName').value.trim();
    const environment = document.getElementById('environment').value;

    if (!orgName) {
        alert('Please enter an Org Name / Alias');
        return;
    }

    const saveBtn = document.getElementById('saveOrg');
    const originalBtnText = saveBtn.textContent;
    saveBtn.textContent = 'Authorizing...';
    saveBtn.disabled = true;

    try {
        // Send a message to background.js to start OAuth flow
        chrome.runtime.sendMessage({
            action: 'startOAuth',
            orgName: orgName,
            environment: environment
        });

        // Hide form and reset toggle button
        addOrgForm.style.display = 'none';
        toggleFormBtn.textContent = '+ Add Org';
        toggleFormBtn.classList.remove('active');
        
        clearFields();
    } catch (err) {
        alert('Failed to initiate login: ' + err.message);
    } finally {
        saveBtn.textContent = originalBtnText;
        saveBtn.disabled = false;
    }
}

function clearFields() {
    document.getElementById('orgName').value = '';
}

function loadOrgs() {
    const searchInput = document.getElementById('searchOrg');
    const query = searchInput ? searchInput.value.toLowerCase().trim() : '';

    chrome.storage.local.get(['orgs'], (result) => {
        const orgs = result.orgs || [];
        orgList.innerHTML = '';
        
        const filteredOrgs = orgs.filter(org => {
            return org.orgName.toLowerCase().includes(query) || 
                   org.instanceUrl.toLowerCase().includes(query);
        });

        filteredOrgs.reverse().forEach(org => {
            const div = document.createElement('div');
            div.className = 'org-row';
            div.innerHTML = `
                <div class="org-info" title="${org.orgName}\nURL: ${org.instanceUrl}">
                    <div class="org-name">${org.orgName}</div>
                    <div class="org-url">${org.instanceUrl}</div>
                </div>
                <div class="org-actions">
                    <button class="open" data-id="${org.id}">Open Org</button>
                    <button class="setup" data-setup="${org.id}">Setup</button>
                    <button class="delete" data-delete="${org.id}">Delete</button>
                </div>
            `;
            orgList.appendChild(div);
        });
        attachEvents();
    });
}

function attachEvents() {
    document.querySelectorAll('.open').forEach(btn => {
        btn.addEventListener('click', async () => {
            const id = Number(btn.dataset.id);
            const originalText = btn.textContent;
            btn.textContent = 'Logging in...';
            btn.disabled = true;
            try {
                await openOrg(id);
            } catch (err) {
                alert('Login failed: ' + err.message);
            } finally {
                btn.textContent = originalText;
                btn.disabled = false;
            }
        });
    });

    document.querySelectorAll('.setup').forEach(btn => {
        btn.addEventListener('click', async () => {
            const id = Number(btn.dataset.setup);
            const originalText = btn.textContent;
            btn.textContent = 'Opening Setup...';
            btn.disabled = true;
            try {
                await openSetup(id);
            } catch (err) {
                alert('Failed to open Setup: ' + err.message);
            } finally {
                btn.textContent = originalText;
                btn.disabled = false;
            }
        });
    });

    document.querySelectorAll('.delete').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = Number(btn.dataset.delete);
            deleteOrg(id);
        });
    });
}

// Helper to get cached org from storage
function getOrgById(id) {
    return new Promise((resolve) => {
        chrome.storage.local.get(['orgs'], (result) => {
            const orgs = result.orgs || [];
            const org = orgs.find(o => o.id === id);
            resolve(org);
        });
    });
}

// Refresh accessToken in background
async function refreshAccessToken(org) {
    const tokenUrl = `${org.loginUrl}/services/oauth2/token`;
    const bodyParams = new URLSearchParams({
        grant_type: 'refresh_token',
        client_id: org.clientId,
        refresh_token: org.refreshToken
    });

    const response = await fetch(tokenUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: bodyParams.toString()
    });

    if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error_description || `Refresh token exchange failed with status ${response.status}`);
    }

    const data = await response.json();
    if (!data.access_token) {
        throw new Error('No access token returned from refresh request.');
    }

    org.sessionId = data.access_token;
    if (data.instance_url) {
        org.instanceUrl = data.instance_url;
    }
    
    // Save updated access token back to storage
    await new Promise((resolve) => {
        chrome.storage.local.get(['orgs'], (result) => {
            const orgs = result.orgs || [];
            const index = orgs.findIndex(o => o.id === org.id);
            if (index !== -1) {
                orgs[index] = org;
                chrome.storage.local.set({ orgs }, resolve);
            } else {
                resolve();
            }
        });
    });

    return data.access_token;
}

async function openOrg(id) {
    const org = await getOrgById(id);
    if (!org) {
        throw new Error('Org not found');
    }
    const freshSessionId = await refreshAccessToken(org);
    const loginUrl = `${org.instanceUrl}/secur/frontdoor.jsp?sid=${freshSessionId}`;
    chrome.tabs.create({ url: loginUrl });
}

async function openSetup(id) {
    const org = await getOrgById(id);
    if (!org) {
        throw new Error('Org not found');
    }
    const freshSessionId = await refreshAccessToken(org);
    const setupUrl = `${org.instanceUrl}/secur/frontdoor.jsp?sid=${freshSessionId}&retURL=${encodeURIComponent('/lightning/setup/SetupOneHome/home')}`;
    chrome.tabs.create({ url: setupUrl });
}

function deleteOrg(id) {
    chrome.storage.local.get(['orgs'], (result) => {
        const orgs = result.orgs || [];
        const org = orgs.find(o => o.id === id);
        const orgName = org ? org.orgName : 'this org';
        
        if (confirm(`Are you sure you want to delete "${orgName}"?`)) {
            const updatedOrgs = orgs.filter(o => o.id !== id);
            chrome.storage.local.set({ orgs: updatedOrgs }, () => {
                loadOrgs();
            });
        }
    });
}

loadOrgs();