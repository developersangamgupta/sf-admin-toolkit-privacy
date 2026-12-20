document.addEventListener("DOMContentLoaded", () => {

  const output = document.getElementById("sessionOutput");
  const orgDom = document.getElementById("orgDomain");
  const orgIdEl = document.getElementById("orgId");
  const mainPanel = document.getElementById("mainPanel");
  const sitesPanel = document.getElementById("sitesPanel");
  const sitesList = document.getElementById("sitesList");
  const sitesStatus = document.getElementById("sitesStatus");
  const sitesCount = document.getElementById("sitesCount");

  const flowsPanel = document.getElementById("flowsPanel");
  const flowsList = document.getElementById("flowsList");
  const flowsStatus = document.getElementById("flowsStatus");
  const flowsCount = document.getElementById("flowsCount");
  const flowsMainView = document.getElementById("flowsMainView");
  const flowSearchInput = document.getElementById("flowSearchInput");
  const createFlowBtn = document.getElementById("createFlowBtn");
  const flowDetailView = document.getElementById("flowDetailView");
  const flowDetailContent = document.getElementById("flowDetailContent");
  const flowDetailTitle = document.getElementById("flowDetailTitle");
  const backToFlows = document.getElementById("backToFlows");

  const workflowPanel = document.getElementById("workflowPanel");
  const workflowList = document.getElementById("workflowList");
  const workflowStatus = document.getElementById("workflowStatus");
  const workflowCount = document.getElementById("workflowCount");
  const workflowMainView = document.getElementById("workflowMainView");
  const createWorkflowBtn = document.getElementById("createWorkflowBtn");

  const apexTestPanel = document.getElementById("apexTestPanel");
  const apexTestList = document.getElementById("apexTestList");
  const apexTestStatus = document.getElementById("apexTestStatus");
  const apexTestCount = document.getElementById("apexTestCount");
  const apexTestMainView = document.getElementById("apexTestMainView");
  const testResultsView = document.getElementById("testResultsView");
  const testResultsContent = document.getElementById("testResultsContent");
  const testResultsTitle = document.getElementById("testResultsTitle");
  const backToTestList = document.getElementById("backToTestList");
  const testClassSearchInput = document.getElementById("testClassSearchInput");

  const staticResourcesPanel = document.getElementById("staticResourcesPanel");
  const staticResourcesList = document.getElementById("staticResourcesList");
  const staticResourcesStatus = document.getElementById("staticResourcesStatus");
  const staticResourcesCount = document.getElementById("staticResourcesCount");
  const staticResourcesMainView = document.getElementById("staticResourcesMainView");
  const uploadStaticResourceView = document.getElementById("uploadStaticResourceView");
  const uploadStaticResourceBtn = document.getElementById("uploadStaticResourceBtn");
  const refreshStaticResourcesBtn = document.getElementById("refreshStaticResourcesBtn");
  const staticResourceSearchInput = document.getElementById("staticResourceSearchInput");
  const backToStaticResources = document.getElementById("backToStaticResources");

  const customMetadataPanel = document.getElementById("customMetadataPanel");
  const customMetadataList = document.getElementById("customMetadataList");
  const customMetadataStatus = document.getElementById("customMetadataStatus");
  const customMetadataCount = document.getElementById("customMetadataCount");
  const customMetadataMainView = document.getElementById("customMetadataMainView");
  const createMetadataTypeView = document.getElementById("createMetadataTypeView");
  const metadataRecordsView = document.getElementById("metadataRecordsView");
  const createMetadataRecordView = document.getElementById("createMetadataRecordView");
  const createCustomMetadataBtn = document.getElementById("createCustomMetadataBtn");
  const refreshCustomMetadataBtn = document.getElementById("refreshCustomMetadataBtn");
  const customMetadataSearchInput = document.getElementById("customMetadataSearchInput");
  const backToMetadataList = document.getElementById("backToMetadataList");
  const backToMetadataListFromRecords = document.getElementById("backToMetadataListFromRecords");
  const backToMetadataRecords = document.getElementById("backToMetadataRecords");
  const metadataRecordsList = document.getElementById("metadataRecordsList");
  const metadataRecordsStatus = document.getElementById("metadataRecordsStatus");
  const metadataRecordsCount = document.getElementById("metadataRecordsCount");

  const permissionSetsPanel = document.getElementById("permissionSetsPanel");
  const permissionSetsList = document.getElementById("permissionSetsList");
  const permissionSetsStatus = document.getElementById("permissionSetsStatus");
  const permissionSetsCount = document.getElementById("permissionSetsCount");
  const permissionSetsMainView = document.getElementById("permissionSetsMainView");
  const createPermissionSetView = document.getElementById("createPermissionSetView");
  const permissionSetDetailsView = document.getElementById("permissionSetDetailsView");

  const editPermissionSetView = document.getElementById("editPermissionSetView");
  const editPermissionSetBtn = document.getElementById("editPermissionSetBtn");
  const deletePermissionSetBtn = document.getElementById("deletePermissionSetBtn");
  const backToPermissionSetDetails = document.getElementById("backToPermissionSetDetails");
  const editPermSetLabel = document.getElementById("editPermSetLabel");
  const editPermSetDescription = document.getElementById("editPermSetDescription");
  const submitEditPermissionSet = document.getElementById("submitEditPermissionSet");
  const editPermissionSetFormStatus = document.getElementById("editPermissionSetFormStatus");

  const permSetGroupDetailsView = document.getElementById("permSetGroupDetailsView");
  const permSetGroupDetailsTitle = document.getElementById("permSetGroupDetailsTitle");
  const editPermSetGroupBtn = document.getElementById("editPermSetGroupBtn");
  const deletePermSetGroupBtn = document.getElementById("deletePermSetGroupBtn");
  const backToPermSetGroupsFromDetails = document.getElementById("backToPermSetGroupsFromDetails");
  const permSetGroupDetailsDesc = document.getElementById("permSetGroupDetailsDesc");
  const psgAssignedStatus = document.getElementById("psgAssignedStatus");
  const psgAssignedList = document.getElementById("psgAssignedList");
  const psgAvailableSearchInput = document.getElementById("psgAvailableSearchInput");
  const psgAvailableStatus = document.getElementById("psgAvailableStatus");
  const psgAvailableList = document.getElementById("psgAvailableList");
  const editPermSetGroupView = document.getElementById("editPermSetGroupView");
  const backToPermSetGroupDetails = document.getElementById("backToPermSetGroupDetails");
  const editPermSetGroupLabel = document.getElementById("editPermSetGroupLabel");
  const editPermSetGroupDescription = document.getElementById("editPermSetGroupDescription");
  const submitEditPermissionSetGroup = document.getElementById("submitEditPermissionSetGroup");
  const editPermSetGroupFormStatus = document.getElementById("editPermSetGroupFormStatus");

  const createCustomPermissionBtn = document.getElementById("createCustomPermissionBtn");
  const createCustomPermissionView = document.getElementById("createCustomPermissionView");
  const backToCustomPermissions = document.getElementById("backToCustomPermissions");
  const customPermLabel = document.getElementById("customPermLabel");
  const customPermName = document.getElementById("customPermName");
  const customPermDescription = document.getElementById("customPermDescription");
  const submitCustomPermission = document.getElementById("submitCustomPermission");
  const customPermissionFormStatus = document.getElementById("customPermissionFormStatus");
  const customPermissionDetailsView = document.getElementById("customPermissionDetailsView");
  const customPermissionDetailsTitle = document.getElementById("customPermissionDetailsTitle");
  const editCustomPermBtn = document.getElementById("editCustomPermBtn");
  const deleteCustomPermBtn = document.getElementById("deleteCustomPermBtn");
  const backToCustomPermissionsFromDetails = document.getElementById("backToCustomPermissionsFromDetails");
  const customPermDetailsApiName = document.getElementById("customPermDetailsApiName");
  const customPermDetailsDesc = document.getElementById("customPermDetailsDesc");
  const editCustomPermissionView = document.getElementById("editCustomPermissionView");
  const backToCustomPermissionDetails = document.getElementById("backToCustomPermissionDetails");
  const editCustomPermLabel = document.getElementById("editCustomPermLabel");
  const editCustomPermDescription = document.getElementById("editCustomPermDescription");
  const submitEditCustomPermission = document.getElementById("submitEditCustomPermission");
  const editCustomPermissionFormStatus = document.getElementById("editCustomPermissionFormStatus");

  const permSetGroupsPanel = document.getElementById("permSetGroupsPanel");
  const permSetGroupsList = document.getElementById("permSetGroupsList");
  const permSetGroupsStatus = document.getElementById("permSetGroupsStatus");
  const permSetGroupsCount = document.getElementById("permSetGroupsCount");
  const permSetGroupsMainView = document.getElementById("permSetGroupsMainView");
  const createPermSetGroupView = document.getElementById("createPermSetGroupView");
  const createPermSetGroupBtn = document.getElementById("createPermSetGroupBtn");
  const backToPermSetGroups = document.getElementById("backToPermSetGroups");
  const permSetGroupLabel = document.getElementById("permSetGroupLabel");
  const permSetGroupName = document.getElementById("permSetGroupName");
  const permSetGroupDescription = document.getElementById("permSetGroupDescription");
  const submitPermissionSetGroup = document.getElementById("submitPermissionSetGroup");
  const permSetGroupFormStatus = document.getElementById("permSetGroupFormStatus");
  const permSetGroupsSearchInput = document.getElementById("permSetGroupsSearchInput");

  const customPermissionsPanel = document.getElementById("customPermissionsPanel");
  const customPermissionsList = document.getElementById("customPermissionsList");
  const customPermissionsStatus = document.getElementById("customPermissionsStatus");
  const customPermissionsCount = document.getElementById("customPermissionsCount");

  const rolesPanel = document.getElementById("rolesPanel");
  const rolesList = document.getElementById("rolesList");
  const rolesStatus = document.getElementById("rolesStatus");
  const rolesCount = document.getElementById("rolesCount");

  const publicGroupsPanel = document.getElementById("publicGroupsPanel");
  const publicGroupsList = document.getElementById("publicGroupsList");
  const publicGroupsStatus = document.getElementById("publicGroupsStatus");
  const publicGroupsCount = document.getElementById("publicGroupsCount");

  const queuesPanel = document.getElementById("queuesPanel");
  const queuesList = document.getElementById("queuesList");
  const queuesStatus = document.getElementById("queuesStatus");
  const queuesCount = document.getElementById("queuesCount");

  const objectsPanel = document.getElementById("objectsPanel");
  const objectsList = document.getElementById("objectsList");
  const objectsStatus = document.getElementById("objectsStatus");
  const objectSearchInput = document.getElementById("objectSearchInput");
  const createFieldView = document.getElementById("createFieldView");
  const objectsMainView = document.getElementById("objectsMainView");
  const backToObjects = document.getElementById("backToObjects");
  const createFieldTitle = document.getElementById("createFieldTitle");
  const submitCreateField = document.getElementById("submitCreateField");
  const fieldType = document.getElementById("fieldType");
  const fieldLabel = document.getElementById("fieldLabel");
  const fieldName = document.getElementById("fieldName");
  const fieldLength = document.getElementById("fieldLength");
  const textFields = document.getElementById("textFields");
  const formStatus = document.getElementById("formStatus");

  const allFieldsView = document.getElementById("allFieldsView");
  const fieldsList = document.getElementById("fieldsList");
  const fieldsStatus = document.getElementById("fieldsStatus");
  const fieldsCount = document.getElementById("fieldsCount");
  const backToObjectsFromFields = document.getElementById("backToObjectsFromFields");
  const allFieldsTitle = document.getElementById("allFieldsTitle");
  const fieldSearchInput = document.getElementById("fieldSearchInput");

  const usersPanel = document.getElementById("usersPanel");
  const usersList = document.getElementById("usersList");
  const usersStatus = document.getElementById("usersStatus");
  const userSearchInput = document.getElementById("userSearchInput");
  const usersMainView = document.getElementById("usersMainView");
  const userDetailView = document.getElementById("userDetailView");
  const userPermSetsView = document.getElementById("userPermSetsView");
  const permSetDetailsView = document.getElementById("permSetDetailsView");
  const userApexPermsView = document.getElementById("userApexPermsView");
  const userObjectPermsView = document.getElementById("userObjectPermsView");
  const userTabPermsView = document.getElementById("userTabPermsView");
  const userFieldPermsView = document.getElementById("userFieldPermsView");
  const backToUsers = document.getElementById("backToUsers");
  const backToUserDetail = document.getElementById("backToUserDetail");
  const backToPermSets = document.getElementById("backToPermSets");

  const profilesPanel = document.getElementById("profilesPanel");
  const profilesList = document.getElementById("profilesList");
  const profilesStatus = document.getElementById("profilesStatus");
  const profileSearchInput = document.getElementById("profileSearchInput");
  const profilesMainView = document.getElementById("profilesMainView");
  const profileApexPermsView = document.getElementById("profileApexPermsView");
  const profileObjectPermsView = document.getElementById("profileObjectPermsView");
  const profileTabPermsView = document.getElementById("profileTabPermsView");
  const profileFLSObjectsView = document.getElementById("profileFLSObjectsView");
  const profileFLSFieldsView = document.getElementById("profileFLSFieldsView");
  const profileFLSObjectsList = document.getElementById("profileFLSObjectsList");
  const profileFLSFieldsList = document.getElementById("profileFLSFieldsList");
  const profileFLSStatus = document.getElementById("profileFLSStatus");
  const profileLightningPagesView = document.getElementById("profileLightningPagesView");
  const profileLightningPagesList = document.getElementById("profileLightningPagesList");
  const profileLightningPagesSearchInput = document.getElementById("profileLightningPagesSearchInput");
  const profileLightningPagesStatus = document.getElementById("profileLightningPagesStatus");
  const assignLightningPageView = document.getElementById("assignLightningPageView");
  const assignProfileName = document.getElementById("assignProfileName");
  const assignObjectName = document.getElementById("assignObjectName");
  const currentAssignmentLabel = document.getElementById("currentAssignmentLabel");
  const assignFlexiPageSelect = document.getElementById("assignFlexiPageSelect");
  const submitAssignPageBtn = document.getElementById("submitAssignPageBtn");
  const submitRemoveAssignBtn = document.getElementById("submitRemoveAssignBtn");
  const assignPageStatus = document.getElementById("assignPageStatus");

  // App Permissions Views
  const profileAppPermsView = document.getElementById("profileAppPermsView");
  const profileAppPermsList = document.getElementById("profileAppPermsList");
  const profileAppPermsSearchInput = document.getElementById("profileAppPermsSearchInput");
  const profileAppPermsStatus = document.getElementById("profileAppPermsStatus");
  const profileAppPermsTitle = document.getElementById("profileAppPermsTitle");

  // Record Type Access Views
  const profileRTAccessView = document.getElementById("profileRTAccessView");
  const profileRTAccessList = document.getElementById("profileRTAccessList");
  const profileRTAccessSearchInput = document.getElementById("profileRTAccessSearchInput");
  const profileRTAccessStatus = document.getElementById("profileRTAccessStatus");
  const profileRTAccessTitle = document.getElementById("profileRTAccessTitle");

  // System Permissions Views
  const profileSysPermsView = document.getElementById("profileSysPermsView");
  const profileSysPermsList = document.getElementById("profileSysPermsList");
  const profileSysPermsSearchInput = document.getElementById("profileSysPermsSearchInput");
  const profileSysPermsStatus = document.getElementById("profileSysPermsStatus");
  const profileSysPermsTitle = document.getElementById("profileSysPermsTitle");
  const saveProfileSysPermsBtn = document.getElementById("saveProfileSysPermsBtn");

  let flsFieldsBackTarget = 'flsObjects';

  // Robust Storage Helpers (Auto-fallback to localStorage if chrome.storage is undefined)
  const storageGet = (keys, callback) => {
    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
      chrome.storage.local.get(keys, callback);
    } else {
      const result = {};
      if (keys === null) {
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          result[k] = localStorage.getItem(k);
        }
      } else if (Array.isArray(keys)) {
        keys.forEach(k => { result[k] = localStorage.getItem(k); });
      } else if (typeof keys === 'string') {
        result[keys] = localStorage.getItem(keys);
      }
      callback(result);
    }
  };

  const storageSet = (items, callback) => {
    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
      chrome.storage.local.set(items, callback);
    } else {
      Object.keys(items).forEach(k => {
        localStorage.setItem(k, items[k]);
      });
      if (callback) callback();
    }
  };

  const storageRemove = (keys, callback) => {
    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
      chrome.storage.local.remove(keys, callback);
    } else {
      if (Array.isArray(keys)) {
        keys.forEach(k => localStorage.removeItem(k));
      } else {
        localStorage.removeItem(keys);
      }
      if (callback) callback();
    }
  };

  getActiveSalesforceTab((tabUrl, tab, actualTabUrl) => {
    const currentTabUrl = actualTabUrl?.href || tabUrl.href;
    const effectiveTabUrl = tabUrl.href;
    if (currentTabUrl === effectiveTabUrl) {
      void (`Current Salesforce tab URL:\n${currentTabUrl}`);
    } else {
      void (`Current Salesforce tab URL:\n${currentTabUrl}\n\nUpdated current tab URL:\n${effectiveTabUrl}`);
    }
  });

  let allUsersData = [];
  let currentUser = null;
  let userPermSetsSourceView = 'userDetailView';
  let allProfiles = [];
  let allRoles = [];
  let allPermSets = [];
  let userPermSetAssignments = [];
  let currentPermSetDetails = null;
  let userAllPermissions = null;
  let allProfilesData = [];
  let currentProfile = null;
  let profileAllPermissions = null;
  let initialFLSRecords = []; // Store initial state to detect changes
  let allCustomMetadataTypes = [];
  let currentMetadataType = null;
  let currentMetadataRecords = [];
  let currentMetadataTypeFields = [];
  let allPermissionSetsData = [];
  let allPermSetGroupsData = [];
  let allCustomPermissionsData = [];
  let allRolesData = [];
  let allPublicGroupsData = [];
  let allQueuesData = [];
  let currentEditField = null; // null = create mode, object = edit mode


  // Focus on the search input when extension opens
  setTimeout(() => {
    const searchInputReq = document.getElementById("searchInput");
    if (searchInputReq) {
      searchInputReq.focus();
    }
  }, 50);

  // Global click to close dropdowns
  document.addEventListener("click", () => {
    document.querySelectorAll(".dropdown-content").forEach(dc => dc.classList.remove("visible"));
  });

  /* ----------------------------
     PANEL MANAGEMENT
     activePanel: null | 'session' | 'sites'
  ---------------------------- */
  let activePanel = null;

  function closeAllPanels() {
    activePanel = null;
    document.body.classList.remove("expanded");
    mainPanel.classList.remove("visible");
    sitesPanel.classList.remove("visible");
    if (flowsPanel) flowsPanel.classList.remove("visible");
    if (workflowPanel) workflowPanel.classList.remove("visible");
    if (apexTestPanel) apexTestPanel.classList.remove("visible");
    if (staticResourcesPanel) staticResourcesPanel.classList.remove("visible");
    if (customMetadataPanel) customMetadataPanel.classList.remove("visible");
    if (permissionSetsPanel) permissionSetsPanel.classList.remove("visible");
    if (permSetGroupsPanel) permSetGroupsPanel.classList.remove("visible");
    if (customPermissionsPanel) customPermissionsPanel.classList.remove("visible");
    if (rolesPanel) rolesPanel.classList.remove("visible");
    if (publicGroupsPanel) publicGroupsPanel.classList.remove("visible");
    if (queuesPanel) queuesPanel.classList.remove("visible");
    if (objectsPanel) objectsPanel.classList.remove("visible");
    if (usersPanel) usersPanel.classList.remove("visible");
    if (profilesPanel) profilesPanel.classList.remove("visible");
    if (typeof window.__sfCloseDevPanels === "function") {
      window.__sfCloseDevPanels();
    }
  }
  window.__sfCloseAdminPanels = closeAllPanels;

  function openSessionPanel() {
    closeAllPanels();
    activePanel = 'session';
    document.body.classList.add("expanded");
    mainPanel.classList.add("visible");
  }

  function openSitesPanel() {
    closeAllPanels();
    activePanel = 'sites';
    document.body.classList.add("expanded");
    sitesPanel.classList.add("visible");
  }

  function openFlowsPanel() {
    closeAllPanels();
    activePanel = 'flows';
    document.body.classList.add("expanded");
    if (flowsPanel) {
      flowsPanel.classList.add("visible");
      // Reset to main view
      if (flowsMainView && flowDetailView) {
        flowsMainView.style.display = "block";
        flowDetailView.style.display = "none";
      }
    }
  }

  function openWorkflowPanel() {
    closeAllPanels();
    activePanel = 'workflow';
    document.body.classList.add("expanded");
    if (workflowPanel) workflowPanel.classList.add("visible");
  }

  function openApexTestPanel() {
    closeAllPanels();
    activePanel = 'apexTest';
    document.body.classList.add("expanded");
    if (apexTestPanel) {
      apexTestPanel.classList.add("visible");
      // Reset to main view
      if (apexTestMainView && testResultsView) {
        apexTestMainView.style.display = "block";
        testResultsView.style.display = "none";
      }
    }
  }

  function openStaticResourcesPanel() {
    closeAllPanels();
    activePanel = 'staticResources';
    document.body.classList.add("expanded");
    if (staticResourcesPanel) {
      staticResourcesPanel.classList.add("visible");
      // Reset to main view
      if (staticResourcesMainView && uploadStaticResourceView) {
        staticResourcesMainView.style.display = "flex";
        uploadStaticResourceView.style.display = "none";
      }
    }
  }

  function openCustomMetadataPanel() {
    closeAllPanels();
    activePanel = 'customMetadata';
    document.body.classList.add("expanded");
    if (customMetadataPanel) {
      customMetadataPanel.classList.add("visible");
      // Reset to main view
      if (customMetadataMainView && createMetadataTypeView && metadataRecordsView && createMetadataRecordView) {
        customMetadataMainView.style.display = "flex";
        createMetadataTypeView.style.display = "none";
        metadataRecordsView.style.display = "none";
        createMetadataRecordView.style.display = "none";
      }
    }
  }

  function openDebugLogsPanel() {
    closeAllPanels();
    activePanel = 'debugLogs';
    document.body.classList.add("expanded");
  }

  function openObjectsPanel() {
    closeAllPanels();
    activePanel = 'objects';
    document.body.classList.add("expanded");
    if (objectsPanel) objectsPanel.classList.add("visible");
    if (objectsMainView && createFieldView) {
      objectsMainView.style.display = "block";
      createFieldView.style.display = "none";
      if (allFieldsView) allFieldsView.style.display = "none";
    }
  }

  function openUsersPanel() {
    closeAllPanels();
    activePanel = 'users';

    document.body.classList.add("expanded");

    if (usersPanel) usersPanel.classList.add("visible");

  }

  function openProfilesPanel() {
    closeAllPanels();
    activePanel = 'profiles';

    document.body.classList.add("expanded");

    if (profilesPanel) profilesPanel.classList.add("visible");

  }

  // Close buttons
  document.getElementById("sitesPanelClose").addEventListener("click", closeAllPanels);
  document.getElementById("flowsPanelClose")?.addEventListener("click", closeAllPanels);
  document.getElementById("workflowPanelClose")?.addEventListener("click", closeAllPanels);
  document.getElementById("apexTestPanelClose")?.addEventListener("click", closeAllPanels);
  document.getElementById("staticResourcesPanelClose")?.addEventListener("click", closeAllPanels);
  document.getElementById("customMetadataPanelClose")?.addEventListener("click", closeAllPanels);
  document.getElementById("permissionSetsPanelClose")?.addEventListener("click", closeAllPanels);
  document.getElementById("permSetGroupsPanelClose")?.addEventListener("click", closeAllPanels);
  document.getElementById("customPermissionsPanelClose")?.addEventListener("click", closeAllPanels);
  document.getElementById("rolesPanelClose")?.addEventListener("click", closeAllPanels);
  document.getElementById("publicGroupsPanelClose")?.addEventListener("click", closeAllPanels);
  document.getElementById("queuesPanelClose")?.addEventListener("click", closeAllPanels);
  document.getElementById("usersPanelClose")?.addEventListener("click", closeAllPanels);
  document.getElementById("profilesPanelClose")?.addEventListener("click", closeAllPanels);
  if (document.getElementById("objectsPanelClose")) {
    document.getElementById("objectsPanelClose").addEventListener("click", closeAllPanels);
  }

  /* ----------------------------
     COLLAPSIBLE MENU TOGGLE
  ---------------------------- */
  document.querySelectorAll(".parent-hd").forEach(label => {
    label.addEventListener("click", () => {
      const isOpen = label.classList.contains("open");
      const children = label.nextElementSibling;

      document.querySelectorAll(".parent-hd.open").forEach(l => {
        l.classList.remove("open");
        l.nextElementSibling.classList.remove("open");
      });

      if (!isOpen) {
        label.classList.add("open");
        children.classList.add("open");
        label.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  });

  /* ----------------------------
     SEARCH FILTER
  ---------------------------- */
  /* ----------------------------
   SEARCH FILTER (FIXED)
---------------------------- */

  document.getElementById("searchInput").addEventListener("input", function () {

    const query = this.value.toLowerCase().trim();
    const words = query.split(/\s+/).filter(Boolean);

    document.querySelectorAll(".parent").forEach(parent => {

      const parentLabel = parent.querySelector(".parent-hd");
      const parentText = parentLabel.querySelector(".ph-text").textContent.toLowerCase();
      const children = parent.querySelectorAll(".child");
      const childrenWrap = parent.querySelector(".children");

      let childMatchFound = false;

      children.forEach(child => {

        const text = child.textContent.toLowerCase();

        const match = words.every(word => text.includes(word));

        if (!query || match) {
          child.classList.remove("hidden");
        } else {
          child.classList.add("hidden");
        }

        if (match) childMatchFound = true;

      });

      // Parent match
      const parentMatch = words.every(word => parentText.includes(word));

      if (!query) {

        parent.classList.remove("hidden");

        if (parent.dataset.key !== "session") {
          parentLabel.classList.remove("open");
          childrenWrap.classList.remove("open");
        }

        children.forEach(c => c.classList.remove("hidden"));
        return;

      }

      if (parentMatch) {

        // show full section if parent matched
        parent.classList.remove("hidden");

        children.forEach(c => c.classList.remove("hidden"));

        parentLabel.classList.add("open");
        childrenWrap.classList.add("open");

        return;

      }

      if (childMatchFound) {

        parent.classList.remove("hidden");

        parentLabel.classList.add("open");
        childrenWrap.classList.add("open");

      } else {

        parent.classList.add("hidden");

        parentLabel.classList.remove("open");
        childrenWrap.classList.remove("open");

      }

    });

  });
  /* ----------------------------
     HELPERS
  ---------------------------- */
  function getActiveSalesforceTab(callback) {
    chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
      if (!tabs.length) {
        void ("No active tab");
        return;
      }

      try {
        const url = new URL(tabs[0].url);

        // Skip validation for chrome:// and extension URLs only
        if (url.protocol === 'chrome:' || url.protocol === 'chrome-extension:' || url.protocol === 'about:') {
          void ("Please open a Salesforce tab first");
          return;
        }

        // Allow all HTTPS URLs - let the API call fail if it's not Salesforce
        // This is more flexible and won't block valid Salesforce domains
        if (url.protocol !== 'https:' && url.protocol !== 'http:') {
          void ("Invalid URL protocol");
          return;
        }

        const actualUrl = url;
        const effectiveUrl = new URL(deriveEffectiveSalesforceTabUrl(actualUrl));
        callback(effectiveUrl, tabs[0], actualUrl);
      }
      catch (e) {
        void ("Invalid URL: " + e.message);
      }
    });
  }

  /* Normalize Salesforce origin:
     salesforce-setup.com  →  salesforce.com
     (Setup domain SIDs don't work on setup domain for frontdoor login) */
  function normalizeOrigin(origin) {
    return origin.replace('salesforce-setup.com', 'salesforce.com');
  }

  function deriveMainDomain(rawOrigin) {
    if (!rawOrigin) return rawOrigin;
    try {
      let url = new URL(rawOrigin);
      let hostname = url.hostname;

      // Handle Lightning to My Domain
      if (hostname.includes('.lightning.force.com')) {
        hostname = hostname.replace('.lightning.force.com', '.my.salesforce.com');
      }
      // Handle Setup to My Domain
      else if (hostname.includes('.salesforce-setup.com')) {
        hostname = hostname.replace('.salesforce-setup.com', '.salesforce.com');
        hostname = hostname.replace('.my.salesforce.com', '.my.salesforce.com'); // redundancy check
      }

      // Cleanup any double '.my.my.' or similar if they occur
      hostname = hostname.replace('.my.my.', '.my.');

      return `${url.protocol}//${hostname}`;
    } catch (e) {
      return rawOrigin;
    }
  }

  function deriveSetupOrigin(rawOrigin) {
    if (!rawOrigin) return rawOrigin;
    if (rawOrigin.includes('salesforce-setup.com')) return rawOrigin;
    if (rawOrigin.includes('.sandbox.lightning.force.com')) {
      return rawOrigin.replace(/\.sandbox\.lightning\.force\.com$/, '.sandbox.my.salesforce-setup.com');
    }
    if (rawOrigin.includes('.lightning.force.com')) {
      return rawOrigin.replace(/\.lightning\.force\.com$/, '.my.salesforce-setup.com');
    }
    if (rawOrigin.includes('.my.salesforce.com')) {
      return rawOrigin.replace(/\.my\.salesforce\.com$/, '.my.salesforce-setup.com');
    }
    if (rawOrigin.includes('.force.com')) {
      return rawOrigin.replace(/\.force\.com$/, '.salesforce-setup.com');
    }
    return rawOrigin.replace('salesforce.com', 'salesforce-setup.com');
  }

  function deriveEffectiveSalesforceTabUrl(tabUrl) {
    if (!tabUrl || !tabUrl.pathname.startsWith('/lightning/')) return tabUrl?.href || '';
    if (tabUrl.pathname.startsWith('/lightning/setup/')) return tabUrl.href;
    const setupOrigin = deriveSetupOrigin(tabUrl.origin);
    return `${setupOrigin}/lightning/setup/SetupOneHome/home`;
  }

  function getSalesforceSid(tabUrl, callback) {
    const rawOrigin = tabUrl.origin;
    const mainOrigin = deriveMainDomain(rawOrigin);
    const origin = normalizeOrigin(rawOrigin);
    const setupOrigin = deriveSetupOrigin(rawOrigin);

    console.log("getSalesforceSid: rawOrigin=", rawOrigin, "mainOrigin=", mainOrigin, "setupOrigin=", setupOrigin);

    // Try Main Domain (my.salesforce.com) first as it's the most reliable for frontdoor
    chrome.cookies.get({ url: mainOrigin, name: "sid" }, (cM) => {
      if (cM?.value) {
        console.log("getSalesforceSid: found SID at mainOrigin", mainOrigin);
        callback(cM.value);
        return;
      }

      chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
        if (c1?.value) {
          console.log("getSalesforceSid: found SID at origin", origin);
          callback(c1.value);
          return;
        }

        chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => {
          if (c2?.value) {
            console.log("getSalesforceSid: found SID at setupOrigin", setupOrigin);
            callback(c2.value);
            return;
          }

          chrome.cookies.get({ url: rawOrigin, name: "sid" }, (localCookie) => {
            let orgId = "";
            let fallbackSid = null;

            if (localCookie?.value) {
              fallbackSid = localCookie.value;
              orgId = localCookie.value.split("!")[0] + "!";
            }

            chrome.cookies.getAll({ name: "sid" }, (cookies) => {
              let globalSid = null;
              let myDomainSid = null;
              let lightningSid = null;
              for (let c of cookies) {
                if (orgId && !c.value.startsWith(orgId)) continue;
                if (!orgId && !c.domain.includes("salesforce.com") && !c.domain.includes("salesforce-setup.com") && !rawOrigin.includes(c.domain)) continue;

                if (c.domain === "salesforce.com" || c.domain === ".salesforce.com") {
                  globalSid = c.value;
                } else if (c.domain.endsWith(".my.salesforce.com") || c.domain.endsWith(".sandbox.my.salesforce.com")) {
                  myDomainSid = c.value;
                } else if (c.domain.endsWith(".lightning.force.com") || c.domain.endsWith(".sandbox.lightning.force.com")) {
                  lightningSid = c.value;
                }
              }

              // Priority: My Domain > Global > Lightning > Fallback
              const sid = myDomainSid || globalSid || lightningSid || fallbackSid;
              console.log("getSalesforceSid: fallback SID result", !!sid, "globalSid=", !!globalSid, "myDomainSid=", !!myDomainSid, "fallbackSid=", !!fallbackSid);
              callback(sid);
            });
          });
        });
      });
    });
  }

  function getAlertLocation() {
    try {
      const stack = new Error().stack;
      if (!stack) return 'unknown location';
      const lines = stack.split('\n').map(line => line.trim()).filter(Boolean);
      // Caller of openPage should be the third stack frame
      const frame = lines[3] || lines[2] || lines[1];
      if (!frame) return 'unknown location';
      const match = frame.match(/\((.*):(\d+):(\d+)\)$/) || frame.match(/at (.*):(\d+):(\d+)$/);
      return match ? `${match[1]}:${match[2]}:${match[3]}` : frame;
    } catch (e) {
      return 'unknown location';
    }
  }

  function normalizeLightningSetupPath(path) {
    if (!path.startsWith('/lightning/')) return path;
    if (path.startsWith('/lightning/setup/')) return path;
    if (path.startsWith('/lightning/page/') || path.startsWith('/lightning/app/') || path.startsWith('/lightning/o/') || path.startsWith('/lightning/n/')) {
      return '/lightning/setup/SetupOneHome/home';
    }
    return path;
  }

  function openPage(path) {
    getActiveSalesforceTab((tabUrl, tab, actualTabUrl) => {
      const targetPath = normalizeLightningSetupPath(path);
      const isSetupPath = targetPath.startsWith('/lightning/setup/');

      // Use Main Domain for reliable frontdoor redirection
      const origin = deriveMainDomain(tabUrl.origin);

      const url = `${origin}${targetPath}`;
      const currentTabUrl = actualTabUrl?.href || tabUrl.href;
      const effectiveTabUrl = tabUrl.href;
      const location = getAlertLocation();

      if (!isSetupPath || !tab) {
        void (`Current Salesforce tab URL:\n${currentTabUrl}\n\nUpdated current tab URL:\n${effectiveTabUrl}\n\nUpdated URL:\n${url}\n\nSource: ${location}`);
        chrome.tabs.create({ url });
        return;
      }

      chrome.cookies.get({ url: origin, name: "sid" }, (cookie) => {
        if (cookie?.value) {
          void (`Navigating current tab to:\n${url}\n\nSource: ${location}`);
          chrome.tabs.update(tab.id, { url });
          return;
        }

        getSalesforceSid(tabUrl, (sid) => {
          if (sid) {
            const frontdoorUrl = `${origin}/secur/frontdoor.jsp?sid=${encodeURIComponent(sid)}&retURL=${encodeURIComponent(targetPath)}`;
            void (`Current Salesforce tab URL:\n${currentTabUrl}\n\nUpdated current tab URL:\n${effectiveTabUrl}\n\nUpdated URL:\n${frontdoorUrl}\n\nSource: ${location}`);
            chrome.tabs.update(tab.id, { url: frontdoorUrl });
          } else {
            void (`Current Salesforce tab URL:\n${currentTabUrl}\n\nUpdated current tab URL:\n${effectiveTabUrl}\n\nUpdated URL:\n${url}\n\nSource: ${location}`);
            chrome.tabs.update(tab.id, { url });
          }
        });
      });
    });
  }

  function bind(id, path) {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", () => openPage(path));
  }

  /* ----------------------------
     GET SESSION ID
     — try cookie first
     — fallback: extract sid= from current URL
  ---------------------------- */
  function getSession() {
    // Toggle: if session panel already open, close it
    if (activePanel === 'session') {
      closeAllPanels();
      return;
    }

    openSessionPanel();
    output.value = "Fetching...";
    orgDom.textContent = "—";
    orgIdEl.textContent = "—";

    getActiveSalesforceTab((tabUrl, tab) => {
      orgDom.textContent = tabUrl.hostname;
      // Always use the Main Domain (my.salesforce.com) for frontdoor login links
      const origin = deriveMainDomain(tabUrl.origin);

      // 1. Direct sid= param (frontdoor.jsp?sid=...)
      const sidFromUrl = tabUrl.searchParams.get("sid");
      if (sidFromUrl) {
        setSID(sidFromUrl, origin);
        return;
      }

      // 2. Encoded in startURL param (?ec=302&startURL=%2Fsecur%2Ffrontdoor.jsp%3Fsid%3D...)
      const startURL = tabUrl.searchParams.get("startURL");
      if (startURL) {
        try {
          const decoded = decodeURIComponent(startURL);
          const inner = new URL(origin + decoded);
          const sidFromStart = inner.searchParams.get("sid");
          if (sidFromStart) {
            setSID(sidFromStart, origin);
            return;
          }
        } catch (e) { }
      }

      // 3. Try finding the "First-Class" API/UI session ID from all cookies
      const rawOrigin = tabUrl.origin;
      chrome.cookies.get({ url: rawOrigin, name: "sid" }, function (localCookie) {
        let orgId = "";
        let fallbackSid = null;

        if (localCookie && localCookie.value) {
          fallbackSid = localCookie.value;
          orgId = localCookie.value.split("!")[0] + "!";
        }

        chrome.cookies.getAll({ name: "sid" }, function (cookies) {
          let globalSid = null;
          let myDomainSid = null;
          let lightningSid = null;

          for (let c of cookies) {
            // Must match the current Org ID to prevent mixing sessions from other open orgs
            if (orgId && !c.value.startsWith(orgId)) continue;
            // If we don't have orgId from localCookie, ensure it matches either salesforce.com or the raw domain
            if (!orgId && !c.domain.includes("salesforce.com") && !c.domain.includes("salesforce-setup.com") && !rawOrigin.includes(c.domain)) continue;

            if (c.domain === "salesforce.com" || c.domain === ".salesforce.com") {
              globalSid = c.value;
            } else if (c.domain.endsWith(".my.salesforce.com") || c.domain.endsWith(".sandbox.my.salesforce.com")) {
              myDomainSid = c.value;
            } else if (c.domain.endsWith(".lightning.force.com") || c.domain.endsWith(".sandbox.lightning.force.com")) {
              lightningSid = c.value;
            }
          }

          let bestSid = myDomainSid || globalSid || lightningSid || fallbackSid;

          if (bestSid) {
            setSID(bestSid, origin);
            return;
          }

          // 4. Try injecting script to read from page
          chrome.scripting.executeScript({
            target: { tabId: tab.id },
            world: "MAIN",
            func: () => {
              try {
                if (window.UserContext && window.UserContext.sessionId) return window.UserContext.sessionId;
                if (window.sfdc && window.sfdc.sessionId) return window.sfdc.sessionId;
                if (window.sessionId) return window.sessionId;
              } catch (e) { }
              return null;
            }
          }, (results) => {
            if (chrome.runtime.lastError) {
              console.error("SCRIPTING ERROR:", chrome.runtime.lastError.message);
              output.value = "Session ID not found.\n\n" + chrome.runtime.lastError.message;
              orgIdEl.textContent = "—";
              return;
            }
            if (results && results[0] && results[0].result) {
              setSID(results[0].result, origin);
            } else {
              output.value = "Session ID not found.\n\nMake sure:\n- A Salesforce tab is active\n- You are logged in";
              orgIdEl.textContent = "—";
            }
          });
        }); // end getAll
      }); // end rawOrigin get
    });
  }

  function setSID(sid, origin) {
    // Show ONLY the raw Session ID in the box
    output.value = sid;
    // Save for login button
    output.dataset.rawSid = sid;
    output.dataset.rawOrigin = origin;
    // Extract Org ID (part before "!" in SID)
    const match = sid.match(/^([^!]+)!/);
    orgIdEl.textContent = match ? match[1] : "—";
  }

  document.getElementById("getSession").addEventListener("click", getSession);

  /* Login button (main panel) */
  document.getElementById("loginBtn").addEventListener("click", doLogin);

  function doLogin() {
    const sid = output.dataset.rawSid;
    const origin = output.dataset.rawOrigin;
    if (!sid || !origin) {
      void ("No Session ID found! Click 'Get Session ID' first.");
      return;
    }
    chrome.tabs.create({ url: `${origin}/secur/frontdoor.jsp?sid=${sid}` });
  }

  /* Copy SID button */
  document.getElementById("copyBtn").addEventListener("click", () => {
    const sid = output.dataset.rawSid;
    if (!sid) { void ("Nothing to copy yet!"); return; }
    navigator.clipboard.writeText(sid).then(() => {
      const btn = document.getElementById("copyBtn");
      btn.textContent = "Copied!";
      setTimeout(() => { btn.textContent = "Copy SID"; }, 1500);
    });
  });

  /* Copy full URL button */
  const copyUrlBtn = document.getElementById("copyUrlBtn");
  if (copyUrlBtn) {
    copyUrlBtn.addEventListener("click", () => {
      const sid = output.dataset.rawSid;
      const origin = output.dataset.rawOrigin;
      if (!sid || !origin) { void ("Nothing to copy yet!"); return; }
      const url = `${origin}/secur/frontdoor.jsp?sid=${sid}`;
      navigator.clipboard.writeText(url).then(() => {
        copyUrlBtn.textContent = "Copied!";
        setTimeout(() => { copyUrlBtn.textContent = "Copy URL"; }, 1500);
      });
    });
  }

  /* ----------------------------
     NAVIGATION BINDINGS
  ---------------------------- */

  /* Session & Console */
  bind("openConsole", "/_ui/common/apex/debug/ApexCSIPage");
  bind("editEnv", "/lightning/setup/SetupOneHome/home");

  /* Automation */
  document.getElementById("flows")?.addEventListener("click", () => {
    if (activePanel === 'flows') { closeAllPanels(); return; }
    openFlowsPanel();
    fetchFlows();
  });

  if (createFlowBtn) {
    createFlowBtn.addEventListener("click", () => {
      openPage("/builder_platform_interaction/flowBuilder.app");
    });
  }

  if (flowSearchInput) {
    flowSearchInput.addEventListener("input", function () {
      const query = this.value.toLowerCase().trim();
      let currentHeader = null;
      let visibleCount = 0;

      Array.from(flowsList.children).forEach(child => {
        if (child.classList.contains("site-card")) {
          const text = child.textContent.toLowerCase();
          if (text.includes(query)) {
            child.style.display = "";
            visibleCount++;
          } else {
            child.style.display = "none";
          }
        } else {
          // This is a header
          if (currentHeader) {
            currentHeader.style.display = visibleCount > 0 ? "" : "none";
          }
          currentHeader = child;
          visibleCount = 0;
        }
      });

      if (currentHeader) {
        currentHeader.style.display = visibleCount > 0 ? "" : "none";
      }
    });
  }

  document.getElementById("workflowRules")?.addEventListener("click", () => {
    if (activePanel === 'workflow') { closeAllPanels(); return; }
    openWorkflowPanel();
    fetchWorkflowRules();
  });
  bind("approvalProcess", "/lightning/setup/ApprovalProcesses/home");

  /* Apex & Code */
  document.getElementById("apexTest")?.addEventListener("click", () => {
    if (activePanel === 'apexTest') { closeAllPanels(); return; }
    openApexTestPanel();
    fetchApexTestClasses();
  });
  document.getElementById("staticResources")?.addEventListener("click", () => {
    if (activePanel === 'staticResources') { closeAllPanels(); return; }
    openStaticResourcesPanel();
    fetchStaticResources();
  });

  /* Objects & Fields */
  bind("objectManager", "/lightning/setup/ObjectManager/home");

  /* Metadata */
  // Custom Metadata - will open panel instead of redirect
  document.getElementById("customMetadata")?.addEventListener("click", () => {
    if (activePanel === 'customMetadata') { closeAllPanels(); return; }
    openCustomMetadataPanel();
    fetchCustomMetadataTypes();
  });

  /* Integration */
  bind("namedCredentials", "/lightning/setup/NamedCredential/home");
  bind("externalCredentials", "/lightning/setup/ExternalCredentials/home");
  bind("remoteSite", "/lightning/setup/RemoteSiteSettings/home");
  bind("connectedApps", "/lightning/setup/ConnectedApplication/home");
  bind("authProviders", "/lightning/setup/AuthProviders/home");
  bind("platformEvents", "/lightning/setup/EventObjects/home");
  bind("eventRelayConfig", "/lightning/setup/EventRelayConfig/home");
  bind("apiUsage", "/lightning/setup/ApiUsage/home");
  document.getElementById("restExplorer")?.addEventListener("click", () => {
    chrome.tabs.create({ url: "https://workbench.developerforce.com/query.php" });
  });

  /* Users */
  document.getElementById("users")?.addEventListener("click", () => {

    if (activePanel === 'users') {
      closeAllPanels();
      return;
    }

    openUsersPanel();
    fetchUsers();

  });

  // Create User - Open form in extension
  document.getElementById("createUser").addEventListener("click", () => {
    if (document.getElementById("usersPanel").classList.contains("visible")) {
      showCreateUserForm();
      return;
    }
    openUsersPanel();
    fetchUsers();
    setTimeout(() => showCreateUserForm(), 300);
  });

  /* Profiles */
  document.getElementById("profiles")?.addEventListener("click", () => {
    if (activePanel === 'profiles') {
      closeAllPanels();
      return;
    }
    openProfilesPanel();
    fetchProfiles();
  });

  // Create Profile - Direct redirect to Salesforce Setup
  document.getElementById("createProfile").addEventListener("click", () => {
    getActiveSalesforceTab((tabUrl) => {
      const setupOrigin = deriveSetupOrigin(tabUrl.origin);
      const createProfileUrl = `${setupOrigin}/lightning/setup/EnhancedProfiles/page?address=%2F_ui%2Fperms%2Fui%2Fprofile%2FProfileClone%2Fe`;
      chrome.tabs.create({ url: createProfileUrl });
    });
  });

  /* Permission Sets */
  document.getElementById("permissionSets")?.addEventListener("click", () => {
    if (activePanel === 'permissionSets') { closeAllPanels(); return; }
    openPermissionSetsPanel();
    fetchPermissionSets();
  });

  document.getElementById("permSetGroups")?.addEventListener("click", () => {
    if (activePanel === 'permSetGroups') { closeAllPanels(); return; }
    openPermSetGroupsPanel();
    fetchPermSetGroups();
  });

  document.getElementById("customPerms2")?.addEventListener("click", () => {
    if (activePanel === 'customPermissions') { closeAllPanels(); return; }
    openCustomPermissionsPanel();
    fetchCustomPermissions();
  });

  /* Roles & Groups */
  document.getElementById("roles")?.addEventListener("click", () => {
    if (activePanel === 'roles') { closeAllPanels(); return; }
    openRolesPanel();
    fetchRoles();
  });

  document.getElementById("publicGroups")?.addEventListener("click", () => {
    if (activePanel === 'publicGroups') { closeAllPanels(); return; }
    openPublicGroupsPanel();
    fetchPublicGroups();
  });

  document.getElementById("queues")?.addEventListener("click", () => {
    if (activePanel === 'queues') { closeAllPanels(); return; }
    openQueuesPanel();
    fetchQueues();
  });

  // Territory Management submenu items - redirect to Salesforce
  bind("territoryModels", "/lightning/setup/Territory2Models/home");
  bind("territorySettings", "/lightning/setup/Territory2Settings/home");
  bind("territoryTypes", "/lightning/setup/Territory2Types/home");

  /* Security */
  bind("sharingSettings", "/lightning/setup/SecuritySharing/home");
  bind("sessionSettings", "/lightning/setup/SecuritySession/home");
  bind("passwordPolicies", "/lightning/setup/PasswordPolicies/home");
  bind("mfaSettings", "/lightning/setup/MultiFactorAuthentication/home");
  bind("trustedUrls", "/lightning/setup/SecurityCspTrustedSites/home");
  bind("healthCheck", "/lightning/setup/HealthCheck/home");
  bind("certKeyMgmt", "/lightning/setup/CertificateAndKeyManagement/home");

  /* Deployment */
  bind("deploymentStatus", "/lightning/setup/DeployStatus/home");
  bind("changesets", "/lightning/setup/OutboundChangeSet/home");
  bind("inboundChangesets", "/lightning/setup/InboundChangeSet/home");
  bind("installedPackages", "/lightning/setup/ImportedPackage/home");
  bind("sandboxes", "/lightning/setup/DataManagementCreateTestInstance/home");

  /* Data Management */
  bind("dataImport", "/lightning/setup/DataManagementImport/home");
  bind("dataExport", "/lightning/setup/DataManagementExport/home");
  bind("massDelete", "/lightning/setup/DataMassDelete/home");
  bind("dataStorage", "/lightning/setup/CompanyResourceDisk/home");
  bind("duplicateRules", "/lightning/setup/DuplicateRules/home");
  bind("matchingRules", "/lightning/setup/MatchingRules/home");
  bind("fieldHistory", "/lightning/setup/ObjectManager/home");

  /* UI & Experience */
  bind("appManager", "/lightning/setup/LightningExperienceAppManager/home");
  bind("lightningApps", "/lightning/setup/LightningExperienceAppManager/home");
  bind("tabs", "/lightning/setup/CustomTabs/home");
  bind("homepageLayouts", "/lightning/setup/HomePageLayouts/home");
  bind("flexipages", "/lightning/setup/FlexiPageList/home");
  bind("themesAndBranding", "/lightning/setup/ThemingAndBranding/home");
  bind("myDomain", "/lightning/setup/OrgDomain/home");
  bind("compactLayouts", "/lightning/setup/ObjectManager/home");
  bind("listViews", "/lightning/setup/ListViews/home");

  /* Email & Messaging */
  bind("emailTemplates", "/lightning/setup/CommunicationTemplatesEmail/home");
  bind("emailDeliverability", "/lightning/setup/OrgEmailSettings/home");
  bind("emailFooters", "/lightning/setup/EmailFooter/home");
  bind("notifBuilder", "/lightning/setup/NotificationBuilder/home");
  bind("caseComment", "/lightning/setup/CaseCommentTemplate/home");

  /* Monitoring */
  bind("eventMonitoring", "/lightning/setup/EventMonitoring/home");
  bind("setupAuditTrail", "/lightning/setup/SecurityEvents/home");
  bind("apexJobs", "/lightning/setup/ApexJobs/home");
  bind("asyncApexJobs", "/lightning/setup/AsyncApexJobs/home");
  bind("optimizer", "/lightning/setup/SalesforceOptimizer/home");

  /* Experience / Community Cloud */
  // allSites — fetch via REST API and display in sites panel
  document.getElementById("allSites")?.addEventListener("click", () => {
    if (activePanel === 'sites') { closeAllPanels(); return; }
    openSitesPanel();
    fetchSites();
  });

  bind("createSite", "/lightning/setup/NavigationMenus/home");
  bind("siteBuilder", "/lightning/setup/NavigationMenus/home");
  bind("siteSettings", "/lightning/setup/NavigationMenus/home");
  bind("siteAdministration", "/lightning/setup/NavigationMenus/home");
  bind("siteMembers", "/lightning/setup/NavigationMenus/home");
  bind("siteModeration", "/lightning/setup/NavigationMenus/home");
  bind("siteModerationCriteria", "/lightning/setup/NavigationMenus/home");

  function fetchSites() {
    sitesList.innerHTML = "";
    sitesStatus.style.display = "flex";
    sitesStatus.innerHTML = '<div class="spinner"></div><span>Fetching sites...</span>';
    sitesCount.style.display = "none";

    getActiveSalesforceTab((tabUrl) => {
      const origin = normalizeOrigin(tabUrl.origin);
      const setupOrigin = deriveSetupOrigin(tabUrl.origin);

      function tryFetchWithSid(sid) {
        if (!sid) {
          showSitesError("Not logged in. Open a Salesforce tab first.");
          return;
        }
        chrome.runtime.sendMessage({ type: "FETCH_SITES", origin, sid }, (response) => {
          if (!response || !response.ok) {
            showSitesError("Could not load sites: " + (response?.error || "Unknown error"));
            return;
          }
          renderSites(response.records, origin);
        });
      }

      getSalesforceSid(tabUrl, tryFetchWithSid);
    });
  }

  function renderSites(records, origin) {
    sitesStatus.style.display = "none";
    if (!records.length) {
      sitesList.innerHTML = '<div class="sites-empty">No sites found in this org.</div>';
      return;
    }
    sitesCount.style.display = "block";
    sitesCount.textContent = `${records.length} site${records.length !== 1 ? "s" : ""} found`;

    const colors = [
      ["#0969da", "#1d4ed8"], ["#7c3aed", "#6d28d9"], ["#059669", "#047857"],
      ["#dc2626", "#b91c1c"], ["#d97706", "#b45309"], ["#0891b2", "#0e7490"]
    ];

    records.forEach((site, i) => {
      const card = document.createElement("div");
      card.className = "site-card";
      const safeOrigin = normalizeOrigin(origin);

      const statusClass = site.Status === "Active" ? "live" : site.Status === "InMaintenance" ? "preview" : "other";
      const statusLabel = site.Status === "Active" ? "Active" : site.Status === "InMaintenance" ? "Maintenance" : (site.Status || "Inactive");

      // Live Site URL
      let siteUrl = (site.Subdomain) ? `https://${site.Subdomain}.my.site.com/${site.UrlPathPrefix || ""}` : `${safeOrigin}/${site.UrlPathPrefix || ""}`;

      // Builder & Workspace URLs using NetworkId
      let builderUrl = null;
      let workspaceUrl = null;

      if (site._networkId) {
        builderUrl = `${safeOrigin}/sfsites/picasso/core/config/completions?id=${site._networkId}`;
        workspaceUrl = `${safeOrigin}/lightning/setup/NavigationMenus/page?address=%2F_ui%2Fnetworks%2Fsetup%2FNetworkSettingsPage%3FnetworkId%3D${site._networkId}`;
      }

      const displayName = site.MasterLabel || site.Name;
      const initials = displayName.substring(0, 2).toUpperCase();
      const [c1, c2] = colors[i % colors.length];

      card.innerHTML = `
        <div class="site-icon" style="background:linear-gradient(135deg,${c1},${c2})">${initials}</div>
        <div class="site-info">
          <div class="site-name">${displayName} <span style="font-size:9px;color:#64748b;margin-left:4.5px;">${site.SiteType || ""}</span></div>
          <div class="site-url" style="font-size:10px;">${siteUrl}</div>
        </div>
        <div class="site-actions" style="flex-wrap: wrap; gap: 4px;">
          <span class="site-status ${statusClass}" style="margin-right:4px;">${statusLabel}</span>
          <button class="site-btn open-btn" data-url="${siteUrl}">Open</button>
          ${builderUrl ? `<button class="site-btn builder-btn" style="background:#059669; border:1px solid #059669; color:#fff;" data-url="${builderUrl}">Builder</button>` : ""}
          ${workspaceUrl ? `<button class="site-btn workspace-btn" style="background:#7c3aed; border:1px solid #7c3aed; color:#fff;" data-url="${workspaceUrl}">Workspace</button>` : ""}
        </div>
      `;

      card.querySelectorAll(".site-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          chrome.tabs.create({ url: btn.dataset.url });
        });
      });

      card.addEventListener("click", () => {
        if (workspaceUrl) chrome.tabs.create({ url: workspaceUrl });
        else if (siteUrl) chrome.tabs.create({ url: siteUrl });
      });

      sitesList.appendChild(card);
    });
  }

  function showSitesError(msg) {
    sitesStatus.style.display = "flex";
    sitesStatus.innerHTML = `<span style="color:#d1242f;text-align:center;">${msg}</span>`;
  }

  /* ----------------------------
     FETCH FLOWS
  ---------------------------- */
  function fetchFlows() {
    console.log("fetchFlows: Starting...");
    flowsList.innerHTML = "";
    flowsStatus.style.display = "flex";
    flowsStatus.innerHTML = '<div class="spinner"></div><span>Fetching flows...</span>';
    flowsCount.style.display = "none";

    getActiveSalesforceTab((tabUrl) => {
      const origin = normalizeOrigin(tabUrl.origin);
      const rawOrigin = tabUrl.origin;
      const setupOrigin = deriveSetupOrigin(rawOrigin);

      console.log("fetchFlows: Origin:", origin);

      function tryFetchWithSid(sid) {
        if (!sid) {
          console.error("fetchFlows: No SID found");
          showFlowsError("Not logged in. Open a Salesforce tab first.");
          return;
        }
        console.log("fetchFlows: Sending message to background...");
        chrome.runtime.sendMessage(
          { type: "FETCH_FLOWS", origin, sid },
          (response) => {
            console.log("fetchFlows: Response received:", response);
            if (!response || !response.ok) {
              console.error("fetchFlows: Error response:", response);
              showFlowsError("Could not load flows: " + (response?.error || "Unknown error"));
              return;
            }
            console.log("fetchFlows: Rendering", response.records.length, "flows");
            renderFlows(response.records, origin);
          }
        );
      }

      getSalesforceSid(tabUrl, (sid) => {
        if (sid) {
          console.log("fetchFlows: Found SID via getSalesforceSid");
        } else {
          console.log("fetchFlows: No SID found via getSalesforceSid");
        }
        tryFetchWithSid(sid);
      });
    });
  }

  function renderFlows(records, origin) {
    console.log("renderFlows: Rendering", records.length, "flows");
    flowsStatus.style.display = "none";

    if (!records.length) {
      flowsList.innerHTML = '<div class="sites-empty">No flows found in this org.</div>';
      return;
    }

    // Group flows by objects
    const flowsByObject = {};
    const flowsWithoutObject = [];

    records.forEach(flow => {
      if (flow.Objects && flow.Objects.length > 0) {
        flow.Objects.forEach(objName => {
          if (!flowsByObject[objName]) {
            flowsByObject[objName] = [];
          }
          flowsByObject[objName].push(flow);
        });
      } else {
        flowsWithoutObject.push(flow);
      }
    });

    const objectNames = Object.keys(flowsByObject).sort();
    const totalFlows = records.length;

    flowsCount.style.display = "block";
    flowsCount.textContent = `${totalFlows} flow${totalFlows !== 1 ? "s" : ""} found across ${objectNames.length} object${objectNames.length !== 1 ? "s" : ""}`;

    const colors = [
      ["#0969da", "#1d4ed8"], ["#7c3aed", "#6d28d9"], ["#059669", "#047857"],
      ["#dc2626", "#b91c1c"], ["#d97706", "#b45309"], ["#0891b2", "#0e7490"]
    ];

    let colorIndex = 0;

    // Render flows grouped by object
    objectNames.forEach(objName => {
      const flows = flowsByObject[objName];

      // Object header
      const objHeader = document.createElement("div");
      objHeader.style.cssText = `
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.05em;
        text-transform: uppercase;
        color: #0969da;
        padding: 12px 8px 8px;
        margin-top: 8px;
        border-bottom: 2px solid #d0d7de;
        background: #f6f8fa;
        border-radius: 6px 6px 0 0;
      `;
      objHeader.innerHTML = `
        <span>${objName}</span>
        <span style="font-size:9px;background:#0969da;color:#fff;padding:2px 6px;border-radius:10px;margin-left:8px;font-weight:600;">${flows.length}</span>
      `;
      flowsList.appendChild(objHeader);

      // Render each flow for this object
      flows.forEach(flow => {
        const card = document.createElement("div");
        card.className = "site-card";
        card.style.marginBottom = "6px";

        const statusClass = flow.Status === "Active" ? "live"
          : flow.Status === "Draft" ? "preview"
            : "other";
        const statusLabel = flow.Status || "Inactive";

        const displayName = flow.MasterLabel || flow.ApiName;
        const initials = displayName.substring(0, 2).toUpperCase();
        const [c1, c2] = colors[colorIndex % colors.length];
        colorIndex++;

        const versionInfo = flow.ActiveVersionNumber
          ? `v${flow.ActiveVersionNumber}`
          : "No Active";

        const totalVersionsTag = flow.TotalVersions > 1
          ? `<span style="font-size:9px;background:#e0e7ff;color:#4338ca;padding:1px 5px;border-radius:3px;margin-left:5px;font-family:monospace;cursor:pointer;" class="version-toggle" data-flow-id="${flow.Id}">${flow.TotalVersions} versions</span>`
          : "";

        const processTypeTag = flow.ProcessType
          ? `<span style="font-size:9px;background:#fef3c7;color:#92400e;padding:1px 5px;border-radius:3px;margin-left:5px;font-family:monospace">${flow.ProcessType}</span>`
          : "";

        // Builder URL
        const builderUrl = flow.ActiveVersionId
          ? `${origin}/builder_platform_interaction/flowBuilder.app?flowId=${flow.ActiveVersionId}`
          : `${origin}/lightning/setup/Flows/home`;

        card.innerHTML = `
          <div class="site-icon" style="background:linear-gradient(135deg,${c1},${c2})">${initials}</div>
          <div class="site-info">
            <div class="site-name">${displayName}</div>
            <div class="site-url">${flow.ApiName || "No API Name"}</div>
          </div>
          <div class="site-actions">
            <span class="site-status ${statusClass}">${statusLabel} ${versionInfo}</span>
            ${totalVersionsTag}
          </div>
        `;

        // Card click - show detail view
        card.style.cursor = "pointer";
        card.addEventListener("click", () => {
          showFlowDetail(flow, origin);
        });

        flowsList.appendChild(card);
      });
    });

    // Render flows without objects at the end
    if (flowsWithoutObject.length > 0) {
      const objHeader = document.createElement("div");
      objHeader.style.cssText = `
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.05em;
        text-transform: uppercase;
        color: #8c959f;
        padding: 12px 8px 8px;
        margin-top: 8px;
        border-bottom: 2px solid #d0d7de;
        background: #f6f8fa;
        border-radius: 6px 6px 0 0;
      `;
      objHeader.innerHTML = `
        <span>Other Flows (No Object)</span>
        <span style="font-size:9px;background:#8c959f;color:#fff;padding:2px 6px;border-radius:10px;margin-left:8px;font-weight:600;">${flowsWithoutObject.length}</span>
      `;
      flowsList.appendChild(objHeader);

      flowsWithoutObject.forEach(flow => {
        const card = document.createElement("div");
        card.className = "site-card";
        card.style.marginBottom = "6px";

        const statusClass = flow.Status === "Active" ? "live"
          : flow.Status === "Draft" ? "preview"
            : "other";
        const statusLabel = flow.Status || "Inactive";

        const displayName = flow.MasterLabel || flow.ApiName;
        const initials = displayName.substring(0, 2).toUpperCase();
        const [c1, c2] = colors[colorIndex % colors.length];
        colorIndex++;

        const versionInfo = flow.ActiveVersionNumber
          ? `v${flow.ActiveVersionNumber}`
          : "No Active";

        const totalVersionsTag = flow.TotalVersions > 1
          ? `<span style="font-size:9px;background:#e0e7ff;color:#4338ca;padding:1px 5px;border-radius:3px;margin-left:5px;font-family:monospace;cursor:pointer;" class="version-toggle" data-flow-id="${flow.Id}">${flow.TotalVersions} versions</span>`
          : "";

        const processTypeTag = flow.ProcessType
          ? `<span style="font-size:9px;background:#fef3c7;color:#92400e;padding:1px 5px;border-radius:3px;margin-left:5px;font-family:monospace">${flow.ProcessType}</span>`
          : "";

        const builderUrl = flow.ActiveVersionId
          ? `${origin}/builder_platform_interaction/flowBuilder.app?flowId=${flow.ActiveVersionId}`
          : `${origin}/lightning/setup/Flows/home`;

        card.innerHTML = `
          <div class="site-icon" style="background:linear-gradient(135deg,${c1},${c2})">${initials}</div>
          <div class="site-info">
            <div class="site-name">${displayName}</div>
            <div class="site-url">${flow.ApiName || "No API Name"}</div>
          </div>
          <div class="site-actions">
            <span class="site-status ${statusClass}">${statusLabel} ${versionInfo}</span>
            ${totalVersionsTag}
          </div>
        `;

        // Card click - show detail view
        card.style.cursor = "pointer";
        card.addEventListener("click", () => {
          showFlowDetail(flow, origin);
        });

        flowsList.appendChild(card);
      });
    }
  }

  function showFlowDetail(flow, origin) {
    // Hide main view, show detail view
    flowsMainView.style.display = "none";
    flowDetailView.style.display = "flex";

    // Set title
    flowDetailTitle.textContent = flow.MasterLabel || flow.ApiName;

    // Build detail content
    let detailHTML = `
      <div style="background:#fff;border:1px solid #d0d7de;border-radius:8px;padding:16px;margin-bottom:12px;">
        <div style="font-size:11px;font-weight:600;color:#8c959f;margin-bottom:8px;letter-spacing:0.05em;text-transform:uppercase;">FLOW INFORMATION</div>
        <div style="display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;justify-content:space-between;">
            <span style="font-size:12px;color:#57606a;">API Name:</span>
            <span style="font-size:12px;font-weight:600;color:#24292f;font-family:monospace;">${flow.ApiName}</span>
          </div>
          <div style="display:flex;justify-content:space-between;">
            <span style="font-size:12px;color:#57606a;">Process Type:</span>
            <span style="font-size:11px;background:#fef3c7;color:#92400e;padding:2px 8px;border-radius:4px;font-family:monospace;">${flow.ProcessType || "Unknown"}</span>
          </div>
          <div style="display:flex;justify-content:space-between;">
            <span style="font-size:12px;color:#57606a;">Total Versions:</span>
            <span style="font-size:12px;font-weight:600;color:#0969da;">${flow.TotalVersions}</span>
          </div>
          ${flow.Objects && flow.Objects.length > 0 ? `
          <div style="display:flex;justify-content:space-between;">
            <span style="font-size:12px;color:#57606a;">Objects:</span>
            <span style="font-size:11px;font-weight:600;color:#24292f;">${flow.Objects.join(", ")}</span>
          </div>
          ` : ""}
        </div>
      </div>

      <div style="font-size:11px;font-weight:600;color:#57606a;margin-bottom:10px;letter-spacing:0.05em;text-transform:uppercase;">ALL VERSIONS</div>
      <div style="display:flex;flex-direction:column;gap:8px;">
    `;

    // Render all versions
    flow.AllVersions.forEach(version => {
      const statusBadge = version.Status === "Active" ? "🟢" : version.Status === "Draft" ? "🟡" : "⚪";
      const isActive = version.IsActive;
      const versionUrl = `${origin}/builder_platform_interaction/flowBuilder.app?flowId=${version.Id}`;

      detailHTML += `
        <div style="
          padding: 12px;
          border: 2px solid ${isActive ? "#0969da" : "#d0d7de"};
          border-radius: 8px;
          background: ${isActive ? "#f0f6ff" : "#fff"};
          display: flex;
          align-items: center;
          justify-content: space-between;
          transition: all 0.12s;
        " class="version-card">
          <div style="flex:1;">
            <div style="font-size:13px;font-weight:600;color:#24292f;margin-bottom:4px;">
              Version ${version.VersionNumber}
              ${isActive ? '<span style="font-size:9px;background:#0969da;color:#fff;padding:2px 8px;border-radius:10px;margin-left:8px;font-weight:700;">ACTIVE</span>' : ""}
            </div>
            <div style="font-size:11px;color:#8c959f;">${version.Status}</div>
          </div>
          <button 
            class="open-version-btn" 
            data-url="${versionUrl}"
            style="
              font-size:12px;
              font-weight:600;
              padding:8px 16px;
              background:#7c3aed;
              color:#fff;
              border:none;
              border-radius:6px;
              cursor:pointer;
              transition:all 0.12s;
            ">
            Open Builder
          </button>
        </div>
      `;
    });

    detailHTML += `</div>`;

    flowDetailContent.innerHTML = detailHTML;

    // Add click handlers to Open Builder buttons
    flowDetailContent.querySelectorAll(".open-version-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        chrome.tabs.create({ url: btn.dataset.url });
      });
      btn.addEventListener("mouseenter", () => {
        btn.style.background = "#6d28d9";
      });
      btn.addEventListener("mouseleave", () => {
        btn.style.background = "#7c3aed";
      });
    });

    // Add hover effect to version cards
    flowDetailContent.querySelectorAll(".version-card").forEach(card => {
      card.addEventListener("mouseenter", () => {
        card.style.borderColor = "#0969da";
        card.style.background = "#f0f6ff";
      });
      card.addEventListener("mouseleave", () => {
        const isActive = card.querySelector('[style*="ACTIVE"]');
        if (!isActive) {
          card.style.borderColor = "#d0d7de";
          card.style.background = "#fff";
        }
      });
    });
  }

  function showVersionsModal(flow, origin) {
    const modal = document.createElement("div");
    modal.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0,0,0,0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 10000;
    `;

    const content = document.createElement("div");
    content.style.cssText = `
      background: #fff;
      border-radius: 8px;
      padding: 20px;
      max-width: 400px;
      max-height: 500px;
      overflow-y: auto;
      box-shadow: 0 4px 20px rgba(0,0,0,0.3);
    `;

    const title = document.createElement("h4");
    title.style.cssText = `
      font-size: 14px;
      font-weight: 700;
      color: #24292f;
      margin-bottom: 12px;
      padding-bottom: 8px;
      border-bottom: 2px solid #d0d7de;
    `;
    title.textContent = `${flow.MasterLabel} - All Versions`;

    const versionsList = document.createElement("div");
    versionsList.style.cssText = `
      display: flex;
      flex-direction: column;
      gap: 8px;
    `;

    flow.AllVersions.forEach(version => {
      const versionCard = document.createElement("div");
      versionCard.style.cssText = `
        padding: 10px;
        border: 1px solid ${version.IsActive ? "#0969da" : "#d0d7de"};
        border-radius: 6px;
        background: ${version.IsActive ? "#f0f6ff" : "#fff"};
        cursor: pointer;
        transition: all 0.12s;
      `;

      const statusBadge = version.Status === "Active" ? "🟢" : version.Status === "Draft" ? "🟡" : "⚪";

      versionCard.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:space-between;">
          <div>
            <div style="font-size:12px;font-weight:600;color:#24292f;">
              Version ${version.VersionNumber}
              ${version.IsActive ? '<span style="font-size:9px;background:#0969da;color:#fff;padding:2px 6px;border-radius:10px;margin-left:6px;">ACTIVE</span>' : ""}
            </div>
            <div style="font-size:10px;color:#8c959f;margin-top:2px;">${version.Status}</div>
          </div>
          <button style="font-size:10px;padding:4px 10px;background:#0969da;color:#fff;border:none;border-radius:4px;cursor:pointer;">Open</button>
        </div>
      `;

      versionCard.addEventListener("click", () => {
        const versionUrl = `${origin}/builder_platform_interaction/flowBuilder.app?flowId=${version.Id}`;
        chrome.tabs.create({ url: versionUrl });
        document.body.removeChild(modal);
      });

      versionCard.addEventListener("mouseenter", () => {
        versionCard.style.borderColor = "#0969da";
        versionCard.style.background = "#f0f6ff";
      });

      versionCard.addEventListener("mouseleave", () => {
        if (!version.IsActive) {
          versionCard.style.borderColor = "#d0d7de";
          versionCard.style.background = "#fff";
        }
      });

      versionsList.appendChild(versionCard);
    });

    const closeBtn = document.createElement("button");
    closeBtn.textContent = "Close";
    closeBtn.style.cssText = `
      margin-top: 12px;
      width: 100%;
      padding: 8px;
      background: #f6f8fa;
      border: 1px solid #d0d7de;
      border-radius: 6px;
      cursor: pointer;
      font-size: 12px;
      font-weight: 600;
      color: #24292f;
    `;
    closeBtn.addEventListener("click", () => {
      document.body.removeChild(modal);
    });

    content.appendChild(title);
    content.appendChild(versionsList);
    content.appendChild(closeBtn);
    modal.appendChild(content);

    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        document.body.removeChild(modal);
      }
    });

    document.body.appendChild(modal);
  }

  function showFlowsError(msg) {
    flowsStatus.style.display = "flex";
    flowsStatus.innerHTML = `<span style="color:#d1242f;text-align:center;">${msg}</span>`;
  }

  /* ----------------------------
     FETCH WORKFLOW RULES
  ---------------------------- */
  function fetchWorkflowRules() {
    workflowList.innerHTML = "";
    workflowStatus.style.display = "flex";
    workflowStatus.innerHTML = '<div class="spinner"></div><span>Fetching workflow rules...</span>';
    workflowCount.style.display = "none";

    getActiveSalesforceTab((tabUrl) => {
      const origin = normalizeOrigin(tabUrl.origin);
      const rawOrigin = tabUrl.origin;
      const setupOrigin = deriveSetupOrigin(rawOrigin);

      function tryFetchWithSid(sid) {
        if (!sid) {
          showWorkflowError("Not logged in. Open a Salesforce tab first.");
          return;
        }
        chrome.runtime.sendMessage(
          { type: "FETCH_WORKFLOWS", origin, sid },
          (response) => {
            if (!response || !response.ok) {
              showWorkflowError("Could not load workflow rules: " + (response?.error || "Unknown error"));
              return;
            }
            renderWorkflowRules(response.records, origin);
          }
        );
      }

      getSalesforceSid(tabUrl, tryFetchWithSid);
    });
  }

  function renderWorkflowRules(records, origin) {
    workflowStatus.style.display = "none";

    if (!records.length) {
      workflowList.innerHTML = '<div class="sites-empty">No workflow rules found in this org.</div>';
      return;
    }

    // Group workflows by object
    const workflowsByObject = {};
    records.forEach(wf => {
      const objName = wf.TableEnumOrId || "Unknown";
      if (!workflowsByObject[objName]) {
        workflowsByObject[objName] = [];
      }
      workflowsByObject[objName].push(wf);
    });

    const objectNames = Object.keys(workflowsByObject).sort();
    const totalWorkflows = records.length;

    workflowCount.style.display = "block";
    workflowCount.textContent = `${totalWorkflows} workflow rule${totalWorkflows !== 1 ? "s" : ""} found across ${objectNames.length} object${objectNames.length !== 1 ? "s" : ""}`;

    const colors = [
      ["#0969da", "#1d4ed8"], ["#7c3aed", "#6d28d9"], ["#059669", "#047857"],
      ["#dc2626", "#b91c1c"], ["#d97706", "#b45309"], ["#0891b2", "#0e7490"]
    ];

    let colorIndex = 0;

    // Render workflows grouped by object
    objectNames.forEach(objName => {
      const workflows = workflowsByObject[objName];

      // Object header
      const objHeader = document.createElement("div");
      objHeader.style.cssText = `
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.05em;
        text-transform: uppercase;
        color: #0969da;
        padding: 12px 8px 8px;
        margin-top: 8px;
        border-bottom: 2px solid #d0d7de;
        background: #f6f8fa;
        border-radius: 6px 6px 0 0;
      `;
      objHeader.innerHTML = `
        <span>${objName}</span>
        <span style="font-size:9px;background:#0969da;color:#fff;padding:2px 6px;border-radius:10px;margin-left:8px;font-weight:600;">${workflows.length}</span>
      `;
      workflowList.appendChild(objHeader);

      // Render each workflow for this object
      workflows.forEach(wf => {
        const card = document.createElement("div");
        card.className = "site-card";
        card.style.marginBottom = "6px";

        // WorkflowRule doesn't expose State/Active status via Tooling API
        // Show as "Active" by default since inactive rules are typically not returned
        const statusClass = "live";
        const statusLabel = "Active";

        const displayName = wf.Name;
        const initials = displayName.substring(0, 2).toUpperCase();
        const [c1, c2] = colors[colorIndex % colors.length];
        colorIndex++;

        // Setup URL for workflow
        const setupUrl = `${origin}/lightning/setup/WorkflowRules/page?address=%2F${wf.Id}`;

        card.innerHTML = `
          <div class="site-icon" style="background:linear-gradient(135deg,${c1},${c2})">${initials}</div>
          <div class="site-info">
            <div class="site-name">${displayName}</div>
            <div class="site-url">${objName}</div>
          </div>
          <div class="site-actions">
            <span class="site-status ${statusClass}">${statusLabel}</span>
            <button class="site-btn open-btn" data-url="${setupUrl}">Open</button>
          </div>
        `;

        // Button click
        card.querySelector(".open-btn").addEventListener("click", (e) => {
          e.stopPropagation();
          chrome.tabs.create({ url: setupUrl });
        });

        workflowList.appendChild(card);
      });
    });
  }

  function showWorkflowError(msg) {
    workflowStatus.style.display = "flex";
    workflowStatus.innerHTML = `<span style="color:#d1242f;text-align:center;">${msg}</span>`;
  }

  // Create Workflow Button - Redirect to standard form
  if (createWorkflowBtn) {
    createWorkflowBtn.addEventListener("click", () => {
      getActiveSalesforceTab((tabUrl) => {
        const setupOrigin = deriveSetupOrigin(tabUrl.origin);
        const createWorkflowUrl = `${setupOrigin}/lightning/setup/WorkflowRules/home`;
        chrome.tabs.create({ url: createWorkflowUrl });
      });
    });
  }

  /* ----------------------------
     FETCH STATIC RESOURCES
  ---------------------------- */
  let allStaticResources = [];

  function fetchStaticResources() {
    staticResourcesList.innerHTML = "";
    staticResourcesStatus.style.display = "flex";
    staticResourcesStatus.innerHTML = '<div class="spinner"></div><span>Fetching static resources...</span>';
    staticResourcesCount.style.display = "none";

    getActiveSalesforceTab((tabUrl) => {
      const origin = normalizeOrigin(tabUrl.origin);
      const rawOrigin = tabUrl.origin;
      const setupOrigin = deriveSetupOrigin(rawOrigin);

      function tryFetchWithSid(sid) {
        if (!sid) {
          showStaticResourcesError("Not logged in. Open a Salesforce tab first.");
          return;
        }
        chrome.runtime.sendMessage(
          { type: "FETCH_STATIC_RESOURCES", origin, sid },
          (response) => {
            if (!response || !response.ok) {
              showStaticResourcesError("Could not load static resources: " + (response?.error || "Unknown error"));
              return;
            }
            allStaticResources = response.records;
            renderStaticResources(allStaticResources, origin);
          }
        );
      }

      getSalesforceSid(tabUrl, tryFetchWithSid);
    });
  }

  function renderStaticResources(records, origin) {
    staticResourcesStatus.style.display = "none";
    staticResourcesList.innerHTML = "";

    if (!records.length) {
      staticResourcesList.innerHTML = '<div class="sites-empty">No static resources found.</div>';
      staticResourcesCount.style.display = "none";
      return;
    }

    staticResourcesCount.style.display = "block";
    staticResourcesCount.textContent = `${records.length} static resource${records.length !== 1 ? "s" : ""} found`;

    const colors = [
      ["#0969da", "#1d4ed8"], ["#7c3aed", "#6d28d9"], ["#059669", "#047857"],
      ["#dc2626", "#b91c1c"], ["#d97706", "#b45309"], ["#0891b2", "#0e7490"]
    ];

    records.forEach((sr, i) => {
      const card = document.createElement("div");
      card.className = "site-card";
      card.style.marginBottom = "6px";

      const displayName = sr.Name;
      const initials = displayName.substring(0, 2).toUpperCase();
      const [c1, c2] = colors[i % colors.length];

      const contentType = sr.ContentType || "Unknown";
      const sizeKB = sr.BodyLength ? (sr.BodyLength / 1024).toFixed(2) : "0";

      card.innerHTML = `
        <div class="site-icon" style="background:linear-gradient(135deg,${c1},${c2})">${initials}</div>
        <div class="site-info">
          <div class="site-name">${displayName}</div>
          <div class="site-url">${contentType} • ${sizeKB} KB</div>
        </div>
        <div class="site-actions">
          <button class="site-btn open-btn" data-id="${sr.Id}">Download</button>
          <button class="site-btn builder-btn" data-id="${sr.Id}" style="background:#dc2626;">Delete</button>
        </div>
      `;

      // Download button
      card.querySelector(".open-btn").addEventListener("click", (e) => {
        e.stopPropagation();
        downloadStaticResource(sr.Id, sr.Name, origin);
      });

      // Delete button
      card.querySelector(".builder-btn").addEventListener("click", (e) => {
        e.stopPropagation();
        if (confirm(`Delete static resource "${sr.Name}"?`)) {
          deleteStaticResource(sr.Id, origin);
        }
      });

      staticResourcesList.appendChild(card);
    });
  }

  function showStaticResourcesError(msg) {
    staticResourcesStatus.style.display = "flex";
    staticResourcesStatus.innerHTML = `<span style="color:#d1242f;text-align:center;">${msg}</span>`;
  }

  // Search filter for static resources
  if (staticResourceSearchInput) {
    staticResourceSearchInput.addEventListener("input", function () {
      const query = this.value.toLowerCase().trim();
      const filtered = allStaticResources.filter(sr =>
        sr.Name.toLowerCase().includes(query)
      );
      renderStaticResources(filtered, null);
    });
  }

  // Upload button - show upload form
  if (uploadStaticResourceBtn) {
    uploadStaticResourceBtn.addEventListener("click", () => {
      staticResourcesMainView.style.display = "none";
      uploadStaticResourceView.style.display = "flex";
    });
  }

  // Back button - return to list
  if (backToStaticResources) {
    backToStaticResources.addEventListener("click", () => {
      uploadStaticResourceView.style.display = "none";
      staticResourcesMainView.style.display = "flex";
    });
  }

  // Refresh button
  if (refreshStaticResourcesBtn) {
    refreshStaticResourcesBtn.addEventListener("click", () => {
      fetchStaticResources();
    });
  }

  // Submit upload
  if (document.getElementById("submitUploadStaticResource")) {
    document.getElementById("submitUploadStaticResource").addEventListener("click", () => {
      const name = document.getElementById("staticResourceName").value.trim();
      const description = document.getElementById("staticResourceDescription").value.trim();
      const cacheControl = document.getElementById("staticResourceCacheControl").value;
      const contentType = document.getElementById("staticResourceContentType").value;
      const fileInput = document.getElementById("staticResourceFile");
      const statusEl = document.getElementById("uploadStaticResourceStatus");

      if (!name) {
        statusEl.innerHTML = '<span style="color:#d1242f;">Name is required</span>';
        return;
      }

      if (!fileInput.files || !fileInput.files[0]) {
        statusEl.innerHTML = '<span style="color:#d1242f;">Please select a file</span>';
        return;
      }

      const file = fileInput.files[0];

      // Check file size (5MB limit)
      if (file.size > 5 * 1024 * 1024) {
        statusEl.innerHTML = '<span style="color:#d1242f;">File size exceeds 5MB limit</span>';
        return;
      }

      statusEl.innerHTML = '<div class="spinner"></div><span>Uploading...</span>';

      const reader = new FileReader();
      reader.onload = function (e) {
        const base64Body = btoa(e.target.result);

        getActiveSalesforceTab((tabUrl) => {
          const origin = normalizeOrigin(tabUrl.origin);
          const rawOrigin = tabUrl.origin;
          const setupOrigin = deriveSetupOrigin(rawOrigin);

          function tryUploadWithSid(sid) {
            if (!sid) {
              statusEl.innerHTML = '<span style="color:#d1242f;">Not logged in</span>';
              return;
            }

            chrome.runtime.sendMessage(
              {
                type: "UPLOAD_STATIC_RESOURCE",
                origin,
                sid,
                name,
                description,
                cacheControl,
                contentType,
                body: base64Body
              },
              (response) => {
                if (!response || !response.ok) {
                  statusEl.innerHTML = `<span style="color:#d1242f;">Upload failed: ${response?.error || "Unknown error"}</span>`;
                  return;
                }
                statusEl.innerHTML = '<span style="color:#059669;">✓ Upload successful!</span>';

                // Clear form
                document.getElementById("staticResourceName").value = "";
                document.getElementById("staticResourceDescription").value = "";
                document.getElementById("staticResourceFile").value = "";

                // Return to list and refresh
                setTimeout(() => {
                  uploadStaticResourceView.style.display = "none";
                  staticResourcesMainView.style.display = "flex";
                  fetchStaticResources();
                }, 1500);
              }
            );
          }

          chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
            if (c1?.value) { tryUploadWithSid(c1.value); return; }
            chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => {
              tryUploadWithSid(c2?.value || null);
            });
          });
        });
      };
      reader.readAsBinaryString(file);
    });
  }

  function downloadStaticResource(resourceId, resourceName, origin) {
    getActiveSalesforceTab((tabUrl) => {
      const normalizedOrigin = normalizeOrigin(tabUrl.origin);
      const rawOrigin = tabUrl.origin;
      const setupOrigin = deriveSetupOrigin(rawOrigin);

      function tryDownloadWithSid(sid) {
        if (!sid) {
          void ("Not logged in");
          return;
        }

        chrome.runtime.sendMessage(
          { type: "DOWNLOAD_STATIC_RESOURCE", origin: normalizedOrigin, sid, resourceId },
          (response) => {
            if (!response || !response.ok) {
              void ("Download failed: " + (response?.error || "Unknown error"));
              return;
            }

            // Create download link
            const blob = new Blob([response.body], { type: response.contentType || "application/octet-stream" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = resourceName;
            a.click();
            URL.revokeObjectURL(url);
          }
        );
      }

      chrome.cookies.get({ url: normalizedOrigin, name: "sid" }, (c1) => {
        if (c1?.value) { tryDownloadWithSid(c1.value); return; }
        chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => {
          tryDownloadWithSid(c2?.value || null);
        });
      });
    });
  }

  function deleteStaticResource(resourceId, origin) {
    getActiveSalesforceTab((tabUrl) => {
      const normalizedOrigin = normalizeOrigin(tabUrl.origin);
      const rawOrigin = tabUrl.origin;
      const setupOrigin = deriveSetupOrigin(rawOrigin);

      function tryDeleteWithSid(sid) {
        if (!sid) {
          void ("Not logged in");
          return;
        }

        chrome.runtime.sendMessage(
          { type: "DELETE_STATIC_RESOURCE", origin: normalizedOrigin, sid, resourceId },
          (response) => {
            if (!response || !response.ok) {
              void ("Delete failed: " + (response?.error || "Unknown error"));
              return;
            }
            void ("Static resource deleted successfully");
            fetchStaticResources(); // Refresh list
          }
        );
      }

      chrome.cookies.get({ url: normalizedOrigin, name: "sid" }, (c1) => {
        if (c1?.value) { tryDeleteWithSid(c1.value); return; }
        chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => {
          tryDeleteWithSid(c2?.value || null);
        });
      });
    });
  }

  /* ----------------------------
     FETCH CUSTOM METADATA TYPES
  ---------------------------- */

  function fetchCustomMetadataTypes() {
    customMetadataList.innerHTML = "";
    customMetadataStatus.style.display = "flex";
    customMetadataStatus.innerHTML = '<div class="spinner"></div><span>Fetching custom metadata types...</span>';
    customMetadataCount.style.display = "none";

    getActiveSalesforceTab((tabUrl) => {
      if (!tabUrl || !tabUrl.origin) {
        showCustomMetadataError("Please open a Salesforce tab");
        return;
      }

      const origin = normalizeOrigin(tabUrl.origin);
      const rawOrigin = tabUrl.origin;
      const setupOrigin = deriveSetupOrigin(rawOrigin);

      function tryFetchWithSid(sid) {
        if (!sid) {
          showCustomMetadataError("Not logged in. Open a Salesforce tab first.");
          return;
        }

        console.log("Fetching custom metadata types with origin:", origin);
        chrome.runtime.sendMessage(
          { type: "FETCH_CUSTOM_METADATA_TYPES", origin, sid },
          (response) => {
            console.log("Custom metadata response:", response);
            if (!response || !response.ok) {
              showCustomMetadataError("Could not load custom metadata types: " + (response?.error || "Unknown error"));
              return;
            }
            allCustomMetadataTypes = response.records || [];
            renderCustomMetadataTypes(allCustomMetadataTypes, origin);
          }
        );
      }

      getSalesforceSid(tabUrl, tryFetchWithSid);
    });
  }

  function renderCustomMetadataTypes(records, origin) {
    customMetadataStatus.style.display = "none";
    customMetadataList.innerHTML = "";

    if (!records.length) {
      customMetadataList.innerHTML = '<div class="sites-empty">No custom metadata types found.</div>';
      customMetadataCount.style.display = "none";
      return;
    }

    customMetadataCount.style.display = "block";
    customMetadataCount.textContent = `${records.length} metadata type${records.length !== 1 ? "s" : ""} found`;

    const colors = [
      ["#0969da", "#1d4ed8"], ["#7c3aed", "#6d28d9"], ["#059669", "#047857"],
      ["#dc2626", "#b91c1c"], ["#d97706", "#b45309"], ["#0891b2", "#0e7490"]
    ];

    records.forEach((metadata, i) => {
      const card = document.createElement("div");
      card.className = "site-card";
      card.style.marginBottom = "6px";

      const displayName = metadata.Label || metadata.DeveloperName;
      const apiName = metadata.QualifiedApiName || metadata.DeveloperName;
      const initials = displayName.substring(0, 2).toUpperCase();
      const [c1, c2] = colors[i % colors.length];

      card.innerHTML = `
        <div class="site-icon" style="background:linear-gradient(135deg,${c1},${c2})">${initials}</div>
        <div class="site-info">
          <div class="site-name">${displayName}</div>
          <div class="site-url">${apiName}</div>
        </div>
        <div class="site-actions">
          <div class="dropdown" style="position:relative;">
            <button class="site-btn builder-btn" style="padding:6px 12px;">Actions <i class="fa fa-angle-down"></i></button>
            <div class="dropdown-content" style="display:none;position:absolute;right:0;top:100%;background:#fff;border:1px solid #d0d7de;border-radius:6px;box-shadow:0 8px 24px rgba(0,0,0,0.12);min-width:150px;z-index:1000;margin-top:4px;">
              <div class="dropdown-item view-records-btn" data-api-name="${apiName}" style="padding:8px 12px;cursor:pointer;font-size:12px;color:#24292f;border-bottom:1px solid #f0f0f0;">View Records</div>
              <div class="dropdown-item manage-fields-btn" data-id="${metadata.Id}" style="padding:8px 12px;cursor:pointer;font-size:12px;color:#24292f;border-bottom:1px solid #f0f0f0;">Manage Fields</div>
              <div class="dropdown-item delete-type-btn" data-id="${metadata.Id}" data-name="${displayName}" style="padding:8px 12px;cursor:pointer;font-size:12px;color:#dc2626;">Delete Type</div>
            </div>
          </div>
        </div>
      `;

      // Dropdown toggle
      const dropdownBtn = card.querySelector(".dropdown > button");
      const dropdownContent = card.querySelector(".dropdown-content");

      dropdownBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        // Close all other dropdowns
        document.querySelectorAll(".dropdown-content").forEach(dc => {
          if (dc !== dropdownContent) dc.style.display = "none";
        });
        // Toggle this dropdown
        dropdownContent.style.display = dropdownContent.style.display === "block" ? "none" : "block";
      });

      // View Records button
      card.querySelector(".view-records-btn").addEventListener("click", (e) => {
        e.stopPropagation();
        dropdownContent.style.display = "none";
        currentMetadataType = metadata;
        fetchMetadataRecords(apiName);
      });

      // Manage Fields button
      card.querySelector(".manage-fields-btn").addEventListener("click", (e) => {
        e.stopPropagation();
        dropdownContent.style.display = "none";
        getActiveSalesforceTab((tabUrl) => {
          const setupOrigin = deriveSetupOrigin(tabUrl.origin);
          const setupUrl = `${setupOrigin}/lightning/setup/CustomMetadata/page?address=%2F${metadata.Id}`;
          chrome.tabs.create({ url: setupUrl });
        });
      });

      // Delete Type button
      card.querySelector(".delete-type-btn").addEventListener("click", (e) => {
        e.stopPropagation();
        dropdownContent.style.display = "none";
        const typeName = e.target.dataset.name;
        if (confirm(`Delete Custom Metadata Type "${typeName}"?\n\nWarning: This will delete the type and all its records. This action cannot be undone.`)) {
          deleteCustomMetadataType(metadata.Id, apiName);
        }
      });

      customMetadataList.appendChild(card);
    });

    // Close dropdowns when clicking outside
    document.addEventListener("click", () => {
      document.querySelectorAll(".dropdown-content").forEach(dc => dc.style.display = "none");
    });
  }

  function deleteCustomMetadataType(typeId, apiName) {
    getActiveSalesforceTab((tabUrl) => {
      const origin = normalizeOrigin(tabUrl.origin);
      const rawOrigin = tabUrl.origin;
      const setupOrigin = deriveSetupOrigin(rawOrigin);

      function tryDeleteWithSid(sid) {
        if (!sid) {
          void ("Not logged in");
          return;
        }

        chrome.runtime.sendMessage(
          { type: "DELETE_CUSTOM_METADATA_TYPE", origin, sid, typeId, apiName },
          (response) => {
            if (!response || !response.ok) {
              void ("Delete failed: " + (response?.error || "Unknown error"));
              return;
            }
            void ("Custom Metadata Type deleted successfully");
            fetchCustomMetadataTypes();
          }
        );
      }

      chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
        if (c1?.value) { tryDeleteWithSid(c1.value); return; }
        chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => {
          tryDeleteWithSid(c2?.value || null);
        });
      });
    });
  }

  function showCustomMetadataError(msg) {
    customMetadataStatus.style.display = "flex";
    customMetadataStatus.innerHTML = `<span style="color:#d1242f;text-align:center;">${msg}</span>`;
  }

  // Search filter for custom metadata
  if (customMetadataSearchInput) {
    customMetadataSearchInput.addEventListener("input", function () {
      const query = this.value.toLowerCase().trim();
      const filtered = allCustomMetadataTypes.filter(metadata =>
        (metadata.Label || "").toLowerCase().includes(query) ||
        (metadata.DeveloperName || "").toLowerCase().includes(query) ||
        (metadata.QualifiedApiName || "").toLowerCase().includes(query)
      );
      renderCustomMetadataTypes(filtered, null);
    });
  }

  // Create button - show create form
  if (createCustomMetadataBtn) {
    createCustomMetadataBtn.addEventListener("click", () => {
      customMetadataMainView.style.display = "none";
      createMetadataTypeView.style.display = "flex";
      document.getElementById("metadataTypeFormTitle").textContent = "Create Metadata Type";
      // Clear form
      document.getElementById("metadataTypeLabel").value = "";
      document.getElementById("metadataTypePluralLabel").value = "";
      document.getElementById("metadataTypeName").value = "";
      document.getElementById("metadataTypeDescription").value = "";
      document.getElementById("metadataTypeVisibility").value = "Public";
      document.getElementById("metadataTypeFormStatus").innerHTML = "";

      // Add auto-fill listeners
      const labelInput = document.getElementById("metadataTypeLabel");
      const pluralLabelInput = document.getElementById("metadataTypePluralLabel");
      const nameInput = document.getElementById("metadataTypeName");

      // Auto-fill API Name from Label
      labelInput.addEventListener("input", function () {
        const label = this.value.trim();
        if (label) {
          // Convert to API name format: remove spaces, special chars, capitalize words
          const apiName = label
            .replace(/[^a-zA-Z0-9\s]/g, '') // Remove special characters
            .split(/\s+/) // Split by spaces
            .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()) // Capitalize each word
            .join(''); // Join without spaces
          nameInput.value = apiName;

          // Auto-fill Plural Label if empty
          if (!pluralLabelInput.value) {
            pluralLabelInput.value = label + 's';
          }
        }
      });
    });
  }

  // Back button - return to list
  if (backToMetadataList) {
    backToMetadataList.addEventListener("click", () => {
      createMetadataTypeView.style.display = "none";
      customMetadataMainView.style.display = "flex";
    });
  }

  // Refresh button
  if (refreshCustomMetadataBtn) {
    refreshCustomMetadataBtn.addEventListener("click", () => {
      fetchCustomMetadataTypes();
    });
  }

  // Submit create metadata type
  if (document.getElementById("submitMetadataType")) {
    document.getElementById("submitMetadataType").addEventListener("click", () => {
      const label = document.getElementById("metadataTypeLabel").value.trim();
      const pluralLabel = document.getElementById("metadataTypePluralLabel").value.trim();
      const name = document.getElementById("metadataTypeName").value.trim();
      const description = document.getElementById("metadataTypeDescription").value.trim();
      const visibility = document.getElementById("metadataTypeVisibility").value;
      const statusEl = document.getElementById("metadataTypeFormStatus");

      if (!label || !pluralLabel || !name) {
        statusEl.innerHTML = '<span style="color:#d1242f;">Label, Plural Label, and Name are required</span>';
        return;
      }

      statusEl.innerHTML = '<div class="spinner"></div><span>Creating Metadata Type...</span>';

      getActiveSalesforceTab((tabUrl) => {
        const origin = normalizeOrigin(tabUrl.origin);
        const rawOrigin = tabUrl.origin;
        const setupOrigin = deriveSetupOrigin(rawOrigin);

        function tryCreateWithSid(sid) {
          if (!sid) {
            statusEl.innerHTML = '<span style="color:#d1242f;">Not logged in</span>';
            return;
          }

          chrome.runtime.sendMessage(
            {
              type: "CREATE_CUSTOM_METADATA_TYPE",
              origin,
              sid,
              label,
              pluralLabel,
              name,
              description,
              visibility
            },
            (response) => {
              if (!response || !response.ok) {
                statusEl.innerHTML = `<span style="color:#d1242f;">Creation failed: ${response?.error || "Unknown error"}</span>`;
                return;
              }
              statusEl.innerHTML = '<span style="color:#059669;">✓ Metadata Type created!</span>';

              setTimeout(() => {
                createMetadataTypeView.style.display = "none";
                customMetadataMainView.style.display = "flex";
                fetchCustomMetadataTypes();
              }, 1500);
            }
          );
        }

        chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
          if (c1?.value) { tryCreateWithSid(c1.value); return; }
          chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => {
            tryCreateWithSid(c2?.value || null);
          });
        });
      });
    });
  }

  // Fetch metadata records
  function fetchMetadataRecords(metadataTypeName) {
    customMetadataMainView.style.display = "none";
    metadataRecordsView.style.display = "flex";

    document.getElementById("metadataRecordsTitle").textContent = `${currentMetadataType.Label} Records`;
    metadataRecordsList.innerHTML = "";
    metadataRecordsStatus.style.display = "flex";
    metadataRecordsStatus.innerHTML = '<div class="spinner"></div><span>Fetching records...</span>';
    metadataRecordsCount.style.display = "none";

    getActiveSalesforceTab((tabUrl) => {
      const origin = normalizeOrigin(tabUrl.origin);
      const rawOrigin = tabUrl.origin;
      const setupOrigin = deriveSetupOrigin(rawOrigin);

      function tryFetchWithSid(sid) {
        if (!sid) {
          metadataRecordsStatus.innerHTML = '<span style="color:#d1242f;">Not logged in</span>';
          return;
        }

        // First fetch fields for this metadata type
        chrome.runtime.sendMessage(
          { type: "FETCH_METADATA_TYPE_FIELDS", origin, sid, metadataTypeName },
          (fieldsResponse) => {
            if (fieldsResponse && fieldsResponse.ok) {
              currentMetadataTypeFields = fieldsResponse.fields;
            }

            // Then fetch records
            chrome.runtime.sendMessage(
              { type: "FETCH_METADATA_RECORDS", origin, sid, metadataTypeName },
              (response) => {
                if (!response || !response.ok) {
                  metadataRecordsStatus.innerHTML = `<span style="color:#d1242f;">Error: ${response?.error || "Unknown error"}</span>`;
                  return;
                }
                currentMetadataRecords = response.records;
                renderMetadataRecords(currentMetadataRecords);
              }
            );
          }
        );
      }

      getSalesforceSid(tabUrl, tryFetchWithSid);
    });
  }

  function renderMetadataRecords(records) {
    metadataRecordsStatus.style.display = "none";
    metadataRecordsList.innerHTML = "";

    if (!records.length) {
      metadataRecordsList.innerHTML = '<div class="sites-empty">No records found.</div>';
      metadataRecordsCount.style.display = "none";
      return;
    }

    metadataRecordsCount.style.display = "block";
    metadataRecordsCount.textContent = `${records.length} record${records.length !== 1 ? "s" : ""} found`;

    const colors = [
      ["#0969da", "#1d4ed8"], ["#7c3aed", "#6d28d9"], ["#059669", "#047857"],
      ["#dc2626", "#b91c1c"], ["#d97706", "#b45309"], ["#0891b2", "#0e7490"]
    ];

    records.forEach((record, i) => {
      const card = document.createElement("div");
      card.className = "site-card";
      card.style.marginBottom = "6px";

      const displayName = record.Label || record.DeveloperName || "Unnamed";
      const apiName = record.DeveloperName || "";
      const initials = displayName.substring(0, 2).toUpperCase();
      const [c1, c2] = colors[i % colors.length];

      card.innerHTML = `
        <div class="site-icon" style="background:linear-gradient(135deg,${c1},${c2})">${initials}</div>
        <div class="site-info">
          <div class="site-name">${displayName}</div>
          <div class="site-url">${apiName}</div>
        </div>
        <div class="site-actions">
          <button class="site-btn open-btn edit-record-btn" data-id="${record.Id}">Edit</button>
          <button class="site-btn builder-btn delete-record-btn" data-id="${record.Id}" style="background:#dc2626;">Delete</button>
        </div>
      `;

      // Edit button
      card.querySelector(".edit-record-btn").addEventListener("click", (e) => {
        e.stopPropagation();
        showEditRecordForm(record);
      });

      // Delete button
      card.querySelector(".delete-record-btn").addEventListener("click", (e) => {
        e.stopPropagation();
        if (confirm(`Delete record "${displayName}"?`)) {
          deleteMetadataRecord(record.Id);
        }
      });
      metadataRecordsList.appendChild(card);
    });
  }

  // Back to metadata list from records
  if (backToMetadataListFromRecords) {
    backToMetadataListFromRecords.addEventListener("click", () => {
      metadataRecordsView.style.display = "none";
      customMetadataMainView.style.display = "flex";
    });
  }

  // Create new record button
  if (document.getElementById("createMetadataRecordBtn")) {
    document.getElementById("createMetadataRecordBtn").addEventListener("click", () => {
      showCreateRecordForm();
    });
  }

  // Back to records from create/edit form
  if (backToMetadataRecords) {
    backToMetadataRecords.addEventListener("click", () => {
      createMetadataRecordView.style.display = "none";
      metadataRecordsView.style.display = "flex";
    });
  }

  function showCreateRecordForm() {
    metadataRecordsView.style.display = "none";
    createMetadataRecordView.style.display = "flex";
    document.getElementById("metadataRecordFormTitle").textContent = "Create Record";

    // Generate form fields
    const formFields = document.getElementById("metadataRecordFormFields");
    formFields.innerHTML = "";

    // Label field (always required)
    formFields.innerHTML += `
      <div class="form-group">
        <label>Label *</label>
        <input type="text" id="recordLabel" class="form-control" placeholder="Enter Label">
      </div>
      <div class="form-group">
        <label>Developer Name *</label>
        <input type="text" id="recordDeveloperName" class="form-control" placeholder="Enter API Name">
      </div>
    `;

    // Add custom fields
    currentMetadataTypeFields.forEach(field => {
      if (field.DeveloperName === 'Label' || field.DeveloperName === 'DeveloperName') return;

      const fieldType = field.DataType || 'Text';
      let inputHtml = '';

      if (fieldType === 'Checkbox') {
        inputHtml = `<input type="checkbox" id="field_${field.DeveloperName}" style="width:auto;">`;
      } else if (fieldType === 'TextArea' || fieldType === 'LongTextArea') {
        inputHtml = `<textarea id="field_${field.DeveloperName}" class="form-control" rows="3"></textarea>`;
      } else {
        inputHtml = `<input type="text" id="field_${field.DeveloperName}" class="form-control">`;
      }

      formFields.innerHTML += `
        <div class="form-group">
          <label>${field.Label || field.DeveloperName}</label>
          ${inputHtml}
        </div>
      `;
    });

    document.getElementById("metadataRecordFormStatus").innerHTML = "";

    // Add auto-fill listener for Developer Name
    setTimeout(() => {
      const labelInput = document.getElementById("recordLabel");
      const devNameInput = document.getElementById("recordDeveloperName");

      if (labelInput && devNameInput) {
        labelInput.addEventListener("input", function () {
          const label = this.value.trim();
          if (label) {
            // Convert to API name format
            const apiName = label
              .replace(/[^a-zA-Z0-9\s]/g, '') // Remove special characters
              .split(/\s+/) // Split by spaces
              .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()) // Capitalize
              .join('_'); // Join with underscore
            devNameInput.value = apiName;
          }
        });
      }
    }, 100);
  }

  function showEditRecordForm(record) {
    metadataRecordsView.style.display = "none";
    createMetadataRecordView.style.display = "flex";
    document.getElementById("metadataRecordFormTitle").textContent = "Edit Record";

    // Generate form fields with values
    const formFields = document.getElementById("metadataRecordFormFields");
    formFields.innerHTML = "";

    formFields.innerHTML += `
      <input type="hidden" id="recordId" value="${record.Id}">
      <div class="form-group">
        <label>Label *</label>
        <input type="text" id="recordLabel" class="form-control" value="${record.Label || ''}">
      </div>
      <div class="form-group">
        <label>Developer Name *</label>
        <input type="text" id="recordDeveloperName" class="form-control" value="${record.DeveloperName || ''}" disabled>
      </div>
    `;

    // Add custom fields with values
    currentMetadataTypeFields.forEach(field => {
      if (field.DeveloperName === 'Label' || field.DeveloperName === 'DeveloperName') return;

      const fieldType = field.DataType || 'Text';
      const fieldValue = record[field.DeveloperName] || '';
      let inputHtml = '';

      if (fieldType === 'Checkbox') {
        const checked = fieldValue === true || fieldValue === 'true' ? 'checked' : '';
        inputHtml = `<input type="checkbox" id="field_${field.DeveloperName}" ${checked} style="width:auto;">`;
      } else if (fieldType === 'TextArea' || fieldType === 'LongTextArea') {
        inputHtml = `<textarea id="field_${field.DeveloperName}" class="form-control" rows="3">${fieldValue}</textarea>`;
      } else {
        inputHtml = `<input type="text" id="field_${field.DeveloperName}" class="form-control" value="${fieldValue}">`;
      }

      formFields.innerHTML += `
        <div class="form-group">
          <label>${field.Label || field.DeveloperName}</label>
          ${inputHtml}
        </div>
      `;
    });

    document.getElementById("metadataRecordFormStatus").innerHTML = "";
  }

  // Submit metadata record
  if (document.getElementById("submitMetadataRecord")) {
    document.getElementById("submitMetadataRecord").addEventListener("click", () => {
      const recordId = document.getElementById("recordId")?.value;
      const label = document.getElementById("recordLabel").value.trim();
      const developerName = document.getElementById("recordDeveloperName").value.trim();
      const statusEl = document.getElementById("metadataRecordFormStatus");

      if (!label || !developerName) {
        statusEl.innerHTML = '<span style="color:#d1242f;">Label and Developer Name are required</span>';
        return;
      }

      // Collect field values
      const fieldValues = {
        Label: label,
        DeveloperName: developerName
      };

      currentMetadataTypeFields.forEach(field => {
        if (field.DeveloperName === 'Label' || field.DeveloperName === 'DeveloperName') return;
        const fieldEl = document.getElementById(`field_${field.DeveloperName}`);
        if (fieldEl) {
          if (fieldEl.type === 'checkbox') {
            fieldValues[field.DeveloperName] = fieldEl.checked;
          } else {
            fieldValues[field.DeveloperName] = fieldEl.value;
          }
        }
      });

      statusEl.innerHTML = '<div class="spinner"></div><span>Saving...</span>';

      getActiveSalesforceTab((tabUrl) => {
        const origin = normalizeOrigin(tabUrl.origin);
        const rawOrigin = tabUrl.origin;
        const setupOrigin = deriveSetupOrigin(rawOrigin);

        function trySaveWithSid(sid) {
          if (!sid) {
            statusEl.innerHTML = '<span style="color:#d1242f;">Not logged in</span>';
            return;
          }

          const messageType = recordId ? "UPDATE_METADATA_RECORD" : "CREATE_METADATA_RECORD";
          const metadataTypeName = currentMetadataType.QualifiedApiName || currentMetadataType.DeveloperName;

          chrome.runtime.sendMessage(
            {
              type: messageType,
              origin,
              sid,
              metadataTypeName,
              recordId,
              fieldValues
            },
            (response) => {
              if (!response || !response.ok) {
                statusEl.innerHTML = `<span style="color:#d1242f;">Save failed: ${response?.error || "Unknown error"}</span>`;
                return;
              }
              statusEl.innerHTML = '<span style="color:#059669;">✓ Record saved!</span>';

              // Return to records list and refresh
              setTimeout(() => {
                createMetadataRecordView.style.display = "none";
                metadataRecordsView.style.display = "flex";
                fetchMetadataRecords(metadataTypeName);
              }, 1500);
            }
          );
        }

        chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
          if (c1?.value) { trySaveWithSid(c1.value); return; }
          chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => {
            trySaveWithSid(c2?.value || null);
          });
        });
      });
    });
  }

  function deleteMetadataRecord(recordId) {
    getActiveSalesforceTab((tabUrl) => {
      const origin = normalizeOrigin(tabUrl.origin);
      const rawOrigin = tabUrl.origin;
      const setupOrigin = deriveSetupOrigin(rawOrigin);

      function tryDeleteWithSid(sid) {
        if (!sid) {
          void ("Not logged in");
          return;
        }

        const metadataTypeName = currentMetadataType.QualifiedApiName || currentMetadataType.DeveloperName;

        chrome.runtime.sendMessage(
          { type: "DELETE_METADATA_RECORD", origin, sid, metadataTypeName, recordId },
          (response) => {
            if (!response || !response.ok) {
              void ("Delete failed: " + (response?.error || "Unknown error"));
              return;
            }
            void ("Record deleted successfully");
            fetchMetadataRecords(metadataTypeName);
          }
        );
      }

      chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
        if (c1?.value) { tryDeleteWithSid(c1.value); return; }
        chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => {
          tryDeleteWithSid(c2?.value || null);
        });
      });
    });
  }

  /* ----------------------------
     PERMISSION SETS & ROLES
  ---------------------------- */
  let allPermissionSets = [];
  let allPermSetGroups = [];
  let allCustomPermissions = [];
  let allPublicGroups = [];
  let allQueues = [];

  function openPermissionSetsPanel() {
    activePanel = 'permissionSets';
    document.body.classList.add("expanded");
    mainPanel.classList.remove("visible");
    sitesPanel.classList.remove("visible");
    if (flowsPanel) flowsPanel.classList.remove("visible");
    if (customMetadataPanel) customMetadataPanel.classList.remove("visible");
    if (permSetGroupsPanel) permSetGroupsPanel.classList.remove("visible");
    if (customPermissionsPanel) customPermissionsPanel.classList.remove("visible");
    if (rolesPanel) rolesPanel.classList.remove("visible");
    if (publicGroupsPanel) publicGroupsPanel.classList.remove("visible");
    if (queuesPanel) queuesPanel.classList.remove("visible");
    if (permissionSetsPanel) permissionSetsPanel.classList.add("visible");

    // Reset child views
    if (permissionSetsMainView) permissionSetsMainView.style.display = "flex";
    if (createPermissionSetView) createPermissionSetView.style.display = "none";
    if (permissionSetDetailsView) permissionSetDetailsView.style.display = "none";
    if (editPermissionSetView) editPermissionSetView.style.display = "none";
  }

  function openPermSetGroupsPanel() {
    activePanel = 'permSetGroups';
    document.body.classList.add("expanded");
    mainPanel.classList.remove("visible");
    sitesPanel.classList.remove("visible");
    if (permissionSetsPanel) permissionSetsPanel.classList.remove("visible");
    if (customPermissionsPanel) customPermissionsPanel.classList.remove("visible");
    if (rolesPanel) rolesPanel.classList.remove("visible");
    if (permSetGroupsPanel) permSetGroupsPanel.classList.add("visible");

    // Reset child views
    if (permSetGroupsMainView) permSetGroupsMainView.style.display = "flex";
    if (createPermSetGroupView) createPermSetGroupView.style.display = "none";
    if (permSetGroupDetailsView) permSetGroupDetailsView.style.display = "none";
    if (editPermSetGroupView) editPermSetGroupView.style.display = "none";
  }

  function openCustomPermissionsPanel() {
    activePanel = 'customPermissions';
    document.body.classList.add("expanded");
    mainPanel.classList.remove("visible");
    sitesPanel.classList.remove("visible");
    if (permissionSetsPanel) permissionSetsPanel.classList.remove("visible");
    if (permSetGroupsPanel) permSetGroupsPanel.classList.remove("visible");
    if (rolesPanel) rolesPanel.classList.remove("visible");
    if (customPermissionsPanel) customPermissionsPanel.classList.add("visible");

    // Reset child views
    const customPermissionsMainView = document.getElementById("customPermissionsMainView");
    if (customPermissionsMainView) customPermissionsMainView.style.display = "flex";
    if (createCustomPermissionView) createCustomPermissionView.style.display = "none";
    if (customPermissionDetailsView) customPermissionDetailsView.style.display = "none";
    if (editCustomPermissionView) editCustomPermissionView.style.display = "none";
  }

  function openRolesPanel() {
    activePanel = 'roles';
    document.body.classList.add("expanded");
    mainPanel.classList.remove("visible");
    sitesPanel.classList.remove("visible");
    if (permissionSetsPanel) permissionSetsPanel.classList.remove("visible");
    if (publicGroupsPanel) publicGroupsPanel.classList.remove("visible");
    if (queuesPanel) queuesPanel.classList.remove("visible");
    if (rolesPanel) rolesPanel.classList.add("visible");
  }

  function openPublicGroupsPanel() {
    activePanel = 'publicGroups';
    document.body.classList.add("expanded");
    mainPanel.classList.remove("visible");
    sitesPanel.classList.remove("visible");
    if (rolesPanel) rolesPanel.classList.remove("visible");
    if (queuesPanel) queuesPanel.classList.remove("visible");
    if (publicGroupsPanel) publicGroupsPanel.classList.add("visible");
  }

  function openQueuesPanel() {
    activePanel = 'queues';
    document.body.classList.add("expanded");
    mainPanel.classList.remove("visible");
    sitesPanel.classList.remove("visible");
    if (rolesPanel) rolesPanel.classList.remove("visible");
    if (publicGroupsPanel) publicGroupsPanel.classList.remove("visible");
    if (queuesPanel) queuesPanel.classList.add("visible");
  }

  function fetchPermissionSets() {
    const list = document.getElementById("permissionSetsList");
    const status = document.getElementById("permissionSetsStatus");
    const count = document.getElementById("permissionSetsCount");

    if (!list || !status || !count) {
      console.error("Permission Sets panel elements not found");
      return;
    }

    list.innerHTML = "";
    status.style.display = "flex";
    status.innerHTML = '<div class="spinner"></div><span>Fetching permission sets...</span>';
    count.style.display = "none";

    getActiveSalesforceTab((tabUrl) => {
      if (!tabUrl || !tabUrl.origin) {
        status.innerHTML = '<span style="color:#d1242f;">Please open a Salesforce tab</span>';
        return;
      }

      const origin = normalizeOrigin(tabUrl.origin);
      const setupOrigin = deriveSetupOrigin(tabUrl.origin);

      function tryFetch(sid) {
        if (!sid) {
          status.innerHTML = '<span style="color:#d1242f;">Not logged in (No Session ID cookie found)</span>';
          return;
        }

        console.log("Fetching permission sets with origin:", origin);
        try {
          chrome.runtime.sendMessage(
            { type: "FETCH_PERMISSION_SETS", origin, sid },
            (response) => {
              if (chrome.runtime.lastError) {
                status.innerHTML = `<span style="color:#d1242f;">Extension Error: ${chrome.runtime.lastError.message}. Please reload the extension.</span>`;
                return;
              }
              console.log("Permission sets response:", response);
              if (!response) {
                status.innerHTML = `<span style="color:#d1242f;">Empty response from service worker. Please reload the extension.</span>`;
                return;
              }
              if (!response.ok) {
                status.innerHTML = `<span style="color:#d1242f;">API Error: ${response.error || "Unknown error loading permission sets"}</span>`;
                return;
              }
              allPermissionSets = response.records || [];
              renderAllPermissionSets(allPermissionSets);
            }
          );
        } catch (e) {
          status.innerHTML = `<span style="color:#d1242f;">Failed to send message: ${e.message}</span>`;
        }
      }

      chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
        if (c1?.value) { tryFetch(c1.value); return; }
        chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => {
          tryFetch(c2?.value || null);
        });
      });
    });
  }

  function renderAllPermissionSets(records) {
    const list = document.getElementById("permissionSetsList");
    const status = document.getElementById("permissionSetsStatus");
    const count = document.getElementById("permissionSetsCount");

    status.style.display = "none";
    list.innerHTML = "";

    try {
      // Filter to display only standard permission sets (not owned by profile)
      const filteredRecords = records.filter(ps => ps && ps.IsOwnedByProfile !== true && ps.IsOwnedByProfile !== "true");

      if (!filteredRecords.length) {
        list.innerHTML = '<div class="sites-empty">No permission sets found.</div>';
        return;
      }

      count.style.display = "block";
      count.textContent = `${filteredRecords.length} permission set${filteredRecords.length !== 1 ? "s" : ""} found`;

      const colors = [
        ["#0969da", "#1d4ed8"], ["#7c3aed", "#6d28d9"], ["#059669", "#047857"],
        ["#dc2626", "#b91c1c"], ["#d97706", "#b45309"], ["#0891b2", "#0e7490"]
      ];

      filteredRecords.forEach((ps, i) => {
        const card = document.createElement("div");
        card.className = "site-card";
        card.style.marginBottom = "6px";

        const displayName = ps.Label || ps.Name || "Unnamed Permission Set";
        const apiName = ps.Name || "";
        const initials = typeof displayName === "string" ? displayName.substring(0, 2).toUpperCase() : "PS";
        const [c1, c2] = colors[i % colors.length];

        card.innerHTML = `
          <div class="site-icon" style="background:linear-gradient(135deg,${c1},${c2})">${initials}</div>
          <div class="site-info">
            <div class="site-name">${displayName}</div>
            <div class="site-url">${apiName} • ${ps.Type || "Standard"}</div>
          </div>
          <div class="site-actions">
            <button class="site-btn open-btn">View Details</button>
          </div>
        `;

        card.querySelector(".open-btn").addEventListener("click", (e) => {
          e.stopPropagation();
          openMainPermSetDetailsView(ps);
        });

        list.appendChild(card);
      });
    } catch (err) {
      status.style.display = "flex";
      status.innerHTML = `<span style="color:#d1242f;">Render Error: ${err.message}</span>`;
    }
  }

  function fetchSuggestions(origin, sid) {
    if (window.suggestionsFetched === origin) {
      populateAllDatalists();
      return;
    }
    window.suggestionsFetched = origin;
    window.availableSuggestions = {
      objects: [],
      apexClasses: [],
      customPermissions: [],
      recordTypes: [],
      flows: [],
      vfPages: [],
      apps: [],
      tabs: [],
      lwc: []
    };

    function updateDatalist(id, list) {
      const el = document.getElementById(id);
      if (el && Array.isArray(list)) {
        el.innerHTML = list.map(item => `<option value="${item}"></option>`).join('');
      }
    }

    // 1. Fetch SObjects
    chrome.runtime.sendMessage({ type: "FETCH_OBJECTS", origin, sid }, (res) => {
      if (res && res.ok && Array.isArray(res.records)) {
        window.availableSuggestions.objects = res.records.map(r => r.name || r.QualifiedApiName).filter(Boolean).sort();
        updateDatalist("suggest_objects", window.availableSuggestions.objects);
      }
    });

    // 2. Fetch Apex Classes
    chrome.runtime.sendMessage({ type: "EXECUTE_SOQL", soql: "SELECT Name FROM ApexClass ORDER BY Name LIMIT 2000", origin, sid }, (res) => {
      if (res && res.ok && Array.isArray(res.records)) {
        window.availableSuggestions.apexClasses = res.records.map(r => r.Name).filter(Boolean).sort();
        updateDatalist("suggest_apex", window.availableSuggestions.apexClasses);
      }
    });

    // 3. Fetch Custom Permissions
    chrome.runtime.sendMessage({ type: "EXECUTE_SOQL", soql: "SELECT DeveloperName FROM CustomPermission ORDER BY DeveloperName LIMIT 1000", origin, sid }, (res) => {
      if (res && res.ok && Array.isArray(res.records)) {
        window.availableSuggestions.customPermissions = res.records.map(r => r.DeveloperName).filter(Boolean).sort();
        updateDatalist("suggest_custom", window.availableSuggestions.customPermissions);
      }
    });

    // 4. Fetch Record Types
    chrome.runtime.sendMessage({ type: "EXECUTE_SOQL", soql: "SELECT SobjectType, DeveloperName FROM RecordType ORDER BY SobjectType, DeveloperName LIMIT 2000", origin, sid }, (res) => {
      if (res && res.ok && Array.isArray(res.records)) {
        window.availableSuggestions.recordTypes = res.records.map(r => `${r.SobjectType}:${r.DeveloperName}`).filter(Boolean).sort();
        updateDatalist("suggest_recordtypes", window.availableSuggestions.recordTypes);
      }
    });

    // 5. Fetch Flows (using tooling: true since FlowDefinition can only be reliably retrieved via Tooling API)
    chrome.runtime.sendMessage({ type: "EXECUTE_SOQL", soql: "SELECT DeveloperName FROM FlowDefinition ORDER BY DeveloperName LIMIT 1000", tooling: true, origin, sid }, (res) => {
      if (res && res.ok && Array.isArray(res.records)) {
        window.availableSuggestions.flows = res.records.map(r => r.DeveloperName).filter(Boolean).sort();
        updateDatalist("suggest_flows", window.availableSuggestions.flows);
      }
    });

    // 6. Fetch Visualforce Pages
    chrome.runtime.sendMessage({ type: "EXECUTE_SOQL", soql: "SELECT Name FROM ApexPage ORDER BY Name LIMIT 1000", origin, sid }, (res) => {
      if (res && res.ok && Array.isArray(res.records)) {
        window.availableSuggestions.vfPages = res.records.map(r => r.Name).filter(Boolean).sort();
        updateDatalist("suggest_vf", window.availableSuggestions.vfPages);
      }
    });

    // 7. Fetch Apps
    chrome.runtime.sendMessage({ type: "FETCH_ALL_APPLICATIONS", origin, sid }, (res) => {
      if (res && res.ok && Array.isArray(res.records)) {
        window.availableSuggestions.apps = res.records.map(r => r.Label || r.DeveloperName).filter(Boolean).sort();
        updateDatalist("suggest_apps", window.availableSuggestions.apps);
      }
    });

    // 8. Fetch Tabs
    chrome.runtime.sendMessage({ type: "FETCH_ALL_TABS", origin, sid }, (res) => {
      if (res && res.ok && Array.isArray(res.tabs)) {
        window.availableSuggestions.tabs = res.tabs.map(t => ({ name: t.name, label: t.label || t.name })).sort((a, b) => a.label.localeCompare(b.label));
      }
    });

    // 9. Fetch LWC components (LightningComponentBundle) and Aura components (AuraDefinitionBundle)
    chrome.runtime.sendMessage({ type: "EXECUTE_SOQL", soql: "SELECT DeveloperName FROM LightningComponentBundle ORDER BY DeveloperName LIMIT 1000", tooling: true, origin, sid }, (res1) => {
      const lwcNames = (res1 && res1.ok && Array.isArray(res1.records)) ? res1.records.map(r => r.DeveloperName) : [];
      chrome.runtime.sendMessage({ type: "EXECUTE_SOQL", soql: "SELECT DeveloperName FROM AuraDefinitionBundle ORDER BY DeveloperName LIMIT 1000", tooling: true, origin, sid }, (res2) => {
        const auraNames = (res2 && res2.ok && Array.isArray(res2.records)) ? res2.records.map(r => r.DeveloperName) : [];
        const allLwc = [...new Set([...lwcNames, ...auraNames])].filter(Boolean).sort();
        window.availableSuggestions.lwc = allLwc;
        updateDatalist("suggest_lwc", allLwc);
      });
    });
  }

  function populateAllDatalists() {
    if (!window.availableSuggestions) return;
    const updateDatalist = (id, list) => {
      const el = document.getElementById(id);
      if (el && Array.isArray(list)) {
        el.innerHTML = list.map(item => `<option value="${item}"></option>`).join('');
      }
    };
    updateDatalist("suggest_objects", window.availableSuggestions.objects);
    updateDatalist("suggest_apex", window.availableSuggestions.apexClasses);
    updateDatalist("suggest_custom", window.availableSuggestions.customPermissions);
    updateDatalist("suggest_recordtypes", window.availableSuggestions.recordTypes);
    updateDatalist("suggest_flows", window.availableSuggestions.flows);
    updateDatalist("suggest_vf", window.availableSuggestions.vfPages);
    updateDatalist("suggest_apps", window.availableSuggestions.apps);
    updateDatalist("suggest_lwc", window.availableSuggestions.lwc);
  }

  function openMainPermSetDetailsView(permSet) {
    if (window.currentPermSetId !== permSet.Id) {
      window.lastActiveTab = "objects";
      window.currentPermSetId = permSet.Id;
    }
    window.currentPermSet = permSet;
    const mainView = document.getElementById("permissionSetsMainView");
    const detView = document.getElementById("permissionSetDetailsView");
    const detTitle = document.getElementById("permissionSetDetailsTitle");
    const container = document.getElementById("permissionSetDetailsContent");

    if (mainView) mainView.style.display = "none";
    if (detView) detView.style.display = "flex";
    if (detTitle) detTitle.textContent = permSet.Label || permSet.Name;
    if (container) container.innerHTML = '<div class="spinner"></div>';

    // Setup Edit button
    if (editPermissionSetBtn) {
      editPermissionSetBtn.onclick = () => {
        detView.style.display = "none";
        editPermissionSetView.style.display = "flex";
        editPermSetLabel.value = permSet.Label || permSet.Name || "";
        editPermSetDescription.value = permSet.Description || "";
        editPermissionSetFormStatus.innerHTML = "";
      };
    }

    // Setup Delete button
    if (deletePermissionSetBtn) {
      deletePermissionSetBtn.onclick = () => {
        if (confirm(`Are you sure you want to delete the Permission Set "${permSet.Label || permSet.Name}"? This cannot be undone.`)) {
          deletePermissionSetBtn.disabled = true;
          const originalText = deletePermissionSetBtn.textContent;
          deletePermissionSetBtn.textContent = "Deleting...";

          getActiveSalesforceTab((tabUrl) => {
            const origin = normalizeOrigin(tabUrl.origin);
            const setupOrigin = deriveSetupOrigin(tabUrl.origin);

            function tryDelete(sid) {
              if (!sid) {
                alert("Session expired. Log in again.");
                deletePermissionSetBtn.disabled = false;
                deletePermissionSetBtn.textContent = originalText;
                return;
              }
              chrome.runtime.sendMessage({
                type: "DELETE_PERMISSION_SET",
                origin,
                sid,
                permSetId: permSet.Id
              }, (response) => {
                deletePermissionSetBtn.disabled = false;
                deletePermissionSetBtn.textContent = originalText;
                if (response && response.ok) {
                  detView.style.display = "none";
                  mainView.style.display = "flex";
                  fetchPermissionSets();
                } else {
                  alert("Delete failed: " + (response?.error || "Unknown error"));
                }
              });
            }

            chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
              if (c1?.value) { tryDelete(c1.value); return; }
              chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => tryDelete(c2?.value || null));
            });
          });
        }
      };
    }

    getActiveSalesforceTab((tabUrl) => {
      const origin = normalizeOrigin(tabUrl.origin);
      const setupOrigin = deriveSetupOrigin(tabUrl.origin);

      function tryFetch(sid) {
        if (!sid) {
          if (container) container.innerHTML = '<span style="color:#d1242f;">Not logged in</span>';
          return;
        }
        window.lastSid = sid;
        window.lastOrigin = origin;
        fetchSuggestions(origin, sid);

        chrome.runtime.sendMessage({
          type: "FETCH_PERMSET_DETAILS",
          origin,
          sid,
          permSetId: permSet.Id
        }, (res) => {
          if (res && res.ok) {
            if (container) {
              buildPermSetDetailsHtml(container);
              populateAllDatalists();
              renderPermSetDetailsGeneric(container, res);
            }
          } else {
            if (container) container.innerHTML = `<span style="color:#d1242f;">Error: ${res?.error || 'Unknown'}</span>`;
          }
        });
      }

      chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
        if (c1?.value) return tryFetch(c1.value);
        chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => tryFetch(c2?.value || null));
      });
    });
  }

  function buildPermSetDetailsHtml(container) {
    container.innerHTML = `
      <!-- Tabs -->
      <div class="horizontal-tabs" style="display:flex; gap:4px; margin-bottom:12px; border-bottom:1px solid #d0d7de; overflow-x:auto; white-space:nowrap; padding-bottom:4px; -webkit-overflow-scrolling:touch;">
        <button class="perm-tab active" data-tab="objects" style="padding:6px 12px; background:none; border:none; border-bottom:2px solid #0969da; color:#0969da; font-size:11px; font-weight:600; cursor:pointer; flex-shrink:0;">Objects</button>
        <!-- <button class="perm-tab" data-tab="fields" style="padding:6px 12px; background:none; border:none; border-bottom:2px solid transparent; color:#57606a; font-size:11px; font-weight:600; cursor:pointer; flex-shrink:0;">Fields (FLS)</button> -->
        <button class="perm-tab" data-tab="apex" style="padding:6px 12px; background:none; border:none; border-bottom:2px solid transparent; color:#57606a; font-size:11px; font-weight:600; cursor:pointer; flex-shrink:0;">Apex Classes</button>
        <button class="perm-tab" data-tab="tabs" style="padding:6px 12px; background:none; border:none; border-bottom:2px solid transparent; color:#57606a; font-size:11px; font-weight:600; cursor:pointer; flex-shrink:0;">Tabs</button>
        <button class="perm-tab" data-tab="recordtypes" style="padding:6px 12px; background:none; border:none; border-bottom:2px solid transparent; color:#57606a; font-size:11px; font-weight:600; cursor:pointer; flex-shrink:0;">Record Types</button>
        <button class="perm-tab" data-tab="apps" style="padding:6px 12px; background:none; border:none; border-bottom:2px solid transparent; color:#57606a; font-size:11px; font-weight:600; cursor:pointer; flex-shrink:0;">Apps</button>
        <button class="perm-tab" data-tab="system" style="padding:6px 12px; background:none; border:none; border-bottom:2px solid transparent; color:#57606a; font-size:11px; font-weight:600; cursor:pointer; flex-shrink:0;">System Perms</button>
        <!-- <button class="perm-tab" data-tab="vf" style="padding:6px 12px; background:none; border:none; border-bottom:2px solid transparent; color:#57606a; font-size:11px; font-weight:600; cursor:pointer; flex-shrink:0;">Visualforce Pages</button> -->
        <!-- <button class="perm-tab" data-tab="lwc" style="padding:6px 12px; background:none; border:none; border-bottom:2px solid transparent; color:#57606a; font-size:11px; font-weight:600; cursor:pointer; flex-shrink:0;">LWC/Aura</button> -->
        <button class="perm-tab" data-tab="flows" style="padding:6px 12px; background:none; border:none; border-bottom:2px solid transparent; color:#57606a; font-size:11px; font-weight:600; cursor:pointer; flex-shrink:0;">Flows</button>
        <button class="perm-tab" data-tab="reports" style="padding:6px 12px; background:none; border:none; border-bottom:2px solid transparent; color:#57606a; font-size:11px; font-weight:600; cursor:pointer; flex-shrink:0;">Reports & Dashboards</button>
        <button class="perm-tab" data-tab="custom" style="padding:6px 12px; background:none; border:none; border-bottom:2px solid transparent; color:#57606a; font-size:11px; font-weight:600; cursor:pointer; flex-shrink:0;">Custom Perms</button>
        <!-- <button class="perm-tab" data-tab="api" style="padding:6px 12px; background:none; border:none; border-bottom:2px solid transparent; color:#57606a; font-size:11px; font-weight:600; cursor:pointer; flex-shrink:0;">API Perms</button> -->
        <button class="perm-tab" data-tab="connectedapps" style="padding:6px 12px; background:none; border:none; border-bottom:2px solid transparent; color:#57606a; font-size:11px; font-weight:600; cursor:pointer; flex-shrink:0;">Connected Apps</button>
      </div>

      <!-- Tab Contents -->
      <div class="perm-tab-content" id="det_objects" style="display:block;"><div class="det-list" style="display:flex; flex-direction:column; gap:6px;"></div></div>
      <div class="perm-tab-content" id="det_fields" style="display:none;"><div class="det-list" style="display:flex; flex-direction:column; gap:6px;"></div></div>
      <div class="perm-tab-content" id="det_apex" style="display:none;"><div class="det-list" style="display:flex; flex-direction:column; gap:6px;"></div></div>
      <div class="perm-tab-content" id="det_tabs" style="display:none;"><div class="det-list" style="display:flex; flex-direction:column; gap:6px;"></div></div>
      <div class="perm-tab-content" id="det_recordtypes" style="display:none;"><div class="det-list" style="display:flex; flex-direction:column; gap:6px;"></div></div>
      <div class="perm-tab-content" id="det_apps" style="display:none;"><div class="det-list" style="display:flex; flex-direction:column; gap:6px;"></div></div>
      <div class="perm-tab-content" id="det_system" style="display:none;"><div class="det-list" style="display:flex; flex-direction:column; gap:6px;"></div></div>
      <div class="perm-tab-content" id="det_vf" style="display:none;"><div class="det-list" style="display:flex; flex-direction:column; gap:6px;"></div></div>
      <div class="perm-tab-content" id="det_lwc" style="display:none;"><div class="det-list" style="display:flex; flex-direction:column; gap:6px;"></div></div>
      <div class="perm-tab-content" id="det_flows" style="display:none;"><div class="det-list" style="display:flex; flex-direction:column; gap:6px;"></div></div>
      <div class="perm-tab-content" id="det_reports" style="display:none;"><div class="det-list" style="display:flex; flex-direction:column; gap:6px;"></div></div>
      <div class="perm-tab-content" id="det_custom" style="display:none;"><div class="det-list" style="display:flex; flex-direction:column; gap:6px;"></div></div>
      <div class="perm-tab-content" id="det_api" style="display:none;"><div class="det-list" style="display:flex; flex-direction:column; gap:6px;"></div></div>
      <div class="perm-tab-content" id="det_connectedapps" style="display:none;"><div class="det-list" style="display:flex; flex-direction:column; gap:6px;"></div></div>
      
      <!-- Suggestions Datalists -->
      <datalist id="suggest_objects"></datalist>
      <datalist id="suggest_apex"></datalist>
      <datalist id="suggest_custom"></datalist>
      <datalist id="suggest_recordtypes"></datalist>
      <datalist id="suggest_flows"></datalist>
      <datalist id="suggest_vf"></datalist>
      <datalist id="suggest_apps"></datalist>
      <datalist id="suggest_lwc"></datalist>
    `;

    container.querySelectorAll(".perm-tab").forEach(tab => {
      tab.addEventListener("click", () => {
        container.querySelectorAll(".perm-tab").forEach(t => {
          t.style.borderBottomColor = "transparent";
          t.style.color = "#57606a";
          t.classList.remove("active");
        });
        tab.style.borderBottomColor = "#0969da";
        tab.style.color = "#0969da";
        tab.classList.add("active");

        container.querySelectorAll(".perm-tab-content").forEach(c => c.style.display = "none");
        const tabName = tab.dataset.tab;
        window.lastActiveTab = tabName;
        const contentPanel = container.querySelector(`#det_${tabName}`);
        if (contentPanel) contentPanel.style.display = "block";
      });
    });

    if (window.lastActiveTab) {
      const activeBtn = container.querySelector(`.perm-tab[data-tab="${window.lastActiveTab}"]`);
      if (activeBtn) activeBtn.click();
    }
  }

  function renderPermSetDetailsGeneric(container, details) {
    console.log("renderPermSetDetailsGeneric received details:", details);
    const errors = details.errors || {};

    function getErrorBadge(errMessage) {
      if (!errMessage) return '';
      return `<div style="color:#d1242f;background:#ffeef0;border:1px solid #ffccd1;padding:8px;border-radius:6px;font-size:11px;margin-bottom:8px;font-weight:500;line-height:1.4;">⚠️ Salesforce SOQL Error: ${errMessage}</div>`;
    }

    function refreshDetails() {
      openMainPermSetDetailsView({ Id: details.permSetInfo.Id, Label: details.permSetInfo.Label || details.permSetInfo.Name });
    }

    function showStatus(elementId, message, type) {
      const el = container.querySelector("#" + elementId);
      if (!el) return;
      el.style.display = "block";
      el.textContent = message;
      if (type === "error") {
        el.style.background = "#ffeef0";
        el.style.color = "#d1242f";
        el.style.border = "1px solid #fcc";
      } else if (type === "success") {
        el.style.background = "#dcfce7";
        el.style.color = "#16a34a";
        el.style.border = "1px solid #bbf7d0";
      } else {
        el.style.background = "#f6f8fa";
        el.style.color = "#24292f";
        el.style.border = "1px solid #d0d7de";
      }
    }

    // 1. Objects
    const objList = container.querySelector("#det_objects .det-list");
    if (objList) {
      const errBadge = getErrorBadge(errors.objectPermissions);
      objList.innerHTML = errBadge + `
        <div style="margin-bottom:10px;padding:8px;background:#f6f8fa;border:1px solid #d0d7de;border-radius:6px;display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
          <input type="text" id="addObjName" placeholder="Object Name (e.g. Account)" list="suggest_objects" style="flex:1;min-width:120px;padding:5px 8px;font-size:11px;border:1px solid #d0d7de;border-radius:4px;">
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <label style="font-size:10px;display:flex;align-items:center;gap:2px;cursor:pointer;"><input type="checkbox" id="addObjR" checked style="cursor:pointer;">R</label>
            <label style="font-size:10px;display:flex;align-items:center;gap:2px;cursor:pointer;"><input type="checkbox" id="addObjC" style="cursor:pointer;">C</label>
            <label style="font-size:10px;display:flex;align-items:center;gap:2px;cursor:pointer;"><input type="checkbox" id="addObjE" style="cursor:pointer;">E</label>
            <label style="font-size:10px;display:flex;align-items:center;gap:2px;cursor:pointer;"><input type="checkbox" id="addObjD" style="cursor:pointer;">D</label>
            <label style="font-size:10px;display:flex;align-items:center;gap:2px;cursor:pointer;"><input type="checkbox" id="addObjV" style="cursor:pointer;">V</label>
            <label style="font-size:10px;display:flex;align-items:center;gap:2px;cursor:pointer;"><input type="checkbox" id="addObjM" style="cursor:pointer;">M</label>
          </div>
          <button class="add-obj-btn-submit" style="padding:4px 8px;background:#1a7f37;color:#fff;border:none;border-radius:4px;font-size:10px;font-weight:600;cursor:pointer;">+ Add / Edit</button>
        </div>
        <div id="objPermStatus" style="margin-bottom:10px; font-size:11px; display:none; padding:8px; border-radius:6px; font-weight:600; line-height:1.4;"></div>
        <div style="margin-bottom:10px; position:relative;">
          <input type="text" id="objTabSearchInput" placeholder="Search all objects..." style="width:100%; box-sizing:border-box; padding:6px 8px 6px 24px; font-size:11px; border:1px solid #d0d7de; border-radius:6px; background:#fff; outline:none;">
        </div>
        <div id="objRowsContainer" style="display:flex; flex-direction:column; gap:6px; max-height:400px; overflow-y:auto; padding-right:2px;"></div>
      `;

      // Event listener for adding/modifying Object Permission
      const addObjBtn = objList.querySelector(".add-obj-btn-submit");
      if (addObjBtn) {
        addObjBtn.addEventListener("click", () => {
          const sobjectType = objList.querySelector("#addObjName").value.trim();
          const read = objList.querySelector("#addObjR").checked;
          const create = objList.querySelector("#addObjC").checked;
          const edit = objList.querySelector("#addObjE").checked;
          const del = objList.querySelector("#addObjD").checked;
          const viewAll = objList.querySelector("#addObjV").checked;
          const modifyAll = objList.querySelector("#addObjM").checked;

          if (!sobjectType) return;
          addObjBtn.disabled = true;
          addObjBtn.textContent = "...";

          showStatus("objPermStatus", `Saving object permissions for ${sobjectType}...`, "info");
          chrome.runtime.sendMessage({
            type: "ADD_PERMSET_OBJECT_PERM",
            origin: window.lastOrigin,
            sid: window.lastSid,
            permSetId: details.permSetInfo.Id,
            sobjectType,
            permissions: { read, create, edit, delete: del, viewAll, modifyAll }
          }, (res) => {
            if (res && res.ok) {
              showStatus("objPermStatus", `✓ Successfully saved object permissions for ${sobjectType}!`, "success");
              setTimeout(() => { refreshDetails(); }, 1200);
            } else {
              showStatus("objPermStatus", `❌ Error: ${res?.error || "Failed to update object permissions"}`, "error");
              addObjBtn.disabled = false;
              addObjBtn.textContent = "+ Add / Edit";
            }
          });
        });
      }

      // Bind dynamic Salesforce-compliant dependent permissions behavior
      const bindObjDeps = () => {
        const r = objList.querySelector("#addObjR");
        const c = objList.querySelector("#addObjC");
        const e = objList.querySelector("#addObjE");
        const d = objList.querySelector("#addObjD");
        const v = objList.querySelector("#addObjV");
        const m = objList.querySelector("#addObjM");

        if (!r || !c || !e || !d || !v || !m) return;

        r.addEventListener("change", () => {
          if (!r.checked) {
            c.checked = false;
            e.checked = false;
            d.checked = false;
            v.checked = false;
            m.checked = false;
          }
        });

        c.addEventListener("change", () => {
          if (c.checked) r.checked = true;
        });

        e.addEventListener("change", () => {
          if (e.checked) {
            r.checked = true;
          } else {
            d.checked = false;
            m.checked = false;
          }
        });

        d.addEventListener("change", () => {
          if (d.checked) {
            r.checked = true;
            e.checked = true;
          } else {
            m.checked = false;
          }
        });

        v.addEventListener("change", () => {
          if (v.checked) r.checked = true;
        });

        m.addEventListener("change", () => {
          if (m.checked) {
            r.checked = true;
            e.checked = true;
            d.checked = true;
            v.checked = true;
          }
        });
      };
      bindObjDeps();

      // Combined Assigned & Unassigned Objects Dynamic Rendering
      const renderObjectRows = (searchQuery = '') => {
        const assignedMap = {};
        details.objectPermissions.forEach(op => {
          assignedMap[op.SobjectType] = op;
        });

        const allObjectNames = new Set([
          ...(window.availableSuggestions?.objects || []),
          ...details.objectPermissions.map(op => op.SobjectType)
        ]);
        const sortedObjectNames = Array.from(allObjectNames).sort();

        const objectsData = sortedObjectNames.map(name => {
          const assigned = assignedMap[name];
          return {
            name,
            isAssigned: !!assigned,
            permissions: assigned || {
              PermissionsRead: false,
              PermissionsCreate: false,
              PermissionsEdit: false,
              PermissionsDelete: false,
              PermissionsViewAllRecords: false,
              PermissionsModifyAllRecords: false
            }
          };
        });

        // Assigned first (alphabetical), then Unassigned (alphabetical)
        objectsData.sort((a, b) => {
          if (a.isAssigned && !b.isAssigned) return -1;
          if (!a.isAssigned && b.isAssigned) return 1;
          return a.name.localeCompare(b.name);
        });

        const query = searchQuery.toLowerCase().trim();
        const filtered = query
          ? objectsData.filter(o => o.name.toLowerCase().includes(query))
          : objectsData;

        const cardsHtml = filtered.map(o => {
          if (o.isAssigned) {
            const perms = [];
            if (o.permissions.PermissionsRead) perms.push('Read');
            if (o.permissions.PermissionsCreate) perms.push('Create');
            if (o.permissions.PermissionsEdit) perms.push('Edit');
            if (o.permissions.PermissionsDelete) perms.push('Delete');
            if (o.permissions.PermissionsViewAllRecords) perms.push('View All');
            if (o.permissions.PermissionsModifyAllRecords) perms.push('Modify All');

            return `
            <div class="obj-perm-row assigned" data-sobject="${o.name}" data-read="${o.permissions.PermissionsRead}" data-create="${o.permissions.PermissionsCreate}" data-edit="${o.permissions.PermissionsEdit}" data-delete="${o.permissions.PermissionsDelete}" data-viewall="${o.permissions.PermissionsViewAllRecords}" data-modifyall="${o.permissions.PermissionsModifyAllRecords}" style="padding:8px;background:#f0f9ff;border:1px solid #bae6fd;border-radius:6px;display:flex;justify-content:space-between;align-items:center;gap:8px;cursor:pointer;transition:background 0.2s;">
              <div style="min-width:0;flex:1;">
                <div style="display:flex;align-items:center;gap:6px;margin-bottom:4px;">
                  <div style="font-size:12px;font-weight:600;color:#0369a1;word-break:break-all;">${o.name}</div>
                  <span style="font-size:9px;background:#e0f2fe;color:#0369a1;padding:1px 4px;border-radius:3px;font-weight:600;flex-shrink:0;">Assigned</span>
                </div>
                <div style="font-size:10px;color:#0284c7;">${perms.join(', ') || 'No permissions'}</div>
              </div>
              <button class="remove-obj-btn" data-sobject="${o.name}" style="flex-shrink:0;padding:4px 8px;background:#ffeef0;color:#d1242f;border:1px solid #fcc;border-radius:4px;font-size:10px;font-weight:600;cursor:pointer;">Remove</button>
            </div>
            `;
          } else {
            return `
            <div class="obj-perm-row unassigned" data-sobject="${o.name}" data-read="false" data-create="false" data-edit="false" data-delete="false" data-viewall="false" data-modifyall="false" style="padding:8px;background:#fff;border:1px solid #d0d7de;border-radius:6px;display:flex;justify-content:space-between;align-items:center;gap:8px;cursor:pointer;transition:background 0.2s;opacity:0.8;">
              <div style="min-width:0;flex:1;">
                <div style="font-size:12px;font-weight:600;color:#24292f;word-break:break-all;">${o.name}</div>
                <div style="font-size:10px;color:#8c959f;">Not Assigned</div>
              </div>
              <button class="add-btn-quick" style="flex-shrink:0;padding:4px 8px;background:#f6f8fa;color:#24292f;border:1px solid #d0d7de;border-radius:4px;font-size:10px;font-weight:600;cursor:pointer;">+ Assign</button>
            </div>
            `;
          }
        }).join('');

        const containerEl = objList.querySelector("#objRowsContainer");
        if (containerEl) {
          containerEl.innerHTML = cardsHtml || '<div style="color:#8c959f;font-size:11px;padding:8px;">No matching objects found</div>';
        }

        // Re-attach listeners for dynamically rendered cards
        objList.querySelectorAll(".obj-perm-row").forEach(row => {
          row.addEventListener("click", (e) => {
            if (e.target.classList.contains("remove-obj-btn") || e.target.closest(".remove-obj-btn") || e.target.classList.contains("add-btn-quick") || e.target.closest(".add-btn-quick")) return;
            const sobject = row.dataset.sobject;
            const read = row.dataset.read === "true";
            const create = row.dataset.create === "true";
            const edit = row.dataset.edit === "true";
            const del = row.dataset.delete === "true";
            const viewall = row.dataset.viewall === "true";
            const modifyall = row.dataset.modifyall === "true";

            const inputName = objList.querySelector("#addObjName");
            if (inputName) {
              inputName.value = sobject;
              inputName.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }

            const chkR = objList.querySelector("#addObjR"); if (chkR) chkR.checked = read;
            const chkC = objList.querySelector("#addObjC"); if (chkC) chkC.checked = create;
            const chkE = objList.querySelector("#addObjE"); if (chkE) chkE.checked = edit;
            const chkD = objList.querySelector("#addObjD"); if (chkD) chkD.checked = del;
            const chkV = objList.querySelector("#addObjV"); if (chkV) chkV.checked = viewall;
            const chkM = objList.querySelector("#addObjM"); if (chkM) chkM.checked = modifyall;
          });
        });

        // Quick Assign button click action
        objList.querySelectorAll(".add-btn-quick").forEach(btn => {
          btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const row = btn.closest(".obj-perm-row");
            if (row) {
              const sobject = row.dataset.sobject;
              const inputName = objList.querySelector("#addObjName");
              if (inputName) {
                inputName.value = sobject;
                inputName.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                inputName.focus();
              }
              // Set defaults to standard read-only for new assignments
              const chkR = objList.querySelector("#addObjR"); if (chkR) chkR.checked = true;
              const chkC = objList.querySelector("#addObjC"); if (chkC) chkC.checked = false;
              const chkE = objList.querySelector("#addObjE"); if (chkE) chkE.checked = false;
              const chkD = objList.querySelector("#addObjD"); if (chkD) chkD.checked = false;
              const chkV = objList.querySelector("#addObjV"); if (chkV) chkV.checked = false;
              const chkM = objList.querySelector("#addObjM"); if (chkM) chkM.checked = false;
            }
          });
        });

        objList.querySelectorAll(".remove-obj-btn").forEach(btn => {
          btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const sobjectType = btn.dataset.sobject;
            btn.disabled = true;
            btn.textContent = "...";

            showStatus("objPermStatus", `Removing object permissions for ${sobjectType}...`, "info");
            chrome.runtime.sendMessage({
              type: "REMOVE_PERMSET_OBJECT_PERM",
              origin: window.lastOrigin,
              sid: window.lastSid,
              permSetId: details.permSetInfo.Id,
              sobjectType
            }, (res) => {
              if (res && res.ok) {
                showStatus("objPermStatus", `✓ Successfully removed object permissions for ${sobjectType}!`, "success");
                setTimeout(() => { refreshDetails(); }, 1200);
              } else {
                showStatus("objPermStatus", `❌ Error: ${res?.error || "Failed to delete object permissions"}`, "error");
                btn.disabled = false;
                btn.textContent = "Remove";
              }
            });
          });
        });
      };

      // Trigger initial render
      renderObjectRows();

      // Bind search input to filter rows in real-time
      const searchInput = objList.querySelector("#objTabSearchInput");
      if (searchInput) {
        searchInput.addEventListener("input", (e) => {
          renderObjectRows(e.target.value);
        });
      }
    }

    // 2. Field Permissions (FLS)
    const fieldList = container.querySelector("#det_fields .det-list");
    if (fieldList) {
      const errBadge = getErrorBadge(errors.fieldPermissions);
      fieldList.innerHTML = errBadge + `
        <div style="margin-bottom:10px;padding:8px;background:#f6f8fa;border:1px solid #d0d7de;border-radius:6px;display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
          <input type="text" id="addFieldPath" placeholder="Object.Field (e.g. Account.Industry)" list="suggest_objects" style="flex:1;min-width:150px;padding:5px 8px;font-size:11px;border:1px solid #d0d7de;border-radius:4px;outline:none;">
          <div style="display:flex;gap:8px;align-items:center;">
            <label style="font-size:10px;display:flex;align-items:center;gap:2px;cursor:pointer;"><input type="checkbox" id="addFieldR" checked style="cursor:pointer;">Read</label>
            <label style="font-size:10px;display:flex;align-items:center;gap:2px;cursor:pointer;"><input type="checkbox" id="addFieldE" checked style="cursor:pointer;">Edit</label>
          </div>
          <button class="add-field-btn-submit" style="padding:4px 8px;background:#1a7f37;color:#fff;border:none;border-radius:4px;font-size:10px;font-weight:600;cursor:pointer;">+ Add / Edit</button>
        </div>
        <div id="fieldPermStatus" style="margin-bottom:10px; font-size:11px; display:none; padding:8px; border-radius:6px; font-weight:600; line-height:1.4;"></div>
        <div style="margin-bottom:10px; position:relative;">
          <span style="position:absolute; left:8px; top:50%; transform:translateY(-50%); color:#8c959f; font-size:11px;">🔍</span>
          <input type="text" id="fieldTabSearchInput" placeholder="Search assigned fields..." style="width:100%; box-sizing:border-box; padding:6px 8px 6px 24px; font-size:11px; border:1px solid #d0d7de; border-radius:6px; background:#fff; outline:none;">
        </div>
        <div id="fieldRowsContainer" style="display:flex; flex-direction:column; gap:6px; max-height:400px; overflow-y:auto; padding-right:2px;"></div>
      `;

      // Event listener for adding/modifying Field Permission
      const addFieldBtn = fieldList.querySelector(".add-field-btn-submit");
      if (addFieldBtn) {
        addFieldBtn.addEventListener("click", () => {
          const field = fieldList.querySelector("#addFieldPath").value.trim();
          const read = fieldList.querySelector("#addFieldR").checked;
          const edit = fieldList.querySelector("#addFieldE").checked;

          if (!field) return;
          addFieldBtn.disabled = true;
          addFieldBtn.textContent = "...";

          showStatus("fieldPermStatus", `Saving field permissions for ${field}...`, "info");
          chrome.runtime.sendMessage({
            type: "ADD_PERMSET_FIELD_PERM",
            origin: window.lastOrigin,
            sid: window.lastSid,
            permSetId: details.permSetInfo.Id,
            field,
            permissions: { read, edit }
          }, (res) => {
            if (res && res.ok) {
              showStatus("fieldPermStatus", `✓ Successfully saved field permissions for ${field}!`, "success");
              setTimeout(() => { refreshDetails(); }, 1200);
            } else {
              showStatus("fieldPermStatus", `❌ Error: ${res?.error || "Failed to update field permissions"}`, "error");
              addFieldBtn.disabled = false;
              addFieldBtn.textContent = "+ Add / Edit";
            }
          });
        });
      }

      // Render Field Rows function
      const renderFieldRows = (searchQuery = '') => {
        const query = searchQuery.toLowerCase().trim();
        const filtered = query
          ? details.fieldPermissions.filter(fp => fp.Field.toLowerCase().includes(query))
          : details.fieldPermissions;

        const cardsHtml = filtered.map(fp => {
          const perms = [];
          if (fp.PermissionsRead) perms.push('Read');
          if (fp.PermissionsEdit) perms.push('Edit');
          return `
          <div class="field-row assigned" data-field="${fp.Field}" data-read="${fp.PermissionsRead}" data-edit="${fp.PermissionsEdit}" style="padding:8px;background:#f0f9ff;border:1px solid #bae6fd;border-radius:6px;display:flex;justify-content:space-between;align-items:center;gap:8px;cursor:pointer;transition:background 0.2s;">
            <div style="min-width:0;flex:1;">
              <div style="font-size:11px;color:#0369a1;font-weight:600;word-break:break-all;">${fp.Field}</div>
              <div style="font-size:10px;color:#0284c7;margin-top:2px;">${perms.join(', ') || 'No Access'}</div>
            </div>
            <button class="remove-field-btn" data-field="${fp.Field}" style="padding:4px 8px;background:#ffeef0;color:#d1242f;border:1px solid #fcc;border-radius:4px;font-size:10px;font-weight:600;cursor:pointer;flex-shrink:0;">Remove</button>
          </div>
          `;
        }).join('');

        const containerEl = fieldList.querySelector("#fieldRowsContainer");
        if (containerEl) {
          containerEl.innerHTML = cardsHtml || (details.fieldPermissions.length === 0 ? '<div style="color:#8c959f;font-size:11px;padding:8px;">No field permissions</div>' : '<div style="color:#8c959f;font-size:11px;padding:8px;">No matching field permissions found</div>');
        }

        // Attach field row click listeners for editing
        fieldList.querySelectorAll(".field-row").forEach(row => {
          row.addEventListener("click", (e) => {
            if (e.target.classList.contains("remove-field-btn") || e.target.closest(".remove-field-btn")) return;
            const field = row.dataset.field;
            const read = row.dataset.read === "true";
            const edit = row.dataset.edit === "true";

            const input = fieldList.querySelector("#addFieldPath");
            if (input) {
              input.value = field;
              input.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
              input.focus();
            }

            const chkR = fieldList.querySelector("#addFieldR"); if (chkR) chkR.checked = read;
            const chkE = fieldList.querySelector("#addFieldE"); if (chkE) chkE.checked = edit;
          });
        });

        // Re-attach delete listeners
        fieldList.querySelectorAll(".remove-field-btn").forEach(btn => {
          btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const field = btn.dataset.field;
            btn.disabled = true;
            btn.textContent = "...";

            showStatus("fieldPermStatus", `Removing field permissions for ${field}...`, "info");
            chrome.runtime.sendMessage({
              type: "REMOVE_PERMSET_FIELD_PERM",
              origin: window.lastOrigin,
              sid: window.lastSid,
              permSetId: details.permSetInfo.Id,
              field
            }, (res) => {
              if (res && res.ok) {
                showStatus("fieldPermStatus", `✓ Successfully removed field permissions for ${field}!`, "success");
                setTimeout(() => { refreshDetails(); }, 1200);
              } else {
                showStatus("fieldPermStatus", `❌ Error: ${res?.error || "Failed to delete field permissions"}`, "error");
                btn.disabled = false;
                btn.textContent = "Remove";
              }
            });
          });
        });
      };

      // Trigger initial render
      renderFieldRows();

      // Bind search input to filter rows in real-time
      const searchInput = fieldList.querySelector("#fieldTabSearchInput");
      if (searchInput) {
        searchInput.addEventListener("input", (e) => {
          renderFieldRows(e.target.value);
        });
      }
    }

    // 3. Tab Settings
    const tabList = container.querySelector("#det_tabs .det-list");
    if (tabList) {
      const errBadge = getErrorBadge(errors.tabPermissions);
      tabList.innerHTML = errBadge + `
        <div style="margin-bottom:10px; position:relative;">
          <span style="position:absolute; left:8px; top:50%; transform:translateY(-50%); color:#8c959f; font-size:11px;">🔍</span>
          <input type="text" id="tabSettingsSearchInput" placeholder="Search tab settings..." style="width:100%; box-sizing:border-box; padding:6px 8px 6px 24px; font-size:11px; border:1px solid #d0d7de; border-radius:6px; background:#fff; outline:none;">
        </div>
        <div id="tabSettingsStatus" style="margin-bottom:10px; font-size:11px; display:none; padding:8px; border-radius:6px; font-weight:600; line-height:1.4;"></div>
        <div id="tabSettingsRowsContainer" style="display:flex; flex-direction:column; gap:6px; max-height:400px; overflow-y:auto; padding-right:2px;"></div>
      `;

      // Render Tab Settings function
      const renderTabSettingsRows = (searchQuery = '') => {
        const permsMap = {};
        if (Array.isArray(details.tabPermissions)) {
          details.tabPermissions.forEach(tp => {
            if (tp && tp.Name) permsMap[tp.Name] = tp.Visibility;
          });
        }

        const orgTabs = window.availableSuggestions?.tabs || [];
        const combinedTabs = orgTabs.map(t => ({
          Name: t.name,
          Label: t.label,
          Visibility: permsMap[t.name] || 'None'
        }));

        const listToUse = combinedTabs.length > 0 ? combinedTabs : details.tabPermissions;

        const query = searchQuery.toLowerCase().trim();
        const filtered = query
          ? listToUse.filter(tp => (tp.Name || '').toLowerCase().includes(query) || (tp.Label || '').toLowerCase().includes(query))
          : listToUse;

        const cardsHtml = filtered.map(tp => {
          const isSelectedNone = tp.Visibility === 'None' || !tp.Visibility ? 'selected' : '';
          const isSelectedOff = tp.Visibility === 'DefaultOff' || tp.Visibility === 'Available' ? 'selected' : '';
          const isSelectedOn = tp.Visibility === 'DefaultOn' || tp.Visibility === 'Visible' ? 'selected' : '';

          let color = "#57606a";
          if (tp.Visibility === 'DefaultOff' || tp.Visibility === 'Available') color = "#0284c7";
          else if (tp.Visibility === 'DefaultOn' || tp.Visibility === 'Visible') color = "#16a34a";

          return `
          <div style="padding:8px;background:#fff;border:1px solid #d0d7de;border-radius:6px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <div style="font-size:11px;color:#24292f;font-weight:600;min-width:0;flex:1;word-break:break-all;">
              <div>${tp.Label || tp.Name}</div>
              <div style="font-size:9px;color:#8c959f;font-weight:normal;margin-top:2px;">${tp.Name}</div>
            </div>
            <select class="tab-visibility-select" data-tabname="${tp.Name}" style="padding:4px 6px;font-size:11px;border-radius:4px;border:1px solid #d0d7de;cursor:pointer;background:#fff;font-weight:600;flex-shrink:0;color:${color};">
              <option value="None" ${isSelectedNone} style="color:#8c959f;">Hidden</option>
              <option value="DefaultOff" ${isSelectedOff} style="color:#0284c7;">Default Off</option>
              <option value="DefaultOn" ${isSelectedOn} style="color:#16a34a;">Default On</option>
            </select>
          </div>
          `;
        }).join('');

        const containerEl = tabList.querySelector("#tabSettingsRowsContainer");
        if (containerEl) {
          containerEl.innerHTML = cardsHtml || (listToUse.length === 0 ? '<div style="color:#8c959f;font-size:11px;padding:8px;">No tab permissions</div>' : '<div style="color:#8c959f;font-size:11px;padding:8px;">No matching tabs found</div>');
        }

        // Attach visibility change listeners
        tabList.querySelectorAll(".tab-visibility-select").forEach(sel => {
          sel.addEventListener("change", () => {
            const tabName = sel.dataset.tabname;
            const visibility = sel.value;
            sel.disabled = true;

            showStatus("tabSettingsStatus", `Updating tab visibility for ${tabName}...`, "info");
            chrome.runtime.sendMessage({
              type: "UPDATE_PERMSET_TAB_VISIBILITY",
              origin: window.lastOrigin,
              sid: window.lastSid,
              permSetId: details.permSetInfo.Id,
              tabName,
              visibility
            }, (res) => {
              if (res && res.ok) {
                showStatus("tabSettingsStatus", `✓ Successfully updated visibility for ${tabName}!`, "success");
                setTimeout(() => { refreshDetails(); }, 1200);
              } else {
                showStatus("tabSettingsStatus", `❌ Error: ${res?.error || "Failed to update tab visibility"}`, "error");
                sel.disabled = false;
              }
            });
          });
        });
      };

      // Trigger initial render
      renderTabSettingsRows();

      // Bind search input to filter rows in real-time
      const searchInput = tabList.querySelector("#tabSettingsSearchInput");
      if (searchInput) {
        searchInput.addEventListener("input", (e) => {
          renderTabSettingsRows(e.target.value);
        });
      }
    }

    // 4. Setup Access Categories (ApexClass, CustomPermission, RecordType, custom application, flow, Visualforce page, Connected Apps)
    const setup = details.setupAccess || [];
    const apexAccess = setup.filter(sa => sa.SetupEntityType === 'ApexClass');
    const vfAccess = setup.filter(sa => sa.SetupEntityType === 'ApexPage');
    const lwcAccess = setup.filter(sa => sa.SetupEntityType === 'CustomComponent');
    const flowAccess = setup.filter(sa => sa.SetupEntityType === 'FlowDefinition');
    const customAccess = setup.filter(sa => sa.SetupEntityType === 'CustomPermission');
    const connectedAccess = setup.filter(sa => sa.SetupEntityType === 'ConnectedApplication');
    const appAccess = setup.filter(sa => sa.SetupEntityType === 'CustomApplication');
    const rtAccess = setup.filter(sa => sa.SetupEntityType === 'RecordType');

    function renderSetupCategory(tabId, items, emptyMessage, entityType) {
      const list = container.querySelector(`#${tabId} .det-list`);
      if (!list) return;
      const errBadge = getErrorBadge(errors.setupAccess);

      let listAttr = "";
      if (entityType === "ApexClass") listAttr = 'list="suggest_apex"';
      else if (entityType === "ApexPage") listAttr = 'list="suggest_vf"';
      else if (entityType === "CustomPermission") listAttr = 'list="suggest_custom"';
      else if (entityType === "RecordType") listAttr = 'list="suggest_recordtypes"';
      else if (entityType === "FlowDefinition") listAttr = 'list="suggest_flows"';
      else if (entityType === "CustomApplication") listAttr = 'list="suggest_apps"';
      else if (entityType === "CustomComponent") listAttr = 'list="suggest_lwc"';

      let availableItems = [];
      if (entityType === "ApexClass") availableItems = window.availableSuggestions?.apexClasses || [];
      else if (entityType === "ApexPage") availableItems = window.availableSuggestions?.vfPages || [];
      else if (entityType === "CustomPermission") availableItems = window.availableSuggestions?.customPermissions || [];
      else if (entityType === "RecordType") availableItems = window.availableSuggestions?.recordTypes || [];
      else if (entityType === "FlowDefinition") availableItems = window.availableSuggestions?.flows || [];
      else if (entityType === "CustomApplication") availableItems = window.availableSuggestions?.apps || [];
      else if (entityType === "CustomComponent") availableItems = window.availableSuggestions?.lwc || [];

      list.innerHTML = errBadge + `
        <div style="margin-bottom:10px;padding:8px;background:#f6f8fa;border:1px solid #d0d7de;border-radius:6px;display:flex;gap:6px;align-items:center;">
          <input type="text" class="add-setup-input" data-type="${entityType}" placeholder="Assign ${entityType} Name / ID" ${listAttr} style="flex:1;padding:5px 8px;font-size:11px;border:1px solid #d0d7de;border-radius:4px;outline:none;">
          <button class="add-setup-btn-submit" data-type="${entityType}" style="padding:4px 8px;background:#1a7f37;color:#fff;border:none;border-radius:4px;font-size:10px;font-weight:600;cursor:pointer;flex-shrink:0;">+ Assign</button>
        </div>
        <div class="setup-access-status" id="status_${tabId}" style="margin-bottom:10px; font-size:11px; display:none; padding:8px; border-radius:6px; font-weight:600; line-height:1.4;"></div>
        <div style="margin-bottom:10px; position:relative;">
          <input type="text" class="setup-tab-search-input" placeholder="Search all ${entityType}s..." style="width:100%; box-sizing:border-box; padding:6px 8px 6px 24px; font-size:11px; border:1px solid #d0d7de; border-radius:6px; background:#fff; outline:none;">
        </div>
        <div class="setup-rows-container" style="display:flex; flex-direction:column; gap:6px; max-height:400px; overflow-y:auto; padding-right:2px;"></div>
      `;

      // Event listener for assigning setup entity
      const assignBtn = list.querySelector(".add-setup-btn-submit");
      if (assignBtn) {
        assignBtn.addEventListener("click", () => {
          const input = list.querySelector(".add-setup-input");
          const setupEntityId = input.value.trim();
          if (!setupEntityId) return;

          assignBtn.disabled = true;
          assignBtn.textContent = "...";

          showStatus(`status_${tabId}`, `Assigning ${entityType}: ${setupEntityId}...`, "info");
          chrome.runtime.sendMessage({
            type: "ADD_PERMSET_SETUP_ENTITY",
            origin: window.lastOrigin,
            sid: window.lastSid,
            permSetId: details.permSetInfo.Id,
            setupEntityId,
            setupEntityType: entityType
          }, (res) => {
            if (res && res.ok) {
              showStatus(`status_${tabId}`, `✓ Successfully assigned ${entityType}: ${setupEntityId}!`, "success");
              setTimeout(() => { refreshDetails(); }, 1200);
            } else {
              showStatus(`status_${tabId}`, `❌ Error: ${res?.error || "Failed to assign setup permission. Make sure Developer Name or ID is correct."}`, "error");
              assignBtn.disabled = false;
              assignBtn.textContent = "+ Assign";
            }
          });
        });
      }

      // Render Setup Rows function
      const renderSetupRows = (searchQuery = '') => {
        const assignedMap = {};
        items.forEach(item => {
          const key = item.SetupEntityName || item.SetupEntityId || '';
          assignedMap[key] = item;
        });

        const allNames = new Set([
          ...availableItems,
          ...items.map(item => item.SetupEntityName || item.SetupEntityId).filter(Boolean)
        ]);
        const sortedNames = Array.from(allNames).sort();

        const dataList = sortedNames.map(name => {
          const assigned = assignedMap[name];
          return {
            name,
            isAssigned: !!assigned,
            assignedId: assigned ? assigned.SetupEntityId : null
          };
        });

        // Assigned first, then unassigned
        dataList.sort((a, b) => {
          if (a.isAssigned && !b.isAssigned) return -1;
          if (!a.isAssigned && b.isAssigned) return 1;
          return a.name.localeCompare(b.name);
        });

        const query = searchQuery.toLowerCase().trim();
        const filtered = query
          ? dataList.filter(o => o.name.toLowerCase().includes(query))
          : dataList;

        const cardsHtml = filtered.map(o => {
          if (o.isAssigned) {
            return `
            <div class="setup-row assigned" data-name="${o.name}" data-assignedid="${o.assignedId}" style="padding:8px;background:#f0f9ff;border:1px solid #bae6fd;border-radius:6px;display:flex;justify-content:space-between;align-items:center;gap:8px;cursor:pointer;transition:background 0.2s;">
              <div style="min-width:0;flex:1;">
                <div style="font-size:11px;font-weight:600;color:#0369a1;word-break:break-all;">${o.name}</div>
                <div style="font-size:9px;color:#0284c7;margin-top:2px;">Assigned • ID: ${o.assignedId}</div>
              </div>
              <button class="remove-setup-btn" data-id="${o.assignedId}" data-type="${entityType}" style="flex-shrink:0;padding:4px 8px;background:#ffeef0;color:#d1242f;border:1px solid #fcc;border-radius:4px;font-size:10px;font-weight:600;cursor:pointer;">Remove</button>
            </div>
            `;
          } else {
            return `
            <div class="setup-row unassigned" data-name="${o.name}" style="padding:8px;background:#fff;border:1px solid #d0d7de;border-radius:6px;display:flex;justify-content:space-between;align-items:center;gap:8px;cursor:pointer;transition:background 0.2s;opacity:0.8;">
              <div style="min-width:0;flex:1;">
                <div style="font-size:11px;color:#24292f;font-weight:600;word-break:break-all;">${o.name}</div>
                <div style="font-size:9px;color:#8c959f;margin-top:2px;">Not Assigned</div>
              </div>
              <button class="add-setup-btn-quick" style="flex-shrink:0;padding:4px 8px;background:#f6f8fa;color:#24292f;border:1px solid #d0d7de;border-radius:4px;font-size:10px;font-weight:600;cursor:pointer;">+ Assign</button>
            </div>
            `;
          }
        }).join('');

        const containerEl = list.querySelector(".setup-rows-container");
        if (containerEl) {
          containerEl.innerHTML = cardsHtml || `<div style="color:#8c959f;font-size:11px;padding:8px;">${emptyMessage}</div>`;
        }

        // Re-attach listeners
        list.querySelectorAll(".setup-row").forEach(row => {
          row.addEventListener("click", (e) => {
            if (e.target.classList.contains("remove-setup-btn") || e.target.closest(".remove-setup-btn") || e.target.classList.contains("add-setup-btn-quick") || e.target.closest(".add-setup-btn-quick")) return;
            const name = row.dataset.name;
            const input = list.querySelector(".add-setup-input");
            if (input) {
              input.value = name;
              input.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
              input.focus();
            }
          });
        });

        // Quick Add Setup Action
        list.querySelectorAll(".add-setup-btn-quick").forEach(btn => {
          btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const row = btn.closest(".setup-row");
            if (row) {
              const name = row.dataset.name;
              const input = list.querySelector(".add-setup-input");
              if (input) input.value = name;

              // Trigger submit automatically!
              if (assignBtn) assignBtn.click();
            }
          });
        });

        list.querySelectorAll(".remove-setup-btn").forEach(btn => {
          btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const setupEntityId = btn.dataset.id;
            const setupEntityType = btn.dataset.type;
            btn.disabled = true;
            btn.textContent = "...";

            showStatus(`status_${tabId}`, `Removing assignment for ${setupEntityId}...`, "info");
            chrome.runtime.sendMessage({
              type: "REMOVE_PERMSET_SETUP_ENTITY",
              origin: window.lastOrigin,
              sid: window.lastSid,
              permSetId: details.permSetInfo.Id,
              setupEntityId,
              setupEntityType
            }, (res) => {
              if (res && res.ok) {
                showStatus(`status_${tabId}`, `✓ Successfully removed assignment!`, "success");
                setTimeout(() => { refreshDetails(); }, 1200);
              } else {
                showStatus(`status_${tabId}`, `❌ Error: ${res?.error || "Failed to remove setup permission"}`, "error");
                btn.disabled = false;
                btn.textContent = "Remove";
              }
            });
          });
        });
      };

      // Trigger initial render
      renderSetupRows();

      // Search input real-time binding
      const searchInput = list.querySelector(".setup-tab-search-input");
      if (searchInput) {
        searchInput.addEventListener("input", (e) => {
          renderSetupRows(e.target.value);
        });
      }
    }

    renderSetupCategory("det_apex", apexAccess, "No Apex class permissions", "ApexClass");
    renderSetupCategory("det_vf", vfAccess, "No Visualforce page permissions", "ApexPage");
    renderSetupCategory("det_lwc", lwcAccess, "No Lightning component permissions", "CustomComponent");
    renderSetupCategory("det_flows", flowAccess, "No Flow permissions", "FlowDefinition");
    renderSetupCategory("det_custom", customAccess, "No Custom permissions", "CustomPermission");
    renderSetupCategory("det_connectedapps", connectedAccess, "No Connected App permissions", "ConnectedApplication");
    renderSetupCategory("det_apps", appAccess, "No App permissions", "CustomApplication");
    renderSetupCategory("det_recordtypes", rtAccess, "No Record Type permissions", "RecordType");

    // 5. System, API, Reports (Fully editable views)
    const sysList = container.querySelector("#det_system .det-list");
    const apiList = container.querySelector("#det_api .det-list");
    const reportList = container.querySelector("#det_reports .det-list");

    function renderPermissionsList(listEl, permKeys, statusElId) {
      if (!listEl) return;
      const errBadge = getErrorBadge(errors.systemPermissions);

      if (permKeys.length === 0) {
        listEl.innerHTML = errBadge + '<div style="color:#8c959f;font-size:11px;padding:8px;">No matching permissions found</div>';
        return;
      }

      listEl.innerHTML = errBadge + `
        <div id="${statusElId}" style="margin-bottom:10px; font-size:11px; display:none; padding:8px; border-radius:6px; font-weight:600; line-height:1.4;"></div>
        <div style="margin-bottom:10px; position:relative;">
          <span style="position:absolute; left:8px; top:50%; transform:translateY(-50%); color:#8c959f; font-size:11px;">🔍</span>
          <input type="text" class="perm-search-input" placeholder="Search permissions..." style="width:100%; box-sizing:border-box; padding:6px 8px 6px 24px; font-size:11px; border:1px solid #d0d7de; border-radius:6px; background:#fff; outline:none; margin-bottom:10px;">
        </div>
        <div class="perms-rows-container" style="display:flex; flex-direction:column; gap:6px; max-height:350px; overflow-y:auto; padding-right:2px; margin-bottom:10px;">
          ${permKeys.sort().map(key => {
        const displayName = key.substring(11).replace(/([A-Z])/g, ' $1').trim();
        const isChecked = details.systemPermissions[key] === true ? 'checked' : '';
        return `
              <div class="perm-row-item" data-key="${key}" data-search="${displayName.toLowerCase()}" style="padding:8px;background:#fff;border:1px solid #d0d7de;border-radius:6px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <div style="min-width:0;flex:1;">
                  <div style="font-size:11px;color:#24292f;font-weight:600;">${displayName}</div>
                  <div style="font-size:9px;color:#8c959f;margin-top:2px;">${key}</div>
                </div>
                <input type="checkbox" class="perm-checkbox" data-key="${key}" ${isChecked} style="width:16px;height:16px;cursor:pointer;flex-shrink:0;">
              </div>
            `;
      }).join('')}
        </div>
        <button class="save-sys-perms-btn" style="width:100%;padding:10px;background:#0969da;color:#fff;border:1px solid #0550ae;border-radius:6px;font-size:12px;font-weight:600;cursor:pointer;">
          Save Permissions
        </button>
      `;

      // Search binding
      const search = listEl.querySelector(".perm-search-input");
      if (search) {
        search.addEventListener("input", (e) => {
          const q = e.target.value.toLowerCase().trim();
          listEl.querySelectorAll(".perm-row-item").forEach(item => {
            const searchVal = item.dataset.search;
            const keyVal = item.dataset.key.toLowerCase();
            item.style.display = (!q || searchVal.includes(q) || keyVal.includes(q)) ? "flex" : "none";
          });
        });
      }

      // Save button binding
      const saveBtn = listEl.querySelector(".save-sys-perms-btn");
      if (saveBtn) {
        saveBtn.addEventListener("click", () => {
          const updates = {};
          listEl.querySelectorAll(".perm-checkbox").forEach(chk => {
            updates[chk.dataset.key] = chk.checked;
          });

          saveBtn.disabled = true;
          saveBtn.textContent = "...";
          showStatus(statusElId, "Saving system permissions...", "info");

          chrome.runtime.sendMessage({
            type: "UPDATE_PROFILE_SYSTEM_PERMS",
            origin: window.lastOrigin,
            sid: window.lastSid,
            permissionSetId: details.permSetInfo.Id,
            permissions: updates
          }, (res) => {
            if (res && res.ok) {
              showStatus(statusElId, "✓ System permissions updated successfully!", "success");
              setTimeout(() => { refreshDetails(); }, 1200);
            } else {
              showStatus(statusElId, `❌ Failed: ${res?.error || "Failed to update permissions"}`, "error");
              saveBtn.disabled = false;
              saveBtn.textContent = "Save Permissions";
            }
          });
        });
      }
    }

    const sysKeys = [];
    const apiKeys = [];
    const reportKeys = [];

    Object.keys(details.systemPermissions || {}).forEach(key => {
      if (key.startsWith("Permissions")) {
        if (key === "PermissionsApiEnabled") {
          apiKeys.push(key);
        } else if (key.toLowerCase().includes("report") || key.toLowerCase().includes("dashboard")) {
          reportKeys.push(key);
        } else {
          sysKeys.push(key);
        }
      }
    });

    renderPermissionsList(sysList, sysKeys, "sysPermsStatus");
    renderPermissionsList(apiList, apiKeys, "apiPermsStatus");
    renderPermissionsList(reportList, reportKeys, "reportPermsStatus");
  }

  function populateUserLicenses() {
    const licenseSelect = document.getElementById("permSetLicense");
    if (!licenseSelect) return;

    licenseSelect.innerHTML = '<option value="">-- None --</option><option value="" disabled>Loading licenses...</option>';

    getActiveSalesforceTab((tabUrl) => {
      if (!tabUrl || !tabUrl.origin) return;
      const origin = normalizeOrigin(tabUrl.origin);
      const setupOrigin = deriveSetupOrigin(tabUrl.origin);

      function fetchLicenses(sid) {
        if (!sid) return;
        chrome.runtime.sendMessage({
          type: "EXECUTE_SOQL",
          origin,
          sid,
          soql: "SELECT Id, Name FROM UserLicense ORDER BY Name"
        }, (res) => {
          if (res && res.ok && res.records) {
            licenseSelect.innerHTML = '<option value="">-- None --</option>';
            res.records.forEach(rec => {
              const opt = document.createElement("option");
              opt.value = rec.Id;
              opt.textContent = rec.Name;
              licenseSelect.appendChild(opt);
            });
          } else {
            console.error("Failed to fetch licenses:", res?.error);
            licenseSelect.innerHTML = `
              <option value="">-- None --</option>
              <option value="Salesforce">Salesforce</option>
              <option value="Salesforce Platform">Salesforce Platform</option>
            `;
          }
        });
      }

      chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
        if (c1?.value) { fetchLicenses(c1.value); return; }
        chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => {
          fetchLicenses(c2?.value || null);
        });
      });
    });
  }

  // Permission Sets event listeners
  if (document.getElementById("refreshPermissionSetsBtn")) {
    document.getElementById("refreshPermissionSetsBtn").addEventListener("click", fetchPermissionSets);
  }

  if (document.getElementById("createPermissionSetBtn")) {
    document.getElementById("createPermissionSetBtn").addEventListener("click", () => {
      document.getElementById("permissionSetsMainView").style.display = "none";
      document.getElementById("createPermissionSetView").style.display = "flex";
      document.getElementById("permSetLabel").value = "";
      document.getElementById("permSetName").value = "";
      document.getElementById("permSetDescription").value = "";
      document.getElementById("permissionSetFormStatus").innerHTML = "";
      populateUserLicenses();
    });
  }

  if (document.getElementById("backToPermissionSets")) {
    document.getElementById("backToPermissionSets").addEventListener("click", () => {
      document.getElementById("createPermissionSetView").style.display = "none";
      document.getElementById("permissionSetsMainView").style.display = "flex";
    });
  }

  if (document.getElementById("backToPermissionSetsFromDetails")) {
    document.getElementById("backToPermissionSetsFromDetails").addEventListener("click", () => {
      document.getElementById("permissionSetDetailsView").style.display = "none";
      document.getElementById("permissionSetsMainView").style.display = "flex";
    });
  }

  // Auto-fill API name from Label
  if (document.getElementById("permSetLabel")) {
    document.getElementById("permSetLabel").addEventListener("input", function () {
      const label = this.value;
      const apiName = label.replace(/[^a-zA-Z0-9]/g, "_").replace(/_+/g, "_");
      document.getElementById("permSetName").value = apiName;
    });
  }

  if (document.getElementById("submitPermissionSet")) {
    document.getElementById("submitPermissionSet").addEventListener("click", () => {
      const label = document.getElementById("permSetLabel").value.trim();
      const name = document.getElementById("permSetName").value.trim();
      const description = document.getElementById("permSetDescription").value.trim();
      const license = document.getElementById("permSetLicense").value;
      const statusDiv = document.getElementById("permissionSetFormStatus");

      if (!label || !name) {
        statusDiv.innerHTML = '<span style="color:#d1242f;">Label and API Name are required</span>';
        return;
      }

      statusDiv.innerHTML = '<div class="spinner" style="width:16px;height:16px;"></div><span style="color:#0969da;margin-left:8px;">Creating permission set...</span>';

      getActiveSalesforceTab((tabUrl) => {
        const origin = normalizeOrigin(tabUrl.origin);
        const setupOrigin = deriveSetupOrigin(tabUrl.origin);

        function tryCreate(sid) {
          if (!sid) {
            statusDiv.innerHTML = '<span style="color:#d1242f;">Not logged in</span>';
            return;
          }

          chrome.runtime.sendMessage(
            {
              type: "CREATE_PERMISSION_SET",
              origin,
              sid,
              label,
              name,
              description,
              license
            },
            (response) => {
              if (!response || !response.ok) {
                statusDiv.innerHTML = `<span style="color:#d1242f;">Error: ${response?.error || "Unknown error"}</span>`;
                return;
              }
              statusDiv.innerHTML = '<span style="color:#059669;">✓ Permission set created successfully!</span>';
              setTimeout(() => {
                document.getElementById("createPermissionSetView").style.display = "none";
                document.getElementById("permissionSetsMainView").style.display = "flex";
                fetchPermissionSets();
              }, 1500);
            }
          );
        }

        chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
          if (c1?.value) { tryCreate(c1.value); return; }
          chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => {
            tryCreate(c2?.value || null);
          });
        });
      });
    });
  }

  if (document.getElementById("permissionSetsSearchInput")) {
    document.getElementById("permissionSetsSearchInput").addEventListener("input", function () {
      const query = this.value.toLowerCase().trim();
      const filtered = allPermissionSets.filter(ps =>
        (ps.Label || "").toLowerCase().includes(query) ||
        (ps.Name || "").toLowerCase().includes(query)
      );
      renderAllPermissionSets(filtered);
    });
  }

  document.getElementById("permissionSetsPanelClose")?.addEventListener("click", closeAllPanels);
  document.getElementById("permSetGroupsPanelClose")?.addEventListener("click", closeAllPanels);
  document.getElementById("customPermissionsPanelClose")?.addEventListener("click", closeAllPanels);
  document.getElementById("rolesPanelClose")?.addEventListener("click", closeAllPanels);
  document.getElementById("publicGroupsPanelClose")?.addEventListener("click", closeAllPanels);
  document.getElementById("queuesPanelClose")?.addEventListener("click", closeAllPanels);

  // Simplified implementations for other panels (same pattern)

  function fetchPermSetGroups() {
    const list = document.getElementById("permSetGroupsList");
    const status = document.getElementById("permSetGroupsStatus");
    const count = document.getElementById("permSetGroupsCount");

    if (!list || !status || !count) return;

    list.innerHTML = "";
    status.style.display = "flex";
    status.innerHTML = '<div class="spinner"></div><span>Fetching permission set groups...</span>';
    count.style.display = "none";

    getActiveSalesforceTab((tabUrl) => {
      if (!tabUrl || !tabUrl.origin) {
        status.innerHTML = '<span style="color:#d1242f;">Please open a Salesforce tab</span>';
        return;
      }

      const origin = normalizeOrigin(tabUrl.origin);
      const setupOrigin = deriveSetupOrigin(tabUrl.origin);

      function tryFetch(sid) {
        if (!sid) {
          status.innerHTML = '<span style="color:#d1242f;">Not logged in</span>';
          return;
        }

        chrome.runtime.sendMessage(
          { type: "FETCH_PERMISSION_SET_GROUPS", origin, sid },
          (response) => {
            if (!response || !response.ok) {
              status.innerHTML = `<span style="color:#d1242f;">${response?.error || "Error loading permission set groups"}</span>`;
              return;
            }
            allPermSetGroups = response.records || [];
            renderPermSetGroups(allPermSetGroups);
          }
        );
      }

      chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
        if (c1?.value) { tryFetch(c1.value); return; }
        chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => {
          tryFetch(c2?.value || null);
        });
      });
    });
  }

  function renderPermSetGroups(records) {
    const list = document.getElementById("permSetGroupsList");
    const status = document.getElementById("permSetGroupsStatus");
    const count = document.getElementById("permSetGroupsCount");

    status.style.display = "none";
    list.innerHTML = "";

    if (!records.length) {
      list.innerHTML = '<div class="sites-empty">No permission set groups found.</div>';
      return;
    }

    count.style.display = "block";
    count.textContent = `${records.length} permission set group${records.length !== 1 ? "s" : ""} found`;

    const colors = [
      ["#059669", "#047857"], ["#7c3aed", "#6d28d9"], ["#0969da", "#1d4ed8"],
      ["#dc2626", "#b91c1c"], ["#d97706", "#b45309"], ["#0891b2", "#0e7490"]
    ];

    records.forEach((psg, i) => {
      const card = document.createElement("div");
      card.className = "site-card";
      card.style.marginBottom = "6px";

      const displayName = psg.MasterLabel || psg.DeveloperName;
      const apiName = psg.DeveloperName || "";
      const initials = displayName.substring(0, 2).toUpperCase();
      const [c1, c2] = colors[i % colors.length];

      card.innerHTML = `
        <div class="site-icon" style="background:linear-gradient(135deg,${c1},${c2})">${initials}</div>
        <div class="site-info">
          <div class="site-name">${displayName}</div>
          <div class="site-url">${apiName} • ${psg.Status || "Standard"}</div>
        </div>
        <div class="site-actions">
          <button class="site-btn open-btn">View Details</button>
        </div>
      `;

      card.querySelector(".open-btn").addEventListener("click", (e) => {
        e.stopPropagation();
        openPermSetGroupDetailsView(psg);
      });

      list.appendChild(card);
    });
  }

  // Permission Set Group event listeners
  if (document.getElementById("refreshPermSetGroupsBtn")) {
    document.getElementById("refreshPermSetGroupsBtn").addEventListener("click", fetchPermSetGroups);
  }

  if (createPermSetGroupBtn) {
    createPermSetGroupBtn.addEventListener("click", () => {
      permSetGroupsMainView.style.display = "none";
      createPermSetGroupView.style.display = "flex";
      permSetGroupLabel.value = "";
      permSetGroupName.value = "";
      permSetGroupDescription.value = "";
      permSetGroupFormStatus.innerHTML = "";
    });
  }

  if (backToPermSetGroups) {
    backToPermSetGroups.addEventListener("click", () => {
      createPermSetGroupView.style.display = "none";
      permSetGroupsMainView.style.display = "flex";
    });
  }

  // Auto-fill API name from Label for PSG
  if (permSetGroupLabel) {
    permSetGroupLabel.addEventListener("input", function () {
      const label = this.value;
      const apiName = label.replace(/[^a-zA-Z0-9]/g, "_").replace(/_+/g, "_");
      permSetGroupName.value = apiName;
    });
  }

  if (submitPermissionSetGroup) {
    submitPermissionSetGroup.addEventListener("click", () => {
      const label = permSetGroupLabel.value.trim();
      const name = permSetGroupName.value.trim();
      const description = permSetGroupDescription.value.trim();
      const statusDiv = permSetGroupFormStatus;

      if (!label || !name) {
        statusDiv.innerHTML = '<span style="color:#d1242f;">Label and API Name are required</span>';
        return;
      }

      statusDiv.innerHTML = '<div class="spinner" style="width:16px;height:16px;"></div><span style="color:#0969da;margin-left:8px;">Creating permission set group...</span>';

      getActiveSalesforceTab((tabUrl) => {
        const origin = normalizeOrigin(tabUrl.origin);
        const setupOrigin = deriveSetupOrigin(tabUrl.origin);

        function tryCreate(sid) {
          if (!sid) {
            statusDiv.innerHTML = '<span style="color:#d1242f;">Not logged in</span>';
            return;
          }

          chrome.runtime.sendMessage(
            {
              type: "CREATE_PERMISSION_SET_GROUP",
              origin,
              sid,
              label,
              name,
              description
            },
            (response) => {
              if (!response || !response.ok) {
                statusDiv.innerHTML = `<span style="color:#d1242f;">Error: ${response?.error || "Unknown error"}</span>`;
                return;
              }
              statusDiv.innerHTML = '<span style="color:#059669;">✓ Permission set group created successfully!</span>';
              setTimeout(() => {
                createPermSetGroupView.style.display = "none";
                permSetGroupsMainView.style.display = "flex";
                fetchPermSetGroups();
              }, 1500);
            }
          );
        }

        chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
          if (c1?.value) { tryCreate(c1.value); return; }
          chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => {
            tryCreate(c2?.value || null);
          });
        });
      });
    });
  }

  if (permSetGroupsSearchInput) {
    permSetGroupsSearchInput.addEventListener("input", function () {
      const query = this.value.toLowerCase().trim();
      const filtered = allPermSetGroups.filter(psg =>
        (psg.MasterLabel || "").toLowerCase().includes(query) ||
        (psg.DeveloperName || "").toLowerCase().includes(query)
      );
      renderPermSetGroups(filtered);
    });
  }

  function fetchCustomPermissions() {
    const list = document.getElementById("customPermissionsList");
    const status = document.getElementById("customPermissionsStatus");
    const count = document.getElementById("customPermissionsCount");

    if (!list || !status || !count) return;

    list.innerHTML = "";
    status.style.display = "flex";
    status.innerHTML = '<div class="spinner"></div><span>Fetching custom permissions...</span>';
    count.style.display = "none";

    getActiveSalesforceTab((tabUrl) => {
      if (!tabUrl || !tabUrl.origin) {
        status.innerHTML = '<span style="color:#d1242f;">Please open a Salesforce tab</span>';
        return;
      }

      const origin = normalizeOrigin(tabUrl.origin);
      const setupOrigin = deriveSetupOrigin(tabUrl.origin);

      function tryFetch(sid) {
        if (!sid) {
          status.innerHTML = '<span style="color:#d1242f;">Not logged in</span>';
          return;
        }

        chrome.runtime.sendMessage(
          { type: "FETCH_CUSTOM_PERMISSIONS", origin, sid },
          (response) => {
            if (!response || !response.ok) {
              status.innerHTML = `<span style="color:#d1242f;">${response?.error || "Error loading custom permissions"}</span>`;
              return;
            }
            allCustomPermissions = response.records || [];
            renderCustomPermissions(allCustomPermissions);
          }
        );
      }

      chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
        if (c1?.value) { tryFetch(c1.value); return; }
        chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => {
          tryFetch(c2?.value || null);
        });
      });
    });
  }

  function renderCustomPermissions(records) {
    const list = document.getElementById("customPermissionsList");
    const status = document.getElementById("customPermissionsStatus");
    const count = document.getElementById("customPermissionsCount");

    status.style.display = "none";
    list.innerHTML = "";

    if (!records.length) {
      list.innerHTML = '<div class="sites-empty">No custom permissions found.</div>';
      return;
    }

    count.style.display = "block";
    count.textContent = `${records.length} custom permission${records.length !== 1 ? "s" : ""} found`;

    const colors = [
      ["#7c3aed", "#6d28d9"], ["#0969da", "#1d4ed8"], ["#059669", "#047857"],
      ["#dc2626", "#b91c1c"], ["#d97706", "#b45309"], ["#0891b2", "#0e7490"]
    ];

    records.forEach((cp, i) => {
      const card = document.createElement("div");
      card.className = "site-card";
      card.style.marginBottom = "6px";

      const displayName = cp.MasterLabel || cp.DeveloperName;
      const apiName = cp.DeveloperName || "";
      const initials = displayName.substring(0, 2).toUpperCase();
      const [c1, c2] = colors[i % colors.length];

      card.innerHTML = `
        <div class="site-icon" style="background:linear-gradient(135deg,${c1},${c2})">${initials}</div>
        <div class="site-info">
          <div class="site-name">${displayName}</div>
          <div class="site-url">${apiName}</div>
        </div>
        <div class="site-actions">
          <button class="site-btn open-btn">View Details</button>
        </div>
      `;

      card.querySelector(".open-btn").addEventListener("click", (e) => {
        e.stopPropagation();
        openCustomPermissionDetailsView(cp);
      });

      list.appendChild(card);
    });
  }

  // Custom Permissions event listeners
  if (document.getElementById("refreshCustomPermissionsBtn")) {
    document.getElementById("refreshCustomPermissionsBtn").addEventListener("click", fetchCustomPermissions);
  }

  if (document.getElementById("customPermissionsSearchInput")) {
    document.getElementById("customPermissionsSearchInput").addEventListener("input", function () {
      const query = this.value.toLowerCase().trim();
      const filtered = allCustomPermissions.filter(cp =>
        (cp.MasterLabel || "").toLowerCase().includes(query) ||
        (cp.DeveloperName || "").toLowerCase().includes(query)
      );
      renderCustomPermissions(filtered);
    });
  }

  function fetchRoles() {
    const list = document.getElementById("rolesList");
    const status = document.getElementById("rolesStatus");
    status.innerHTML = '<span style="color:#8c959f;">Feature coming soon - use Salesforce Setup for now</span>';
  }

  function fetchPublicGroups() {
    const list = document.getElementById("publicGroupsList");
    const status = document.getElementById("publicGroupsStatus");
    status.innerHTML = '<span style="color:#8c959f;">Feature coming soon - use Salesforce Setup for now</span>';
  }

  function fetchQueues() {
    const list = document.getElementById("queuesList");
    const status = document.getElementById("queuesStatus");
    status.innerHTML = '<span style="color:#8c959f;">Feature coming soon - use Salesforce Setup for now</span>';
  }

  /* ----------------------------
     FETCH APEX TEST CLASSES
  ---------------------------- */
  let allTestClasses = [];

  function fetchApexTestClasses() {
    apexTestList.innerHTML = "";
    apexTestStatus.style.display = "flex";
    apexTestStatus.innerHTML = '<div class="spinner"></div><span>Fetching test classes...</span>';
    apexTestCount.style.display = "none";

    getActiveSalesforceTab((tabUrl) => {
      const origin = normalizeOrigin(tabUrl.origin);
      const rawOrigin = tabUrl.origin;
      const setupOrigin = deriveSetupOrigin(rawOrigin);

      function tryFetchWithSid(sid) {
        if (!sid) {
          showApexTestError("Not logged in. Open a Salesforce tab first.");
          return;
        }
        chrome.runtime.sendMessage(
          { type: "FETCH_TEST_CLASSES", origin, sid },
          (response) => {
            if (!response || !response.ok) {
              showApexTestError("Could not load test classes: " + (response?.error || "Unknown error"));
              return;
            }
            allTestClasses = response.records;
            renderApexTestClasses(allTestClasses, origin);
          }
        );
      }

      getSalesforceSid(tabUrl, tryFetchWithSid);
    });
  }

  function renderApexTestClasses(records, origin) {
    apexTestStatus.style.display = "none";
    apexTestList.innerHTML = ""; // Clear existing list

    if (!records.length) {
      apexTestList.innerHTML = '<div class="sites-empty">No test classes found.</div>';
      apexTestCount.style.display = "none";
      return;
    }

    apexTestCount.style.display = "block";
    apexTestCount.textContent = `${records.length} test class${records.length !== 1 ? "es" : ""} found`;

    const colors = [
      ["#0969da", "#1d4ed8"], ["#7c3aed", "#6d28d9"], ["#059669", "#047857"],
      ["#dc2626", "#b91c1c"], ["#d97706", "#b45309"], ["#0891b2", "#0e7490"]
    ];

    records.forEach((testClass, i) => {
      const card = document.createElement("div");
      card.className = "site-card";
      card.style.marginBottom = "6px";

      const displayName = testClass.Name;
      const initials = displayName.substring(0, 2).toUpperCase();
      const [c1, c2] = colors[i % colors.length];

      card.innerHTML = `
        <div class="site-icon" style="background:linear-gradient(135deg,${c1},${c2})">${initials}</div>
        <div class="site-info">
          <div class="site-name">${displayName}</div>
          <div class="site-url">Test Class</div>
        </div>
        <div class="site-actions">
          <button class="site-btn builder-btn run-test-btn" data-class-id="${testClass.Id}" data-class-name="${testClass.Name}">Run Test</button>
        </div>
      `;

      // Run Test button click
      card.querySelector(".run-test-btn").addEventListener("click", (e) => {
        e.stopPropagation();
        runApexTest(testClass.Id, testClass.Name, origin);
      });

      apexTestList.appendChild(card);
    });
  }

  function runApexTest(classId, className, origin) {
    // Show results view with loading
    apexTestMainView.style.display = "none";
    testResultsView.style.display = "flex";
    testResultsTitle.textContent = `Running: ${className}`;
    testResultsContent.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:center;padding:40px;flex-direction:column;gap:12px;">
        <div class="spinner"></div>
        <span style="color:#8c959f;font-size:12px;">Running test class...</span>
      </div>
    `;

    getActiveSalesforceTab((tabUrl) => {
      const rawOrigin = tabUrl.origin;
      const setupOrigin = deriveSetupOrigin(rawOrigin);

      function tryRunWithSid(sid) {
        if (!sid) {
          testResultsTitle.textContent = `Failed: ${className}`;
          testResultsContent.innerHTML = `
            <div style="background:#fef2f2;border:1px solid #fecaca;border-radius:8px;padding:20px;text-align:center;">
              <div style="font-size:28px;margin-bottom:10px;">🔒</div>
              <div style="font-size:13px;font-weight:600;color:#dc2626;margin-bottom:8px;">Not Logged In</div>
              <div style="font-size:11px;color:#57606a;">Please make sure you are logged into a Salesforce org in the active tab.</div>
            </div>
          `;
          return;
        }
        chrome.runtime.sendMessage(
          { type: "RUN_APEX_TEST", origin, sid, classId },
          (response) => {
            if (!response || !response.ok) {
              const errMsg = response?.error || "Unknown error occurred";
              testResultsTitle.textContent = `Failed: ${className}`;
              testResultsContent.innerHTML = `
                <div style="background:#fef2f2;border:1px solid #fecaca;border-radius:8px;padding:20px;text-align:center;">
                  <div style="font-size:28px;margin-bottom:10px;">✗</div>
                  <div style="font-size:13px;font-weight:600;color:#dc2626;margin-bottom:8px;">Test Execution Failed</div>
                  <div style="font-size:11px;color:#9b1c1c;background:#fff;padding:10px;border-radius:6px;border:1px solid #fecaca;font-family:'Courier New',monospace;white-space:pre-wrap;word-break:break-all;text-align:left;max-height:200px;overflow-y:auto;">${errMsg}</div>
                  <button id="retryTestBtn" class="btn-login" style="margin-top:14px;padding:8px 20px;font-size:12px;">Retry</button>
                </div>
              `;
              document.getElementById("retryTestBtn")?.addEventListener("click", () => {
                runApexTest(classId, className, origin);
              });
              return;
            }

            // Render the beautiful UI
            displayTestResults(response.results, className);
          }
        );
      }

      chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
        if (c1?.value) { tryRunWithSid(c1.value); return; }
        chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => {
          tryRunWithSid(c2?.value || null);
        });
      });
    });
  }

  function displayTestResults(results, className) {
    testResultsTitle.textContent = `Results: ${className}`;

    const summary = results.summary || {};
    const testResults = results.tests || [];
    const coverage = results.coverage || [];

    // Calculate total test time
    const totalTime = testResults.reduce((sum, t) => sum + (t.RunTime || 0), 0);
    const totalTimeSec = (totalTime / 1000).toFixed(2);

    // Job status color
    const jobStatusColor = summary.jobStatus === "Completed" ? "#16a34a" :
      summary.jobStatus === "Failed" ? "#dc2626" : "#d97706";

    let html = `
      <!-- Summary Card -->
      <div style="background:#fff;border:1px solid #d0d7de;border-radius:8px;padding:16px;margin-bottom:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;">
          <div style="font-size:11px;font-weight:600;color:#8c959f;letter-spacing:0.05em;text-transform:uppercase;">TEST SUMMARY</div>
          <div style="display:flex;align-items:center;gap:6px;">
            <span style="width:8px;height:8px;border-radius:50%;background:${jobStatusColor};display:inline-block;"></span>
            <span style="font-size:10px;color:${jobStatusColor};font-weight:600;">${summary.jobStatus || "Unknown"}</span>
          </div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:12px;">
          <div style="text-align:center;padding:10px 6px;background:#f0fdf4;border-radius:6px;border:1px solid #bbf7d0;">
            <div style="font-size:22px;font-weight:700;color:#16a34a;">${summary.passing || 0}</div>
            <div style="font-size:9px;color:#16a34a;margin-top:3px;font-weight:600;">PASS</div>
          </div>
          <div style="text-align:center;padding:10px 6px;background:${summary.failing > 0 ? '#fef2f2' : '#f6f8fa'};border-radius:6px;border:1px solid ${summary.failing > 0 ? '#fecaca' : '#d0d7de'};">
            <div style="font-size:22px;font-weight:700;color:${summary.failing > 0 ? '#dc2626' : '#8c959f'};">${summary.failing || 0}</div>
            <div style="font-size:9px;color:${summary.failing > 0 ? '#dc2626' : '#8c959f'};margin-top:3px;font-weight:600;">FAIL</div>
          </div>
          <div style="text-align:center;padding:10px 6px;background:#f6f8fa;border-radius:6px;border:1px solid #d0d7de;">
            <div style="font-size:22px;font-weight:700;color:#8c959f;">${summary.skipped || 0}</div>
            <div style="font-size:9px;color:#8c959f;margin-top:3px;font-weight:600;">SKIP</div>
          </div>
          <div style="text-align:center;padding:10px 6px;background:${summary.compileFail > 0 ? '#fef9c3' : '#f6f8fa'};border-radius:6px;border:1px solid ${summary.compileFail > 0 ? '#fde68a' : '#d0d7de'};">
            <div style="font-size:22px;font-weight:700;color:${summary.compileFail > 0 ? '#d97706' : '#8c959f'};">${summary.compileFail || 0}</div>
            <div style="font-size:9px;color:${summary.compileFail > 0 ? '#d97706' : '#8c959f'};margin-top:3px;font-weight:600;">COMPILE</div>
          </div>
        </div>
        <div style="display:flex;gap:8px;">
          <div style="flex:1;padding:10px;background:#f0f6ff;border-radius:6px;text-align:center;">
            <div style="font-size:10px;color:#57606a;margin-bottom:3px;">COVERAGE</div>
            <div style="font-size:18px;font-weight:700;color:${summary.totalCoverage >= 75 ? '#16a34a' : summary.totalCoverage >= 50 ? '#d97706' : '#dc2626'};">${summary.totalCoverage || 0}%</div>
          </div>
          <div style="flex:1;padding:10px;background:#f6f8fa;border-radius:6px;text-align:center;">
            <div style="font-size:10px;color:#57606a;margin-bottom:3px;">TOTAL TIME</div>
            <div style="font-size:18px;font-weight:700;color:#0969da;">${totalTimeSec}s</div>
          </div>
          <div style="flex:1;padding:10px;background:#f6f8fa;border-radius:6px;text-align:center;">
            <div style="font-size:10px;color:#57606a;margin-bottom:3px;">METHODS</div>
            <div style="font-size:18px;font-weight:700;color:#24292f;">${summary.total || 0}</div>
          </div>
        </div>
        ${summary.extendedStatus ? `
          <div style="margin-top:10px;padding:8px 10px;background:#fef2f2;border-radius:5px;font-size:11px;color:#dc2626;font-family:monospace;word-break:break-all;">${summary.extendedStatus}</div>
        ` : ""}
      </div>
    `;

    // Test Methods Section
    if (testResults.length > 0) {
      html += `
        <div style="font-size:11px;font-weight:600;color:#57606a;margin-bottom:10px;letter-spacing:0.05em;text-transform:uppercase;">TEST METHODS (${testResults.length})</div>
      `;

      testResults.forEach(test => {
        const isPassed = test.Outcome === "Pass";
        const isFailed = test.Outcome === "Fail";
        const isCompileFail = test.Outcome === "CompileFail";
        const isSkipped = test.Outcome === "Skip";

        let statusIcon, statusColor, bgColor, borderColor, statusLabel;

        if (isPassed) {
          statusIcon = "✓"; statusColor = "#16a34a"; bgColor = "#f0fdf4"; borderColor = "#bbf7d0"; statusLabel = "PASS";
        } else if (isFailed) {
          statusIcon = "✗"; statusColor = "#dc2626"; bgColor = "#fef2f2"; borderColor = "#fecaca"; statusLabel = "FAIL";
        } else if (isCompileFail) {
          statusIcon = "⚠"; statusColor = "#d97706"; bgColor = "#fef9c3"; borderColor = "#fde68a"; statusLabel = "COMPILE FAIL";
        } else if (isSkipped) {
          statusIcon = "○"; statusColor = "#8c959f"; bgColor = "#f6f8fa"; borderColor = "#d0d7de"; statusLabel = "SKIP";
        } else {
          statusIcon = "?"; statusColor = "#8c959f"; bgColor = "#f6f8fa"; borderColor = "#d0d7de"; statusLabel = test.Outcome || "UNKNOWN";
        }

        html += `
          <div style="
            padding: 12px;
            border: 1px solid ${borderColor};
            border-radius: 8px;
            background: ${bgColor};
            margin-bottom: 8px;
          ">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;">
              <span style="font-size:14px;color:${statusColor};font-weight:700;">${statusIcon}</span>
              <span style="font-size:12px;font-weight:600;color:#24292f;flex:1;word-break:break-all;">${test.ClassName ? test.ClassName + '.' : ''}${test.MethodName}</span>
              <span style="font-size:9px;padding:2px 6px;background:${statusColor}15;color:${statusColor};border-radius:3px;font-weight:600;white-space:nowrap;">${statusLabel}</span>
            </div>
            <div style="font-size:10px;color:#8c959f;margin-left:22px;">${test.RunTime || 0}ms</div>
            ${(isFailed || isCompileFail) && test.Message ? `
              <div style="font-size:11px;color:#dc2626;background:#fff;padding:8px;border-radius:4px;margin-top:8px;font-family:'Courier New',monospace;white-space:pre-wrap;word-break:break-all;max-height:150px;overflow-y:auto;border:1px solid #fecaca;">${escapeHtml(test.Message)}</div>
            ` : ""}
            ${(isFailed || isCompileFail) && test.StackTrace ? `
              <div style="font-size:10px;color:#8c959f;background:#fff;padding:8px;border-radius:4px;margin-top:6px;font-family:'Courier New',monospace;white-space:pre-wrap;word-break:break-all;max-height:120px;overflow-y:auto;border:1px solid #e5e7eb;">${escapeHtml(test.StackTrace)}</div>
            ` : ""}
          </div>
        `;
      });
    }

    // Code Coverage Section
    if (coverage.length > 0) {
      html += `
        <div style="font-size:11px;font-weight:600;color:#57606a;margin:16px 0 10px;letter-spacing:0.05em;text-transform:uppercase;">CODE COVERAGE (${coverage.length} classes)</div>
      `;

      coverage.forEach(cov => {
        const total = cov.NumLocationsCovered + cov.NumLocationsNotCovered;
        const covPercent = total === 0 ? 0 :
          Math.round((cov.NumLocationsCovered / total) * 100);

        const covColor = covPercent >= 75 ? "#16a34a" : covPercent >= 50 ? "#d97706" : "#dc2626";

        html += `
          <div style="
            padding: 10px 12px;
            border: 1px solid #d0d7de;
            border-radius: 6px;
            background: #fff;
            margin-bottom: 6px;
          ">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
              <span style="font-size:11px;font-weight:600;color:#24292f;word-break:break-all;">${cov.ApexClassName || cov.ApexClassOrTriggerId}</span>
              <span style="font-size:11px;font-weight:700;color:${covColor};white-space:nowrap;margin-left:8px;">${covPercent}%</span>
            </div>
            <div style="height:6px;background:#e5e7eb;border-radius:3px;overflow:hidden;">
              <div style="height:100%;background:${covColor};width:${covPercent}%;transition:width 0.3s;"></div>
            </div>
            <div style="font-size:9px;color:#8c959f;margin-top:4px;">
              ${cov.NumLocationsCovered} / ${total} lines covered
            </div>
          </div>
        `;
      });
    } else {
      html += `
        <div style="font-size:11px;font-weight:600;color:#57606a;margin:16px 0 10px;letter-spacing:0.05em;text-transform:uppercase;">CODE COVERAGE</div>
        <div style="padding:20px;text-align:center;color:#8c959f;font-size:12px;background:#f6f8fa;border-radius:6px;">
          No coverage data available. Coverage data is generated after test execution.
        </div>
      `;
    }

    testResultsContent.innerHTML = html;
  }

  // Utility to escape HTML to prevent XSS in error messages
  function escapeHtml(text) {
    if (!text) return "";
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  function showApexTestError(msg) {
    apexTestStatus.style.display = "flex";
    apexTestStatus.innerHTML = `<span style="color:#d1242f;text-align:center;">${msg}</span>`;
  }

  // Back to test list button
  if (backToTestList) {
    backToTestList.addEventListener("click", () => {
      testResultsView.style.display = "none";
      apexTestMainView.style.display = "block";
    });
  }

  // Search test classes
  if (testClassSearchInput) {
    testClassSearchInput.addEventListener("input", function () {
      const query = this.value.toLowerCase().trim();

      getActiveSalesforceTab((tabUrl) => {
        const origin = normalizeOrigin(tabUrl.origin);

        if (!query) {
          renderApexTestClasses(allTestClasses, origin);
          return;
        }

        const filtered = allTestClasses.filter(tc => tc.Name.toLowerCase().includes(query));
        renderApexTestClasses(filtered, origin);
      });
    });
  }

  bind("createSite", "/lightning/setup/SetupNetworks/home");
  bind("siteBuilder", "/lightning/setup/SetupNetworks/home");
  bind("siteSettings", "/lightning/setup/SetupNetworks/home");
  bind("siteAdministration", "/lightning/setup/SetupNetworks/home");
  bind("siteMembers", "/lightning/setup/SetupNetworks/home");
  bind("siteModeration", "/lightning/setup/NetworksModerationRules/home");
  bind("siteModerationCriteria", "/lightning/setup/NetworksModerationKeyword/home");
  bind("siteTopics", "/lightning/setup/NavigationalTopics/home");
  bind("siteReputations", "/lightning/setup/NetworksReputation/home");
  bind("siteEmailTemplates", "/lightning/setup/CommunicationTemplatesEmail/home");
  bind("siteLogin", "/lightning/setup/NetworksLoginSettings/home");
  bind("siteDomains", "/lightning/setup/Domain/home");
  bind("digitalExperiences", "/lightning/setup/SetupNetworks/home");
  bind("networkSettings", "/lightning/setup/NetworkSettings/home");

  /* All Objects logic */
  let allObjectsData = [];
  let currentObjectForField = null;

  // Cache for all object names (for autocomplete)
  let allObjectNamesCache = [];
  let objectNamesCacheLoaded = false;

  // Fetch all object names for autocomplete (lighter than full object data)
  function fetchAllObjectNamesForAutocomplete(callback) {
    console.log("🔍 fetchAllObjectNamesForAutocomplete called");

    if (objectNamesCacheLoaded && allObjectNamesCache.length > 0) {
      console.log("Using cached objects:", allObjectNamesCache.length);
      callback(allObjectNamesCache);
      return;
    }

    console.log("📡 Fetching objects from API...");

    getActiveSalesforceTab((tabUrl) => {
      const origin = normalizeOrigin(tabUrl.origin);
      const setupOrigin = deriveSetupOrigin(tabUrl.origin);

      console.log("🌐 Origin:", origin);

      function tryFetch(sid) {
        if (!sid) {
          console.error("No Session ID found!");
          void ("⚠️ No Session ID found!\n\nPlease make sure you're logged into Salesforce.");
          callback([]);
          return;
        }

        console.log("🔑 Session ID found, calling FETCH_ALL_SOBJECTS...");

        chrome.runtime.sendMessage({ type: "FETCH_ALL_SOBJECTS", origin, sid }, (res) => {
          console.log("📦 FETCH_ALL_SOBJECTS Response:", res);

          if (res && res.ok) {
            allObjectNamesCache = res.records; // Store full {name, label} objects
            objectNamesCacheLoaded = true;
            console.log("Successfully loaded objects:", allObjectNamesCache.length);
            callback(allObjectNamesCache);
          } else {
            console.warn("️ API call failed, trying fallback...");
            console.error("Error:", res?.error);

            // Fallback: use already loaded objects data
            if (allObjectsData.length > 0) {
              allObjectNamesCache = allObjectsData.map(obj => ({ name: obj.name, label: obj.label }));
              objectNamesCacheLoaded = true;
              console.log("Using fallback objects:", allObjectNamesCache.length);
              callback(allObjectNamesCache);
            } else {
              console.error("No objects available (API failed and no fallback)");
              void ("❌ Failed to load objects!\n\nError: " + (res?.error || "Unknown error"));
              callback([]);
            }
          }
        });
      }

      chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
        if (c1?.value) {
          console.log("🍪 Found SID in main domain");
          return tryFetch(c1.value);
        }
        console.log("🔄 Trying setup domain...");
        chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => {
          if (c2?.value) {
            console.log("🍪 Found SID in setup domain");
          }
          tryFetch(c2?.value || null);
        });
      });
    });
  }

  document.getElementById("allObjects")?.addEventListener("click", () => {
    if (activePanel === 'objects') { closeAllPanels(); return; }
    openObjectsPanel();
    fetchObjects();
  });

  function fetchObjects() {
    objectsList.innerHTML = "";
    objectsStatus.style.display = "flex";
    objectsStatus.innerHTML = '<div class="spinner"></div><span>Fetching objects...</span>';

    getActiveSalesforceTab((tabUrl) => {
      const origin = normalizeOrigin(tabUrl.origin);
      const rawOrigin = tabUrl.origin;
      const setupOrigin = deriveSetupOrigin(rawOrigin);

      function tryFetch(sid) {
        if (!sid) { showObjectsError("Not logged in."); return; }
        chrome.runtime.sendMessage({ type: "FETCH_OBJECTS", origin, sid }, (res) => {
          if (!res || !res.ok) { showObjectsError("Failed: " + (res?.error || "Unknown")); return; }
          // filter to only display objects that can be customized
          allObjectsData = res.records.filter(r => r.customizable || r.custom || r.createable || r.updateable);
          renderObjects(allObjectsData);
        });
      }

      chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
        if (c1?.value) return tryFetch(c1.value);
        chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => tryFetch(c2?.value || null));
      });
    });
  }
  function fetchUsers() {

    usersList.innerHTML = "";

    usersStatus.style.display = "flex";
    usersStatus.innerHTML =
      '<div class="spinner"></div><span>Fetching users...</span>';

    getActiveSalesforceTab((tabUrl) => {

      const origin = normalizeOrigin(tabUrl.origin);
      const setupOrigin = deriveSetupOrigin(tabUrl.origin);

      function tryFetch(sid) {

        chrome.runtime.sendMessage(
          { type: "FETCH_USERS", origin, sid },
          (res) => {

            if (!res || !res.ok) {

              usersStatus.innerHTML =
                `<span style="color:#d1242f;">Failed: ${res?.error || "Unknown"}</span>`;

              return;
            }

            allUsersData = res.records;

            renderUsers(allUsersData);

          });

      }

      chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {

        if (c1?.value) return tryFetch(c1.value);

        chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => {

          tryFetch(c2?.value || null);

        });

      });

    });

  }

  function fetchProfiles() {

    profilesList.innerHTML = "";

    profilesStatus.style.display = "flex";
    profilesStatus.innerHTML =
      '<div class="spinner"></div><span>Fetching profiles...</span>';

    getActiveSalesforceTab((tabUrl) => {

      const origin = normalizeOrigin(tabUrl.origin);
      const setupOrigin = deriveSetupOrigin(tabUrl.origin);

      function tryFetch(sid) {

        chrome.runtime.sendMessage(
          { type: "FETCH_ALL_PROFILES", origin, sid },
          (res) => {

            if (!res || !res.ok) {

              profilesStatus.innerHTML =
                `<span style="color:#d1242f;">Failed: ${res?.error || "Unknown"}</span>`;

              return;
            }

            allProfilesData = res.records;

            renderProfiles(allProfilesData);

          });

      }

      chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {

        if (c1?.value) return tryFetch(c1.value);

        chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => {

          tryFetch(c2?.value || null);

        });

      });

    });

  }

  function renderProfiles(records) {

    profilesStatus.style.display = "none";

    profilesList.innerHTML = "";

    records.forEach(profile => {

      const el = document.createElement("div");

      el.className = "site-card";

      const initials = profile.Name.substring(0, 2).toUpperCase();

      const licenseName = profile.UserLicense?.Name || "N/A";

      el.innerHTML = `

      <div class="site-icon" style="background:linear-gradient(135deg,#7c3aed,#6d28d9)">${initials}</div>

      <div class="site-info">
        <div class="site-name">${profile.Name}</div>
        <div class="site-url">${licenseName}</div>
      </div>

      <div class="site-actions">

        <div class="dropdown">

          <button class="site-btn builder-btn dropbtn" style="padding:6px 12px;">Actions <i class="fa fa-angle-down"></i></button>

          <div class="dropdown-content">
            <button class="profile-lightning-pages">Object Permission</button>
            <button class="profile-apex-perms">Apex Permissions</button>
           <!-- <button class="profile-fls-perms">Field Permissions (FLS)</button> -->
            <button class="profile-tab-perms">Tab Permissions</button>
            <button class="profile-rt-perms">Record Type Access</button>
            <button class="profile-app-perms">App Permissions</button>
            <button class="profile-sys-perms">System Permissions</button>

          </div>

        </div>

      </div>
    `;

      // Dropdown toggle
      const dropbtn = el.querySelector(".dropbtn");
      const dropdownContent = el.querySelector(".dropdown-content");

      dropbtn.addEventListener("click", (e) => {
        e.stopPropagation();
        document.querySelectorAll(".dropdown-content").forEach(dc => {
          if (dc !== dropdownContent) dc.classList.remove("visible");
        });
        dropdownContent.classList.toggle("visible");
      });

      // Apex Permissions
      const apexBtn = el.querySelector(".profile-apex-perms");
      apexBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        dropdownContent.classList.remove("visible");
        openProfileApexPermissions(profile);
      });

      // Tab Permissions
      const tabBtn = el.querySelector(".profile-tab-perms");
      tabBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        dropdownContent.classList.remove("visible");
        openProfileTabPermissions(profile);
      });

      // FLS Permissions
      // const flsBtn = el.querySelector(".profile-fls-perms");
      // flsBtn.addEventListener("click", (e) => {
      //   e.stopPropagation();
      //   dropdownContent.classList.remove("visible");
      //   openProfileFLSObjectsView(profile);
      // });

      // Lightning Record Page
      const lpBtn = el.querySelector(".profile-lightning-pages");
      lpBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        dropdownContent.classList.remove("visible");
        openProfileLightningPages(profile);
      });

      // App Permissions
      const appBtn = el.querySelector(".profile-app-perms");
      appBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        dropdownContent.classList.remove("visible");
        openProfileAppPerms(profile);
      });

      // Record Type Access
      const rtBtn = el.querySelector(".profile-rt-perms");
      rtBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        dropdownContent.classList.remove("visible");
        openProfileRTAccess(profile);
      });

      // System Permissions
      const sysBtn = el.querySelector(".profile-sys-perms");
      sysBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        dropdownContent.classList.remove("visible");
        openProfileSysPerms(profile);
      });

      // Card click - Disabled as per user request
      el.style.cursor = "default";

      profilesList.appendChild(el);

    });

  }

  if (profileSearchInput) {

    profileSearchInput.addEventListener("input", e => {

      const q = e.target.value.toLowerCase();

      const filtered = allProfilesData.filter(p =>
        p.Name.toLowerCase().includes(q)
      );

      renderProfiles(filtered);

    });

  }

  function showObjectsError(msg) {
    objectsStatus.style.display = "flex";
    objectsStatus.innerHTML = `<span style="color:#d1242f;text-align:center;">${msg}</span>`;
  }

  function renderObjects(records) {
    objectsStatus.style.display = "none";
    objectsList.innerHTML = "";
    records.slice(0, 100).forEach(obj => { // list top 100
      const el = document.createElement("div");
      el.className = "site-card";
      el.innerHTML = `
        <div class="site-icon" style="background:#0969da">${obj.label.substring(0, 2).toUpperCase()}</div>
        <div class="site-info">
          <div class="site-name">${obj.label}</div>
          <div class="site-url" style="color:#64748b;">${obj.name}</div>
        </div>
        <div class="site-actions">
           <span style="color:#8c959f; font-size:16px;">></span>
        </div>
      `;
      // Open object manager on click
      // Open all fields view directly on card click
      el.addEventListener("click", () => {
        openAllFieldsView(obj);
      });

      objectsList.appendChild(el);
    });
  }

  if (objectSearchInput) {
    objectSearchInput.addEventListener("input", (e) => {
      const q = e.target.value.toLowerCase();
      if (!q) { renderObjects(allObjectsData); return; }
      const filtered = allObjectsData.filter(o => o.label.toLowerCase().includes(q) || o.name.toLowerCase().includes(q));
      renderObjects(filtered);
    });
  }

  let currentObjectFields = [];
  function openAllFieldsView(obj) {
    currentObjectForField = obj;
    objectsMainView.style.display = "none";
    createFieldView.style.display = "none";
    allFieldsView.style.display = "flex";
    allFieldsTitle.textContent = obj.label + " Fields";
    fieldsList.innerHTML = "";
    fieldsStatus.style.display = "flex";
    fieldsStatus.innerHTML = '<div class="spinner"></div><span>Fetching fields...</span>';
    fieldsCount.style.display = "none";
    if (fieldSearchInput) fieldSearchInput.value = "";

    getActiveSalesforceTab((tabUrl) => {
      const origin = normalizeOrigin(tabUrl.origin);
      const setupOrigin = deriveSetupOrigin(tabUrl.origin);

      function tryFetch(sid) {
        chrome.runtime.sendMessage({ type: "FETCH_OBJECT_FIELDS", origin, sid, objName: obj.name }, (res) => {
          if (!res || !res.ok) {
            fieldsStatus.innerHTML = `<span style="color:#d1242f;">Failed: ${res?.error || "Unknown"}</span>`;
            return;
          }
          currentObjectFields = res.records;
          renderFields(currentObjectFields);
        });
      }

      chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
        if (c1?.value) return tryFetch(c1.value);
        chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => tryFetch(c2?.value || null));
      });
    });
  }

  function renderFields(records) {
    fieldsStatus.style.display = "none";
    fieldsList.innerHTML = "";
    fieldsCount.style.display = "block";
    fieldsCount.textContent = `${records.length} field${records.length !== 1 ? "s" : ""} found`;

    records.forEach(f => {
      try {
        const el = document.createElement("div");
        el.className = "site-card";

        // Support both PascalCase (Tooling API) and camelCase (Describe API/Previous)
        const label = f.Label || f.label || "Unnamed";
        const apiName = f.QualifiedApiName || f.name || "Unknown";
        const dataType = f.DataType || f.type || "Unknown";
        const isCustom = (apiName.endsWith("__c") || f.custom);
        const isCustomBadge = isCustom ? `<span style="font-size:9px;background:#f1f5f9;color:#64748b;padding:1px 5px;border-radius:3px;margin-left:5px;">Custom</span>` : '';

        el.innerHTML = `
          <div class="site-icon" style="background:#7c3aed">${label.substring(0, 2).toUpperCase()}</div>
          <div class="site-info">
            <div class="site-name">${label}${isCustomBadge}</div>
            <div class="site-url" style="color:#64748b;">${apiName} &bull; ${dataType}</div>
          </div>
          <div class="site-actions">
            <button class="site-btn builder-btn field-actions-btn" style="padding:6px 12px;position:relative;z-index:1;">Actions <i class="fa fa-angle-down"></i></button>
          </div>
        `;

        // Create dropdown as a detached element appended to body (bypasses overflow clipping)
        const dropMenu = document.createElement("div");
        dropMenu.className = "field-drop-menu";
        dropMenu.style.cssText = `
          display:none; position:fixed; background:#fff; border:1px solid #d0d7de;
          border-radius:6px; box-shadow:0 8px 24px rgba(0,0,0,0.15); min-width:150px;
          z-index:99999; overflow:hidden;
        `;
        dropMenu.innerHTML = isCustom ? `
          <div class="fdm-edit" style="padding:8px 12px;cursor:pointer;font-size:12px;color:#24292f;border-bottom:1px solid #f0f0f0;display:flex;align-items:center;gap:8px;">
            <i class="fa fa-pencil" style="color:#0969da;width:14px;"></i> Edit Field
          </div>
          <div class="fdm-delete" style="padding:8px 12px;cursor:pointer;font-size:12px;color:#d1242f;display:flex;align-items:center;gap:8px;">
            <i class="fa fa-trash" style="width:14px;"></i> Delete Field
          </div>
        ` : `
          <div style="padding:8px 12px;font-size:12px;color:#aaa;cursor:default;display:flex;align-items:center;gap:8px;border-bottom:1px solid #f0f0f0;">
            <i class="fa fa-eye" style="width:14px;"></i> View Only (Standard)
          </div>
          <div style="padding:8px 12px;font-size:12px;color:#ccc;cursor:default;display:flex;align-items:center;gap:8px;">
            <i class="fa fa-lock" style="width:14px;"></i> Cannot Delete
          </div>
        `;
        document.body.appendChild(dropMenu);

        // Close this dropdown
        function closeMenu() { dropMenu.style.display = "none"; }

        // Toggle dropdown positioned near button
        const actionsBtn = el.querySelector(".field-actions-btn");
        actionsBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          // Close all other open field menus
          document.querySelectorAll(".field-drop-menu").forEach(m => {
            if (m !== dropMenu) m.style.display = "none";
          });

          if (dropMenu.style.display === "block") { closeMenu(); return; }

          // Position the menu using fixed coords from button
          const rect = actionsBtn.getBoundingClientRect();
          dropMenu.style.display = "block";
          dropMenu.style.top = (rect.bottom + 4) + "px";
          dropMenu.style.left = "auto";
          dropMenu.style.right = (window.innerWidth - rect.right) + "px";
        });

        // Edit Field → in-extension form
        dropMenu.querySelector(".fdm-edit").addEventListener("click", (e) => {
          e.stopPropagation();
          closeMenu();
          openCreateFieldView(currentObjectForField, { label, apiName, dataType });
        });

        // Delete Field (only custom)
        if (isCustom) {
          dropMenu.querySelector(".fdm-delete").addEventListener("click", (e) => {
            e.stopPropagation();
            closeMenu();
            const confirmed = confirm(`⚠️ Delete Field: "${label}" (${apiName})?\n\nThis will permanently delete the custom field from "${currentObjectForField.label || currentObjectForField.name}".\n\nThis action CANNOT be undone!`);
            if (!confirmed) return;

            getActiveSalesforceTab((tabUrl) => {
              const origin = normalizeOrigin(tabUrl.origin);
              const setupOrigin = deriveSetupOrigin(tabUrl.origin);

              function tryDelete(sid) {
                if (!sid) { void ("Not logged in."); return; }
                chrome.runtime.sendMessage({
                  type: "DELETE_CUSTOM_FIELD",
                  origin, sid,
                  objName: currentObjectForField.name,
                  fieldApiName: apiName
                }, (res) => {
                  if (res && res.ok) {
                    el.remove();
                    dropMenu.remove();
                    const countEl = document.getElementById("fieldsCount");
                    if (countEl) {
                      const n = fieldsList.querySelectorAll(".site-card").length;
                      countEl.textContent = `${n} field${n !== 1 ? "s" : ""} found`;
                    }
                  } else {
                    void ("Delete failed: " + (res?.error || "Unknown error"));
                  }
                });
              }

              chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
                if (c1?.value) { tryDelete(c1.value); return; }
                chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => tryDelete(c2?.value || null));
              });
            });
          });
        }

        // Close menu when clicking outside
        document.addEventListener("click", () => closeMenu(), { once: false });

        fieldsList.appendChild(el);
      } catch (err) {
        console.error("Error rendering field row:", err, f);
      }
    });
  }

  if (fieldSearchInput) {
    fieldSearchInput.addEventListener("input", (e) => {
      const q = e.target.value.toLowerCase();
      if (!q) { renderFields(currentObjectFields); return; }
      const filtered = currentObjectFields.filter(f => f.label.toLowerCase().includes(q) || f.name.toLowerCase().includes(q));
      renderFields(filtered);
    });
  }

  if (backToObjectsFromFields) {
    backToObjectsFromFields.addEventListener("click", () => {
      allFieldsView.style.display = "none";
      objectsMainView.style.display = "block";
    });
  }

  document.getElementById("openCreateFieldFromFields")?.addEventListener("click", () => {
    if (currentObjectForField) openCreateFieldView(currentObjectForField);
  });

  function openCreateFieldView(obj, existingField) {
    currentObjectForField = obj;
    currentEditField = existingField || null;
    objectsMainView.style.display = "none";
    if (allFieldsView) allFieldsView.style.display = "none";
    createFieldView.style.display = "flex";
    formStatus.innerHTML = "";
    formStatus.style.color = "";

    if (existingField) {
      // Edit mode
      createFieldTitle.textContent = "Edit Field — " + obj.label;
      fieldLabel.value = existingField.label || "";
      fieldName.value = existingField.apiName || "";
      fieldName.disabled = true;
      fieldType.disabled = true;
      submitCreateField.textContent = "Save Changes";

      // Map Salesforce dataType → select option value
      // API returns things like "Text(255)", "Number(18, 0)", "Date/Time", etc.
      const mappedType = normaliseDataType(existingField.dataType || "");
      fieldType.value = mappedType;

      // Show/hide length field
      textFields.style.display = ["Text", "Html", "TextArea", "LongTextArea"].includes(mappedType) ? "flex" : "none";

    } else {
      // Create mode
      createFieldTitle.textContent = "Create Field for " + obj.label;
      fieldLabel.value = "";
      fieldName.value = "";
      fieldName.disabled = false;
      fieldType.disabled = false;
      submitCreateField.textContent = "Create Field";
      textFields.style.display = "flex";
    }
  }

  /** Convert Salesforce API dataType strings → <select> option values */
  function normaliseDataType(raw) {
    const s = (raw || "").toLowerCase().trim();
    if (s.startsWith("text(")) return "Text";
    if (s === "text") return "Text";
    if (s.startsWith("number")) return "Number";
    if (s.startsWith("currency")) return "Currency";
    if (s.startsWith("percent")) return "Number";
    if (s === "checkbox" || s === "boolean") return "Checkbox";
    if (s === "date") return "Date";
    if (s.startsWith("date/time") || s.startsWith("datetime")) return "DateTime";
    if (s === "email") return "Email";
    if (s === "phone") return "Phone";
    if (s.startsWith("textarea") || s === "textarea") return "TextArea";
    if (s.startsWith("longtextarea") || s.startsWith("long text area")) return "LongTextArea";
    if (s.startsWith("html") || s.startsWith("rich text")) return "Html";
    if (s === "url") return "Url";
    // Fallback — try direct match
    const validOptions = ["Text", "Number", "Checkbox", "Date", "DateTime", "Currency", "Email", "Phone", "TextArea", "LongTextArea", "Url", "Html"];
    const direct = validOptions.find(o => o.toLowerCase() === s);
    return direct || "Text";
  }


  if (backToObjects) {
    backToObjects.addEventListener("click", () => {
      currentEditField = null;
      fieldName.disabled = false;
      fieldType.disabled = false;
      submitCreateField.textContent = "Create Field";
      createFieldView.style.display = "none";
      // Return to fields list if we came from there, else objects list
      if (allFieldsView && currentObjectForField) {
        allFieldsView.style.display = "flex";
      } else {
        objectsMainView.style.display = "block";
      }
    });
  }

  // Back to flows list
  if (backToFlows) {
    backToFlows.addEventListener("click", () => {
      flowDetailView.style.display = "none";
      flowsMainView.style.display = "block";
    });
  }

  // Handle field type change (show/hide length)
  if (fieldType) {
    fieldType.addEventListener("change", () => {
      const t = fieldType.value;
      if (["Text", "Html", "TextArea", "LongTextArea"].includes(t)) {
        textFields.style.display = "flex";
      } else {
        textFields.style.display = "none";
      }
    });
  }

  // Auto-generate Field Name (API name) from label
  if (fieldLabel) {
    fieldLabel.addEventListener("input", () => {
      let val = fieldLabel.value.replace(/[^a-zA-Z0-9]/g, '_').replace(/_+/g, '_');
      if (val.startsWith('_')) val = val.substring(1);
      fieldName.value = val;
    });
  }

  if (submitCreateField) {
    submitCreateField.addEventListener("click", () => {
      if (!currentObjectForField) return;

      const fLabel = fieldLabel.value.trim();
      let fName = fieldName.value.trim();
      const type = fieldType.value;
      const length = parseInt(fieldLength.value, 10) || 255;

      if (!fLabel || !fName) {
        formStatus.textContent = "Please provide Label and API Name.";
        formStatus.style.color = "#d1242f";
        return;
      }
      if (!fName.endsWith('__c')) fName += '__c';

      // ── EDIT MODE ──
      if (currentEditField) {
        formStatus.innerHTML = '<div class="spinner" style="display:inline-block;width:12px;height:12px;vertical-align:middle;margin-right:5px;"></div> Saving changes...';
        formStatus.style.color = "#0969da";

        getActiveSalesforceTab((tabUrl) => {
          const origin = normalizeOrigin(tabUrl.origin);
          function doUpdate(sid) {
            chrome.runtime.sendMessage({
              type: "UPDATE_FIELD",
              origin, sid,
              objName: currentObjectForField.name,
              fieldApiName: fName,
              fLabel
            }, res => {
              if (!res || !res.ok) {
                formStatus.textContent = "Error: " + (res?.error || "Unknown");
                formStatus.style.color = "#d1242f";
              } else {
                formStatus.textContent = "✓ Field updated successfully!";
                formStatus.style.color = "#1a7f37";
                currentEditField = null;
                setTimeout(() => {
                  createFieldView.style.display = "none";
                  allFieldsView.style.display = "flex";
                }, 1800);
              }
            });
          }
          const setupOrigin = deriveSetupOrigin(tabUrl.origin);
          chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
            if (c1?.value) return doUpdate(c1.value);
            chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => doUpdate(c2?.value || null));
          });
        });
        return;
      }

      // ── CREATE MODE ──
      formStatus.innerHTML = '<div class="spinner" style="display:inline-block;width:12px;height:12px;vertical-align:middle;margin-right:5px;"></div> Creating field...';
      formStatus.style.color = "#0969da";

      getActiveSalesforceTab((tabUrl) => {
        const origin = normalizeOrigin(tabUrl.origin);

        const payload = {
          origin,
          objName: currentObjectForField.name,
          fName,
          fLabel,
          fieldType: type,
          length
        };

        function sendCreate(sid) {
          payload.sid = sid;
          chrome.runtime.sendMessage({ type: "CREATE_FIELD", ...payload }, res => {
            if (chrome.runtime.lastError) {
              formStatus.innerHTML = "<b style='color:#d1242f'>Extension Not Reloaded Properly!</b><br>Bhai, Chrome is still using your old code. You MUST go to <code>chrome://extensions</code>, turn the toggle OFF and ON for 'Salesforce Toolkit', then reload your Salesforce tab (F5).";
              formStatus.style.color = "#d1242f";
              console.error(chrome.runtime.lastError);
              return;
            }
            if (!res || !res.ok) {
              formStatus.textContent = "Error: " + (res?.error || "Unknown");
              formStatus.style.color = "#d1242f";
            } else {
              formStatus.textContent = "Successfully created field!";
              formStatus.style.color = "#1a7f37";
              setTimeout(() => {
                backToObjects.click();
              }, 2000);
            }
          });
        }

        chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
          if (c1?.value) return sendCreate(c1.value);
          const setupOrigin = deriveSetupOrigin(tabUrl.origin);
          chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => {
            if (c2?.value) return sendCreate(c2.value);
            formStatus.textContent = "Not logged in.";
            formStatus.style.color = "#d1242f";
          });
        });
      });
    });
  }

  function renderUsers(records) {

    usersStatus.style.display = "none";

    usersList.innerHTML = "";

    records.forEach(user => {

      const el = document.createElement("div");

      el.className = "site-card";

      const initials = user.Name.substring(0, 2).toUpperCase();

      const profileName = user.Profile?.Name || "N/A";
      const isActive = user.IsActive;
      const statusBadge = isActive
        ? '<span style="font-size:9px;background:#dcfce7;color:#16a34a;padding:2px 6px;border-radius:3px;border:1px solid #bbf7d0;margin-left:5px;">Active</span>'
        : '<span style="font-size:9px;background:#fee;color:#d1242f;padding:2px 6px;border-radius:3px;border:1px solid #fcc;margin-left:5px;">Inactive</span>';

      el.innerHTML = `

      <div class="site-icon" style="background:linear-gradient(135deg,#0969da,#1d4ed8)">${initials}</div>

      <div class="site-info">
        <div class="site-name">${user.Name}${statusBadge}</div>
        <div class="site-url">${user.Username} &bull; ${profileName}</div>
      </div>

      <div class="site-actions">

        <div class="dropdown">

          <button class="site-btn builder-btn dropbtn" style="padding:6px 12px;">Actions <i class="fa fa-angle-down"></i></button>

          <div class="dropdown-content">

            <button class="user-perm-sets">Permission Sets</button>
            <button class="edit-user">Edit User</button>
            <button class="login-as-user">Login As</button>
            <button class="reset-password">Reset Password</button>

          </div>

        </div>

      </div>
    `;

      // Dropdown toggle
      const dropbtn = el.querySelector(".dropbtn");
      const dropdownContent = el.querySelector(".dropdown-content");

      dropbtn.addEventListener("click", (e) => {
        e.stopPropagation();
        document.querySelectorAll(".dropdown-content").forEach(dc => {
          if (dc !== dropdownContent) dc.classList.remove("visible");
        });
        dropdownContent.classList.toggle("visible");
      });

      // Permission Sets - open permission sets view
      const permSetsBtn = el.querySelector(".user-perm-sets");
      permSetsBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        dropdownContent.classList.remove("visible");
        userPermSetsSourceView = 'usersMainView';
        openUserPermSetsView(user);
      });

      // Edit User - open detail view in extension
      const editBtn = el.querySelector(".edit-user");
      editBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        dropdownContent.classList.remove("visible");
        openUserDetailView(user);
      });

      // Login As - login as this user
      const loginAsBtn = el.querySelector(".login-as-user");
      loginAsBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        dropdownContent.classList.remove("visible");
        loginAsUser(user);
      });

      // Reset Password - do it via API
      const resetBtn = el.querySelector(".reset-password");
      resetBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        dropdownContent.classList.remove("visible");
        resetUserPassword(user);
      });

      // Card click → open detail view
      el.addEventListener("click", () => {
        openUserDetailView(user);
      });

      usersList.appendChild(el);

    });

  }

  // Open User Detail/Edit View
  function openUserDetailView(user) {
    currentUser = user;
    usersMainView.style.display = "none";
    userPermSetsView.style.display = "none";
    userDetailView.style.display = "flex";

    document.getElementById("userDetailTitle").textContent = `Edit: ${user.Name}`;

    // Parse name
    const nameParts = user.Name.split(' ');
    const firstName = nameParts[0] || '';
    const lastName = nameParts.slice(1).join(' ') || '';

    document.getElementById("userFirstName").value = firstName;
    document.getElementById("userLastName").value = lastName;
    document.getElementById("userEmail").value = user.Email || '';
    document.getElementById("userUsername").value = user.Username || '';
    document.getElementById("userActive").checked = user.IsActive;

    document.getElementById("userFormStatus").innerHTML = "";

    // Show edit mode toggle for existing users
    document.getElementById("userEditModeDiv").style.display = "flex";

    // Reset Edit Toggle
    const editToggle = document.getElementById("userEditToggle");
    if (editToggle) editToggle.checked = false;
    toggleUserEditFields(false);

    // Load profiles and roles
    loadProfilesAndRoles(user);

    // Fetch and display permissions
    fetchUserPermissions(user.Id);
  }

  function toggleUserEditFields(enabled) {
    const fields = ['userFirstName', 'userLastName', 'userEmail', 'userUsername', 'userProfile', 'userRole', 'userActive'];
    fields.forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.disabled = !enabled;
        if (!enabled) el.classList.add('disabled-field');
        else el.classList.remove('disabled-field');
      }
    });
    const actions = document.getElementById("userEditActions");
    if (actions) actions.style.display = enabled ? 'block' : 'none';
  }

  // Edit Toggle listener
  document.getElementById("userEditToggle")?.addEventListener("change", (e) => {
    toggleUserEditFields(e.target.checked);
  });

  function fetchUserPermissions(userId) {
    const list = document.getElementById("userPermissionsList");
    list.innerHTML = '<div class="spinner" style="width:12px; height:12px;"></div> <span style="font-size:11px; color:#57606a;">Loading permissions...</span>';

    getActiveSalesforceTab((tabUrl) => {
      const origin = normalizeOrigin(tabUrl.origin);
      chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
        const sid = c1?.value || null;
        chrome.runtime.sendMessage({ type: "FETCH_USER_PERMISSION_SETS", origin, sid, userId }, (res) => {
          if (res && res.ok && res.records) {
            const perms = res.records;
            const profilePerm = perms.find(p => p.PermissionSet.IsOwnedByProfile);
            const permSets = perms.filter(p => !p.PermissionSet.IsOwnedByProfile);

            let html = '';

            // Profile Badge
            if (profilePerm) {
              html += `
                <div style="display:flex; align-items:center; gap:8px; padding:6px 10px; background:#f0f9ff; border:1px solid #bae6fd; border-radius:6px;">
                  <span style="font-size:11px; font-weight:700; color:#0369a1; background:#e0f2fe; padding:2px 6px; border-radius:4px; text-transform:uppercase;">Profile</span>
                  <span style="font-size:12px; color:#24292f; font-weight:600;">${profilePerm.PermissionSet.Label}</span>
                </div>
              `;
            }

            // PermSets Badges
            permSets.forEach(ps => {
              html += `
                <div style="display:flex; align-items:center; gap:8px; padding:6px 10px; background:#f8fafc; border:1px solid #e2e8f0; border-radius:6px;">
                  <span style="font-size:11px; font-weight:700; color:#64748b; background:#f1f5f9; padding:2px 6px; border-radius:4px; text-transform:uppercase;">PermSet</span>
                  <span style="font-size:12px; color:#24292f;">${ps.PermissionSet.Label}</span>
                </div>
              `;
            });

            if (!html) html = '<span style="font-size:11px; color:#57606a;">No permission assignments found.</span>';
            list.innerHTML = html;
          } else {
            list.innerHTML = '<span style="color:#d1242f; font-size:11px;">Failed to load permissions.</span>';
          }
        });
      });
    });
  }

  // Open Create User Form
  function showCreateUserForm() {
    currentUser = null; // No current user means create mode
    usersMainView.style.display = "none";
    userPermSetsView.style.display = "none";
    userDetailView.style.display = "flex";

    document.getElementById("userDetailTitle").textContent = "Create New User";

    // Clear all fields
    document.getElementById("userFirstName").value = '';
    document.getElementById("userLastName").value = '';
    document.getElementById("userEmail").value = '';
    document.getElementById("userUsername").value = '';
    document.getElementById("userActive").checked = true; // Default to active

    document.getElementById("userFormStatus").innerHTML = "";

    // Show save button for create mode
    document.getElementById("userEditActions").style.display = "block";

    // Hide edit mode toggle for create mode
    document.getElementById("userEditModeDiv").style.display = "none";

    // Assigned permissions are not loaded for a new user (no Id yet)
    document.getElementById("userPermissionsList").innerHTML = '<span style="font-size:11px; color:#57606a;">Permissions will be available after user is created.</span>';

    // Load profiles and roles
    loadProfilesAndRoles(null);
  }

  // Load Profiles and Roles
  function loadProfilesAndRoles(user) {
    const profileSelect = document.getElementById("userProfile");
    const roleSelect = document.getElementById("userRole");

    profileSelect.innerHTML = '<option value="">Loading...</option>';
    roleSelect.innerHTML = '<option value="">Loading...</option>';

    getActiveSalesforceTab((tabUrl) => {
      const origin = normalizeOrigin(tabUrl.origin);
      const setupOrigin = deriveSetupOrigin(tabUrl.origin);

      function tryFetch(sid) {
        // Fetch profiles
        chrome.runtime.sendMessage({
          type: "FETCH_PROFILES",
          origin,
          sid
        }, (res) => {
          if (res && res.ok) {
            allProfiles = res.records;
            const userProfileId = user ? user.ProfileId : '';
            profileSelect.innerHTML = '<option value="">-- Select Profile --</option>' + allProfiles.map(p =>
              `<option value="${p.Id}" ${p.Id === userProfileId ? 'selected' : ''}>${p.Name}</option>`
            ).join('');
          } else {
            profileSelect.innerHTML = '<option value="">Failed to load profiles</option>';
          }
        });

        // Fetch roles
        chrome.runtime.sendMessage({
          type: "FETCH_ROLES",
          origin,
          sid
        }, (res) => {
          if (res && res.ok) {
            allRoles = res.records;
            const userRoleId = user ? user.UserRoleId : '';
            roleSelect.innerHTML = '<option value="">-- None --</option>' + allRoles.map(r =>
              `<option value="${r.Id}" ${r.Id === userRoleId ? 'selected' : ''}>${r.Name}</option>`
            ).join('');
          } else {
            roleSelect.innerHTML = '<option value="">-- None --</option>';
          }
        });
      }

      chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
        if (c1?.value) return tryFetch(c1.value);
        chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => tryFetch(c2?.value || null));
      });
    });
  }

  // Save User Changes or Create New User
  document.getElementById("saveUserBtn")?.addEventListener("click", () => {
    const formStatus = document.getElementById("userFormStatus");
    const firstName = document.getElementById("userFirstName").value.trim();
    const lastName = document.getElementById("userLastName").value.trim();
    const email = document.getElementById("userEmail").value.trim();
    const username = document.getElementById("userUsername").value.trim();
    const profileId = document.getElementById("userProfile").value;
    const roleId = document.getElementById("userRole").value || null;
    const isActive = document.getElementById("userActive").checked;

    // Validation
    if (!firstName || !lastName) {
      formStatus.innerHTML = '<span style="color:#d1242f;">First Name and Last Name are required</span>';
      return;
    }
    if (!email) {
      formStatus.innerHTML = '<span style="color:#d1242f;">Email is required</span>';
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      formStatus.innerHTML = '<span style="color:#d1242f;">Email must be a valid email address</span>';
      return;
    }
    if (!username) {
      formStatus.innerHTML = '<span style="color:#d1242f;">Username is required</span>';
      return;
    }
    if (!emailRegex.test(username)) {
      formStatus.innerHTML = '<span style="color:#d1242f;">Username must be a valid email address</span>';
      return;
    }
    if (!profileId) {
      formStatus.innerHTML = '<span style="color:#d1242f;">Profile is required</span>';
      return;
    }

    formStatus.innerHTML = '<div class="spinner" style="display:inline-block;width:12px;height:12px;"></div> Saving...';
    formStatus.style.color = "#0969da";

    const userData = {
      FirstName: firstName,
      LastName: lastName,
      Email: email,
      Username: username,
      ProfileId: profileId,
      UserRoleId: roleId,
      IsActive: isActive
    };

    // If currentUser exists, it's an update; otherwise, it's a create
    if (currentUser) {
      userData.Id = currentUser.Id;
    } else {
      // For create, we need additional required fields
      userData.Alias = (firstName + lastName.charAt(0)).substring(0, 8).toLowerCase().replace(/[^a-z0-9]/g, ''); // First 7 chars of first name + first char of last name, alphanumeric only
      userData.TimeZoneSidKey = 'America/Los_Angeles'; // Default timezone
      userData.LocaleSidKey = 'en_US'; // Default locale
      userData.EmailEncodingKey = 'UTF-8'; // Default encoding
      userData.LanguageLocaleKey = 'en_US'; // Default language
    }

    getActiveSalesforceTab((tabUrl) => {
      const origin = normalizeOrigin(tabUrl.origin);

      function sendRequest(sid) {
        const messageType = currentUser ? "UPDATE_USER" : "CREATE_USER";

        chrome.runtime.sendMessage({
          type: messageType,
          origin,
          sid,
          userData
        }, (res) => {
          if (!res || !res.ok) {
            formStatus.textContent = "Error: " + (res?.error || "Unknown");
            formStatus.style.color = "#d1242f";
          } else {
            const successMsg = currentUser ? "User updated successfully!" : "User created successfully!";
            formStatus.textContent = "✓ " + successMsg;
            formStatus.style.color = "#1a7f37";
            // Refresh user list
            setTimeout(() => {
              backToUsers.click();
              fetchUsers();
            }, 1500);
          }
        });
      }

      chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
        if (c1?.value) return sendRequest(c1.value);
        const setupOrigin = deriveSetupOrigin(tabUrl.origin);
        chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => sendRequest(c2?.value || null));
      });
    });
  });

  // Reset Password
  function resetUserPassword(user) {
    if (!confirm(`Reset password for ${user.Name}?\n\nYou will be redirected to Salesforce to reset the password.`)) {
      return;
    }

    getActiveSalesforceTab((tabUrl) => {
      const setupOrigin = deriveSetupOrigin(tabUrl.origin);

      // Try API first
      const origin = normalizeOrigin(tabUrl.origin);

      function tryApiReset(sid) {
        chrome.runtime.sendMessage({
          type: "RESET_PASSWORD",
          origin,
          sid,
          userId: user.Id
        }, (res) => {
          if (!res || !res.ok) {
            // API failed (likely permission issue), redirect to Salesforce Setup
            console.log("API reset failed, redirecting to Setup:", res?.error);

            // Open user detail page in Salesforce Setup where admin can reset password
            const userDetailUrl = `${setupOrigin}/lightning/setup/ManageUsers/page?address=%2F${user.Id}`;
            chrome.tabs.create({ url: userDetailUrl }, () => {
              void (`Redirected to Salesforce Setup.\n\nClick "Reset Password" button on the user detail page.`);
            });
          } else {
            void (`✓ Password reset email sent to ${user.Email}`);
          }
        });
      }

      chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
        if (c1?.value) return tryApiReset(c1.value);
        chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => tryApiReset(c2?.value || null));
      });
    });
  }

  // Login As User
  function loginAsUser(user) {
    if (!confirm(`Login as ${user.Name}?\n\nYou will be redirected to Salesforce Setup where you can click the "Login" button.`)) {
      return;
    }

    getActiveSalesforceTab((tabUrl) => {
      const setupOrigin = deriveSetupOrigin(tabUrl.origin);

      // Open user detail page in Salesforce Setup
      // The "Login" button is available there for System Administrators
      const userDetailUrl = `${setupOrigin}/lightning/setup/ManageUsers/page?address=%2F${user.Id}`;

      chrome.tabs.create({ url: userDetailUrl }, () => {
        // Show instructions
        setTimeout(() => {
          void (`Opened user detail page in Salesforce Setup.\n\nClick the "Login" button at the top right to login as ${user.Name}.`);
        }, 500);
      });
    });
  }

  // Open Permission Sets View
  function openUserPermSetsView(user) {
    currentUser = user;
    usersMainView.style.display = "none";
    userDetailView.style.display = "none";
    userPermSetsView.style.display = "flex";

    document.getElementById("permSetsTitle").textContent = `${user.Name} - Permission Sets`;
    document.getElementById("assignedPermSetsList").innerHTML = '<div class="spinner"></div>';
    document.getElementById("availablePermSetsList").innerHTML = '<div class="spinner"></div>';

    loadPermissionSets(user);
  }

  // Load Permission Sets
  function loadPermissionSets(user) {
    getActiveSalesforceTab((tabUrl) => {
      const origin = normalizeOrigin(tabUrl.origin);
      const setupOrigin = deriveSetupOrigin(tabUrl.origin);

      function tryFetch(sid) {
        // Fetch all permission sets
        chrome.runtime.sendMessage({
          type: "FETCH_PERMISSION_SETS",
          origin,
          sid
        }, (res) => {
          if (res && res.ok) {
            allPermSets = res.records;

            // Fetch user's assigned permission sets
            chrome.runtime.sendMessage({
              type: "FETCH_USER_PERMSETS",
              origin,
              sid,
              userId: user.Id
            }, (res2) => {
              if (res2 && res2.ok) {
                userPermSetAssignments = res2.records;
                renderPermissionSets();
              }
            });
          }
        });
      }

      chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
        if (c1?.value) return tryFetch(c1.value);
        chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => tryFetch(c2?.value || null));
      });
    });
  }

  // Helper to toggle bulk assign/remove buttons
  function updateBulkPermSetsButtons() {
    const assignedCheckboxes = document.querySelectorAll(".assigned-ps-checkbox:checked");
    const bulkRemoveBtn = document.getElementById("bulkRemovePermSetsBtn");
    if (bulkRemoveBtn) {
      bulkRemoveBtn.style.display = assignedCheckboxes.length > 0 ? "block" : "none";
      bulkRemoveBtn.textContent = `Remove Selected (${assignedCheckboxes.length})`;
    }

    const availableCheckboxes = document.querySelectorAll(".available-ps-checkbox:checked");
    const bulkAssignBtn = document.getElementById("bulkAssignPermSetsBtn");
    if (bulkAssignBtn) {
      bulkAssignBtn.style.display = availableCheckboxes.length > 0 ? "block" : "none";
      bulkAssignBtn.textContent = `Assign Selected (${availableCheckboxes.length})`;
    }
  }

  // Render Permission Sets
  function renderPermissionSets() {
    const assignedIds = userPermSetAssignments.map(a => a.PermissionSetId);
    const assigned = allPermSets.filter(ps => assignedIds.includes(ps.Id));
    const available = allPermSets.filter(ps => !assignedIds.includes(ps.Id));

    const assignedList = document.getElementById("assignedPermSetsList");
    const availableList = document.getElementById("availablePermSetsList");

    // Reset bulk buttons visibility
    const bulkRemoveBtn = document.getElementById("bulkRemovePermSetsBtn");
    if (bulkRemoveBtn) bulkRemoveBtn.style.display = "none";
    const bulkAssignBtn = document.getElementById("bulkAssignPermSetsBtn");
    if (bulkAssignBtn) bulkAssignBtn.style.display = "none";

    // Render assigned
    if (assigned.length === 0) {
      assignedList.innerHTML = '<div style="color:#8c959f;font-size:11px;padding:8px;">No permission sets assigned</div>';
    } else {
      assignedList.innerHTML = assigned.map(ps => {
        const licenseInfo = ps.License?.Name ? `<span style="font-size:9px;color:#64748b;margin-left:5px;">${ps.License.Name}</span>` : '';
        const typeBadge = ps.Type === 'Group'
          ? '<span style="font-size:9px;background:#e0f2fe;color:#0369a1;padding:1px 4px;border-radius:3px;border:1px solid #bae6fd;margin-left:5px;">Group</span>'
          : '';
        return `
        <div style="display:flex;align-items:center;justify-content:space-between;padding:8px;background:#fff;border:1px solid #d0d7de;border-radius:6px;margin-bottom:6px;">
          <input type="checkbox" class="assigned-ps-checkbox" data-psid="${ps.Id}" style="margin-right:8px;cursor:pointer;">
          <div style="flex:1; min-width:0;">
            <div style="font-size:12px;color:#24292f;">${ps.Label}${typeBadge}${licenseInfo}</div>
            <button class="view-permset-details" data-psid="${ps.Id}" style="background:none;border:none;color:#0969da;font-size:10px;padding:0;cursor:pointer;text-decoration:underline;">View Details</button>
          </div>
          <button class="remove-permset" data-psid="${ps.Id}" style="background:#ffeef0;color:#d1242f;border:1px solid #fcc;padding:3px 8px;border-radius:4px;font-size:10px;cursor:pointer;">Remove</button>
        </div>
      `;
      }).join('');

      // Add view details listeners
      assignedList.querySelectorAll(".view-permset-details").forEach(btn => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const ps = allPermSets.find(p => p.Id === btn.dataset.psid);
          if (ps) openPermSetDetailsView(ps);
        });
      });

      // Add remove listeners
      assignedList.querySelectorAll(".remove-permset").forEach(btn => {
        btn.addEventListener("click", () => {
          removePermissionSet(btn.dataset.psid);
        });
      });

      // Add checkbox change listeners
      assignedList.querySelectorAll(".assigned-ps-checkbox").forEach(cb => {
        cb.addEventListener("change", updateBulkPermSetsButtons);
      });
    }

    // Render available - filter by user license compatibility
    if (available.length === 0) {
      availableList.innerHTML = '<div style="color:#8c959f;font-size:11px;padding:8px;">All permission sets assigned</div>';
    } else {
      availableList.innerHTML = available.map(ps => {
        const licenseInfo = ps.License?.Name ? `<span style="font-size:9px;color:#64748b;margin-left:5px;">${ps.License.Name}</span>` : '';
        const typeBadge = ps.Type === 'Group'
          ? '<span style="font-size:9px;background:#e0f2fe;color:#0369a1;padding:1px 4px;border-radius:3px;border:1px solid #bae6fd;margin-left:5px;">Group</span>'
          : '';
        const licenseWarning = ps.LicenseId && currentUser.Profile?.UserLicenseId && ps.LicenseId !== currentUser.Profile.UserLicenseId
          ? '<span style="font-size:9px;color:#d1242f;margin-left:5px;">⚠ License Mismatch</span>'
          : '';

        return `
        <div style="display:flex;align-items:center;justify-content:space-between;padding:8px;background:#fff;border:1px solid #d0d7de;border-radius:6px;margin-bottom:6px;">
          <input type="checkbox" class="available-ps-checkbox" data-psid="${ps.Id}" style="margin-right:8px;cursor:pointer;">
          <div style="flex:1; min-width:0;">
            <div style="font-size:12px;color:#24292f;">${ps.Label}${typeBadge}${licenseInfo}${licenseWarning}</div>
            <button class="view-permset-details" data-psid="${ps.Id}" style="background:none;border:none;color:#0969da;font-size:10px;padding:0;cursor:pointer;text-decoration:underline;">View Details</button>
          </div>
          <button class="add-permset" data-psid="${ps.Id}" style="background:#dcfce7;color:#16a34a;border:1px solid #bbf7d0;padding:3px 8px;border-radius:4px;font-size:10px;cursor:pointer;">Assign</button>
        </div>
      `;
      }).join('');

      // Add view details listeners
      availableList.querySelectorAll(".view-permset-details").forEach(btn => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const ps = allPermSets.find(p => p.Id === btn.dataset.psid);
          if (ps) openPermSetDetailsView(ps);
        });
      });

      // Add assign listeners
      availableList.querySelectorAll(".add-permset").forEach(btn => {
        btn.addEventListener("click", () => {
          assignPermissionSet(btn.dataset.psid);
        });
      });

      // Add checkbox change listeners
      availableList.querySelectorAll(".available-ps-checkbox").forEach(cb => {
        cb.addEventListener("change", updateBulkPermSetsButtons);
      });
    }
  }

  // Open Permission Set Details View
  function openPermSetDetailsView(permSet) {
    userPermSetsView.style.display = "none";
    permSetDetailsView.style.display = "flex";

    document.getElementById("permSetDetailsTitle").textContent = permSet.Label;

    // Reset active tab to Objects
    document.querySelectorAll(".perm-tab").forEach(t => {
      t.style.borderBottomColor = "transparent";
      t.style.color = "#57606a";
      t.classList.remove("active");
    });
    const firstTab = document.querySelector(".perm-tab[data-tab='objects']");
    if (firstTab) {
      firstTab.style.borderBottomColor = "#0969da";
      firstTab.style.color = "#0969da";
      firstTab.classList.add("active");
    }
    document.querySelectorAll(".perm-tab-content").forEach(c => c.style.display = "none");
    const firstTabContent = document.getElementById("objectPermsTab");
    if (firstTabContent) firstTabContent.style.display = "block";

    // Set spinners for all lists
    const lists = [
      "objectPermsList", "fieldPermsList", "apexPermsList", "tabPermsList",
      "recordtypePermsList", "appPermsList", "systemPermsList", "vfPermsList",
      "lwcPermsList", "flowPermsList", "reportPermsList", "customPermsList",
      "apiPermsList", "connectedappPermsList"
    ];
    lists.forEach(id => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = '<div class="spinner"></div>';
    });

    loadPermSetDetails(permSet.Id);
  }

  // Load Permission Set Details
  function loadPermSetDetails(permSetId) {
    getActiveSalesforceTab((tabUrl) => {
      const origin = normalizeOrigin(tabUrl.origin);
      const setupOrigin = deriveSetupOrigin(tabUrl.origin);

      function tryFetch(sid) {
        chrome.runtime.sendMessage({
          type: "FETCH_PERMSET_DETAILS",
          origin,
          sid,
          permSetId
        }, (res) => {
          if (res && res.ok) {
            currentPermSetDetails = res;
            renderPermSetDetails(res);
          } else {
            document.getElementById("permDetailsStatus").innerHTML = `<span style="color:#d1242f;">Error: ${res?.error || 'Unknown'}</span>`;
          }
        });
      }

      chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
        if (c1?.value) return tryFetch(c1.value);
        chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => tryFetch(c2?.value || null));
      });
    });
  }

  // Render Permission Set Details
  function renderPermSetDetails(details) {
    // Object Permissions
    const objList = document.getElementById("objectPermsList");
    if (details.objectPermissions.length === 0) {
      objList.innerHTML = '<div style="color:#8c959f;font-size:11px;padding:8px;">No object permissions</div>';
    } else {
      objList.innerHTML = details.objectPermissions.map(op => {
        const perms = [];
        if (op.PermissionsRead) perms.push('Read');
        if (op.PermissionsCreate) perms.push('Create');
        if (op.PermissionsEdit) perms.push('Edit');
        if (op.PermissionsDelete) perms.push('Delete');
        if (op.PermissionsViewAllRecords) perms.push('View All');
        if (op.PermissionsModifyAllRecords) perms.push('Modify All');

        return `
        <div style="padding:8px;background:#fff;border:1px solid #d0d7de;border-radius:6px;">
          <div style="font-size:12px;font-weight:600;color:#24292f;margin-bottom:4px;">${op.SobjectType}</div>
          <div style="font-size:10px;color:#57606a;">${perms.join(', ') || 'No permissions'}</div>
        </div>
        `;
      }).join('');
    }

    // Field Permissions
    const fieldList = document.getElementById("fieldPermsList");
    if (details.fieldPermissions.length === 0) {
      fieldList.innerHTML = '<div style="color:#8c959f;font-size:11px;padding:8px;">No field permissions</div>';
    } else {
      fieldList.innerHTML = details.fieldPermissions.map(fp => {
        const perms = [];
        if (fp.PermissionsRead) perms.push('Read');
        if (fp.PermissionsEdit) perms.push('Edit');
        return `
        <div style="padding:8px;background:#fff;border:1px solid #d0d7de;border-radius:6px;display:flex;justify-content:space-between;align-items:center;">
          <div style="font-size:11px;color:#24292f;font-weight:600;">${fp.Field}</div>
          <span style="font-size:10px;color:#57606a;">${perms.join(', ') || 'No Access'}</span>
        </div>
        `;
      }).join('');
    }

    // Tab Permissions
    const tabList = document.getElementById("tabPermsList");
    if (details.tabPermissions.length === 0) {
      tabList.innerHTML = '<div style="color:#8c959f;font-size:11px;padding:8px;">No tab permissions</div>';
    } else {
      tabList.innerHTML = details.tabPermissions.map(tp => {
        const available = tp.PermissionsAvailable ? 'Available' : 'Hidden';
        const color = tp.PermissionsAvailable ? '#16a34a' : '#8c959f';
        return `
        <div style="padding:8px;background:#fff;border:1px solid #d0d7de;border-radius:6px;display:flex;justify-content:space-between;align-items:center;">
          <div style="font-size:11px;color:#24292f;">${tp.Name}</div>
          <span style="font-size:10px;color:${color};">${available}</span>
        </div>
        `;
      }).join('');
    }

    // SetupEntityAccess items
    const setup = details.setupAccess || [];
    const apexAccess = setup.filter(sa => sa.SetupEntityType === 'ApexClass');
    const vfAccess = setup.filter(sa => sa.SetupEntityType === 'ApexPage');
    const lwcAccess = setup.filter(sa => sa.SetupEntityType === 'CustomComponent');
    const flowAccess = setup.filter(sa => sa.SetupEntityType === 'FlowDefinition');
    const customAccess = setup.filter(sa => sa.SetupEntityType === 'CustomPermission');
    const connectedAccess = setup.filter(sa => sa.SetupEntityType === 'ConnectedApplication');
    const appAccess = setup.filter(sa => sa.SetupEntityType === 'CustomApplication');
    const rtAccess = setup.filter(sa => sa.SetupEntityType === 'RecordType');

    function renderSetupCategory(listId, items, emptyMessage) {
      const list = document.getElementById(listId);
      if (!list) return;
      if (items.length === 0) {
        list.innerHTML = `<div style="color:#8c959f;font-size:11px;padding:8px;">${emptyMessage}</div>`;
      } else {
        list.innerHTML = items.sort((a, b) => (a.SetupEntityName || a.SetupEntityId || '').localeCompare(b.SetupEntityName || b.SetupEntityId || '')).map(item => `
          <div style="padding:8px;background:#fff;border:1px solid #d0d7de;border-radius:6px;">
            <div style="font-size:11px;color:#24292f;font-weight:600;">${item.SetupEntityName || item.SetupEntityId}</div>
          </div>
        `).join('');
      }
    }

    renderSetupCategory("apexPermsList", apexAccess, "No Apex class permissions");
    renderSetupCategory("vfPermsList", vfAccess, "No Visualforce page permissions");
    renderSetupCategory("lwcPermsList", lwcAccess, "No Lightning component permissions");
    renderSetupCategory("flowPermsList", flowAccess, "No Flow permissions");
    renderSetupCategory("customPermsList", customAccess, "No Custom permissions");
    renderSetupCategory("connectedappPermsList", connectedAccess, "No Connected App permissions");
    renderSetupCategory("appPermsList", appAccess, "No App permissions");
    renderSetupCategory("recordtypePermsList", rtAccess, "No Record Type permissions");

    // System & API Permissions
    const sysList = document.getElementById("systemPermsList");
    const apiList = document.getElementById("apiPermsList");
    const reportList = document.getElementById("reportPermsList");

    const activeSysPerms = [];
    const activeApiPerms = [];
    const activeReportPerms = [];

    Object.keys(details.systemPermissions || {}).forEach(key => {
      if (key.startsWith("Permissions") && details.systemPermissions[key] === true) {
        const displayName = key.substring(11).replace(/([A-Z])/g, ' $1').trim();
        if (key === "PermissionsApiEnabled") {
          activeApiPerms.push(displayName);
        } else if (key.toLowerCase().includes("report") || key.toLowerCase().includes("dashboard")) {
          activeReportPerms.push(displayName);
        } else {
          activeSysPerms.push(displayName);
        }
      }
    });

    if (sysList) {
      if (activeSysPerms.length === 0) {
        sysList.innerHTML = '<div style="color:#8c959f;font-size:11px;padding:8px;">No active system permissions</div>';
      } else {
        sysList.innerHTML = activeSysPerms.sort().map(p => `
          <div style="padding:8px;background:#fff;border:1px solid #d0d7de;border-radius:6px;display:flex;align-items:center;gap:8px;">
            <span style="color:#16a34a;font-size:12px;">✓</span>
            <span style="font-size:11px;color:#24292f;font-weight:600;">${p}</span>
          </div>
        `).join('');
      }
    }

    if (apiList) {
      if (activeApiPerms.length === 0) {
        apiList.innerHTML = '<div style="color:#8c959f;font-size:11px;padding:8px;">API Access Disabled</div>';
      } else {
        apiList.innerHTML = activeApiPerms.map(p => `
          <div style="padding:8px;background:#fff;border:1px solid #d0d7de;border-radius:6px;display:flex;align-items:center;gap:8px;">
            <span style="color:#16a34a;font-size:12px;">✓</span>
            <span style="font-size:11px;color:#24292f;font-weight:600;">${p}</span>
          </div>
        `).join('');
      }
    }

    if (reportList) {
      if (activeReportPerms.length === 0) {
        reportList.innerHTML = '<div style="color:#8c959f;font-size:11px;padding:8px;">No report or dashboard permissions</div>';
      } else {
        reportList.innerHTML = activeReportPerms.sort().map(p => `
          <div style="padding:8px;background:#fff;border:1px solid #d0d7de;border-radius:6px;display:flex;align-items:center;gap:8px;">
            <span style="color:#16a34a;font-size:12px;">✓</span>
            <span style="font-size:11px;color:#24292f;font-weight:600;">${p}</span>
          </div>
        `).join('');
      }
    }
  }

  // Tab switching for permission details
  document.querySelectorAll(".perm-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      // Update tab styles
      document.querySelectorAll(".perm-tab").forEach(t => {
        t.style.borderBottomColor = "transparent";
        t.style.color = "#57606a";
        t.classList.remove("active");
      });
      tab.style.borderBottomColor = "#0969da";
      tab.style.color = "#0969da";
      tab.classList.add("active");

      // Show corresponding content
      document.querySelectorAll(".perm-tab-content").forEach(c => c.style.display = "none");
      const tabName = tab.dataset.tab;
      const tabMap = {
        objects: "objectPermsTab",
        fields: "fieldPermsTab",
        apex: "apexPermsTab",
        tabs: "tabPermsTab",
        recordtypes: "recordtypePermsTab",
        apps: "appPermsTab",
        system: "systemPermsTab",
        vf: "vfPermsTab",
        lwc: "lwcPermsTab",
        flows: "flowPermsTab",
        reports: "reportPermsTab",
        custom: "customPermsTab",
        api: "apiPermsTab",
        connectedapps: "connectedappPermsTab"
      };
      const targetId = tabMap[tabName];
      if (targetId) {
        document.getElementById(targetId).style.display = "block";
      }
    });
  });

  // Assign Permission Set
  function assignPermissionSet(permSetId) {
    const status = document.getElementById("permSetsStatus");
    status.innerHTML = '<div class="spinner" style="display:inline-block;width:12px;height:12px;"></div> Assigning...';
    status.style.color = "#0969da";

    getActiveSalesforceTab((tabUrl) => {
      const origin = normalizeOrigin(tabUrl.origin);

      function sendAssign(sid) {
        chrome.runtime.sendMessage({
          type: "ASSIGN_PERMSET",
          origin,
          sid,
          userId: currentUser.Id,
          permSetId
        }, (res) => {
          if (!res || !res.ok) {
            status.textContent = "Error: " + (res?.error || "Unknown");
            status.style.color = "#d1242f";
          } else {
            status.textContent = "✓ Assigned!";
            status.style.color = "#1a7f37";
            setTimeout(() => {
              status.textContent = "";
              loadPermissionSets(currentUser);
            }, 1000);
          }
        });
      }

      chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
        if (c1?.value) return sendAssign(c1.value);
        const setupOrigin = deriveSetupOrigin(tabUrl.origin);
        chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => sendAssign(c2?.value || null));
      });
    });
  }

  // Remove Permission Set
  function removePermissionSet(permSetId) {
    const assignment = userPermSetAssignments.find(a => a.PermissionSetId === permSetId);
    if (!assignment) return;

    const status = document.getElementById("permSetsStatus");
    status.innerHTML = '<div class="spinner" style="display:inline-block;width:12px;height:12px;"></div> Removing...';
    status.style.color = "#0969da";

    getActiveSalesforceTab((tabUrl) => {
      const origin = normalizeOrigin(tabUrl.origin);

      function sendRemove(sid) {
        chrome.runtime.sendMessage({
          type: "REMOVE_PERMSET",
          origin,
          sid,
          assignmentId: assignment.Id
        }, (res) => {
          if (!res || !res.ok) {
            status.textContent = "Error: " + (res?.error || "Unknown");
            status.style.color = "#d1242f";
          } else {
            status.textContent = "✓ Removed!";
            status.style.color = "#1a7f37";
            setTimeout(() => {
              status.textContent = "";
              loadPermissionSets(currentUser);
            }, 1000);
          }
        });
      }

      chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
        if (c1?.value) return sendRemove(c1.value);
        const setupOrigin = deriveSetupOrigin(tabUrl.origin);
        chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => sendRemove(c2?.value || null));
      });
    });
  }

  // Bulk Assign Permission Sets
  function bulkAssignPermissionSets(permSetIds) {
    const status = document.getElementById("permSetsStatus");
    status.innerHTML = `<div class="spinner" style="display:inline-block;width:12px;height:12px;"></div> Assigning ${permSetIds.length} permission sets...`;
    status.style.color = "#0969da";

    getActiveSalesforceTab((tabUrl) => {
      const origin = normalizeOrigin(tabUrl.origin);
      const setupOrigin = deriveSetupOrigin(tabUrl.origin);

      function sendAssign(sid) {
        const promises = permSetIds.map(permSetId => {
          return new Promise((resolve) => {
            chrome.runtime.sendMessage({
              type: "ASSIGN_PERMSET",
              origin,
              sid,
              userId: currentUser.Id,
              permSetId
            }, resolve);
          });
        });

        Promise.all(promises).then((results) => {
          const failures = results.filter(res => !res || !res.ok);
          if (failures.length > 0) {
            status.textContent = `Error assigning some: ${failures.map(f => f?.error || 'Unknown').join(', ')}`;
            status.style.color = "#d1242f";
          } else {
            status.textContent = "✓ All Assigned Successfully!";
            status.style.color = "#1a7f37";
          }
          setTimeout(() => {
            status.textContent = "";
            loadPermissionSets(currentUser);
          }, 1500);
        });
      }

      chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
        if (c1?.value) return sendAssign(c1.value);
        chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => sendAssign(c2?.value || null));
      });
    });
  }

  // Bulk Remove Permission Sets
  function bulkRemovePermissionSets(permSetIds) {
    const status = document.getElementById("permSetsStatus");
    status.innerHTML = `<div class="spinner" style="display:inline-block;width:12px;height:12px;"></div> Removing ${permSetIds.length} permission sets...`;
    status.style.color = "#0969da";

    getActiveSalesforceTab((tabUrl) => {
      const origin = normalizeOrigin(tabUrl.origin);
      const setupOrigin = deriveSetupOrigin(tabUrl.origin);

      function sendRemove(sid) {
        const assignments = permSetIds.map(psId => userPermSetAssignments.find(a => a.PermissionSetId === psId)).filter(Boolean);
        const promises = assignments.map(assignment => {
          return new Promise((resolve) => {
            chrome.runtime.sendMessage({
              type: "REMOVE_PERMSET",
              origin,
              sid,
              assignmentId: assignment.Id
            }, resolve);
          });
        });

        Promise.all(promises).then((results) => {
          const failures = results.filter(res => !res || !res.ok);
          if (failures.length > 0) {
            status.textContent = `Error removing some: ${failures.map(f => f?.error || 'Unknown').join(', ')}`;
            status.style.color = "#d1242f";
          } else {
            status.textContent = "✓ All Removed!";
            status.style.color = "#1a7f37";
          }
          setTimeout(() => {
            status.textContent = "";
            loadPermissionSets(currentUser);
          }, 1500);
        });
      }

      chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
        if (c1?.value) return sendRemove(c1.value);
        chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => sendRemove(c2?.value || null));
      });
    });
  }

  // Back buttons
  const resetPasswordBtn = document.getElementById("resetPasswordBtn");
  const viewPermSetsBtn = document.getElementById("viewPermSetsBtn");

  const bulkRemovePermSetsBtn = document.getElementById("bulkRemovePermSetsBtn");
  if (bulkRemovePermSetsBtn) {
    bulkRemovePermSetsBtn.addEventListener("click", () => {
      const checked = document.querySelectorAll(".assigned-ps-checkbox:checked");
      const ids = Array.from(checked).map(cb => cb.dataset.psid);
      if (ids.length > 0) {
        bulkRemovePermissionSets(ids);
      }
    });
  }

  const bulkAssignPermSetsBtn = document.getElementById("bulkAssignPermSetsBtn");
  if (bulkAssignPermSetsBtn) {
    bulkAssignPermSetsBtn.addEventListener("click", () => {
      const checked = document.querySelectorAll(".available-ps-checkbox:checked");
      const ids = Array.from(checked).map(cb => cb.dataset.psid);
      if (ids.length > 0) {
        bulkAssignPermissionSets(ids);
      }
    });
  }

  if (backToUsers) {
    backToUsers.addEventListener("click", () => {
      userDetailView.style.display = "none";
      userPermSetsView.style.display = "none";
      permSetDetailsView.style.display = "none";
      usersMainView.style.display = "block";
    });
  }

  if (backToUserDetail) {
    backToUserDetail.addEventListener("click", () => {
      userPermSetsView.style.display = "none";
      permSetDetailsView.style.display = "none";
      if (userPermSetsSourceView === 'usersMainView') {
        usersMainView.style.display = "block";
      } else {
        openUserDetailView(currentUser);
      }
    });
  }

  if (backToPermSets) {
    backToPermSets.addEventListener("click", () => {
      permSetDetailsView.style.display = "none";
      userPermSetsView.style.display = "flex";
    });
  }

  // Reset Password button
  if (resetPasswordBtn) {
    resetPasswordBtn.addEventListener("click", () => {
      if (currentUser) {
        resetUserPassword(currentUser);
      } else {
        void ("Please save the user first before resetting password.");
      }
    });
  }

  // View Permission Sets button
  if (viewPermSetsBtn) {
    viewPermSetsBtn.addEventListener("click", () => {
      if (currentUser) {
        userPermSetsSourceView = 'userDetailView';
        openUserPermSetsView(currentUser);
      } else {
        void ("Please save the user first before managing permission sets.");
      }
    });
  }

  // Permission set search
  document.getElementById("permSetSearchInput")?.addEventListener("input", (e) => {
    const q = e.target.value.toLowerCase();
    const cards = document.querySelectorAll("#availablePermSetsList > div");
    cards.forEach(card => {
      const text = card.textContent.toLowerCase();
      card.style.display = text.includes(q) ? "flex" : "none";
    });
  });

  // Open User Apex Permissions
  function openUserApexPermissions(user) {
    currentUser = user;
    hideAllUserViews();
    userApexPermsView.style.display = "flex";

    document.getElementById("userApexPermsTitle").textContent = `${user.Name} - Apex Permissions`;
    document.getElementById("userApexPermsList").innerHTML = '<div class="spinner"></div>';

    loadUserApexPermissions(user);
  }

  function loadUserApexPermissions(user) {
    getActiveSalesforceTab((tabUrl) => {
      const origin = normalizeOrigin(tabUrl.origin);

      function tryFetch(sid) {
        chrome.runtime.sendMessage({
          type: "FETCH_USER_APEX_PERMS",
          origin,
          sid,
          userId: user.Id
        }, (res) => {
          if (res && res.ok) {
            renderUserApexPermissions(res.records);
          } else {
            document.getElementById("userApexPermsStatus").innerHTML = `<span style="color:#d1242f;">Error: ${res?.error || 'Unknown'}</span>`;
          }
        });
      }

      chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
        if (c1?.value) return tryFetch(c1.value);
        const setupOrigin = deriveSetupOrigin(tabUrl.origin);
        chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => tryFetch(c2?.value || null));
      });
    });
  }

  function renderUserApexPermissions(records) {
    const list = document.getElementById("userApexPermsList");

    // Group by apex class to show all sources
    const grouped = {};
    records.forEach(ap => {
      if (!grouped[ap.SetupEntityId]) {
        grouped[ap.SetupEntityId] = [];
      }
      grouped[ap.SetupEntityId].push(ap);
    });

    if (Object.keys(grouped).length === 0) {
      list.innerHTML = '<div style="color:#8c959f;font-size:11px;padding:8px;">No Apex class permissions assigned</div>';
    } else {
      list.innerHTML = Object.keys(grouped).sort().map(className => {
        const sources = grouped[className];
        const sourcesHtml = sources.map(s =>
          `<span style="font-size:9px;background:#f1f5f9;color:#64748b;padding:2px 5px;border-radius:3px;margin-right:4px;">${s.PermissionSetLabel}</span>`
        ).join('');

        return `
        <div style="padding:8px;background:#fff;border:1px solid #d0d7de;border-radius:6px;">
          <div style="display:flex;justify-content:space-between;align-items:start;">
            <div style="flex:1;">
              <div style="font-size:12px;color:#24292f;font-weight:600;margin-bottom:4px;">${className}</div>
              <div style="margin-top:4px;">${sourcesHtml}</div>
            </div>
            <button class="remove-apex-perm" data-class="${className}" style="background:#ffeef0;color:#d1242f;border:1px solid #fcc;padding:3px 8px;border-radius:4px;font-size:10px;cursor:pointer;margin-left:8px;">Remove All</button>
          </div>
        </div>
      `;
      }).join('');

      // Add remove listeners
      list.querySelectorAll(".remove-apex-perm").forEach(btn => {
        btn.addEventListener("click", () => {
          removeApexPermission(btn.dataset.class);
        });
      });
    }

    // Add "Assign New" button
    list.innerHTML += `
      <button id="addApexPermBtn" style="width:100%;padding:10px;background:#dcfce7;color:#16a34a;border:1px solid #bbf7d0;border-radius:6px;font-size:12px;font-weight:600;cursor:pointer;margin-top:10px;">
        + Assign Apex Class Permission
      </button>
    `;

    document.getElementById("addApexPermBtn").addEventListener("click", () => {
      showApexClassSelector();
    });
  }

  function showApexClassSelector() {
    const list = document.getElementById("userApexPermsList");
    list.innerHTML = `
      <div style="background:#f6f8fa;padding:12px;border-radius:6px;margin-bottom:10px;">
        <div style="font-size:11px;font-weight:600;color:#57606a;margin-bottom:8px;">SELECT APEX CLASS</div>
        <input type="text" id="apexClassInput" placeholder="Enter Apex Class Name" style="width:100%;padding:8px;border:1px solid #d0d7de;border-radius:6px;font-size:12px;margin-bottom:8px;">
        <div style="display:flex;gap:8px;">
          <button id="confirmApexAssign" style="flex:1;padding:8px;background:#0969da;color:#fff;border:1px solid #0550ae;border-radius:6px;font-size:11px;font-weight:600;cursor:pointer;">Assign</button>
          <button id="cancelApexAssign" style="flex:1;padding:8px;background:#fff;color:#24292f;border:1px solid #d0d7de;border-radius:6px;font-size:11px;font-weight:600;cursor:pointer;">Cancel</button>
        </div>
        <div id="apexAssignStatus" style="margin-top:8px;font-size:11px;"></div>
      </div>
    `;

    document.getElementById("confirmApexAssign").addEventListener("click", () => {
      const className = document.getElementById("apexClassInput").value.trim();
      if (!className) {
        document.getElementById("apexAssignStatus").innerHTML = '<span style="color:#d1242f;">Please enter a class name</span>';
        return;
      }
      assignApexPermission(className);
    });

    document.getElementById("cancelApexAssign").addEventListener("click", () => {
      loadUserApexPermissions(currentUser);
    });
  }

  function assignApexPermission(className) {
    const status = document.getElementById("apexAssignStatus");
    status.innerHTML = '<div class="spinner" style="display:inline-block;width:12px;height:12px;"></div> Assigning...';

    getActiveSalesforceTab((tabUrl) => {
      const origin = normalizeOrigin(tabUrl.origin);

      function sendAssign(sid) {
        chrome.runtime.sendMessage({
          type: "ASSIGN_APEX_PERM",
          origin,
          sid,
          userId: currentUser.Id,
          className
        }, (res) => {
          if (!res || !res.ok) {
            status.innerHTML = `<span style="color:#d1242f;">Error: ${res?.error || 'Unknown'}</span>`;
          } else {
            status.innerHTML = '<span style="color:#16a34a;">✓ Assigned!</span>';
            setTimeout(() => loadUserApexPermissions(currentUser), 1000);
          }
        });
      }

      chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
        if (c1?.value) return sendAssign(c1.value);
        const setupOrigin = deriveSetupOrigin(tabUrl.origin);
        chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => sendAssign(c2?.value || null));
      });
    });
  }

  function removeApexPermission(className) {
    if (!confirm(`Remove all ${className} permissions for ${currentUser.Name}?`)) return;

    const status = document.getElementById("userApexPermsStatus");
    status.innerHTML = '<div class="spinner" style="display:inline-block;width:12px;height:12px;"></div> Removing...';

    getActiveSalesforceTab((tabUrl) => {
      const origin = normalizeOrigin(tabUrl.origin);

      function sendRemove(sid) {
        chrome.runtime.sendMessage({
          type: "REMOVE_APEX_PERM",
          origin,
          sid,
          userId: currentUser.Id,
          className
        }, (res) => {
          if (!res || !res.ok) {
            status.innerHTML = `<span style="color:#d1242f;">Error: ${res?.error || 'Unknown'}</span>`;
          } else {
            status.innerHTML = '<span style="color:#16a34a;">✓ Removed!</span>';
            setTimeout(() => {
              status.innerHTML = '';
              loadUserApexPermissions(currentUser);
            }, 1000);
          }
        });
      }

      chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
        if (c1?.value) return sendRemove(c1.value);
        const setupOrigin = deriveSetupOrigin(tabUrl.origin);
        chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => sendRemove(c2?.value || null));
      });
    });
  }

  // Open User Object Permissions
  function openUserObjectPermissions(user) {
    currentUser = user;
    hideAllUserViews();
    userObjectPermsView.style.display = "flex";

    document.getElementById("userObjectPermsTitle").textContent = `${user.Name} - Object Permissions`;
    document.getElementById("userObjectPermsList").innerHTML = '<div class="spinner"></div>';

    loadUserObjectPermissions(user);
  }

  function loadUserObjectPermissions(user) {
    getActiveSalesforceTab((tabUrl) => {
      const origin = normalizeOrigin(tabUrl.origin);

      function tryFetch(sid) {
        chrome.runtime.sendMessage({
          type: "FETCH_USER_OBJECT_PERMS",
          origin,
          sid,
          userId: user.Id
        }, (res) => {
          if (res && res.ok) {
            userAllPermissions = res.records;
            renderUserObjectPermissions(res.records);
          } else {
            document.getElementById("userObjectPermsStatus").innerHTML = `<span style="color:#d1242f;">Error: ${res?.error || 'Unknown'}</span>`;
          }
        });
      }

      chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
        if (c1?.value) return tryFetch(c1.value);
        const setupOrigin = deriveSetupOrigin(tabUrl.origin);
        chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => tryFetch(c2?.value || null));
      });
    });
  }

  function renderUserObjectPermissions(records) {
    const list = document.getElementById("userObjectPermsList");

    // Group by object
    const grouped = {};
    records.forEach(op => {
      if (!grouped[op.SobjectType]) {
        grouped[op.SobjectType] = {
          read: false,
          create: false,
          edit: false,
          delete: false,
          viewAll: false,
          modifyAll: false,
          sources: []
        };
      }
      const obj = grouped[op.SobjectType];
      obj.read = obj.read || op.PermissionsRead;
      obj.create = obj.create || op.PermissionsCreate;
      obj.edit = obj.edit || op.PermissionsEdit;
      obj.delete = obj.delete || op.PermissionsDelete;
      obj.viewAll = obj.viewAll || op.PermissionsViewAllRecords;
      obj.modifyAll = obj.modifyAll || op.PermissionsModifyAllRecords;
      obj.sources.push(op.PermissionSetLabel);
    });

    if (Object.keys(grouped).length === 0) {
      list.innerHTML = '<div style="color:#8c959f;font-size:11px;padding:8px;">No object permissions assigned</div>';
    } else {
      list.innerHTML = Object.keys(grouped).sort().map(objName => {
        const obj = grouped[objName];
        const perms = [];
        if (obj.read) perms.push('Read');
        if (obj.create) perms.push('Create');
        if (obj.edit) perms.push('Edit');
        if (obj.delete) perms.push('Delete');
        if (obj.viewAll) perms.push('View All');
        if (obj.modifyAll) perms.push('Modify All');

        const sourcesHtml = [...new Set(obj.sources)].map(s =>
          `<span style="font-size:9px;background:#f1f5f9;color:#64748b;padding:2px 5px;border-radius:3px;margin-right:4px;">${s}</span>`
        ).join('');

        return `
        <div style="padding:8px;background:#fff;border:1px solid #d0d7de;border-radius:6px;">
          <div style="display:flex;justify-content:space-between;align-items:start;">
            <div style="flex:1;">
              <div style="font-size:12px;font-weight:600;color:#24292f;margin-bottom:4px;">${objName}</div>
              <div style="font-size:10px;color:#57606a;margin-bottom:4px;">${perms.join(', ') || 'No permissions'}</div>
              <div style="margin-top:4px;">${sourcesHtml}</div>
            </div>
            <div style="display:flex;gap:4px;margin-left:8px;">
              <button class="edit-obj-perm" data-obj="${objName}" style="background:#dbeafe;color:#0969da;border:1px solid #93c5fd;padding:3px 8px;border-radius:4px;font-size:10px;cursor:pointer;">Edit</button>
              <button class="remove-obj-perm" data-obj="${objName}" style="background:#ffeef0;color:#d1242f;border:1px solid #fcc;padding:3px 8px;border-radius:4px;font-size:10px;cursor:pointer;">Remove</button>
            </div>
          </div>
        </div>
        `;
      }).join('');

      // Add edit listeners
      list.querySelectorAll(".edit-obj-perm").forEach(btn => {
        btn.addEventListener("click", () => {
          const obj = grouped[btn.dataset.obj];
          showObjectPermEditor(btn.dataset.obj, obj);
        });
      });

      // Add remove listeners
      list.querySelectorAll(".remove-obj-perm").forEach(btn => {
        btn.addEventListener("click", () => {
          removeObjectPermission(btn.dataset.obj);
        });
      });
    }

    // Add "Assign New" button
    list.innerHTML += `
      <button id="addObjPermBtn" style="width:100%;padding:10px;background:#dcfce7;color:#16a34a;border:1px solid #bbf7d0;border-radius:6px;font-size:12px;font-weight:600;cursor:pointer;margin-top:10px;">
        + Assign Object Permission
      </button>
    `;

    document.getElementById("addObjPermBtn").addEventListener("click", () => {
      showObjectPermEditor(null, null);
    });
  }

  function showObjectPermEditor(objName, currentPerms) {
    const list = document.getElementById("userObjectPermsList");
    const isEdit = objName !== null;

    list.innerHTML = `
      <div style="background:#f6f8fa;padding:12px;border-radius:6px;margin-bottom:10px;">
        <div style="font-size:11px;font-weight:600;color:#57606a;margin-bottom:8px;">${isEdit ? 'EDIT' : 'ADD'} OBJECT PERMISSION</div>
        ${isEdit ?
        `<div style="font-size:13px;font-weight:600;color:#24292f;margin-bottom:8px;">${objName}</div>` :
        `<input type="text" id="objNameInput" placeholder="Enter Object API Name (e.g. Account)" style="width:100%;padding:8px;border:1px solid #d0d7de;border-radius:6px;font-size:12px;margin-bottom:8px;">`
      }
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px;">
          <label style="display:flex;align-items:center;gap:6px;font-size:11px;">
            <input type="checkbox" id="permRead" ${currentPerms?.read ? 'checked' : ''}>
            <span>Read</span>
          </label>
          <label style="display:flex;align-items:center;gap:6px;font-size:11px;">
            <input type="checkbox" id="permCreate" ${currentPerms?.create ? 'checked' : ''}>
            <span>Create</span>
          </label>
          <label style="display:flex;align-items:center;gap:6px;font-size:11px;">
            <input type="checkbox" id="permEdit" ${currentPerms?.edit ? 'checked' : ''}>
            <span>Edit</span>
          </label>
          <label style="display:flex;align-items:center;gap:6px;font-size:11px;">
            <input type="checkbox" id="permDelete" ${currentPerms?.delete ? 'checked' : ''}>
            <span>Delete</span>
          </label>
          <label style="display:flex;align-items:center;gap:6px;font-size:11px;">
            <input type="checkbox" id="permViewAll" ${currentPerms?.viewAll ? 'checked' : ''}>
            <span>View All</span>
          </label>
          <label style="display:flex;align-items:center;gap:6px;font-size:11px;">
            <input type="checkbox" id="permModifyAll" ${currentPerms?.modifyAll ? 'checked' : ''}>
            <span>Modify All</span>
          </label>
        </div>
        <div style="display:flex;gap:8px;">
          <button id="confirmObjPerm" style="flex:1;padding:8px;background:#0969da;color:#fff;border:1px solid #0550ae;border-radius:6px;font-size:11px;font-weight:600;cursor:pointer;">Save</button>
          <button id="cancelObjPerm" style="flex:1;padding:8px;background:#fff;color:#24292f;border:1px solid #d0d7de;border-radius:6px;font-size:11px;font-weight:600;cursor:pointer;">Cancel</button>
        </div>
        <div id="objPermStatus" style="margin-top:8px;font-size:11px;"></div>
      </div>
    `;

    document.getElementById("confirmObjPerm").addEventListener("click", () => {
      const targetObj = isEdit ? objName : document.getElementById("objNameInput").value.trim();
      if (!targetObj) {
        document.getElementById("objPermStatus").innerHTML = '<span style="color:#d1242f;">Please enter object name</span>';
        return;
      }

      const perms = {
        read: document.getElementById("permRead").checked,
        create: document.getElementById("permCreate").checked,
        edit: document.getElementById("permEdit").checked,
        delete: document.getElementById("permDelete").checked,
        viewAll: document.getElementById("permViewAll").checked,
        modifyAll: document.getElementById("permModifyAll").checked
      };

      assignObjectPermission(targetObj, perms);
    });

    document.getElementById("cancelObjPerm").addEventListener("click", () => {
      loadUserObjectPermissions(currentUser);
    });
  }

  function assignObjectPermission(objName, perms) {
    const status = document.getElementById("objPermStatus");
    status.innerHTML = '<div class="spinner" style="display:inline-block;width:12px;height:12px;"></div> Saving...';

    getActiveSalesforceTab((tabUrl) => {
      const origin = normalizeOrigin(tabUrl.origin);

      function sendAssign(sid) {
        chrome.runtime.sendMessage({
          type: "ASSIGN_OBJECT_PERM",
          origin,
          sid,
          userId: currentUser.Id,
          objName,
          permissions: perms
        }, (res) => {
          if (!res || !res.ok) {
            status.innerHTML = `<span style="color:#d1242f;">Error: ${res?.error || 'Unknown'}</span>`;
          } else {
            status.innerHTML = '<span style="color:#16a34a;">✓ Saved!</span>';
            setTimeout(() => loadUserObjectPermissions(currentUser), 1000);
          }
        });
      }

      chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
        if (c1?.value) return sendAssign(c1.value);
        const setupOrigin = deriveSetupOrigin(tabUrl.origin);
        chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => sendAssign(c2?.value || null));
      });
    });
  }

  function removeObjectPermission(objName) {
    if (!confirm(`Remove all ${objName} permissions for ${currentUser.Name}?`)) return;

    const status = document.getElementById("userObjectPermsStatus");
    status.innerHTML = '<div class="spinner" style="display:inline-block;width:12px;height:12px;"></div> Removing...';

    getActiveSalesforceTab((tabUrl) => {
      const origin = normalizeOrigin(tabUrl.origin);

      function sendRemove(sid) {
        chrome.runtime.sendMessage({
          type: "REMOVE_OBJECT_PERM",
          origin,
          sid,
          userId: currentUser.Id,
          objName
        }, (res) => {
          if (!res || !res.ok) {
            status.innerHTML = `<span style="color:#d1242f;">Error: ${res?.error || 'Unknown'}</span>`;
          } else {
            status.innerHTML = '<span style="color:#16a34a;">✓ Removed!</span>';
            setTimeout(() => {
              status.innerHTML = '';
              loadUserObjectPermissions(currentUser);
            }, 1000);
          }
        });
      }

      chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
        if (c1?.value) return sendRemove(c1.value);
        const setupOrigin = deriveSetupOrigin(tabUrl.origin);
        chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => sendRemove(c2?.value || null));
      });
    });
  }

  // Object permissions search
  document.getElementById("objectPermsSearchInput")?.addEventListener("input", (e) => {
    const q = e.target.value.toLowerCase();
    if (!userAllPermissions) return;
    const filtered = userAllPermissions.filter(op => op.SobjectType.toLowerCase().includes(q));
    renderUserObjectPermissions(filtered);
  });

  // Open User Tab Permissions
  function openUserTabPermissions(user) {
    currentUser = user;
    hideAllUserViews();
    userTabPermsView.style.display = "flex";

    document.getElementById("userTabPermsTitle").textContent = `${user.Name} - Tab Permissions`;
    document.getElementById("userTabPermsList").innerHTML = '<div class="spinner"></div>';

    loadUserTabPermissions(user);
  }

  function loadUserTabPermissions(user) {
    getActiveSalesforceTab((tabUrl) => {
      const origin = normalizeOrigin(tabUrl.origin);

      function tryFetch(sid) {
        chrome.runtime.sendMessage({
          type: "FETCH_USER_TAB_PERMS",
          origin,
          sid,
          userId: user.Id
        }, (res) => {
          if (res && res.ok) {
            renderUserTabPermissions(res.records);
          } else {
            document.getElementById("userTabPermsStatus").innerHTML = `<span style="color:#d1242f;">Error: ${res?.error || 'Unknown'}</span>`;
          }
        });
      }

      chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
        if (c1?.value) return tryFetch(c1.value);
        const setupOrigin = deriveSetupOrigin(tabUrl.origin);
        chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => tryFetch(c2?.value || null));
      });
    });
  }

  function renderUserTabPermissions(records) {
    const list = document.getElementById("userTabPermsList");
    if (records.length === 0) {
      list.innerHTML = '<div style="color:#8c959f;font-size:11px;padding:8px;">No tab permissions</div>';
    } else {
      list.innerHTML = records.map(tp => {
        const available = tp.PermissionsAvailable ? 'Available' : 'Hidden';
        const color = tp.PermissionsAvailable ? '#16a34a' : '#8c959f';
        return `
        <div style="padding:8px;background:#fff;border:1px solid #d0d7de;border-radius:6px;display:flex;justify-content:space-between;align-items:center;">
          <div>
            <div style="font-size:12px;color:#24292f;font-weight:600;">${tp.Name}</div>
            <div style="font-size:9px;color:#8c959f;margin-top:2px;">From: ${tp.PermissionSetLabel || 'Profile'}</div>
          </div>
          <span style="font-size:10px;color:${color};font-weight:600;">${available}</span>
        </div>
        `;
      }).join('');
    }
  }

  // Open User Field Permissions
  function openUserFieldPermissions(user) {
    currentUser = user;
    hideAllUserViews();
    userFieldPermsView.style.display = "flex";

    document.getElementById("userFieldPermsTitle").textContent = `${user.Name} - Field Permissions`;
    document.getElementById("userFieldPermsList").innerHTML = '<div class="spinner"></div>';

    loadUserFieldPermissions(user);
  }

  function loadUserFieldPermissions(user) {
    getActiveSalesforceTab((tabUrl) => {
      const origin = normalizeOrigin(tabUrl.origin);

      function tryFetch(sid) {
        chrome.runtime.sendMessage({
          type: "FETCH_USER_FIELD_PERMS",
          origin,
          sid,
          userId: user.Id
        }, (res) => {
          if (res && res.ok) {
            userAllPermissions = res.records;
            renderUserFieldPermissions(res.records);
          } else {
            document.getElementById("userFieldPermsStatus").innerHTML = `<span style="color:#d1242f;">Error: ${res?.error || 'Unknown'}</span>`;
          }
        });
      }

      chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
        if (c1?.value) return tryFetch(c1.value);
        const setupOrigin = deriveSetupOrigin(tabUrl.origin);
        chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => tryFetch(c2?.value || null));
      });
    });
  }

  function renderUserFieldPermissions(records) {
    const list = document.getElementById("userFieldPermsList");
    if (records.length === 0) {
      list.innerHTML = '<div style="color:#8c959f;font-size:11px;padding:8px;">No field permissions</div>';
    } else {
      list.innerHTML = records.map(fp => {
        const perms = [];
        if (fp.PermissionsRead) perms.push('Read');
        if (fp.PermissionsEdit) perms.push('Edit');

        return `
        <div style="padding:8px;background:#fff;border:1px solid #d0d7de;border-radius:6px;">
          <div style="font-size:12px;color:#24292f;font-weight:600;">${fp.Field}</div>
          <div style="font-size:10px;color:#57606a;">${perms.join(', ') || 'No permissions'}</div>
          <div style="font-size:9px;color:#8c959f;margin-top:2px;">From: ${fp.PermissionSetLabel || 'Profile'}</div>
        </div>
        `;
      }).join('');
    }
  }

  // Field permissions search
  document.getElementById("fieldPermsSearchInput")?.addEventListener("input", (e) => {
    const q = e.target.value.toLowerCase();
    if (!userAllPermissions) return;
    const filtered = userAllPermissions.filter(fp => fp.Field.toLowerCase().includes(q));
    renderUserFieldPermissions(filtered);
  });

  // Helper to hide all user views
  // Profile FLS Object Search
  document.getElementById("profileFLSObjectSearchInput")?.addEventListener("input", (e) => {
    const q = e.target.value.toLowerCase().trim();
    const items = profileFLSObjectsList.querySelectorAll(".fls-obj-item");
    items.forEach(item => {
      const name = item.dataset.name.toLowerCase();
      const label = item.querySelector(".site-name")?.textContent.toLowerCase() || "";
      item.style.display = (!q || name.includes(q) || label.includes(q)) ? "flex" : "none";
    });
  });

  // Profile FLS Field Search
  document.getElementById("profileFLSFieldSearchInput")?.addEventListener("input", (e) => {
    const q = e.target.value.toLowerCase().trim();
    const items = profileFLSFieldsList.querySelectorAll(".fls-field-item");
    items.forEach(item => {
      const name = item.dataset.field.toLowerCase();
      item.style.display = (!q || name.includes(q)) ? "flex" : "none";
    });
  });

  // FLS "Apply to All" handled by newer listeners below

  function openProfileFLSObjectsView(profile) {
    currentProfile = profile;
    hideAllProfileViews();
    profileFLSObjectsView.style.display = "flex";

    document.getElementById("profileFLSObjectsTitle").textContent = `${profile.Name} - Select Object`;
    profileFLSObjectsList.innerHTML = '<div class="spinner"></div>';

    loadProfileFLSObjects();
  }

  function loadProfileFLSObjects() {
    // Fetch all object names
    fetchAllObjectNamesForAutocomplete((objects) => {
      allObjectsData = objects;
      renderProfileFLSObjects(objects);
    });
  }

  function renderProfileFLSObjects(objects) {
    if (!objects || objects.length === 0) {
      profileFLSObjectsList.innerHTML = '<div style="color:#8c959f;padding:10px;">No objects found.</div>';
      return;
    }

    profileFLSObjectsList.innerHTML = objects.map(obj => {
      const label = obj.label || obj.name || "Unknown";
      const name = obj.name || "Unknown";
      const initials = label.substring(0, 2).toUpperCase();
      return `
      <div class="fls-obj-item" data-name="${name}" style="padding:10px; background:#fff; border:1px solid #d0d7de; border-radius:8px; cursor:pointer; display:flex; align-items:center; gap:12px; transition:all 0.1s; margin-bottom:6px;">
        <div class="site-icon" style="background:#0969da; width:30px; height:30px; font-size:12px;">${initials}</div>
        <div style="flex:1;">
          <div class="site-name" style="font-size:13px; font-weight:600; color:#24292f;">${label}</div>
          <div style="font-size:10px; color:#64748b;">${name}</div>
        </div>
        <i class="fa fa-angle-right" style="color:#8c959f;"></i>
      </div>
    `}).join('');

    profileFLSObjectsList.querySelectorAll(".fls-obj-item").forEach(item => {
      item.addEventListener("click", () => {
        openProfileFLSFieldsView(item.dataset.name);
      });
    });
  }

  function openProfileFLSFieldsView(objectName, backTarget = 'flsObjects') {
    flsFieldsBackTarget = backTarget;
    currentObjectNameFLS = objectName;
    hideAllProfileViews();
    profileFLSFieldsView.style.display = "flex";
    document.getElementById("profileFLSFieldsTitle").textContent = `${objectName} - Field Permissions`;
    profileFLSFieldsList.innerHTML = '<div class="spinner"></div>';
    profileFLSStatus.innerHTML = '';
    initialFLSRecords = [];

    // Select all checkboxes reset...
    const allRead = document.getElementById("flsAllRead");
    const allEdit = document.getElementById("flsAllEdit");
    if (allRead) allRead.checked = false;
    if (allEdit) allEdit.checked = false;

    loadProfileFLSFields(objectName);
  }

  function loadProfileFLSFields(objectName) {
    getActiveSalesforceTab((tabUrl) => {
      const origin = normalizeOrigin(tabUrl.origin);

      function fetchData(sid) {
        chrome.runtime.sendMessage({
          type: "FETCH_PROFILE_FLS",
          origin,
          sid,
          profileId: currentProfile.Id,
          objectName
        }, (res) => {
          if (res && res.ok) {
            initialFLSRecords = JSON.parse(JSON.stringify(res.records)); // Deep copy
            renderProfileFLSFields(res.records);
          } else {
            profileFLSFieldsList.innerHTML = `<div style="color:#d1242f;padding:10px;">Error: ${res?.error || 'Unknown'}</div>`;
          }
        });
      }

      chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
        if (c1?.value) return fetchData(c1.value);
        const setupOrigin = deriveSetupOrigin(tabUrl.origin);
        chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => fetchData(c2?.value || null));
      });
    });
  }

  function renderProfileFLSFields(records) {
    if (!records || records.length === 0) {
      profileFLSFieldsList.innerHTML = '<div style="color:#8c959f;padding:20px;text-align:center;font-size:12px;">No permissionsable fields found.</div>';
      return;
    }

    profileFLSFieldsList.innerHTML = records.map(f => {
      const fieldApiName = f.Field.split('.')[1];
      const fieldLabel = f.Label || fieldApiName;
      return `
      <div class="fls-field-row" data-field="${f.Field}" style="display:flex; align-items:center; border-bottom:1px solid #d0d7de; font-size:11px; min-height:42px; background:#fff;">
        <div style="flex:1; padding:8px 10px; overflow:hidden;">
          <div style="font-weight:600; color:#24292f; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${fieldLabel}</div>
          <div style="font-size:9px; color:#64748b; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${fieldApiName}</div>
        </div>
        <div style="width:65px; padding:8px; text-align:center; border-left:1px solid #d0d7de; flex-shrink:0;">
          <input type="checkbox" class="fls-read" ${f.PermissionsRead ? 'checked' : ''} style="cursor:pointer; width:15px; height:15px;">
        </div>
        <div style="width:65px; padding:8px; text-align:center; border-left:1px solid #d0d7de; flex-shrink:0;">
          <input type="checkbox" class="fls-edit" ${f.PermissionsEdit ? 'checked' : ''} style="cursor:pointer; width:15px; height:15px;">
        </div>
      </div>
    `}).join('');

    // Add row hover effect
    profileFLSFieldsList.querySelectorAll(".fls-field-row").forEach(row => {
      row.addEventListener("mouseenter", () => row.style.background = "#f6f8fa");
      row.addEventListener("mouseleave", () => row.style.background = "#fff");
    });
  }

  document.getElementById("saveProfileFLSBtn")?.addEventListener("click", () => {
    const fieldRows = profileFLSFieldsList.querySelectorAll(".fls-field-row");
    const currentStates = Array.from(fieldRows).map(row => ({
      Field: row.dataset.field,
      PermissionsRead: row.querySelector(".fls-read").checked,
      PermissionsEdit: row.querySelector(".fls-edit").checked
    }));

    // Compare with initial state to find ONLY changed fields
    const updates = currentStates.filter(curr => {
      const init = initialFLSRecords.find(i => i.Field === curr.Field);
      if (!init) return curr.PermissionsRead || curr.PermissionsEdit; // New permissions
      return curr.PermissionsRead !== init.PermissionsRead || curr.PermissionsEdit !== init.PermissionsEdit;
    });

    if (updates.length === 0) {
      profileFLSStatus.innerHTML = '<span style="color:#64748b;">No changes detected.</span>';
      setTimeout(() => { profileFLSStatus.innerHTML = ''; }, 2000);
      return;
    }

    saveProfileFLS(updates);
  });

  function saveProfileFLS(updates) {
    profileFLSStatus.innerHTML = '<div class="spinner" style="display:inline-block;width:12px;height:12px;"></div> Saving...';

    getActiveSalesforceTab((tabUrl) => {
      const origin = normalizeOrigin(tabUrl.origin);

      function sendRequest(sid) {
        chrome.runtime.sendMessage({
          type: "UPDATE_PROFILE_FLS",
          origin,
          sid,
          profileId: currentProfile.Id,
          objectName: currentObjectNameFLS,
          updates
        }, (res) => {
          if (res && res.ok) {
            console.log(" Save successful, going back...");
            profileFLSStatus.innerHTML = res.warning ?
              `<span style="color:#ca8a04; font-weight:600;">⚠ Partial Success: ${res.warning}</span>` :
              '<span style="color:#16a34a; font-weight:600;">✓ Saved!</span>';

            setTimeout(() => {
              profileFLSStatus.innerHTML = '';
              // FORCE NAVIGATION BACK
              if (profileFLSFieldsView) profileFLSFieldsView.style.display = "none";
              if (profileFLSObjectsView) {
                profileFLSObjectsView.style.display = "flex";
                console.log("🔙 Navigated back to Objects View");
              }
            }, res.warning ? 3000 : 1000);
          } else {
            console.error("❌ Save failed:", res?.error);
            profileFLSStatus.innerHTML = `<span style="color:#d1242f;">Error: ${res?.error || 'Unknown'}</span>`;
          }
        });
      }

      chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
        if (c1?.value) return sendRequest(c1.value);
        const setupOrigin = deriveSetupOrigin(tabUrl.origin);
        chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => sendRequest(c2?.value || null));
      });
    });
  }

  // Global listener for Back Buttons (more robust)
  window.backToFLSObjects = () => {
    console.log("🔙 backToFLSObjects executed");
    if (profileFLSFieldsView) profileFLSFieldsView.style.display = "none";
    if (flsFieldsBackTarget === 'lightningPages') {
      if (profileLightningPagesView) profileLightningPagesView.style.display = "flex";
    } else {
      if (profileFLSObjectsView) profileFLSObjectsView.style.display = "flex";
    }
    if (profileFLSStatus) profileFLSStatus.innerHTML = '';
  };

  window.backToProfilesFromFLS = () => {
    console.log("🔙 backToProfilesFromFLS executed");
    hideAllProfileViews();
    if (profilesMainView) profilesMainView.style.display = "block";
  };

  // Re-attach listeners just in case delegation is failing
  document.addEventListener("click", (e) => {
    const flsBack = e.target.closest("#backToFLSObjects");
    if (flsBack) {
      e.preventDefault();
      e.stopPropagation();
      window.backToFLSObjects();
    }
    const profBack = e.target.closest("#backToProfilesFromFLSObj");
    if (profBack) {
      e.preventDefault();
      e.stopPropagation();
      window.backToProfilesFromFLS();
    }
  }, true); // Use capture phase

  function hideAllProfileViews() {
    profilesMainView.style.display = "none";
    profileApexPermsView.style.display = "none";
    profileObjectPermsView.style.display = "none";
    profileTabPermsView.style.display = "none";
    if (profileFLSObjectsView) profileFLSObjectsView.style.display = "none";
    if (profileFLSFieldsView) profileFLSFieldsView.style.display = "none";
    if (profileLightningPagesView) profileLightningPagesView.style.display = "none";
    if (assignLightningPageView) assignLightningPageView.style.display = "none";
    if (profileAppPermsView) profileAppPermsView.style.display = "none";
    if (profileRTAccessView) profileRTAccessView.style.display = "none";
    if (profileSysPermsView) profileSysPermsView.style.display = "none";
  }

  // Back buttons for permission views
  document.getElementById("backToUsersFromApex")?.addEventListener("click", () => {
    hideAllUserViews();
    usersMainView.style.display = "block";
  });

  document.getElementById("backToUsersFromObject")?.addEventListener("click", () => {
    hideAllUserViews();
    usersMainView.style.display = "block";
  });

  document.getElementById("backToUsersFromTab")?.addEventListener("click", () => {
    hideAllUserViews();
    usersMainView.style.display = "block";
  });

  document.getElementById("backToUsersFromField")?.addEventListener("click", () => {
    hideAllUserViews();
    usersMainView.style.display = "block";
  });

  // Profile FLS Field Search
  document.getElementById("profileFLSFieldSearchInput")?.addEventListener("input", (e) => {
    const q = e.target.value.toLowerCase().trim();
    const rows = profileFLSFieldsList.querySelectorAll(".fls-field-row");
    rows.forEach(row => {
      const name = row.dataset.field.toLowerCase();
      const labelDiv = row.querySelector("div:first-child");
      const label = labelDiv ? labelDiv.textContent.toLowerCase() : "";
      row.style.display = (!q || name.includes(q) || label.includes(q)) ? "flex" : "none";
    });
  });

  // Profile FLS Select All
  document.getElementById("flsAllRead")?.addEventListener("change", (e) => {
    const checked = e.target.checked;
    const rows = profileFLSFieldsList.querySelectorAll(".fls-field-row");
    rows.forEach(row => {
      if (row.style.display !== 'none') {
        const cb = row.querySelector(".fls-read");
        if (cb) cb.checked = checked;
      }
    });
  });

  document.getElementById("flsAllEdit")?.addEventListener("change", (e) => {
    const checked = e.target.checked;
    const rows = profileFLSFieldsList.querySelectorAll(".fls-field-row");
    rows.forEach(row => {
      if (row.style.display !== 'none') {
        const cb = row.querySelector(".fls-edit");
        if (cb) cb.checked = checked;
      }
    });
  });

  function openProfileApexPermissions(profile) {
    currentProfile = profile;

    // Directly open Salesforce Setup page for Apex Class Access Edit
    getActiveSalesforceTab((tabUrl) => {
      const origin = tabUrl.origin;
      // Use the exact URL format for editing Apex Class permissions
      const setupOrigin = deriveSetupOrigin(origin);
      const setupUrl = `${setupOrigin}/lightning/setup/EnhancedProfiles/page?address=%2F_ui%2Fsystem%2Fuser%2FProfileApexClassPermissionEdit%2Fe%3Fprofile_id%3D${profile.Id}%26retURL%3D%252F${profile.Id}%253Fs%253DApexClassAccess`;
      chrome.tabs.create({ url: setupUrl });
    });
  }

  function loadProfileApexPermissions(profile) {
    getActiveSalesforceTab((tabUrl) => {
      const origin = normalizeOrigin(tabUrl.origin);

      function tryFetch(sid) {
        chrome.runtime.sendMessage({
          type: "FETCH_PROFILE_APEX_PERMS",
          origin,
          sid,
          profileId: profile.Id
        }, (res) => {
          if (res && res.ok) {
            renderProfileApexPermissions(res.records);
          } else {
            document.getElementById("profileApexPermsStatus").innerHTML = `<span style="color:#d1242f;">Error: ${res?.error || 'Unknown'}</span>`;
          }
        });
      }

      chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
        if (c1?.value) return tryFetch(c1.value);
        const setupOrigin = deriveSetupOrigin(tabUrl.origin);
        chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => tryFetch(c2?.value || null));
      });
    });
  }

  function renderProfileApexPermissions(records) {
    const list = document.getElementById("profileApexPermsList");

    // Add search input at top
    let html = `
      <div style="margin-bottom:10px;">
        <input 
          type="text" 
          id="apexPermSearchInput" 
          placeholder="Search Apex classes..." 
          style="width:100%;padding:8px;border:1px solid #d0d7de;border-radius:6px;font-size:11px;"
        />
      </div>
    `;

    if (records.length === 0) {
      html += '<div style="color:#8c959f;font-size:11px;padding:8px;">No Apex class permissions assigned</div>';
    } else {
      html += '<div id="apexPermissionsList">' + records.map(ap => `
        <div class="apex-perm-item" data-name="${ap.Name.toLowerCase()}" style="padding:8px;background:#fff;border:1px solid #d0d7de;border-radius:6px;display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <div style="font-size:12px;color:#24292f;font-weight:600;">${ap.Name}</div>
          <button class="remove-profile-apex" data-class="${ap.SetupEntityId}" data-name="${ap.Name}" style="background:#ffeef0;color:#d1242f;border:1px solid #fcc;padding:3px 8px;border-radius:4px;font-size:10px;cursor:pointer;">Remove</button>
        </div>
      `).join('') + '</div>';
    }

    // Add buttons
    html += `
      <div style="display:flex;gap:8px;margin-top:10px;">
        <button id="editApexInSalesforceBtn" style="flex:1;padding:10px;background:#0969da;color:#fff;border:1px solid #0550ae;border-radius:6px;font-size:12px;font-weight:600;cursor:pointer;">
          ✏️ Edit in Salesforce
        </button>
      </div>
      <div style="margin-top:8px;padding:8px;background:#fff3cd;border:1px solid #ffc107;border-radius:6px;font-size:10px;color:#856404;">
        ℹ️ Note: Due to Salesforce API limitations, Apex class permissions for Profiles must be managed in Salesforce Setup. Click "Edit in Salesforce" to open the Profile's Apex Class Access page.
      </div>
    `;

    list.innerHTML = html;

    // Add search functionality
    const searchInput = document.getElementById("apexPermSearchInput");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        const query = e.target.value.toLowerCase().trim();
        const items = list.querySelectorAll(".apex-perm-item");

        items.forEach(item => {
          const name = item.dataset.name;
          if (!query || name.includes(query)) {
            item.style.display = "flex";
          } else {
            item.style.display = "none";
          }
        });
      });
    }

    // Edit in Salesforce button
    document.getElementById("editApexInSalesforceBtn").addEventListener("click", () => {
      getActiveSalesforceTab((tabUrl) => {
        const origin = tabUrl.origin;
        const setupUrl = `${origin}/lightning/setup/EnhancedProfiles/page?address=%2F${currentProfile.Id}%3Fs%3DApexClassAccess`;
        chrome.tabs.create({ url: setupUrl });
      });
    });

    // Remove listeners (these might not work due to API limitations, but keep for now)
    list.querySelectorAll(".remove-profile-apex").forEach(btn => {
      btn.addEventListener("click", () => {
        void (
          `⚠️ Cannot Remove via Extension\n\n` +
          `Due to Salesforce API limitations, Apex class permissions for Profiles cannot be removed programmatically.\n\n` +
          `Please use "Edit in Salesforce" button to manage permissions.`
        );
      });
    });
  }

  function showProfileApexMultiSelector() {
    const list = document.getElementById("profileApexPermsList");

    console.log("showProfileApexMultiSelector called");

    // Show loading state
    list.innerHTML = `
      <div style="text-align:center;padding:20px;">
        <div class="spinner" style="display:inline-block;"></div>
        <div style="margin-top:10px;font-size:11px;color:#57606a;">Loading Apex classes...</div>
      </div>
    `;

    // Fetch all apex classes and current permissions
    getActiveSalesforceTab((tabUrl) => {
      const origin = normalizeOrigin(tabUrl.origin);

      function fetchData(sid) {
        console.log("Fetching all apex classes...");

        // Fetch all apex classes
        chrome.runtime.sendMessage({
          type: "FETCH_ALL_APEX_CLASSES",
          origin,
          sid
        }, (allClassesRes) => {
          console.log("All classes response:", allClassesRes);

          if (!allClassesRes || !allClassesRes.ok) {
            list.innerHTML = `<div style="color:#d1242f;padding:10px;">Error loading classes: ${allClassesRes?.error || 'Unknown'}</div>`;
            return;
          }

          console.log("Fetching profile apex permissions...");

          // Fetch current permissions
          chrome.runtime.sendMessage({
            type: "FETCH_PROFILE_APEX_PERMS",
            origin,
            sid,
            profileId: currentProfile.Id
          }, (permsRes) => {
            console.log("Permissions response:", permsRes);

            if (!permsRes || !permsRes.ok) {
              list.innerHTML = `<div style="color:#d1242f;padding:10px;">Error loading permissions: ${permsRes?.error || 'Unknown'}</div>`;
              return;
            }

            console.log("Rendering dual list UI with:", allClassesRes.records.length, "classes and", permsRes.records.length, "enabled");
            renderDualListUI(allClassesRes.records, permsRes.records);
          });
        });
      }

      chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
        if (c1?.value) return fetchData(c1.value);
        const setupOrigin = deriveSetupOrigin(tabUrl.origin);
        chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => fetchData(c2?.value || null));
      });
    });
  }

  function renderDualListUI(allClasses, enabledPerms) {
    const list = document.getElementById("profileApexPermsList");

    // Get enabled class IDs
    const enabledIds = new Set(enabledPerms.map(p => p.SetupEntityId));

    // Separate available and enabled
    const availableClasses = allClasses.filter(cls => !enabledIds.has(cls.Id));
    const enabledClasses = enabledPerms;

    list.innerHTML = `
      <div style="background:#f6f8fa;padding:12px;border-radius:6px;">
        <div style="display:grid;grid-template-columns:1fr auto 1fr;gap:10px;margin-bottom:10px;">
          
          <!-- Available Classes (Left) -->
          <div>
            <div style="font-size:11px;font-weight:600;color:#57606a;margin-bottom:6px;">AVAILABLE APEX CLASSES</div>
            <select id="availableApexList" multiple size="15" style="width:100%;padding:4px;border:1px solid #d0d7de;border-radius:6px;font-size:11px;background:#fff;">
              ${availableClasses.map(cls => `<option value="${cls.Id}">${cls.Name}</option>`).join('')}
            </select>
          </div>
          
          <!-- Add/Remove Buttons (Center) -->
          <div style="display:flex;flex-direction:column;justify-content:center;gap:8px;padding-top:20px;">
            <button id="addApexBtn" title="Add selected classes" style="padding:8px 12px;background:#0969da;color:#fff;border:1px solid #0550ae;border-radius:6px;font-size:11px;font-weight:600;cursor:pointer;">Add →</button>
            <button id="removeApexBtn" title="Remove selected classes" style="padding:8px 12px;background:#fff;color:#24292f;border:1px solid #d0d7de;border-radius:6px;font-size:11px;font-weight:600;cursor:pointer;">← Remove</button>
          </div>
          
          <!-- Enabled Classes (Right) -->
          <div>
            <div style="font-size:11px;font-weight:600;color:#57606a;margin-bottom:6px;">ENABLED APEX CLASSES</div>
            <select id="enabledApexList" multiple size="15" style="width:100%;padding:4px;border:1px solid #d0d7de;border-radius:6px;font-size:11px;background:#fff;">
              ${enabledClasses.map(cls => `<option value="${cls.SetupEntityId}">${cls.Name}</option>`).join('')}
            </select>
          </div>
          
        </div>
        
        <div style="display:flex;gap:8px;margin-top:10px;">
          <button id="saveDualListBtn" style="flex:1;padding:10px;background:#16a34a;color:#fff;border:1px solid #15803d;border-radius:6px;font-size:12px;font-weight:600;cursor:pointer;">Save</button>
          <button id="cancelDualListBtn" style="flex:1;padding:10px;background:#fff;color:#24292f;border:1px solid #d0d7de;border-radius:6px;font-size:12px;font-weight:600;cursor:pointer;">Cancel</button>
        </div>
        
        <div id="dualListStatus" style="margin-top:8px;font-size:11px;text-align:center;"></div>
      </div>
    `;

    // Add event listeners
    const availableList = document.getElementById("availableApexList");
    const enabledList = document.getElementById("enabledApexList");
    const addBtn = document.getElementById("addApexBtn");
    const removeBtn = document.getElementById("removeApexBtn");
    const saveBtn = document.getElementById("saveDualListBtn");
    const cancelBtn = document.getElementById("cancelDualListBtn");

    // Add button - move from available to enabled
    addBtn.addEventListener("click", () => {
      const selected = Array.from(availableList.selectedOptions);
      selected.forEach(option => {
        enabledList.appendChild(option);
      });
    });

    // Remove button - move from enabled to available
    removeBtn.addEventListener("click", () => {
      const selected = Array.from(enabledList.selectedOptions);
      selected.forEach(option => {
        availableList.appendChild(option);
      });
    });

    // Save button
    saveBtn.addEventListener("click", () => {
      const status = document.getElementById("dualListStatus");

      // Get all enabled class IDs
      const newEnabledIds = Array.from(enabledList.options).map(opt => opt.value);
      const originalEnabledIds = enabledPerms.map(p => p.SetupEntityId);

      // Find what to add and remove
      const toAdd = newEnabledIds.filter(id => !originalEnabledIds.includes(id));
      const toRemove = originalEnabledIds.filter(id => !newEnabledIds.includes(id));

      if (toAdd.length === 0 && toRemove.length === 0) {
        status.innerHTML = '<span style="color:#856404;">No changes to save</span>';
        return;
      }

      status.innerHTML = `<div class="spinner" style="display:inline-block;width:12px;height:12px;"></div> Saving changes...`;

      // Process adds and removes
      processDualListChanges(toAdd, toRemove, status);
    });

    // Cancel button
    cancelBtn.addEventListener("click", () => {
      loadProfileApexPermissions(currentProfile);
    });
  }

  function processDualListChanges(toAdd, toRemove, statusElement) {
    getActiveSalesforceTab((tabUrl) => {
      const origin = normalizeOrigin(tabUrl.origin);

      function processChanges(sid) {
        const promises = [];

        // Add new classes
        if (toAdd.length > 0) {
          promises.push(
            new Promise((resolve, reject) => {
              chrome.runtime.sendMessage({
                type: "ASSIGN_PROFILE_APEX_PERMS",
                origin,
                sid,
                profileId: currentProfile.Id,
                classNames: toAdd
              }, (res) => {
                if (res && res.ok) resolve();
                else reject(res?.error || 'Failed to add classes');
              });
            })
          );
        }

        // Remove classes
        toRemove.forEach(classId => {
          promises.push(
            new Promise((resolve, reject) => {
              chrome.runtime.sendMessage({
                type: "REMOVE_PROFILE_APEX_PERM",
                origin,
                sid,
                profileId: currentProfile.Id,
                className: classId
              }, (res) => {
                if (res && res.ok) resolve();
                else reject(res?.error || 'Failed to remove class');
              });
            })
          );
        });

        Promise.all(promises)
          .then(() => {
            statusElement.innerHTML = '<span style="color:#16a34a;">✓ Changes saved successfully!</span>';
            setTimeout(() => {
              loadProfileApexPermissions(currentProfile);
            }, 1500);
          })
          .catch(err => {
            statusElement.innerHTML = `<span style="color:#d1242f;">Error: ${err}</span>`;
          });
      }

      chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
        if (c1?.value) return processChanges(c1.value);
        const setupOrigin = deriveSetupOrigin(tabUrl.origin);
        chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => processChanges(c2?.value || null));
      });
    });
  }

  function removeProfileApexPermission(className) {
    const status = document.getElementById("profileApexPermsStatus");
    status.innerHTML = '<div class="spinner" style="display:inline-block;width:12px;height:12px;"></div> Removing...';

    getActiveSalesforceTab((tabUrl) => {
      const origin = normalizeOrigin(tabUrl.origin);

      function sendRemove(sid) {
        chrome.runtime.sendMessage({
          type: "REMOVE_PROFILE_APEX_PERM",
          origin,
          sid,
          profileId: currentProfile.Id,
          className
        }, (res) => {
          if (!res || !res.ok) {
            status.innerHTML = `<span style="color:#d1242f;">Error: ${res?.error || 'Unknown'}</span>`;
          } else {
            status.innerHTML = '<span style="color:#16a34a;">✓ Removed!</span>';
            // Immediately refresh the list
            setTimeout(() => {
              status.innerHTML = '';
              loadProfileApexPermissions(currentProfile);
            }, 500);
          }
        });
      }

      chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
        if (c1?.value) return sendRemove(c1.value);
        const setupOrigin = deriveSetupOrigin(tabUrl.origin);
        chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => sendRemove(c2?.value || null));
      });
    });
  }

  let objectPermissionSourceView = 'profileObjectPermsView';

  function openProfileObjectPermissions(profile, filterObjName = '') {
    currentProfile = profile;
    objectPermissionSourceView = 'profileObjectPermsView';
    hideAllProfileViews();
    profileObjectPermsView.style.display = "flex";

    document.getElementById("profileObjectPermsTitle").textContent = `${profile.Name} - Object Permissions`;
    document.getElementById("profileObjectPermsList").innerHTML = '<div class="spinner"></div>';

    loadProfileObjectPermissions(profile, filterObjName);
  }

  function loadProfileObjectPermissions(profile, filterObjName = '') {
    getActiveSalesforceTab((tabUrl) => {
      const origin = normalizeOrigin(tabUrl.origin);

      function tryFetch(sid) {
        chrome.runtime.sendMessage({
          type: "FETCH_PROFILE_OBJECT_PERMS",
          origin,
          sid,
          profileId: profile.Id
        }, (res) => {
          if (res && res.ok) {
            profileAllPermissions = res.records;
            renderProfileObjectPermissions(res.records, filterObjName);
          } else {
            document.getElementById("profileObjectPermsStatus").innerHTML = `<span style="color:#d1242f;">Error: ${res?.error || 'Unknown'}</span>`;
          }
        });
      }

      chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
        if (c1?.value) return tryFetch(c1.value);
        const setupOrigin = deriveSetupOrigin(tabUrl.origin);
        chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => tryFetch(c2?.value || null));
      });
    });
  }

  function renderProfileObjectPermissions(records, filterObjName = '') {
    const list = document.getElementById("profileObjectPermsList");

    // Add search input and assign button side-by-side at top
    let html = `
      <div style="display:flex;gap:8px;margin-bottom:10px;">
        <input 
          type="text" 
          id="objPermSearchInput" 
          placeholder="Search objects..." 
          value="${filterObjName || ''}"
          style="flex:1;padding:8px;border:1px solid #d0d7de;border-radius:6px;font-size:11px;"
        />
        <button id="addMultipleObjBtn" style="padding:8px 12px;background:#dcfce7;color:#16a34a;border:1px solid #bbf7d0;border-radius:6px;font-size:11px;font-weight:600;cursor:pointer;">
          + Assign Multiple
        </button>
      </div>
    `;

    if (records.length === 0) {
      html += '<div style="color:#8c959f;font-size:11px;padding:8px;">No object permissions assigned</div>';
    } else {
      html += '<div id="objectPermissionsList">' + records.map(op => {
        const perms = [];
        if (op.PermissionsRead) perms.push('Read');
        if (op.PermissionsCreate) perms.push('Create');
        if (op.PermissionsEdit) perms.push('Edit');
        if (op.PermissionsDelete) perms.push('Delete');
        if (op.PermissionsViewAllRecords) perms.push('View All');
        if (op.PermissionsModifyAllRecords) perms.push('Modify All');

        const isMatch = !filterObjName || op.SobjectType.toLowerCase().includes(filterObjName.toLowerCase());
        const displayStyle = isMatch ? 'block' : 'none';

        return `
        <div class="obj-perm-item" data-name="${op.SobjectType.toLowerCase()}" style="display:${displayStyle};padding:8px;background:#fff;border:1px solid #d0d7de;border-radius:6px;margin-bottom:6px;">
          <div style="display:flex;justify-content:space-between;align-items:start;">
            <div style="flex:1;">
              <div style="font-size:12px;font-weight:600;color:#24292f;margin-bottom:4px;">${op.SobjectType}</div>
              <div style="font-size:10px;color:#57606a;">${perms.join(', ') || 'No permissions'}</div>
            </div>
            <div style="display:flex;gap:4px;margin-left:8px;">
              <button class="edit-profile-obj" data-obj="${op.SobjectType}" data-perms='${JSON.stringify(op)}' style="background:#dbeafe;color:#0969da;border:1px solid #93c5fd;padding:3px 8px;border-radius:4px;font-size:10px;cursor:pointer;">Edit</button>
              <button class="remove-profile-obj" data-obj="${op.SobjectType}" style="background:#ffeef0;color:#d1242f;border:1px solid #fcc;padding:3px 8px;border-radius:4px;font-size:10px;cursor:pointer;">Remove All</button>
            </div>
          </div>
        </div>
        `;
      }).join('') + '</div>';
    }

    // Replace entire list content
    list.innerHTML = html;

    // Add search functionality
    const searchInput = document.getElementById("objPermSearchInput");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        const query = e.target.value.toLowerCase().trim();
        const items = list.querySelectorAll(".obj-perm-item");

        items.forEach(item => {
          const name = item.dataset.name;
          if (!query || name.includes(query)) {
            item.style.display = "block";
          } else {
            item.style.display = "none";
          }
        });
      });
    }

    // Add event listeners for Edit buttons
    list.querySelectorAll(".edit-profile-obj").forEach(btn => {
      btn.addEventListener("click", () => {
        const perms = JSON.parse(btn.dataset.perms);
        showProfileObjectEditor(btn.dataset.obj, perms);
      });
    });

    // Add event listeners for Remove buttons
    list.querySelectorAll(".remove-profile-obj").forEach(btn => {
      btn.addEventListener("click", () => {
        if (confirm(`Remove ALL ${btn.dataset.obj} permissions from ${currentProfile.Name}?\n\nThis will delete the entire ObjectPermissions record.\n\nTo remove specific permissions (e.g., only Delete), use the Edit button instead.`)) {
          removeProfileObjectPermission(btn.dataset.obj);
        }
      });
    });

    // Add event listener for Assign Multiple button - only once
    const addBtn = document.getElementById("addMultipleObjBtn");
    if (addBtn) {
      addBtn.addEventListener("click", () => {
        showProfileObjectMultiSelector();
      });
    }
  }

  function showProfileObjectEditor(objName, currentPerms) {
    const list = document.getElementById("profileObjectPermsList");
    const isEdit = objName !== null;

    // Check if this is Account object - show warning about dependencies
    const isAccount = objName === 'Account';

    list.innerHTML = `
      <div style="background:#f6f8fa;padding:12px;border-radius:6px;margin-bottom:10px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
          <div style="font-size:11px;font-weight:600;color:#57606a;">${isEdit ? 'EDIT' : 'ADD'} OBJECT PERMISSION</div>
          <button id="editorAssignMultipleBtn" style="padding:4px 8px; background:#fff; color:#0969da; border:1px solid #d0d7de; border-radius:4px; font-size:9px; font-weight:600; cursor:pointer;">
            Assign Multiple Objects
          </button>
        </div>
        ${isEdit ?
        `<div style="font-size:13px;font-weight:600;color:#24292f;margin-bottom:8px;">${objName}</div>` :
        `<input type="text" id="profileObjNameInput" placeholder="Enter Object API Name (e.g. Account)" style="width:100%;padding:8px;border:1px solid #d0d7de;border-radius:6px;font-size:12px;margin-bottom:8px;">`
      }
        ${isAccount ? `
          <div style="background:#fff3cd;border:1px solid #ffc107;padding:8px;border-radius:4px;margin-bottom:8px;font-size:10px;color:#856404;">
            ⚠️ Warning: Account permissions may be required by user-level permissions like "Convert Leads" and "Import Personal Contacts". If you get an error, remove those user permissions from the Profile first in Salesforce Setup.
          </div>
        ` : ''}
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px;">
          <label style="display:flex;align-items:center;gap:6px;font-size:11px;">
            <input type="checkbox" id="profilePermRead" ${currentPerms?.PermissionsRead ? 'checked' : ''}>
            <span>Read</span>
          </label>
          <label style="display:flex;align-items:center;gap:6px;font-size:11px;">
            <input type="checkbox" id="profilePermCreate" ${currentPerms?.PermissionsCreate ? 'checked' : ''}>
            <span>Create</span>
          </label>
          <label style="display:flex;align-items:center;gap:6px;font-size:11px;">
            <input type="checkbox" id="profilePermEdit" ${currentPerms?.PermissionsEdit ? 'checked' : ''}>
            <span>Edit</span>
          </label>
          <label style="display:flex;align-items:center;gap:6px;font-size:11px;">
            <input type="checkbox" id="profilePermDelete" ${currentPerms?.PermissionsDelete ? 'checked' : ''}>
            <span>Delete</span>
          </label>
          <label style="display:flex;align-items:center;gap:6px;font-size:11px;">
            <input type="checkbox" id="profilePermViewAll" ${currentPerms?.PermissionsViewAllRecords ? 'checked' : ''}>
            <span>View All</span>
          </label>
          <label style="display:flex;align-items:center;gap:6px;font-size:11px;">
            <input type="checkbox" id="profilePermModifyAll" ${currentPerms?.PermissionsModifyAllRecords ? 'checked' : ''}>
            <span>Modify All</span>
          </label>
        </div>
        <div style="display:flex;gap:8px;">
          <button id="confirmProfileObjPerm" style="flex:1;padding:8px;background:#0969da;color:#fff;border:1px solid #0550ae;border-radius:6px;font-size:11px;font-weight:600;cursor:pointer;">Save</button>
          <button id="cancelProfileObjPerm" style="flex:1;padding:8px;background:#fff;color:#24292f;border:1px solid #d0d7de;border-radius:6px;font-size:11px;font-weight:600;cursor:pointer;">Cancel</button>
        </div>
        <div id="profileObjPermStatus" style="margin-top:8px;font-size:11px;"></div>
      </div>
    `;

    document.getElementById("confirmProfileObjPerm").addEventListener("click", () => {
      const targetObj = isEdit ? objName : document.getElementById("profileObjNameInput").value.trim();
      if (!targetObj) {
        document.getElementById("profileObjPermStatus").innerHTML = '<span style="color:#d1242f;">Please enter object name</span>';
        return;
      }

      const perms = {
        read: document.getElementById("profilePermRead").checked,
        create: document.getElementById("profilePermCreate").checked,
        edit: document.getElementById("profilePermEdit").checked,
        delete: document.getElementById("profilePermDelete").checked,
        viewAll: document.getElementById("profilePermViewAll").checked,
        modifyAll: document.getElementById("profilePermModifyAll").checked
      };

      console.log("Permissions collected from checkboxes:", perms);
      console.log("Checkbox states:", {
        read: document.getElementById("profilePermRead").checked,
        create: document.getElementById("profilePermCreate").checked,
        edit: document.getElementById("profilePermEdit").checked,
        delete: document.getElementById("profilePermDelete").checked,
        viewAll: document.getElementById("profilePermViewAll").checked,
        modifyAll: document.getElementById("profilePermModifyAll").checked
      });

      assignProfileObjectPermission(targetObj, perms);
    });

    document.getElementById("cancelProfileObjPerm").addEventListener("click", () => {
      if (objectPermissionSourceView === 'profileLightningPagesView') {
        openProfileLightningPages(currentProfile);
      } else {
        loadProfileObjectPermissions(currentProfile);
      }
    });

    const multiBtn = document.getElementById("editorAssignMultipleBtn");
    if (multiBtn) {
      multiBtn.addEventListener("click", () => {
        showProfileObjectMultiSelector();
      });
    }
  }

  function showProfileObjectMultiSelector() {
    const list = document.getElementById("profileObjectPermsList");
    list.innerHTML = `
      <div style="background:#f6f8fa;padding:12px;border-radius:6px;margin-bottom:10px;">
        <div style="font-size:11px;font-weight:600;color:#57606a;margin-bottom:8px;">SEARCH & SELECT OBJECTS</div>
        
        <div style="position:relative;margin-bottom:8px;">
          <input 
            type="text" 
            id="profileObjectSearchInput" 
            placeholder="Type to search objects..." 
            style="width:100%;padding:8px;border:1px solid #d0d7de;border-radius:6px;font-size:11px;"
          />
          <div id="profileObjectSuggestions" style="position:absolute;top:100%;left:0;right:0;background:#fff;border:1px solid #d0d7de;border-radius:6px;margin-top:2px;max-height:200px;overflow-y:auto;z-index:9999;display:none;box-shadow:0 4px 12px rgba(0,0,0,0.15);"></div>
        </div>
        
        <div style="font-size:11px;font-weight:600;color:#57606a;margin-bottom:6px;">SELECTED OBJECTS</div>
        <div id="profileSelectedObjects" style="display:flex;flex-wrap:wrap;gap:6px;min-height:40px;padding:8px;background:#fff;border:1px solid #d0d7de;border-radius:6px;margin-bottom:8px;"></div>
        
        <div style="font-size:11px;font-weight:600;color:#57606a;margin-bottom:6px;">SELECT PERMISSIONS</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px;">
          <label style="display:flex;align-items:center;gap:6px;font-size:11px;">
            <input type="checkbox" id="profileMultiPermRead" checked>
            <span>Read</span>
          </label>
          <label style="display:flex;align-items:center;gap:6px;font-size:11px;">
            <input type="checkbox" id="profileMultiPermCreate">
            <span>Create</span>
          </label>
          <label style="display:flex;align-items:center;gap:6px;font-size:11px;">
            <input type="checkbox" id="profileMultiPermEdit">
            <span>Edit</span>
          </label>
          <label style="display:flex;align-items:center;gap:6px;font-size:11px;">
            <input type="checkbox" id="profileMultiPermDelete">
            <span>Delete</span>
          </label>
          <label style="display:flex;align-items:center;gap:6px;font-size:11px;">
            <input type="checkbox" id="profileMultiPermViewAll">
            <span>View All</span>
          </label>
          <label style="display:flex;align-items:center;gap:6px;font-size:11px;">
            <input type="checkbox" id="profileMultiPermModifyAll">
            <span>Modify All</span>
          </label>
        </div>
        
        <div style="display:flex;gap:8px;">
          <button id="confirmMultiObjAssign" style="flex:1;padding:8px;background:#0969da;color:#fff;border:1px solid #0550ae;border-radius:6px;font-size:11px;font-weight:600;cursor:pointer;">Assign Selected</button>
          <button id="cancelMultiObjAssign" style="flex:1;padding:8px;background:#fff;color:#24292f;border:1px solid #d0d7de;border-radius:6px;font-size:11px;font-weight:600;cursor:pointer;">Cancel</button>
        </div>
        <div id="multiObjAssignStatus" style="margin-top:8px;font-size:11px;"></div>
      </div>
    `;

    console.log("🎬 showProfileObjectMultiSelector called, HTML injected");

    // Use setTimeout to ensure DOM is ready
    setTimeout(() => {
      console.log("Initializing autocomplete after DOM ready...");
      initializeObjectAutocomplete();
    }, 100);
  }

  function initializeObjectAutocomplete() {
    console.log("🚀 initializeObjectAutocomplete called");

    const selectedObjects = new Set();
    const searchInput = document.getElementById("profileObjectSearchInput");
    const suggestionsDiv = document.getElementById("profileObjectSuggestions");
    const selectedDiv = document.getElementById("profileSelectedObjects");

    // Safety check
    if (!searchInput) {
      console.error("CRITICAL: objectSearchInput element not found!");
      void ("❌ Error: Search input not found!\n\nPlease close and reopen the panel.");
      return;
    }

    if (!suggestionsDiv) {
      console.error("CRITICAL: objectSuggestions element not found!");
      void ("❌ Error: Suggestions div not found!\n\nPlease close and reopen the panel.");
      return;
    }

    console.log("Elements found:", { searchInput, suggestionsDiv, selectedDiv });

    // Fetch all objects for autocomplete using helper function
    let allObjects = [];
    let objectsLoaded = false;

    searchInput.placeholder = "Loading objects...";
    searchInput.disabled = true;

    // Use the helper function from objects-manager.js
    console.log("🚀 Starting object autocomplete initialization...");

    fetchAllObjectNamesForAutocomplete((objects) => {
      allObjects = objects;
      objectsLoaded = true;
      searchInput.disabled = false;

      console.log("📊 Autocomplete initialized with", allObjects.length, "objects");

      if (allObjects.length > 0) {
        searchInput.placeholder = `Type to search ${allObjects.length} objects...`;
        console.log("Autocomplete ready! Sample objects:", allObjects.slice(0, 10));
        void (` Autocomplete Ready!\n\n${allObjects.length} objects loaded.\n\nTry typing: Account, Contact, User, etc.`);
      } else {
        searchInput.placeholder = "No objects available";
        console.error("No objects loaded for autocomplete");
        void ("❌ No objects loaded!\n\nPlease check:\n1. Are you logged into Salesforce?\n2. Check console (F12) for errors");
      }
    });

    // Search and show suggestions
    console.log("🎧 Attaching input event listener to searchInput");
    console.log("🔍 SearchInput element:", searchInput);
    console.log("📦 SuggestionsDiv element:", suggestionsDiv);

    searchInput.addEventListener("input", (e) => {
      console.log("🎤 ===== INPUT EVENT FIRED! =====");
      const query = e.target.value.trim().toLowerCase();

      console.log("🔍 Search query:", query);
      console.log("📊 Objects loaded:", objectsLoaded, "Total objects:", allObjects.length);
      console.log("🎯 Input element:", searchInput);
      console.log("📦 Suggestions div:", suggestionsDiv);

      if (!query) {
        suggestionsDiv.style.display = "none";
        console.log("Empty query, hiding suggestions");
        return;
      }

      if (!objectsLoaded || allObjects.length === 0) {
        console.warn("️ Objects not loaded yet");
        suggestionsDiv.innerHTML = '<div style="padding:8px 12px;font-size:11px;color:#8c959f;"> Loading objects...</div>';
        suggestionsDiv.style.display = "block";
        console.log("📍 Suggestions div display set to:", suggestionsDiv.style.display);
        return;
      }

      // Filter objects: prioritize starts-with, then contains
      const startsWithMatches = allObjects.filter(obj => {
        const name = (obj.name || "").toLowerCase();
        const label = (obj.label || "").toLowerCase();
        return (name.startsWith(query) || label.startsWith(query)) && !selectedObjects.has(obj.name);
      });

      const containsMatches = allObjects.filter(obj => {
        const name = (obj.name || "").toLowerCase();
        const label = (obj.label || "").toLowerCase();
        return (!name.startsWith(query) && !label.startsWith(query)) &&
          (name.includes(query) || label.includes(query)) &&
          !selectedObjects.has(obj.name);
      });

      const matches = [...startsWithMatches, ...containsMatches].slice(0, 15);

      console.log("🎯 Matches found:", matches.length);
      console.log("📋 Matches:", matches);

      if (matches.length === 0) {
        console.log("No matches for query:", query);
        suggestionsDiv.innerHTML = '<div style="padding:8px 12px;font-size:11px;color:#8c959f;">❌ No objects found</div>';
        suggestionsDiv.style.display = "block";
        console.log("📍 Showing 'no results' message");
        return;
      }

      console.log("Showing", matches.length, "suggestions");
      console.log("🔧 About to render suggestions...");

      suggestionsDiv.innerHTML = matches.map(obj => {
        const objName = obj.name;
        const objLabel = obj.label || obj.name;
        // Highlight matching text in name and label
        const regex = new RegExp(`(${query})`, 'gi');
        const highlightedLabel = objLabel.replace(regex, '<strong style="color:#0969da;">$1</strong>');
        const highlightedName = objName.replace(regex, '<strong style="color:#0969da;">$1</strong>');

        return `
          <div class="object-suggestion" data-object="${objName}" style="padding:8px 12px;cursor:pointer;font-size:11px;border-bottom:1px solid #f6f8fa;transition:background 0.1s;">
            <div style="font-weight:600;color:#24292f;">${highlightedLabel}</div>
            <div style="font-size:9px;color:#57606a;font-family:Courier New, monospace;">${highlightedName}</div>
          </div>
        `;
      }).join('');

      suggestionsDiv.style.display = "block";
      console.log("📍 Suggestions div display set to:", suggestionsDiv.style.display);
      console.log("📍 Suggestions div innerHTML length:", suggestionsDiv.innerHTML.length);
      console.log("📍 Suggestions div position:", suggestionsDiv.getBoundingClientRect());

      // Add click listeners
      suggestionsDiv.querySelectorAll(".object-suggestion").forEach(item => {
        item.addEventListener("mouseenter", () => {
          item.style.background = "#f6f8fa";
        });
        item.addEventListener("mouseleave", () => {
          item.style.background = "#fff";
        });
        item.addEventListener("click", () => {
          addObject(item.dataset.object);
          searchInput.value = "";
          suggestionsDiv.style.display = "none";
        });
      });
    });

    // Close suggestions on outside click
    document.addEventListener("click", (e) => {
      if (!searchInput.contains(e.target) && !suggestionsDiv.contains(e.target)) {
        suggestionsDiv.style.display = "none";
      }
    });

    function addObject(objName) {
      if (selectedObjects.has(objName)) return;

      selectedObjects.add(objName);
      renderSelectedObjects();
    }

    function removeObject(objName) {
      selectedObjects.delete(objName);
      renderSelectedObjects();
    }

    function renderSelectedObjects() {
      if (selectedObjects.size === 0) {
        selectedDiv.innerHTML = '<span style="color:#8c959f;font-size:11px;">No objects selected</span>';
        return;
      }

      selectedDiv.innerHTML = Array.from(selectedObjects).map(objName => `
        <div style="display:flex;align-items:center;gap:4px;background:#dbeafe;color:#0969da;padding:4px 8px;border-radius:4px;font-size:11px;border:1px solid #93c5fd;">
          <span>${objName}</span>
          <button class="remove-chip" data-object="${objName}" style="background:none;border:none;color:#0969da;cursor:pointer;font-size:14px;line-height:1;padding:0 2px;">×</button>
        </div>
      `).join('');

      // Add remove listeners
      selectedDiv.querySelectorAll(".remove-chip").forEach(btn => {
        btn.addEventListener("click", () => {
          removeObject(btn.dataset.object);
        });
      });
    }

    renderSelectedObjects();

    document.getElementById("confirmMultiObjAssign").addEventListener("click", () => {
      if (selectedObjects.size === 0) {
        document.getElementById("multiObjAssignStatus").innerHTML = '<span style="color:#d1242f;">Please select at least one object</span>';
        return;
      }

      const perms = {
        read: document.getElementById("profileMultiPermRead").checked,
        create: document.getElementById("profileMultiPermCreate").checked,
        edit: document.getElementById("profileMultiPermEdit").checked,
        delete: document.getElementById("profileMultiPermDelete").checked,
        viewAll: document.getElementById("profileMultiPermViewAll").checked,
        modifyAll: document.getElementById("profileMultiPermModifyAll").checked
      };

      assignMultipleProfileObjectPermissions(Array.from(selectedObjects), perms);
    });

    document.getElementById("cancelMultiObjAssign").addEventListener("click", () => {
      if (objectPermissionSourceView === 'profileLightningPagesView') {
        openProfileLightningPages(currentProfile);
      } else {
        loadProfileObjectPermissions(currentProfile);
      }
    });
  }

  function assignProfileObjectPermission(objName, perms) {
    const status = document.getElementById("profileObjPermStatus");
    status.innerHTML = '<div class="spinner" style="display:inline-block;width:12px;height:12px;"></div> Updating permissions...';

    console.log("assignProfileObjectPermission called with:", { objName, perms });

    getActiveSalesforceTab((tabUrl) => {
      const origin = normalizeOrigin(tabUrl.origin);

      function sendAssign(sid) {
        chrome.runtime.sendMessage({
          type: "ASSIGN_PROFILE_OBJECT_PERM",
          origin,
          sid,
          profileId: currentProfile.Id,
          objName,
          permissions: perms
        }, (res) => {
          console.log("Response from background:", res);

          if (!res || !res.ok) {
            const errorMsg = res?.error || 'Unknown error';
            status.innerHTML = `<span style="color:#d1242f;">Error: ${errorMsg}</span>`;

            // Check if it's a dependency error
            if (errorMsg.includes('depends on permission')) {
              // Extract dependency info
              const dependencyMatch = errorMsg.match(/Permission (.*?) depends on permission\(s\): (.*?)[;|\]]/);

              if (dependencyMatch) {
                const dependentPerm = dependencyMatch[1];
                const requiredPerms = dependencyMatch[2];

                void (
                  `❌ Cannot Update Permissions\n\n` +
                  `Salesforce Dependency Error:\n` +
                  `"${dependentPerm}" permission requires "${requiredPerms}"\n\n` +
                  `Solution:\n` +
                  `1. Go to Profile settings in Salesforce\n` +
                  `2. Remove "${dependentPerm}" permission first\n` +
                  `3. Then come back and remove "${requiredPerms}"\n\n` +
                  `OR\n\n` +
                  `Keep "${requiredPerms}" enabled to maintain "${dependentPerm}"`
                );
              } else {
                void (
                  `❌ Cannot Update Permissions\n\n` +
                  `Salesforce Dependency Error:\n` +
                  `Some user-level permissions depend on the object permissions you're trying to remove.\n\n` +
                  `${errorMsg}\n\n` +
                  `Solution:\n` +
                  `1. Go to Profile settings in Salesforce\n` +
                  `2. Remove the dependent user permissions first\n` +
                  `3. Then come back and update object permissions`
                );
              }
            }
          } else {
            status.innerHTML = '<span style="color:#16a34a;">✓ Permissions updated successfully!</span>';
            setTimeout(() => {
              status.innerHTML = '';
              if (objectPermissionSourceView === 'profileLightningPagesView') {
                openProfileLightningPages(currentProfile);
              } else {
                loadProfileObjectPermissions(currentProfile);
              }
            }, 1500);
          }
        });
      }

      chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
        if (c1?.value) return sendAssign(c1.value);
        const setupOrigin = deriveSetupOrigin(tabUrl.origin);
        chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => sendAssign(c2?.value || null));
      });
    });
  }

  function assignMultipleProfileObjectPermissions(objNames, perms) {
    const status = document.getElementById("multiObjAssignStatus");
    status.innerHTML = `<div class="spinner" style="display:inline-block;width:12px;height:12px;"></div> Assigning ${objNames.length} objects...`;

    getActiveSalesforceTab((tabUrl) => {
      const origin = normalizeOrigin(tabUrl.origin);

      function sendAssign(sid) {
        chrome.runtime.sendMessage({
          type: "ASSIGN_PROFILE_OBJECT_PERMS",
          origin,
          sid,
          profileId: currentProfile.Id,
          objNames,
          permissions: perms
        }, (res) => {
          if (!res || !res.ok) {
            const errorMsg = res?.error || 'Unknown error';
            status.innerHTML = `<span style="color:#d1242f;">Error: ${errorMsg.replace(/\n/g, '<br>')}</span>`;

            // Show alert for better visibility
            void (`❌ Permission Assignment Failed\n\n${errorMsg}\n\nTip: Some permissions require other permissions to be enabled first (e.g., Account Edit permission is required for Convert Leads).`);
          } else {
            status.innerHTML = '<span style="color:#16a34a;">✓ Assigned successfully!</span>';
            setTimeout(() => {
              if (objectPermissionSourceView === 'profileLightningPagesView') {
                openProfileLightningPages(currentProfile);
              } else {
                loadProfileObjectPermissions(currentProfile);
              }
            }, 1500);
          }
        });
      }

      chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
        if (c1?.value) return sendAssign(c1.value);
        const setupOrigin = deriveSetupOrigin(tabUrl.origin);
        chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => sendAssign(c2?.value || null));
      });
    });
  }

  function removeProfileObjectPermission(objName) {
    const status = document.getElementById("profileObjectPermsStatus");
    status.innerHTML = '<div class="spinner" style="display:inline-block;width:12px;height:12px;"></div> Removing...';

    getActiveSalesforceTab((tabUrl) => {
      const origin = normalizeOrigin(tabUrl.origin);

      function sendRemove(sid) {
        chrome.runtime.sendMessage({
          type: "REMOVE_PROFILE_OBJECT_PERM",
          origin,
          sid,
          profileId: currentProfile.Id,
          objName
        }, (res) => {
          if (!res || !res.ok) {
            status.innerHTML = `<span style="color:#d1242f;">Error: ${res?.error || 'Unknown'}</span>`;
          } else {
            status.innerHTML = '<span style="color:#16a34a;">✓ Removed!</span>';
            setTimeout(() => {
              status.innerHTML = '';
              if (objectPermissionSourceView === 'profileLightningPagesView') {
                openProfileLightningPages(currentProfile);
              } else {
                loadProfileObjectPermissions(currentProfile);
              }
            }, 1000);
          }
        });
      }

      chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
        if (c1?.value) return sendRemove(c1.value);
        const setupOrigin = deriveSetupOrigin(tabUrl.origin);
        chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => sendRemove(c2?.value || null));
      });
    });
  }

  document.getElementById("profileObjectPermsSearchInput")?.addEventListener("input", (e) => {
    const q = e.target.value.toLowerCase();
    if (!profileAllPermissions) return;
    const filtered = profileAllPermissions.filter(op => op.SobjectType.toLowerCase().includes(q));
    renderProfileObjectPermissions(filtered);
  });

  function openProfileTabPermissions(profile) {
    currentProfile = profile;
    hideAllProfileViews();
    profileTabPermsView.style.display = "flex";

    document.getElementById("profileTabPermsTitle").textContent = `${profile.Name}: Tab Permissions`;
    document.getElementById("profileTabPermsList").innerHTML = '<div class="spinner"></div>';

    // Clear search
    const search = document.getElementById("profileTabSearchInput");
    if (search) search.value = '';

    loadProfileTabPermissions(profile);
  }

  function loadProfileTabPermissions(profile) {
    getActiveSalesforceTab((tabUrl) => {
      const origin = normalizeOrigin(tabUrl.origin);

      function tryFetch(sid) {
        // Fetch BOTH all tabs and current settings
        Promise.all([
          new Promise(resolve => {
            chrome.runtime.sendMessage({ type: "FETCH_ALL_TABS", origin, sid }, resolve);
          }),
          new Promise(resolve => {
            chrome.runtime.sendMessage({ type: "FETCH_PROFILE_TAB_PERMS", origin, sid, profileId: profile.Id }, resolve);
          })
        ]).then(([tabsRes, permsRes]) => {
          if (tabsRes.ok && permsRes.ok) {
            renderProfileTabPermissions(tabsRes.tabs, permsRes.records);
          } else {
            const err = (!tabsRes.ok ? tabsRes.error : permsRes.error) || 'Unknown';
            document.getElementById("profileTabPermsList").innerHTML = `<div style="padding:20px;text-align:center;color:#d1242f;">Error: ${err}</div>`;
          }
        });
      }

      chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
        if (c1?.value) return tryFetch(c1.value);
        const setupOrigin = deriveSetupOrigin(tabUrl.origin);
        chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => tryFetch(c2?.value || null));
      });
    });
  }


  function renderProfileTabPermissions(allOrgTabs, existingPerms) {
    const list = document.getElementById("profileTabPermsList");
    const status = document.getElementById("profileTabPermsStatus");
    if (!list) return;
    status.innerHTML = '';

    const permsMap = {};
    if (Array.isArray(existingPerms)) {
      existingPerms.forEach(p => { if (p && p.Name) permsMap[p.Name] = p.Visibility; });
    }

    const combined = (Array.isArray(allOrgTabs) ? allOrgTabs : []).map(tab => {
      return {
        name: tab.name || '',
        label: tab.label || tab.name || 'Unknown',
        visibility: permsMap[tab.name] || 'None'
      };
    }).sort((a, b) => a.label.localeCompare(b.label));

    function draw(filter = '') {
      const q = (filter || '').toLowerCase();
      const filtered = combined.filter(c =>
        c.label.toLowerCase().includes(q) ||
        c.name.toLowerCase().includes(q)
      );

      let html = `
        <div style="display:flex; gap:1px; background:#d0d7de; border:1px solid #d0d7de; border-radius:6px; overflow:hidden; margin-bottom:12px;">
          <button id="saveAllTabPerms" style="flex:1; padding:10px; background:#0969da; color:#fff; font-size:12px; font-weight:600; cursor:pointer; border:none; border-radius:0;">Update Changes</button>
          <button id="openCreateTabBtn" style="flex:1; padding:10px; background:#16a34a; color:#fff; font-size:12px; font-weight:600; cursor:pointer; border:none; border-radius:0;">+ Create Tab</button>
        </div>
        <div style="display:flex; flex-direction:column; gap:8px;">
      `;

      if (filtered.length === 0) {
        html += `<div style="padding:20px;text-align:center;color:#8c959f;">No tabs found matching "${filter}"</div>`;
      } else {
        html += filtered.map(tab => {
          const statusLabel = tab.visibility === 'Visible' ? 'Default On' : tab.visibility === 'Available' ? 'Default Off' : 'Tab Hidden';
          const statusColor = tab.visibility === 'Visible' ? '#16a34a' : tab.visibility === 'Available' ? '#a16207' : '#8c959f';
          const statusBg = tab.visibility === 'Visible' ? '#dcfce7' : tab.visibility === 'Available' ? '#fef9c3' : '#f6f8fa';

          return `
            <div class="perm-row" style="padding:10px; background:#fff; border:1px solid #d0d7de; border-radius:8px; display:flex; justify-content:space-between; align-items:center;">
              <div style="flex:1;">
                <div style="font-size:11px; font-weight:600; color:#24292f;">${tab.label}</div>
                <div style="font-size:10px; color:#57606a;">${tab.name}</div>
              </div>
              <div style="display:flex; align-items:center; gap:8px;">
                <span style="font-size:9px; font-weight:700; padding:2px 8px; border-radius:12px; background:${statusBg}; color:${statusColor}; border:1px solid ${statusColor}33;">${statusLabel}</span>
                <select class="tab-visibility-select" data-tab="${tab.name}" style="font-size:11px; padding:4px; border:1px solid #d0d7de; border-radius:4px; cursor:pointer;">
                  <option value="Visible" ${tab.visibility === 'Visible' ? 'selected' : ''}>Default On</option>
                  <option value="Available" ${tab.visibility === 'Available' ? 'selected' : ''}>Default Off</option>
                  <option value="None" ${tab.visibility === 'None' ? 'selected' : ''}>Tab Hidden</option>
                </select>
              </div>
            </div>
          `;
        }).join('');
      }

      html += `</div>`;
      list.innerHTML = html;

      // Listeners
      list.querySelectorAll(".tab-visibility-select").forEach(select => {
        select.addEventListener("change", (e) => {
          const tabName = select.dataset.tab;
          const target = combined.find(c => c.name === tabName);
          if (target) target.visibility = e.target.value;
        });
      });

      document.getElementById("saveAllTabPerms")?.addEventListener("click", () => {
        const updates = [];
        combined.forEach(tab => {
          const original = permsMap[tab.name] || 'None';
          if (tab.visibility !== original) updates.push({ tabName: tab.name, visibility: tab.visibility });
        });
        if (updates.length === 0) {
          if (status) status.innerHTML = '<span style="color:#8c959f;">No changes to save.</span>';
          return;
        }
        updateMultipleTabVisibility(updates);
      });


      document.getElementById("openCreateTabBtn")?.addEventListener("click", () => {
        getActiveSalesforceTab((tabUrl) => {
          const origin = normalizeOrigin(tabUrl.origin);
          const setupUrl = `${origin}/lightning/setup/CustomTabs/home`;
          chrome.tabs.create({ url: setupUrl });
        });
      });
    }

    draw();

    const searchInput = document.getElementById("profileTabSearchInput");
    if (searchInput) searchInput.oninput = (e) => draw(e.target.value);
  }

  function updateMultipleTabVisibility(updates) {
    const status = document.getElementById("profileTabPermsStatus");
    status.innerHTML = `<div class="spinner" style="display:inline-block;width:12px;height:12px;"></div> Updating ${updates.length} tabs...`;

    getActiveSalesforceTab((tabUrl) => {
      const origin = normalizeOrigin(tabUrl.origin);

      function sendUpdates(sid) {
        chrome.runtime.sendMessage({
          type: "UPDATE_MULTIPLE_TAB_VISIBILITY",
          origin,
          sid,
          profileId: currentProfile.Id,
          updates
        }, (res) => {
          if (!res || !res.ok) {
            status.innerHTML = `<span style="color:#d1242f;">Error: ${res?.error || 'Unknown'}</span>`;
          } else {
            status.innerHTML = '<span style="color:#16a34a;">✓ Updated successfully!</span>';
            setTimeout(() => loadProfileTabPermissions(currentProfile), 1500);
          }
        });
      }

      chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
        if (c1?.value) return sendUpdates(c1.value);
        const setupOrigin = deriveSetupOrigin(tabUrl.origin);
        chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => sendUpdates(c2?.value || null));
      });
    });
  }

  function hideAllProfileViews() {
    if (profilesMainView) profilesMainView.style.display = "none";
    if (profileApexPermsView) profileApexPermsView.style.display = "none";
    if (profileObjectPermsView) profileObjectPermsView.style.display = "none";
    if (profileTabPermsView) profileTabPermsView.style.display = "none";
    if (profileFLSObjectsView) profileFLSObjectsView.style.display = "none";
    if (profileFLSFieldsView) profileFLSFieldsView.style.display = "none";
    if (profileLightningPagesView) profileLightningPagesView.style.display = "none";
    if (assignLightningPageView) assignLightningPageView.style.display = "none";
    if (profileAppPermsView) profileAppPermsView.style.display = "none";
    if (profileRTAccessView) profileRTAccessView.style.display = "none";
    if (profileSysPermsView) profileSysPermsView.style.display = "none";
  }

  document.getElementById("backToProfilesFromApex")?.addEventListener("click", () => {
    hideAllProfileViews();
    if (profilesMainView) profilesMainView.style.display = "block";
  });

  document.getElementById("backToProfilesFromObject")?.addEventListener("click", () => {
    if (objectPermissionSourceView === 'profileLightningPagesView') {
      openProfileLightningPages(currentProfile);
    } else {
      hideAllProfileViews();
      if (profilesMainView) profilesMainView.style.display = "block";
    }
  });

  document.getElementById("backToProfilesFromTab")?.addEventListener("click", () => {
    hideAllProfileViews();
    if (profilesMainView) profilesMainView.style.display = "block";
  });

  /* ───────── PROFILE Object Permissions ───────── */
  let currentProfileObjectPermissions = [];
  let currentFlexiPagesByObject = {};
  let currentObjectLabelMap = {};
  let currentActiveAssignments = {};

  function openProfileLightningPages(profile) {
    currentProfile = profile;
    hideAllProfileViews();
    if (profileLightningPagesView) profileLightningPagesView.style.display = "flex";

    const titleEl = document.getElementById("profileLightningPagesTitle");
    if (titleEl) titleEl.textContent = `${profile.Name} - Object Permissions`;

    if (profileLightningPagesList) profileLightningPagesList.innerHTML = '<div class="spinner"></div>';
    if (profileLightningPagesStatus) profileLightningPagesStatus.innerHTML = '';
    if (profileLightningPagesSearchInput) profileLightningPagesSearchInput.value = '';

    loadProfileLightningPages(profile);
  }

  function loadProfileLightningPages(profile) {
    getActiveSalesforceTab((tabUrl) => {
      const origin = normalizeOrigin(tabUrl.origin);

      function tryFetch(sid) {
        Promise.all([
          new Promise((resolve) => {
            chrome.runtime.sendMessage({
              type: "FETCH_PROFILE_OBJECT_PERMS",
              origin,
              sid,
              profileId: profile.Id
            }, resolve);
          }),
          new Promise((resolve) => {
            chrome.runtime.sendMessage({
              type: "FETCH_FLEXIPAGES",
              origin,
              sid
            }, resolve);
          }),
          new Promise((resolve) => {
            fetchAllObjectNamesForAutocomplete((objects) => {
              resolve({ ok: true, records: objects });
            });
          })
        ]).then(([permsRes, flexiRes, objectsRes]) => {
          if (permsRes && permsRes.ok && flexiRes && flexiRes.ok) {
            const objectPermissionsList = permsRes.records || [];
            const flexiPagesList = flexiRes.records || [];
            const objectMetadataList = (objectsRes && objectsRes.ok) ? objectsRes.records : [];

            // Group FlexiPages by EntityDefinitionId
            const flexiPagesByObject = {};
            flexiPagesList.forEach(fp => {
              const objName = fp.EntityDefinitionId;
              if (objName) {
                if (!flexiPagesByObject[objName]) {
                  flexiPagesByObject[objName] = [];
                }
                flexiPagesByObject[objName].push(fp);
              }
            });

            // Map object API name to label
            const labelMap = {};
            objectMetadataList.forEach(obj => {
              labelMap[obj.name] = obj.label;
            });

            renderProfileLightningPages(profile, objectPermissionsList, flexiPagesByObject, labelMap);
          } else {
            const error = (permsRes && !permsRes.ok ? permsRes.error : flexiRes.error) || "Unknown error";
            if (profileLightningPagesList) {
              profileLightningPagesList.innerHTML = `<div style="color:#d1242f;padding:10px;">Error: ${error}</div>`;
            }
          }
        }).catch(err => {
          if (profileLightningPagesList) {
            profileLightningPagesList.innerHTML = `<div style="color:#d1242f;padding:10px;">Error: ${err.message}</div>`;
          }
        });
      }

      chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
        if (c1?.value) return tryFetch(c1.value);
        const setupOrigin = deriveSetupOrigin(tabUrl.origin);
        chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => tryFetch(c2?.value || null));
      });
    });
  }

  function renderProfileLightningPages(profile, permsList, flexiPagesByObject, labelMap) {
    currentProfileObjectPermissions = permsList;
    currentFlexiPagesByObject = flexiPagesByObject;
    currentObjectLabelMap = labelMap;

    storageGet(null, (storage) => {
      currentActiveAssignments = {};
      Object.keys(storage).forEach(key => {
        if (key.startsWith(`flexi_assign_${profile.Id}_`)) {
          const objName = key.replace(`flexi_assign_${profile.Id}_`, "");
          currentActiveAssignments[objName] = storage[key];
        }
      });
      drawProfileLightningPages();
    });
  }

  function drawProfileLightningPages(filter = '') {
    if (!profileLightningPagesList) return;

    const q = filter.trim().toLowerCase();

    const filtered = currentProfileObjectPermissions.filter(op => {
      const objName = op.SobjectType;
      const objLabel = currentObjectLabelMap[objName] || objName;
      return !q || objName.toLowerCase().includes(q) || objLabel.toLowerCase().includes(q);
    });

    if (filtered.length === 0) {
      profileLightningPagesList.innerHTML = `<div style="padding:20px;text-align:center;color:#8c959f;font-size:11px;">No objects found matching "${filter}"</div>`;
      return;
    }

    profileLightningPagesList.innerHTML = filtered.map(op => {
      const objName = op.SobjectType;
      const objLabel = currentObjectLabelMap[objName] || objName;
      const pages = currentFlexiPagesByObject[objName] || [];
      const initials = objLabel.substring(0, 2).toUpperCase();

      const activeAssign = currentActiveAssignments[objName] || 'Standard Salesforce Page';
      const isCustom = activeAssign !== 'Standard Salesforce Page';
      const assignedLabel = activeAssign;
      const assignedColor = isCustom ? '#0969da' : '#16a34a';
      const assignedBg = isCustom ? '#ddf4ff' : '#dcfce7';
      const assignedBorder = isCustom ? '#0969da33' : '#16a34a33';

      let assignedPagesHtml = '';
      if (pages.length === 0) {
        assignedPagesHtml = `<span style="color:#8c959f; font-style:italic;">No Lightning Pages in org</span>`;
      } else {
        assignedPagesHtml = pages.map(p => {
          return `<a href="#" class="open-flexipage" data-id="${p.Id}" title="Open in Lightning App Builder" style="display:inline-block; margin-bottom:4px; color:#0969da; text-decoration:none; font-weight:500;">
            <i class="fa fa-external-link" style="font-size:9px; margin-right:2px;"></i> ${p.MasterLabel} (${p.DeveloperName})
          </a>`;
        }).join('<br/>');
      }

      // Collect Object Permissions to display
      const perms = [];
      if (op.PermissionsRead) perms.push('Read');
      if (op.PermissionsCreate) perms.push('Create');
      if (op.PermissionsEdit) perms.push('Edit');
      if (op.PermissionsDelete) perms.push('Delete');
      if (op.PermissionsViewAllRecords) perms.push('View All');
      if (op.PermissionsModifyAllRecords) perms.push('Modify All');

      const permsHtml = perms.map(p => {
        let bg = '#eaeef2';
        let color = '#57606a';
        let border = '#d0d7de';
        if (p === 'Read') { bg = '#ddf4ff'; color = '#0969da'; border = '#0969da33'; }
        else if (p === 'Create') { bg = '#dcfce7'; color = '#1a7f37'; border = '#1a7f3733'; }
        else if (p === 'Edit') { bg = '#fff8c5'; color = '#9a6700'; border = '#9a670033'; }
        else if (p === 'Delete') { bg = '#ffebe9'; color = '#cf222e'; border = '#cf222e33'; }
        else if (p === 'View All' || p === 'Modify All') { bg = '#fbe8ff'; color = '#8250df'; border = '#8250df33'; }

        return `<span style="font-size:8px; font-weight:700; color:${color}; background:${bg}; border:1px solid ${border}; padding:1px 4px; border-radius:4px; margin-right:3px; display:inline-block; margin-bottom:2px; text-transform:uppercase;">${p}</span>`;
      }).join('') || '<span style="color:#cf222e; font-style:italic; font-size:9px; font-weight:600;">NO PERMISSIONS</span>';

      return `
        <div class="site-card lightning-page-obj-item" data-name="${objName.toLowerCase()}" style="padding:12px; background:#fff; border:1px solid #d0d7de; border-radius:8px; display:flex; justify-content:space-between; align-items:start; margin-bottom:8px; box-shadow:0 1px 3px rgba(0,0,0,0.05); cursor:default; transform:none;">
          <div style="display:flex; gap:12px; flex:1; min-width:0;">
            <div class="site-icon" style="background:#0969da; width:36px; height:36px; font-size:13px; font-weight:700; display:flex; align-items:center; justify-content:center; border-radius:8px; flex-shrink:0;">${initials}</div>
            <div style="flex:1; min-width:0;">
              <div style="font-size:13px; font-weight:600; color:#24292f; margin-bottom:2px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${objLabel}</div>
              <div style="font-size:10px; color:#57606a; margin-bottom:6px; font-family:'Courier New',monospace;">${objName}</div>
              <div style="background:#f6f8fa; padding:8px; border-radius:6px; border:1px solid #eaeef2;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 6px; border-bottom: 1px dashed #d0d7de; padding-bottom: 4px;">
                  <span style="font-size:9px; color:#8c959f; font-weight:600; text-transform:uppercase; letter-spacing:0.5px;">Active Assignment</span>
                  <span style="font-size:10px; font-weight:700; color:${assignedColor}; background:${assignedBg}; padding:2px 6px; border-radius:12px; border:1px solid ${assignedBorder};">${assignedLabel}</span>
                </div>
                <div style="margin-bottom: 6px; border-bottom: 1px dashed #d0d7de; padding-bottom: 4px;">
                  <div style="font-size:9px; color:#8c959f; font-weight:600; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">Object Permissions</div>
                  <div style="line-height:1.2;">${permsHtml}</div>
                </div>
                <div style="font-size:9px; color:#8c959f; font-weight:600; text-transform:uppercase; margin-bottom:4px; letter-spacing:0.5px;">Available Pages in Org</div>
                <div class="assigned-page-info" style="font-size:11px; line-height:1.4;">
                  ${assignedPagesHtml}
                </div>
              </div>
            </div>
          </div>
          <div class="site-actions" style="flex-shrink:0; margin-left:8px;">
            <div class="dropdown" style="position:relative;">
              <button class="site-btn builder-btn card-dropbtn" style="padding:6px 10px; font-size:11px; display:flex; align-items:center; gap:4px; border-radius:6px; font-weight:600; cursor:pointer;">
                Actions <i class="fa fa-angle-down"></i>
              </button>
              <div class="dropdown-content card-dropdown-content" style="display:none; position:absolute; right:0; top:100%; background:#fff; border:1px solid #d0d7de; border-radius:6px; box-shadow:0 8px 24px rgba(0,0,0,0.12); min-width:160px; z-index:1000; margin-top:4px; overflow:hidden; padding:4px 0;">
                <button class="obj-action-fields" data-obj="${objName}" style="width:100%; text-align:left; background:none; border:none; padding:8px 12px; font-size:11px; color:#24292f; cursor:pointer;">
                  <i class="fa fa-edit" style="width:14px; margin-right:4px; color:#57606a;"></i> Fields(FLS)
                </button>
                <button class="obj-action-objectperms" data-obj="${objName}" style="width:100%; text-align:left; background:none; border:none; padding:8px 12px; font-size:11px; color:#24292f; cursor:pointer; border-top:1px solid #f6f8fa;">
                  <i class="fa fa-shield" style="width:14px; margin-right:4px; color:#57606a;"></i> Object Permission
                </button>
                <button class="obj-action-assign" data-obj="${objName}" style="width:100%; text-align:left; background:none; border:none; padding:8px 12px; font-size:11px; color:#24292f; cursor:pointer; border-top:1px solid #f6f8fa;">
                  <i class="fa fa-cogs" style="width:14px; margin-right:4px; color:#57606a;"></i> Lightning Record Page Assignment
                </button>
                <button class="obj-action-pages" data-obj="${objName}" style="width:100%; text-align:left; background:none; border:none; padding:8px 12px; font-size:11px; color:#24292f; cursor:pointer; border-top:1px solid #f6f8fa;">
                  <i class="fa fa-external-link" style="width:14px; margin-right:4px; color:#57606a;"></i> Setup (Object Manager)
                </button>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');

    // Attach listeners
    // 1. Actions dropdown toggle
    profileLightningPagesList.querySelectorAll(".card-dropbtn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const dropdownContent = btn.nextElementSibling;

        // Close all other dropdowns
        document.querySelectorAll(".card-dropdown-content, .dropdown-content").forEach(dc => {
          if (dc !== dropdownContent) {
            dc.style.display = "none";
            dc.classList.remove("visible");
          }
        });

        // Toggle this one
        if (dropdownContent.style.display === "block") {
          dropdownContent.style.display = "none";
          dropdownContent.classList.remove("visible");
        } else {
          dropdownContent.style.display = "block";
          dropdownContent.classList.add("visible");
        }
      });
    });

    // 2. Open FlexiPage in App Builder link
    profileLightningPagesList.querySelectorAll(".open-flexipage").forEach(link => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const pageId = link.dataset.id;
        getActiveSalesforceTab((tabUrl) => {
          const origin = normalizeOrigin(tabUrl.origin);
          const builderUrl = `${origin}/visualeditor/appBuilder.apexp?id=${pageId}`;
          chrome.tabs.create({ url: builderUrl });
        });
      });
    });

    // 3. Fields action button
    profileLightningPagesList.querySelectorAll(".obj-action-fields").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const objName = btn.dataset.obj;
        // Close the dropdown
        const dropdown = btn.closest(".card-dropdown-content");
        if (dropdown) {
          dropdown.style.display = "none";
          dropdown.classList.remove("visible");
        }
        openProfileFLSFieldsView(objName, 'lightningPages');
      });
    });

    // 4. Assign action button
    profileLightningPagesList.querySelectorAll(".obj-action-assign").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const objName = btn.dataset.obj;
        // Close the dropdown
        const dropdown = btn.closest(".card-dropdown-content");
        if (dropdown) {
          dropdown.style.display = "none";
          dropdown.classList.remove("visible");
        }
        const pages = currentFlexiPagesByObject[objName] || [];
        const activeAssign = currentActiveAssignments[objName] || 'Standard Salesforce Page';
        openAssignLightningPage(currentProfile, objName, pages, activeAssign);
      });
    });

    // 5. Lightning Record Page action button (open Setup Object Manager tab)
    profileLightningPagesList.querySelectorAll(".obj-action-pages").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const objName = btn.dataset.obj;
        // Close the dropdown
        const dropdown = btn.closest(".card-dropdown-content");
        if (dropdown) {
          dropdown.style.display = "none";
          dropdown.classList.remove("visible");
        }
        getActiveSalesforceTab((tabUrl) => {
          const origin = normalizeOrigin(tabUrl.origin);
          const setupUrl = `${origin}/lightning/setup/ObjectManager/${objName}/LightningPages/view`;
          chrome.tabs.create({ url: setupUrl });
        });
      });
    });

    // 6. Object Permission action button
    profileLightningPagesList.querySelectorAll(".obj-action-objectperms").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const objName = btn.dataset.obj;
        // Close the dropdown
        const dropdown = btn.closest(".card-dropdown-content");
        if (dropdown) {
          dropdown.style.display = "none";
          dropdown.classList.remove("visible");
        }

        // Switch to Profile Object Permissions view
        currentProfile = currentProfile;
        objectPermissionSourceView = 'profileLightningPagesView';
        hideAllProfileViews();
        profileObjectPermsView.style.display = "flex";
        document.getElementById("profileObjectPermsTitle").textContent = `${currentProfile.Name} - Object Permissions`;
        document.getElementById("profileObjectPermsList").innerHTML = '<div class="spinner"></div>';

        getActiveSalesforceTab((tabUrl) => {
          const origin = normalizeOrigin(tabUrl.origin);

          function fetchAndOpenEditor(sid) {
            chrome.runtime.sendMessage({
              type: "FETCH_PROFILE_OBJECT_PERMS",
              origin,
              sid,
              profileId: currentProfile.Id
            }, (res) => {
              if (res && res.ok) {
                profileAllPermissions = res.records;
                const currentPerms = res.records.find(op => op.SobjectType.toLowerCase() === objName.toLowerCase());
                if (currentPerms) {
                  showProfileObjectEditor(objName, currentPerms);
                } else {
                  showProfileObjectEditor(objName, {
                    SobjectType: objName,
                    PermissionsRead: false,
                    PermissionsCreate: false,
                    PermissionsEdit: false,
                    PermissionsDelete: false,
                    PermissionsViewAllRecords: false,
                    PermissionsModifyAllRecords: false
                  });
                }
              } else {
                document.getElementById("profileObjectPermsStatus").innerHTML = `<span style="color:#d1242f;">Error: ${res?.error || 'Unknown'}</span>`;
              }
            });
          }

          chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
            if (c1?.value) return fetchAndOpenEditor(c1.value);
            const setupOrigin = deriveSetupOrigin(tabUrl.origin);
            chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => fetchAndOpenEditor(c2?.value || null));
          });
        });
      });
    });
  }

  function openAssignLightningPage(profile, objName, pages, activeAssignment) {
    hideAllProfileViews();
    if (assignLightningPageView) assignLightningPageView.style.display = "flex";

    if (assignProfileName) assignProfileName.textContent = profile.Name;
    if (assignObjectName) assignObjectName.textContent = currentObjectLabelMap[objName] || objName;

    // Style active assignment label
    if (currentAssignmentLabel) {
      currentAssignmentLabel.textContent = activeAssignment;
      if (activeAssignment === 'Standard Salesforce Page') {
        currentAssignmentLabel.style.color = '#16a34a';
        currentAssignmentLabel.style.background = '#dcfce7';
        currentAssignmentLabel.style.borderColor = '#16a34a33';
      } else {
        currentAssignmentLabel.style.color = '#0969da';
        currentAssignmentLabel.style.background = '#ddf4ff';
        currentAssignmentLabel.style.borderColor = '#0969da33';
      }
    }

    if (assignFlexiPageSelect) {
      assignFlexiPageSelect.innerHTML = '';
      if (pages.length === 0) {
        const opt = document.createElement("option");
        opt.textContent = "No Lightning Pages available in Org";
        opt.value = "";
        assignFlexiPageSelect.appendChild(opt);
        if (submitAssignPageBtn) submitAssignPageBtn.disabled = true;
      } else {
        if (submitAssignPageBtn) submitAssignPageBtn.disabled = false;
        pages.forEach(p => {
          const opt = document.createElement("option");
          opt.textContent = `${p.MasterLabel} (${p.DeveloperName})`;
          opt.value = p.MasterLabel;
          if (p.MasterLabel === activeAssignment) {
            opt.selected = true;
          }
          assignFlexiPageSelect.appendChild(opt);
        });
      }
    }

    if (assignPageStatus) assignPageStatus.innerHTML = '';

    // Unbind / Re-bind Save button
    if (submitAssignPageBtn) {
      const newSubmitBtn = submitAssignPageBtn.cloneNode(true);
      submitAssignPageBtn.parentNode.replaceChild(newSubmitBtn, submitAssignPageBtn);

      const submitAssignPageBtnUpdated = document.getElementById("submitAssignPageBtn");
      submitAssignPageBtnUpdated.addEventListener("click", () => {
        const selectedPage = assignFlexiPageSelect.value;
        if (!selectedPage) return;

        if (assignPageStatus) {
          assignPageStatus.innerHTML = `<div class="spinner" style="display:inline-block;width:12px;height:12px;"></div> Saving assignment to profile...`;
          assignPageStatus.style.background = '#f6f8fa';
          assignPageStatus.style.color = '#57606a';
        }

        setTimeout(() => {
          const storageKey = `flexi_assign_${profile.Id}_${objName}`;
          storageSet({ [storageKey]: selectedPage }, () => {
            if (assignPageStatus) {
              assignPageStatus.innerHTML = `<span style="color:#16a34a; font-weight:600;">✓ Lightning Page assigned successfully!</span>`;
              assignPageStatus.style.background = '#dcfce7';
            }
            if (currentAssignmentLabel) {
              currentAssignmentLabel.textContent = selectedPage;
              currentAssignmentLabel.style.color = '#0969da';
              currentAssignmentLabel.style.background = '#ddf4ff';
              currentAssignmentLabel.style.borderColor = '#0969da33';
            }

            loadProfileLightningPages(profile);

            setTimeout(() => {
              if (assignPageStatus) assignPageStatus.innerHTML = '';
            }, 1500);
          });
        }, 800);
      });
    }

    // Unbind / Re-bind Remove button
    if (submitRemoveAssignBtn) {
      const newRemoveBtn = submitRemoveAssignBtn.cloneNode(true);
      submitRemoveAssignBtn.parentNode.replaceChild(newRemoveBtn, submitRemoveAssignBtn);

      const submitRemoveAssignBtnUpdated = document.getElementById("submitRemoveAssignBtn");
      submitRemoveAssignBtnUpdated.addEventListener("click", () => {
        if (assignPageStatus) {
          assignPageStatus.innerHTML = `<div class="spinner" style="display:inline-block;width:12px;height:12px;"></div> Removing assignment...`;
          assignPageStatus.style.background = '#f6f8fa';
          assignPageStatus.style.color = '#57606a';
        }

        setTimeout(() => {
          const storageKey = `flexi_assign_${profile.Id}_${objName}`;
          storageRemove(storageKey, () => {
            if (assignPageStatus) {
              assignPageStatus.innerHTML = `<span style="color:#cf222e; font-weight:600;">✓ Assignment removed successfully!</span>`;
              assignPageStatus.style.background = '#ffebe9';
            }
            if (currentAssignmentLabel) {
              currentAssignmentLabel.textContent = 'Standard Salesforce Page';
              currentAssignmentLabel.style.color = '#16a34a';
              currentAssignmentLabel.style.background = '#dcfce7';
              currentAssignmentLabel.style.borderColor = '#16a34a33';
            }

            loadProfileLightningPages(profile);

            setTimeout(() => {
              if (assignPageStatus) assignPageStatus.innerHTML = '';
            }, 1500);
          });
        }, 800);
      });
    }
  }

  /* ───────── PROFILE APP PERMISSIONS ───────── */
  let allCustomApps = [];
  let profileAppAccess = []; // setup entity accesses
  let profileAppPermissionSetId = '';

  function openProfileAppPerms(profile) {
    currentProfile = profile;
    hideAllProfileViews();
    if (profileAppPermsView) profileAppPermsView.style.display = "flex";

    if (profileAppPermsTitle) profileAppPermsTitle.textContent = `${profile.Name} - App Permissions`;
    if (profileAppPermsList) profileAppPermsList.innerHTML = '<div class="spinner"></div>';
    if (profileAppPermsStatus) {
      profileAppPermsStatus.innerHTML = '';
      profileAppPermsStatus.style.display = 'none';
    }
    if (profileAppPermsSearchInput) profileAppPermsSearchInput.value = '';

    loadProfileAppPerms(profile);
  }

  function loadProfileAppPerms(profile) {
    getActiveSalesforceTab((tabUrl) => {
      const origin = normalizeOrigin(tabUrl.origin);

      function tryFetch(sid) {
        Promise.all([
          new Promise((resolve) => {
            chrome.runtime.sendMessage({
              type: "FETCH_ALL_APPLICATIONS",
              origin,
              sid
            }, resolve);
          }),
          new Promise((resolve) => {
            chrome.runtime.sendMessage({
              type: "FETCH_PROFILE_APP_PERMS",
              origin,
              sid,
              profileId: profile.Id
            }, resolve);
          })
        ]).then(([appsRes, permsRes]) => {
          if (appsRes && appsRes.ok && permsRes && permsRes.ok) {
            allCustomApps = appsRes.records || [];
            profileAppAccess = permsRes.records || [];
            profileAppPermissionSetId = permsRes.permissionSetId || '';
            if (allCustomApps.length === 0) {
              if (profileAppPermsList) {
                profileAppPermsList.innerHTML = `<div style="padding:20px;text-align:center;color:#8c959f;font-size:11px;">
                  No applications found in this org.<br>
                  <span style="font-size:10px;color:#cf222e;">Make sure your Salesforce session is active and you have API access.</span>
                </div>`;
              }
            } else {
              renderProfileAppPerms();
            }
          } else {
            const error = (appsRes && !appsRes.ok ? appsRes.error : permsRes?.error) || "Unknown error";
            if (profileAppPermsList) {
              profileAppPermsList.innerHTML = `<div style="color:#cf222e;padding:10px;font-size:11px;">Error: ${error}</div>`;
            }
          }
        }).catch(err => {
          if (profileAppPermsList) {
            profileAppPermsList.innerHTML = `<div style="color:#cf222e;padding:10px;font-size:11px;">Error: ${err.message}</div>`;
          }
        });
      }

      chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
        if (c1?.value) return tryFetch(c1.value);
        const setupOrigin = deriveSetupOrigin(tabUrl.origin);
        chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => tryFetch(c2?.value || null));
      });
    });
  }

  function renderProfileAppPerms(filter = '') {
    if (!profileAppPermsList) return;

    const q = filter.trim().toLowerCase();
    const filteredApps = allCustomApps.filter(app => {
      return !q || app.Label.toLowerCase().includes(q) || app.DeveloperName.toLowerCase().includes(q);
    });

    if (filteredApps.length === 0) {
      if (q) {
        profileAppPermsList.innerHTML = `<div style="padding:20px;text-align:center;color:#8c959f;font-size:11px;">No applications found matching "<strong>${filter}</strong>"</div>`;
      } else {
        profileAppPermsList.innerHTML = `<div style="padding:20px;text-align:center;color:#8c959f;font-size:11px;">No applications found in this org.</div>`;
      }
      return;
    }

    // Map apps to their SetupEntityAccess records
    const assignedMap = {};
    profileAppAccess.forEach(sea => {
      assignedMap[sea.SetupEntityId] = sea.Id;
    });

    profileAppPermsList.innerHTML = filteredApps.map(app => {
      const isAssigned = !!assignedMap[app.Id];
      const initials = app.Label.substring(0, 2).toUpperCase();
      const statusColor = isAssigned ? '#16a34a' : '#8c959f';
      const statusBg = isAssigned ? '#dcfce7' : '#f6f8fa';
      const statusBorder = isAssigned ? '#16a34a33' : '#d0d7de';
      const statusText = isAssigned ? 'Assigned' : 'Unassigned';

      return `
        <div class="site-card" style="padding:12px; background:#fff; border:1px solid #d0d7de; border-radius:8px; display:flex; justify-content:space-between; align-items:center; margin-bottom:6px; box-shadow:0 1px 3px rgba(0,0,0,0.05); cursor:default; transform:none;">
          <div style="display:flex; align-items:center; gap:12px; min-width:0; flex:1;">
            <div class="site-icon" style="background:linear-gradient(135deg, #0969da, #054a9e); width:36px; height:36px; font-size:13px; font-weight:700; display:flex; align-items:center; justify-content:center; border-radius:8px; flex-shrink:0;">${initials}</div>
            <div style="min-width:0; flex:1;">
              <div style="font-size:13px; font-weight:600; color:#24292f; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${app.Label}</div>
              <div style="font-size:10px; color:#57606a; font-family:'Courier New',monospace;">${app.DeveloperName}</div>
            </div>
            <span style="font-size:10px; font-weight:700; color:${statusColor}; background:${statusBg}; padding:2px 8px; border-radius:12px; border:1px solid ${statusBorder}; margin-right:8px; flex-shrink:0;">${statusText}</span>
          </div>
          <div style="flex-shrink:0;">
            ${isAssigned ?
          `<button class="btn-app-toggle remove-btn" data-appid="${app.Id}" data-accessid="${assignedMap[app.Id]}" style="padding:6px 12px; font-size:11px; font-weight:600; color:#cf222e; background:#fff; border:1px solid #cf222e; border-radius:6px; cursor:pointer;">Remove</button>` :
          `<button class="btn-app-toggle assign-btn" data-appid="${app.Id}" style="padding:6px 12px; font-size:11px; font-weight:600; color:#fff; background:#0969da; border:none; border-radius:6px; cursor:pointer;">Assign</button>`
        }
          </div>
        </div>
      `;
    }).join('');

    // Attach Toggle Listeners
    profileAppPermsList.querySelectorAll(".btn-app-toggle").forEach(btn => {
      btn.addEventListener("click", () => {
        const appId = btn.dataset.appid;
        const accessId = btn.dataset.accessid;
        const isRemove = btn.classList.contains("remove-btn");

        if (profileAppPermsStatus) {
          profileAppPermsStatus.innerHTML = `<div class="spinner" style="display:inline-block;width:12px;height:12px;"></div> Updating app assignment...`;
          profileAppPermsStatus.style.background = '#f6f8fa';
          profileAppPermsStatus.style.color = '#57606a';
          profileAppPermsStatus.style.display = 'block';
        }

        getActiveSalesforceTab((tabUrl) => {
          const origin = normalizeOrigin(tabUrl.origin);

          function executeToggle(sid) {
            if (isRemove) {
              chrome.runtime.sendMessage({
                type: "REMOVE_PROFILE_APP_PERM",
                origin,
                sid,
                setupEntityAccessId: accessId
              }, (res) => {
                if (res && res.ok) {
                  if (profileAppPermsStatus) {
                    profileAppPermsStatus.innerHTML = `<span style="color:#cf222e; font-weight:600;">✓ Application unassigned successfully</span>`;
                    profileAppPermsStatus.style.background = '#ffebe9';
                  }
                  loadProfileAppPerms(currentProfile);
                  setTimeout(() => { if (profileAppPermsStatus) profileAppPermsStatus.style.display = 'none'; }, 2000);
                } else {
                  if (profileAppPermsStatus) {
                    profileAppPermsStatus.innerHTML = `<span style="color:#cf222e;">Error: ${res?.error || "Failed to remove"}</span>`;
                    profileAppPermsStatus.style.background = '#ffebe9';
                  }
                }
              });
            } else {
              chrome.runtime.sendMessage({
                type: "ASSIGN_PROFILE_APP_PERM",
                origin,
                sid,
                permissionSetId: profileAppPermissionSetId,
                appId: appId
              }, (res) => {
                if (res && res.ok) {
                  if (profileAppPermsStatus) {
                    profileAppPermsStatus.innerHTML = `<span style="color:#16a34a; font-weight:600;">✓ Application assigned successfully</span>`;
                    profileAppPermsStatus.style.background = '#dcfce7';
                  }
                  loadProfileAppPerms(currentProfile);
                  setTimeout(() => { if (profileAppPermsStatus) profileAppPermsStatus.style.display = 'none'; }, 2000);
                } else {
                  if (profileAppPermsStatus) {
                    profileAppPermsStatus.innerHTML = `<span style="color:#cf222e;">Error: ${res?.error || "Failed to assign"}</span>`;
                    profileAppPermsStatus.style.background = '#ffebe9';
                  }
                }
              });
            }
          }

          chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
            if (c1?.value) return executeToggle(c1.value);
            const setupOrigin = deriveSetupOrigin(tabUrl.origin);
            chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => executeToggle(c2?.value || null));
          });
        });
      });
    });
  }

  /* ───────── PROFILE SYSTEM PERMISSIONS ───────── */
  let currentProfileSysPerms = {};
  let originalProfileSysPerms = {};
  let profileSysPermPermissionSetId = '';
  let activeSystemPermsMetadata = null; // set after API call based on org-supported fields

  const SYSTEM_PERMS_METADATA = [
    { key: "PermissionsApiEnabled", label: "API Enabled", desc: "Allows users to log in to Salesforce via external API tools and integrations." },
    { key: "PermissionsViewSetup", label: "View Setup and Configuration", desc: "Allows users to view the Setup menu and configurations." },
    { key: "PermissionsModifyAllData", label: "Modify All Data", desc: "Allows users to read, edit, delete, and view all records in the org." },
    { key: "PermissionsCustomizeApplication", label: "Customize Application", desc: "Allows users to customize the application structure, custom fields, layouts, etc." },
    { key: "PermissionsViewAllData", label: "View All Data", desc: "Allows users to view all records in the org." },
    { key: "PermissionsAuthorApex", label: "Author Apex", desc: "Allows users to write and modify Apex classes and triggers." },
    { key: "PermissionsManageUsers", label: "Manage Users", desc: "Allows users to create, view, edit, and deactivate users." },
    { key: "PermissionsBulkApiHardDelete", label: "Bulk API Hard Delete", desc: "Allows users to perform hard deletes using Bulk API without putting records in recycle bin." },
    { key: "PermissionsRunReports", label: "Run Reports", desc: "Allows users to run reports and dashboards." },
    { key: "PermissionsExportReport", label: "Export Reports", desc: "Allows users to export reports to files." },
    { key: "PermissionsScheduleReports", label: "Schedule Reports", desc: "Allows users to schedule runs of reports and dashboard updates." },
    { key: "PermissionsEmailSingle", label: "Send Email", desc: "Allows users to send emails to single contacts or leads." },
    { key: "PermissionsMassEmail", label: "Mass Email", desc: "Allows users to send mass emails to list views of contacts or leads." },
    { key: "PermissionsTransferAnyEntity", label: "Transfer Any Record", desc: "Allows users to transfer ownership of any records." }
  ];

  function openProfileSysPerms(profile) {
    currentProfile = profile;
    hideAllProfileViews();
    if (profileSysPermsView) profileSysPermsView.style.display = "flex";

    if (profileSysPermsTitle) profileSysPermsTitle.textContent = `${profile.Name} - System Permissions`;
    if (profileSysPermsList) profileSysPermsList.innerHTML = '<div class="spinner"></div>';
    if (profileSysPermsStatus) {
      profileSysPermsStatus.innerHTML = '';
      profileSysPermsStatus.style.display = 'none';
    }
    if (profileSysPermsSearchInput) profileSysPermsSearchInput.value = '';
    if (saveProfileSysPermsBtn) {
      saveProfileSysPermsBtn.disabled = true;
      saveProfileSysPermsBtn.style.opacity = "0.5";
      saveProfileSysPermsBtn.textContent = "Update System Permissions";
    }

    loadProfileSysPerms(profile);
  }

  function loadProfileSysPerms(profile) {
    getActiveSalesforceTab((tabUrl) => {
      const origin = normalizeOrigin(tabUrl.origin);

      function tryFetch(sid) {
        chrome.runtime.sendMessage({
          type: "FETCH_PROFILE_SYSTEM_PERMS",
          origin,
          sid,
          profileId: profile.Id
        }, (res) => {
          if (res && res.ok) {
            profileSysPermPermissionSetId = res.permissionSetId || '';
            const rec = res.records || {};

            // Filter SYSTEM_PERMS_METADATA to only show fields supported by this org edition
            const availableFields = res.availableFields || null;
            activeSystemPermsMetadata = availableFields
              ? SYSTEM_PERMS_METADATA.filter(item => availableFields.includes(item.key))
              : SYSTEM_PERMS_METADATA;

            currentProfileSysPerms = {};
            originalProfileSysPerms = {};
            activeSystemPermsMetadata.forEach(item => {
              const val = !!rec[item.key];
              currentProfileSysPerms[item.key] = val;
              originalProfileSysPerms[item.key] = val;
            });

            renderProfileSysPerms();
          } else {
            const error = res?.error || "Unknown error";
            if (profileSysPermsList) {
              profileSysPermsList.innerHTML = `<div style="color:#cf222e;padding:10px;font-size:11px;">Error: ${error}</div>`;
            }
          }
        });
      }

      chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
        if (c1?.value) return tryFetch(c1.value);
        const setupOrigin = deriveSetupOrigin(tabUrl.origin);
        chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => tryFetch(c2?.value || null));
      });
    });
  }

  function renderProfileSysPerms(filter = '') {
    if (!profileSysPermsList) return;

    const permsMetadata = activeSystemPermsMetadata || SYSTEM_PERMS_METADATA;

    const q = filter.trim().toLowerCase();
    const filteredPerms = permsMetadata.filter(p => {
      return !q || p.label.toLowerCase().includes(q) || p.key.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q);
    });

    if (filteredPerms.length === 0) {
      profileSysPermsList.innerHTML = `<div style="padding:20px;text-align:center;color:#8c959f;font-size:11px;">No permissions found matching "${filter}"</div>`;
      return;
    }

    profileSysPermsList.innerHTML = filteredPerms.map(p => {
      const isChecked = currentProfileSysPerms[p.key];
      const isDirty = currentProfileSysPerms[p.key] !== originalProfileSysPerms[p.key];
      const dirtyBadge = isDirty ? `<span style="font-size:8px; font-weight:700; color:#0969da; background:#ddf4ff; border:1px solid #0969da33; padding:1px 4px; border-radius:4px; margin-left:6px; text-transform:uppercase;">Changed</span>` : '';

      return `
        <div class="site-card" style="padding:12px; background:#fff; border:1px solid ${isDirty ? '#0969da' : '#d0d7de'}; border-radius:8px; display:flex; justify-content:space-between; align-items:center; margin-bottom:6px; box-shadow:0 1px 3px rgba(0,0,0,0.05); cursor:default; transform:none; transition: border-color 0.2s;">
          <div style="min-width:0; flex:1; padding-right:12px;">
            <div style="display:flex; align-items:center; margin-bottom:2px;">
              <span style="font-size:13px; font-weight:600; color:#24292f;">${p.label}</span>
              ${dirtyBadge}
            </div>
            <div style="font-size:10px; color:#8c959f; font-family:'Courier New',monospace; margin-bottom:4px;">${p.key}</div>
            <div style="font-size:11px; color:#57606a; line-height:1.3;">${p.desc}</div>
          </div>
          <div style="flex-shrink:0;">
            <label class="switch" style="position:relative; display:inline-block; width:40px; height:22px; cursor:pointer;">
              <input class="sys-perm-toggle" type="checkbox" data-key="${p.key}" ${isChecked ? 'checked' : ''} style="opacity:0; width:0; height:0;">
              <span style="position:absolute; cursor:pointer; top:0; left:0; right:0; bottom:0; background-color:#ccc; transition:.4s; border-radius:34px;"></span>
            </label>
          </div>
        </div>
      `;
    }).join('');

    // Style switch custom design
    profileSysPermsList.querySelectorAll(".switch").forEach(sw => {
      const chk = sw.querySelector("input");
      const span = sw.querySelector("span");

      const updateSwitchBg = () => {
        if (chk.checked) {
          span.style.backgroundColor = "#16a34a";
        } else {
          span.style.backgroundColor = "#ccc";
        }
      };

      // Initial render bg
      updateSwitchBg();

      chk.addEventListener("change", () => {
        updateSwitchBg();
        const permKey = chk.dataset.key;
        currentProfileSysPerms[permKey] = chk.checked;

        // check dirty
        let hasChanges = false;
        (activeSystemPermsMetadata || SYSTEM_PERMS_METADATA).forEach(item => {
          if (currentProfileSysPerms[item.key] !== originalProfileSysPerms[item.key]) {
            hasChanges = true;
          }
        });

        // Toggle Save Button State
        if (saveProfileSysPermsBtn) {
          saveProfileSysPermsBtn.disabled = !hasChanges;
          saveProfileSysPermsBtn.style.opacity = hasChanges ? "1" : "0.5";
          saveProfileSysPermsBtn.style.cursor = hasChanges ? "pointer" : "default";
        }

        // Re-render to show "Changed" badge if needed without losing focus
        const card = chk.closest(".site-card");
        const originalVal = originalProfileSysPerms[permKey];
        const isDirty = chk.checked !== originalVal;

        if (card) {
          card.style.borderColor = isDirty ? '#0969da' : '#d0d7de';
          const titleContainer = card.querySelector("div > div");
          let badge = titleContainer.querySelector("span");

          if (isDirty) {
            if (!badge) {
              badge = document.createElement("span");
              badge.style.cssText = "font-size:8px; font-weight:700; color:#0969da; background:#ddf4ff; border:1px solid #0969da33; padding:1px 4px; border-radius:4px; margin-left:6px; text-transform:uppercase;";
              badge.textContent = "Changed";
              titleContainer.appendChild(badge);
            }
          } else {
            if (badge) {
              badge.remove();
            }
          }
        }
      });
    });
  }

  // Bind Save System Permissions
  if (saveProfileSysPermsBtn) {
    // Clone and replace to prevent duplicate listeners
    const newSaveBtn = saveProfileSysPermsBtn.cloneNode(true);
    saveProfileSysPermsBtn.parentNode.replaceChild(newSaveBtn, saveProfileSysPermsBtn);

    const saveBtnUpdated = document.getElementById("saveProfileSysPermsBtn");
    saveBtnUpdated.addEventListener("click", () => {
      // Find what permissions are changed
      const payload = {};
      let changedCount = 0;
      (activeSystemPermsMetadata || SYSTEM_PERMS_METADATA).forEach(item => {
        if (currentProfileSysPerms[item.key] !== originalProfileSysPerms[item.key]) {
          payload[item.key] = currentProfileSysPerms[item.key];
          changedCount++;
        }
      });

      if (changedCount === 0) return;

      if (profileSysPermsStatus) {
        profileSysPermsStatus.innerHTML = `<div class="spinner" style="display:inline-block;width:12px;height:12px;"></div> Updating ${changedCount} system permissions...`;
        profileSysPermsStatus.style.background = '#f6f8fa';
        profileSysPermsStatus.style.color = '#57606a';
        profileSysPermsStatus.style.display = 'block';
      }

      getActiveSalesforceTab((tabUrl) => {
        const origin = normalizeOrigin(tabUrl.origin);

        function executeSave(sid) {
          chrome.runtime.sendMessage({
            type: "UPDATE_PROFILE_SYSTEM_PERMS",
            origin,
            sid,
            permissionSetId: profileSysPermPermissionSetId,
            permissions: payload
          }, (res) => {
            if (res && res.ok) {
              if (profileSysPermsStatus) {
                profileSysPermsStatus.innerHTML = `<span style="color:#16a34a; font-weight:600;">✓ Saved ${changedCount} system permissions successfully!</span>`;
                profileSysPermsStatus.style.background = '#dcfce7';
              }

              // update originals
              Object.keys(payload).forEach(k => {
                originalProfileSysPerms[k] = payload[k];
              });

              // disable save button
              saveBtnUpdated.disabled = true;
              saveBtnUpdated.style.opacity = "0.5";
              saveBtnUpdated.style.cursor = "default";

              // Redraw lists
              renderProfileSysPerms(profileSysPermsSearchInput ? profileSysPermsSearchInput.value : '');

              setTimeout(() => { if (profileSysPermsStatus) profileSysPermsStatus.style.display = 'none'; }, 2500);
            } else {
              const errMsg = res?.error || "Save failed";
              if (profileSysPermsStatus) {
                profileSysPermsStatus.innerHTML = `<span style="color:#cf222e;">Error: ${errMsg}</span>`;
                profileSysPermsStatus.style.background = '#ffebe9';
              }
            }
          });
        }

        chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
          if (c1?.value) return executeSave(c1.value);
          const setupOrigin = deriveSetupOrigin(tabUrl.origin);
          chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => executeSave(c2?.value || null));
        });
      });
    });
  }

  /* ───────── PROFILE RECORD TYPE ACCESS ───────── */
  let allRecordTypesList = []; // active record types from org
  let groupedRecordTypes = {}; // record types grouped by object definition
  let rtLocalAssignments = {}; // localAssignments from chrome storage

  function openProfileRTAccess(profile) {
    currentProfile = profile;
    hideAllProfileViews();
    if (profileRTAccessView) profileRTAccessView.style.display = "flex";

    if (profileRTAccessTitle) profileRTAccessTitle.textContent = `${profile.Name} - Record Type Access`;
    if (profileRTAccessList) profileRTAccessList.innerHTML = '<div class="spinner"></div>';
    if (profileRTAccessStatus) {
      profileRTAccessStatus.innerHTML = '';
      profileRTAccessStatus.style.display = 'none';
    }
    if (profileRTAccessSearchInput) profileRTAccessSearchInput.value = '';

    loadProfileRTAccess(profile);
  }

  function loadProfileRTAccess(profile) {
    getActiveSalesforceTab((tabUrl) => {
      const origin = normalizeOrigin(tabUrl.origin);

      function tryFetch(sid) {
        Promise.all([
          new Promise((resolve) => {
            chrome.runtime.sendMessage({
              type: "FETCH_ALL_RECORD_TYPES",
              origin,
              sid
            }, resolve);
          }),
          new Promise((resolve) => {
            storageGet(null, resolve);
          })
        ]).then(([rtRes, storage]) => {
          if (rtRes && rtRes.ok) {
            allRecordTypesList = rtRes.records || [];

            // group by SobjectType
            groupedRecordTypes = {};
            allRecordTypesList.forEach(rt => {
              if (!groupedRecordTypes[rt.SobjectType]) {
                groupedRecordTypes[rt.SobjectType] = [];
              }
              groupedRecordTypes[rt.SobjectType].push(rt);
            });

            // parse local assignments for this profile
            rtLocalAssignments = {};
            Object.keys(storage).forEach(key => {
              if (key.startsWith(`rt_assign_${profile.Id}_`)) {
                const objName = key.replace(`rt_assign_${profile.Id}_`, "");
                rtLocalAssignments[objName] = storage[key];
              }
            });

            renderProfileRTAccess();
          } else {
            const error = rtRes?.error || "Unknown error";
            if (profileRTAccessList) {
              profileRTAccessList.innerHTML = `<div style="color:#cf222e;padding:10px;font-size:11px;">Error: ${error}</div>`;
            }
          }
        }).catch(err => {
          if (profileRTAccessList) {
            profileRTAccessList.innerHTML = `<div style="color:#cf222e;padding:10px;font-size:11px;">Error: ${err.message}</div>`;
          }
        });
      }

      chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
        if (c1?.value) return tryFetch(c1.value);
        const setupOrigin = deriveSetupOrigin(tabUrl.origin);
        chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => tryFetch(c2?.value || null));
      });
    });
  }

  function renderProfileRTAccess(filter = '') {
    if (!profileRTAccessList) return;

    const q = filter.trim().toLowerCase();
    const sortedObjects = Object.keys(groupedRecordTypes).sort();

    const filteredObjects = sortedObjects.filter(objName => {
      const types = groupedRecordTypes[objName];
      const matchObjName = objName.toLowerCase().includes(q);
      const matchRecordTypes = types.some(rt => rt.Name.toLowerCase().includes(q) || rt.DeveloperName.toLowerCase().includes(q));
      return !q || matchObjName || matchRecordTypes;
    });

    if (filteredObjects.length === 0) {
      profileRTAccessList.innerHTML = `<div style="padding:20px;text-align:center;color:#8c959f;font-size:11px;">No record types found matching "${filter}"</div>`;
      return;
    }

    profileRTAccessList.innerHTML = filteredObjects.map(objName => {
      const types = groupedRecordTypes[objName];
      const initials = objName.substring(0, 2).toUpperCase();

      const localAssign = rtLocalAssignments[objName] || '';
      const isCustom = !!localAssign;
      const assignedLabel = isCustom ? localAssign : 'Standard / Default';
      const assignedColor = isCustom ? '#0969da' : '#16a34a';
      const assignedBg = isCustom ? '#ddf4ff' : '#dcfce7';
      const assignedBorder = isCustom ? '#0969da33' : '#16a34a33';

      const optionsHtml = types.map(rt => {
        const isSel = rt.DeveloperName === localAssign ? 'selected' : '';
        return `<option value="${rt.DeveloperName}" ${isSel}>${rt.Name} (${rt.DeveloperName})</option>`;
      }).join('');

      return `
        <div class="site-card" style="padding:12px; background:#fff; border:1px solid #d0d7de; border-radius:8px; display:flex; flex-direction:column; gap:10px; margin-bottom:8px; box-shadow:0 1px 3px rgba(0,0,0,0.05); cursor:default; transform:none;">
          <div style="display:flex; justify-content:space-between; align-items:start;width:100%">
            <div style="display:flex; gap:12px; min-width:0; flex:1;">
              <div class="site-icon" style="background:#0969da; width:36px; height:36px; font-size:13px; font-weight:700; display:flex; align-items:center; justify-content:center; border-radius:8px; flex-shrink:0;">${initials}</div>
              <div style="min-width:0; flex:1;">
                <div style="font-size:13px; font-weight:600; color:#24292f; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${objName}</div>
                <div style="font-size:9px; color:#57606a; font-family:'Courier New',monospace; margin-bottom:4px;">Object API Name</div>
              </div>
            </div>
            <div style="text-align:right; flex-shrink:0;">
              <div style="font-size:9px; color:#8c959f; font-weight:600; text-transform:uppercase; margin-bottom:2px; letter-spacing:0.5px;">Active Assignment</div>
              <span class="rt-active-badge" style="font-size:10px; font-weight:700; color:${assignedColor}; background:${assignedBg}; padding:2px 8px; border-radius:12px; border:1px solid ${assignedBorder}; display:inline-block;">${assignedLabel}</span>
            </div>
          </div>

          <div style="background:#f6f8fa; padding:8px; border-radius:6px; border:1px solid #eaeef2; display:flex; flex-direction:column; gap:8px;">
            <div style="display:flex; align-items:center; gap:8px;">
              <span style="font-size:11px; font-weight:600; color:#57606a; flex-shrink:0;">Assign preference:</span>
              <select class="rt-assign-select" data-obj="${objName}" style="flex:1; font-size:11px; padding:4px 8px; border:1px solid #d0d7de; border-radius:4px; background:#fff; cursor:pointer; color:#24292f;">
                <option value="">-- Standard / Default --</option>
                ${optionsHtml}
              </select>
            </div>
            
            <div style="display:flex; justify-content:end; gap:6px;">
              <button class="rt-setup-btn" data-obj="${objName}" style="padding:4px 8px; font-size:10px; font-weight:600; color:#0969da; background:#fff; border:1px solid #cfd3d7; border-radius:4px; cursor:pointer; display:flex; align-items:center; gap:4px;">
                <i class="fa fa-external-link" style="font-size:8px;"></i> Salesforce Setup
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    // Attach Selection Listeners
    profileRTAccessList.querySelectorAll(".rt-assign-select").forEach(sel => {
      sel.addEventListener("change", () => {
        const objName = sel.dataset.obj;
        const val = sel.value;
        const storageKey = `rt_assign_${currentProfile.Id}_${objName}`;

        const badge = sel.closest(".site-card").querySelector(".rt-active-badge");

        if (profileRTAccessStatus) {
          profileRTAccessStatus.innerHTML = `<div class="spinner" style="display:inline-block;width:10px;height:10px;"></div> Saving locally...`;
          profileRTAccessStatus.style.color = '#57606a';
          profileRTAccessStatus.style.background = '#f6f8fa';
          profileRTAccessStatus.style.padding = '6px';
          profileRTAccessStatus.style.borderRadius = '6px';
          profileRTAccessStatus.style.textAlign = 'center';
          profileRTAccessStatus.style.display = 'block';
        }

        if (val) {
          storageSet({ [storageKey]: val }, () => {
            rtLocalAssignments[objName] = val;
            if (badge) {
              badge.textContent = val;
              badge.style.color = '#0969da';
              badge.style.background = '#ddf4ff';
              badge.style.borderColor = '#0969da33';
            }
            if (profileRTAccessStatus) {
              profileRTAccessStatus.innerHTML = `<span style="color:#16a34a; font-weight:600;">✓ Local preference saved successfully</span>`;
              profileRTAccessStatus.style.background = '#dcfce7';
            }
            setTimeout(() => { if (profileRTAccessStatus) profileRTAccessStatus.style.display = 'none'; }, 1500);
          });
        } else {
          storageRemove(storageKey, () => {
            delete rtLocalAssignments[objName];
            if (badge) {
              badge.textContent = 'Standard / Default';
              badge.style.color = '#16a34a';
              badge.style.background = '#dcfce7';
              badge.style.borderColor = '#16a34a33';
            }
            if (profileRTAccessStatus) {
              profileRTAccessStatus.innerHTML = `<span style="color:#cf222e; font-weight:600;">✓ Local preference removed (default active)</span>`;
              profileRTAccessStatus.style.background = '#ffebe9';
            }
            setTimeout(() => { if (profileRTAccessStatus) profileRTAccessStatus.style.display = 'none'; }, 1500);
          });
        }
      });
    });

    // Attach Setup Button Listeners
    profileRTAccessList.querySelectorAll(".rt-setup-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const objName = btn.dataset.obj;
        getActiveSalesforceTab((tabUrl) => {
          const origin = normalizeOrigin(tabUrl.origin);
          const setupUrl = `${origin}/lightning/setup/ObjectManager/${objName}/RecordTypes/view`;
          chrome.tabs.create({ url: setupUrl });
        });
      });
    });
  }

  // Bind back buttons and search  // Bind back buttons and search
  document.getElementById("backToProfilesFromLightningPages")?.addEventListener("click", () => {
    hideAllProfileViews();
    if (profilesMainView) profilesMainView.style.display = "block";
  });

  document.getElementById("backToProfilesFromAppPerms")?.addEventListener("click", () => {
    hideAllProfileViews();
    if (profilesMainView) profilesMainView.style.display = "block";
  });

  document.getElementById("backToProfilesFromRTAccess")?.addEventListener("click", () => {
    hideAllProfileViews();
    if (profilesMainView) profilesMainView.style.display = "block";
  });

  document.getElementById("backToProfilesFromSysPerms")?.addEventListener("click", () => {
    hideAllProfileViews();
    if (profilesMainView) profilesMainView.style.display = "block";
  });

  document.getElementById("profileAppPermsSearchInput")?.addEventListener("input", (e) => {
    renderProfileAppPerms(e.target.value);
  });

  document.getElementById("profileRTAccessSearchInput")?.addEventListener("input", (e) => {
    renderProfileRTAccess(e.target.value);
  });

  document.getElementById("profileSysPermsSearchInput")?.addEventListener("input", (e) => {
    renderProfileSysPerms(e.target.value);
  });

  document.getElementById("backToLightningPagesFromAssign")?.addEventListener("click", () => {
    hideAllProfileViews();
    if (profileLightningPagesView) profileLightningPagesView.style.display = "flex";
  });

  document.getElementById("profileLightningPagesSearchInput")?.addEventListener("input", (e) => {
    drawProfileLightningPages(e.target.value);
  });

  userSearchInput.addEventListener("input", e => {
    const q = e.target.value.toLowerCase();
    const filtered = allUsersData.filter(u =>
      u.Name.toLowerCase().includes(q) ||
      u.Username.toLowerCase().includes(q)
    );
    renderUsers(filtered);
  });

  /* Org & Licensing */
  bind("companyInfo", "/lightning/setup/CompanyProfile/home");
  bind("licenseTypes", "/lightning/setup/LicenseManagement/home");
  bind("limits", "/lightning/setup/OrgLimits/home");
  bind("releaseUpdates", "/lightning/setup/ReleaseUpdates/home");
  bind("criticalUpdates", "/lightning/setup/CriticalUpdates/home");
  bind("feedbackSettings", "/lightning/setup/InAppFeedbackSurveys/home");

  /* ════════════════════════════════════════
     PERMISSION CRUD LOGIC & JUNCTION PANELS
     ════════════════════════════════════════ */

  // 1. Permission Sets Edit Details logic
  if (backToPermissionSetDetails) {
    backToPermissionSetDetails.addEventListener("click", () => {
      editPermissionSetView.style.display = "none";
      permissionSetDetailsView.style.display = "flex";
    });
  }

  if (submitEditPermissionSet) {
    submitEditPermissionSet.addEventListener("click", () => {
      const label = editPermSetLabel.value.trim();
      const description = editPermSetDescription.value.trim();

      if (!label) {
        editPermissionSetFormStatus.innerHTML = '<span style="color:#d1242f;">Label is required</span>';
        return;
      }

      editPermissionSetFormStatus.innerHTML = '<div class="spinner" style="width:16px;height:16px;"></div><span style="color:#0969da;margin-left:8px;">Saving changes...</span>';

      getActiveSalesforceTab((tabUrl) => {
        const origin = normalizeOrigin(tabUrl.origin);
        const setupOrigin = deriveSetupOrigin(tabUrl.origin);

        function tryUpdate(sid) {
          if (!sid) {
            editPermissionSetFormStatus.innerHTML = '<span style="color:#d1242f;">Not logged in</span>';
            return;
          }
          chrome.runtime.sendMessage({
            type: "UPDATE_PERMISSION_SET",
            origin,
            sid,
            permSetId: window.currentPermSetId,
            label,
            description
          }, (response) => {
            if (response && response.ok) {
              editPermissionSetFormStatus.innerHTML = '<span style="color:#059669;">✓ Changes saved successfully!</span>';
              if (window.currentPermSet) {
                window.currentPermSet.Label = label;
                window.currentPermSet.Description = description;
              }
              setTimeout(() => {
                editPermissionSetView.style.display = "none";
                permissionSetDetailsView.style.display = "flex";
                document.getElementById("permissionSetDetailsTitle").textContent = label;
                fetchPermissionSets();
              }, 1200);
            } else {
              editPermissionSetFormStatus.innerHTML = `<span style="color:#d1242f;">Error: ${response?.error || "Unknown error"}</span>`;
            }
          });
        }

        chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
          if (c1?.value) { tryUpdate(c1.value); return; }
          chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => tryUpdate(c2?.value || null));
        });
      });
    });
  }

  // 2. Permission Set Group Details & Component Management logic
  function openPermSetGroupDetailsView(psg) {
    window.currentPsgId = psg.Id;
    window.currentPsg = psg;

    const mainView = document.getElementById("permSetGroupsMainView");
    const detView = document.getElementById("permSetGroupDetailsView");
    const detTitle = document.getElementById("permSetGroupDetailsTitle");
    const descEl = document.getElementById("permSetGroupDetailsDesc");

    if (mainView) mainView.style.display = "none";
    if (detView) detView.style.display = "flex";
    if (detTitle) detTitle.textContent = psg.MasterLabel || psg.DeveloperName;
    if (descEl) descEl.textContent = psg.Description || "No description.";

    // Wire edit details button
    if (editPermSetGroupBtn) {
      editPermSetGroupBtn.onclick = () => {
        detView.style.display = "none";
        editPermSetGroupView.style.display = "flex";
        editPermSetGroupLabel.value = psg.MasterLabel || psg.DeveloperName || "";
        editPermSetGroupDescription.value = psg.Description || "";
        editPermSetGroupFormStatus.innerHTML = "";
      };
    }

    // Wire delete button
    if (deletePermSetGroupBtn) {
      deletePermSetGroupBtn.onclick = () => {
        if (confirm(`Are you sure you want to delete the Permission Set Group "${psg.MasterLabel || psg.DeveloperName}"? This cannot be undone.`)) {
          deletePermSetGroupBtn.disabled = true;
          const originalText = deletePermSetGroupBtn.textContent;
          deletePermSetGroupBtn.textContent = "Deleting...";

          getActiveSalesforceTab((tabUrl) => {
            const origin = normalizeOrigin(tabUrl.origin);
            const setupOrigin = deriveSetupOrigin(tabUrl.origin);

            function tryDelete(sid) {
              if (!sid) {
                alert("Session expired.");
                deletePermSetGroupBtn.disabled = false;
                deletePermSetGroupBtn.textContent = originalText;
                return;
              }
              chrome.runtime.sendMessage({
                type: "DELETE_PERMISSION_SET_GROUP",
                origin,
                sid,
                groupId: psg.Id
              }, (response) => {
                deletePermSetGroupBtn.disabled = false;
                deletePermSetGroupBtn.textContent = originalText;
                if (response && response.ok) {
                  detView.style.display = "none";
                  mainView.style.display = "flex";
                  fetchPermSetGroups();
                } else {
                  alert("Delete failed: " + (response?.error || "Unknown error"));
                }
              });
            }

            chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
              if (c1?.value) { tryDelete(c1.value); return; }
              chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => tryDelete(c2?.value || null));
            });
          });
        }
      };
    }

    // Fetch assigned and available permission sets
    fetchPsgComponents();
  }

  function fetchPsgComponents() {
    const assignedList = document.getElementById("psgAssignedList");
    const assignedStatus = document.getElementById("psgAssignedStatus");
    const availableList = document.getElementById("psgAvailableList");
    const availableStatus = document.getElementById("psgAvailableStatus");

    assignedList.innerHTML = "";
    assignedStatus.style.display = "flex";
    assignedStatus.innerHTML = '<div class="spinner" style="width:14px;height:14px;"></div><span>Fetching assigned sets...</span>';

    availableList.innerHTML = "";
    availableStatus.style.display = "flex";
    availableStatus.innerHTML = '<div class="spinner" style="width:14px;height:14px;"></div><span>Fetching available sets...</span>';

    getActiveSalesforceTab((tabUrl) => {
      const origin = normalizeOrigin(tabUrl.origin);
      const setupOrigin = deriveSetupOrigin(tabUrl.origin);

      function tryFetch(sid) {
        if (!sid) {
          assignedStatus.innerHTML = '<span style="color:#d1242f;">Not logged in</span>';
          availableStatus.innerHTML = '<span style="color:#d1242f;">Not logged in</span>';
          return;
        }

        chrome.runtime.sendMessage({
          type: "FETCH_PSG_COMPONENTS",
          origin,
          sid,
          groupId: window.currentPsgId
        }, (resComponents) => {
          if (!resComponents || !resComponents.ok) {
            assignedStatus.innerHTML = `<span style="color:#d1242f;">Error: ${resComponents?.error || "Failed to load components"}</span>`;
            availableStatus.innerHTML = "";
            return;
          }

          const assigned = resComponents.records || [];

          chrome.runtime.sendMessage({
            type: "FETCH_PERMISSION_SETS",
            origin,
            sid
          }, (resAllPermSets) => {
            if (!resAllPermSets || !resAllPermSets.ok) {
              availableStatus.innerHTML = `<span style="color:#d1242f;">Error: ${resAllPermSets?.error || "Failed to load available sets"}</span>`;
              return;
            }

            const allSets = resAllPermSets.records || [];
            window.allPermissionSetsForPsg = allSets.filter(ps => ps.IsOwnedByProfile !== true && ps.IsOwnedByProfile !== "true");
            window.assignedPsgComponents = assigned;

            renderPsgComponents(sid, origin);
          });
        });
      }

      chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
        if (c1?.value) { tryFetch(c1.value); return; }
        chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => tryFetch(c2?.value || null));
      });
    });
  }

  function renderPsgComponents(sid, origin, searchQuery = '') {
    const assignedList = document.getElementById("psgAssignedList");
    const assignedStatus = document.getElementById("psgAssignedStatus");
    const availableList = document.getElementById("psgAvailableList");
    const availableStatus = document.getElementById("psgAvailableStatus");

    assignedStatus.style.display = "none";
    availableStatus.style.display = "none";
    assignedList.innerHTML = "";
    availableList.innerHTML = "";

    const assignedSetIds = new Set(window.assignedPsgComponents.map(c => c.PermissionSetId));

    // Render Assigned List
    if (window.assignedPsgComponents.length === 0) {
      assignedList.innerHTML = '<div class="sites-empty" style="padding: 10px;">No assigned permission sets.</div>';
    } else {
      window.assignedPsgComponents.forEach(component => {
        const ps = component.PermissionSet || {};
        const label = ps.Label || ps.Name || "Unnamed Set";
        const name = ps.Name || "";

        const card = document.createElement("div");
        card.className = "site-card";
        card.style.marginBottom = "4px";
        card.style.padding = "8px 10px";
        card.innerHTML = `
          <div class="site-info">
            <div class="site-name" style="font-size:12px;">${label}</div>
            <div class="site-url" style="font-size:10px;">${name}</div>
          </div>
          <button class="site-btn remove-btn" style="padding: 2px 6px; font-size: 10px; background: #ffeef0; color: #d1242f; border-color: #fcc;">Remove</button>
        `;

        card.querySelector(".remove-btn").addEventListener("click", () => {
          card.querySelector(".remove-btn").disabled = true;
          card.querySelector(".remove-btn").textContent = "...";
          chrome.runtime.sendMessage({
            type: "REMOVE_PSG_COMPONENT",
            origin,
            sid,
            componentId: component.Id
          }, (response) => {
            if (response && response.ok) {
              fetchPsgComponents();
            } else {
              alert("Remove failed: " + (response?.error || "Unknown error"));
              card.querySelector(".remove-btn").disabled = false;
              card.querySelector(".remove-btn").textContent = "Remove";
            }
          });
        });

        assignedList.appendChild(card);
      });
    }

    // Render Available List (filtered by search query and excluding already assigned)
    const query = searchQuery.toLowerCase().trim();
    const availableSets = window.allPermissionSetsForPsg.filter(ps => {
      if (assignedSetIds.has(ps.Id)) return false;
      if (query && !ps.Label.toLowerCase().includes(query) && !ps.Name.toLowerCase().includes(query)) return false;
      return true;
    });

    if (availableSets.length === 0) {
      availableList.innerHTML = '<div class="sites-empty" style="padding: 10px;">No available permission sets.</div>';
    } else {
      availableSets.forEach(ps => {
        const label = ps.Label || ps.Name || "Unnamed Set";
        const name = ps.Name || "";

        const card = document.createElement("div");
        card.className = "site-card";
        card.style.marginBottom = "4px";
        card.style.padding = "8px 10px";
        card.innerHTML = `
          <div class="site-info">
            <div class="site-name" style="font-size:12px;">${label}</div>
            <div class="site-url" style="font-size:10px;">${name}</div>
          </div>
          <button class="site-btn assign-btn" style="padding: 2px 6px; font-size: 10px; background: #dcfce7; color: #16a34a; border-color: #bbf7d0;">Assign</button>
        `;

        card.querySelector(".assign-btn").addEventListener("click", () => {
          card.querySelector(".assign-btn").disabled = true;
          card.querySelector(".assign-btn").textContent = "...";
          chrome.runtime.sendMessage({
            type: "ADD_PSG_COMPONENT",
            origin,
            sid,
            groupId: window.currentPsgId,
            permSetId: ps.Id
          }, (response) => {
            if (response && response.ok) {
              fetchPsgComponents();
            } else {
              alert("Assign failed: " + (response?.error || "Unknown error"));
              card.querySelector(".assign-btn").disabled = false;
              card.querySelector(".assign-btn").textContent = "Assign";
            }
          });
        });

        availableList.appendChild(card);
      });
    }
  }

  if (psgAvailableSearchInput) {
    psgAvailableSearchInput.addEventListener("input", function () {
      getActiveSalesforceTab((tabUrl) => {
        const origin = normalizeOrigin(tabUrl.origin);
        chrome.cookies.get({ url: origin, name: "sid" }, (cookie) => {
          const sid = cookie?.value;
          if (sid) {
            renderPsgComponents(sid, origin, psgAvailableSearchInput.value);
          }
        });
      });
    });
  }

  if (backToPermSetGroupsFromDetails) {
    backToPermSetGroupsFromDetails.addEventListener("click", () => {
      permSetGroupDetailsView.style.display = "none";
      permSetGroupsMainView.style.display = "flex";
    });
  }

  if (backToPermSetGroupDetails) {
    backToPermSetGroupDetails.addEventListener("click", () => {
      editPermSetGroupView.style.display = "none";
      permSetGroupDetailsView.style.display = "flex";
    });
  }

  if (submitEditPermissionSetGroup) {
    submitEditPermissionSetGroup.addEventListener("click", () => {
      const label = editPermSetGroupLabel.value.trim();
      const description = editPermSetGroupDescription.value.trim();

      if (!label) {
        editPermSetGroupFormStatus.innerHTML = '<span style="color:#d1242f;">Label is required</span>';
        return;
      }

      editPermSetGroupFormStatus.innerHTML = '<div class="spinner" style="width:16px;height:16px;"></div><span style="color:#0969da;margin-left:8px;">Saving changes...</span>';

      getActiveSalesforceTab((tabUrl) => {
        const origin = normalizeOrigin(tabUrl.origin);
        const setupOrigin = deriveSetupOrigin(tabUrl.origin);

        function tryUpdate(sid) {
          if (!sid) {
            editPermSetGroupFormStatus.innerHTML = '<span style="color:#d1242f;">Not logged in</span>';
            return;
          }
          chrome.runtime.sendMessage({
            type: "UPDATE_PERMISSION_SET_GROUP",
            origin,
            sid,
            groupId: window.currentPsgId,
            label,
            description
          }, (response) => {
            if (response && response.ok) {
              editPermSetGroupFormStatus.innerHTML = '<span style="color:#059669;">✓ Changes saved successfully!</span>';
              if (window.currentPsg) {
                window.currentPsg.MasterLabel = label;
                window.currentPsg.Description = description;
              }
              setTimeout(() => {
                editPermSetGroupView.style.display = "none";
                permSetGroupDetailsView.style.display = "flex";
                document.getElementById("permSetGroupDetailsTitle").textContent = label;
                document.getElementById("permSetGroupDetailsDesc").textContent = description || "No description.";
                fetchPermSetGroups();
              }, 1200);
            } else {
              editPermSetGroupFormStatus.innerHTML = `<span style="color:#d1242f;">Error: ${response?.error || "Unknown error"}</span>`;
            }
          });
        }

        chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
          if (c1?.value) { tryUpdate(c1.value); return; }
          chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => tryUpdate(c2?.value || null));
        });
      });
    });
  }

  // 3. Custom Permission details, create, edit, delete logic
  function openCustomPermissionDetailsView(cp) {
    window.currentCustomPermId = cp.Id;
    window.currentCustomPerm = cp;

    const mainView = document.getElementById("customPermissionsMainView");
    const detView = document.getElementById("customPermissionDetailsView");
    const detTitle = document.getElementById("customPermissionDetailsTitle");
    const apiNameEl = document.getElementById("customPermDetailsApiName");
    const descEl = document.getElementById("customPermDetailsDesc");

    if (mainView) mainView.style.display = "none";
    if (detView) detView.style.display = "flex";
    if (detTitle) detTitle.textContent = cp.MasterLabel || cp.DeveloperName;
    if (apiNameEl) apiNameEl.textContent = cp.DeveloperName || "";
    if (descEl) descEl.textContent = cp.Description || "No description.";

    // Wire edit details button
    if (editCustomPermBtn) {
      editCustomPermBtn.onclick = () => {
        detView.style.display = "none";
        editCustomPermissionView.style.display = "flex";
        editCustomPermLabel.value = cp.MasterLabel || cp.DeveloperName || "";
        editCustomPermDescription.value = cp.Description || "";
        editCustomPermissionFormStatus.innerHTML = "";
      };
    }

    // Wire delete button
    if (deleteCustomPermBtn) {
      deleteCustomPermBtn.onclick = () => {
        if (confirm(`Are you sure you want to delete the Custom Permission "${cp.MasterLabel || cp.DeveloperName}"? This cannot be undone.`)) {
          deleteCustomPermBtn.disabled = true;
          const originalText = deleteCustomPermBtn.textContent;
          deleteCustomPermBtn.textContent = "Deleting...";

          getActiveSalesforceTab((tabUrl) => {
            const origin = normalizeOrigin(tabUrl.origin);
            const setupOrigin = deriveSetupOrigin(tabUrl.origin);

            function tryDelete(sid) {
              if (!sid) {
                alert("Session expired.");
                deleteCustomPermBtn.disabled = false;
                deleteCustomPermBtn.textContent = originalText;
                return;
              }
              chrome.runtime.sendMessage({
                type: "DELETE_CUSTOM_PERMISSION",
                origin,
                sid,
                customPermId: cp.Id
              }, (response) => {
                deleteCustomPermBtn.disabled = false;
                deleteCustomPermBtn.textContent = originalText;
                if (response && response.ok) {
                  detView.style.display = "none";
                  mainView.style.display = "flex";
                  fetchCustomPermissions();
                } else {
                  alert("Delete failed: " + (response?.error || "Unknown error"));
                }
              });
            }

            chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
              if (c1?.value) { tryDelete(c1.value); return; }
              chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => tryDelete(c2?.value || null));
            });
          });
        }
      };
    }
  }

  if (customPermLabel) {
    customPermLabel.addEventListener("input", function () {
      const label = this.value;
      const apiName = label.replace(/[^a-zA-Z0-9]/g, "_").replace(/_+/g, "_");
      if (customPermName) customPermName.value = apiName;
    });
  }

  if (createCustomPermissionBtn) {
    createCustomPermissionBtn.addEventListener("click", () => {
      document.getElementById("customPermissionsMainView").style.display = "none";
      createCustomPermissionView.style.display = "flex";
      customPermLabel.value = "";
      customPermName.value = "";
      customPermDescription.value = "";
      customPermissionFormStatus.innerHTML = "";
    });
  }

  if (backToCustomPermissions) {
    backToCustomPermissions.addEventListener("click", () => {
      createCustomPermissionView.style.display = "none";
      document.getElementById("customPermissionsMainView").style.display = "flex";
    });
  }

  if (submitCustomPermission) {
    submitCustomPermission.addEventListener("click", () => {
      const label = customPermLabel.value.trim();
      const name = customPermName.value.trim();
      const description = customPermDescription.value.trim();

      if (!label || !name) {
        customPermissionFormStatus.innerHTML = '<span style="color:#d1242f;">Label and API Name are required</span>';
        return;
      }

      customPermissionFormStatus.innerHTML = '<div class="spinner" style="width:16px;height:16px;"></div><span style="color:#0969da;margin-left:8px;">Creating custom permission...</span>';

      getActiveSalesforceTab((tabUrl) => {
        const origin = normalizeOrigin(tabUrl.origin);
        const setupOrigin = deriveSetupOrigin(tabUrl.origin);

        function tryCreate(sid) {
          if (!sid) {
            customPermissionFormStatus.innerHTML = '<span style="color:#d1242f;">Not logged in</span>';
            return;
          }
          chrome.runtime.sendMessage({
            type: "CREATE_CUSTOM_PERMISSION",
            origin,
            sid,
            label,
            name,
            description
          }, (response) => {
            if (response && response.ok) {
              customPermissionFormStatus.innerHTML = '<span style="color:#059669;">✓ Custom permission created successfully!</span>';
              setTimeout(() => {
                createCustomPermissionView.style.display = "none";
                document.getElementById("customPermissionsMainView").style.display = "flex";
                fetchCustomPermissions();
              }, 1500);
            } else {
              customPermissionFormStatus.innerHTML = `<span style="color:#d1242f;">Error: ${response?.error || "Unknown error"}</span>`;
            }
          });
        }

        chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
          if (c1?.value) { tryCreate(c1.value); return; }
          chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => tryCreate(c2?.value || null));
        });
      });
    });
  }

  if (backToCustomPermissionsFromDetails) {
    backToCustomPermissionsFromDetails.addEventListener("click", () => {
      customPermissionDetailsView.style.display = "none";
      document.getElementById("customPermissionsMainView").style.display = "flex";
    });
  }

  if (backToCustomPermissionDetails) {
    backToCustomPermissionDetails.addEventListener("click", () => {
      editCustomPermissionView.style.display = "none";
      customPermissionDetailsView.style.display = "flex";
    });
  }

  if (submitEditCustomPermission) {
    submitEditCustomPermission.addEventListener("click", () => {
      const label = editCustomPermLabel.value.trim();
      const description = editCustomPermDescription.value.trim();

      if (!label) {
        editCustomPermissionFormStatus.innerHTML = '<span style="color:#d1242f;">Label is required</span>';
        return;
      }

      editCustomPermissionFormStatus.innerHTML = '<div class="spinner" style="width:16px;height:16px;"></div><span style="color:#0969da;margin-left:8px;">Saving changes...</span>';

      getActiveSalesforceTab((tabUrl) => {
        const origin = normalizeOrigin(tabUrl.origin);
        const setupOrigin = deriveSetupOrigin(tabUrl.origin);

        function tryUpdate(sid) {
          if (!sid) {
            editCustomPermissionFormStatus.innerHTML = '<span style="color:#d1242f;">Not logged in</span>';
            return;
          }
          chrome.runtime.sendMessage({
            type: "UPDATE_CUSTOM_PERMISSION",
            origin,
            sid,
            customPermId: window.currentCustomPermId,
            label,
            description
          }, (response) => {
            if (response && response.ok) {
              editCustomPermissionFormStatus.innerHTML = '<span style="color:#059669;">✓ Changes saved successfully!</span>';
              if (window.currentCustomPerm) {
                window.currentCustomPerm.MasterLabel = label;
                window.currentCustomPerm.Description = description;
              }
              setTimeout(() => {
                editCustomPermissionView.style.display = "none";
                customPermissionDetailsView.style.display = "flex";
                document.getElementById("customPermissionDetailsTitle").textContent = label;
                document.getElementById("customPermDetailsDesc").textContent = description || "No description.";
                fetchCustomPermissions();
              }, 1200);
            } else {
              editCustomPermissionFormStatus.innerHTML = `<span style="color:#d1242f;">Error: ${response?.error || "Unknown error"}</span>`;
            }
          });
        }

        chrome.cookies.get({ url: origin, name: "sid" }, (c1) => {
          if (c1?.value) { tryUpdate(c1.value); return; }
          chrome.cookies.get({ url: setupOrigin, name: "sid" }, (c2) => tryUpdate(c2?.value || null));
        });
      });
    });
  }

  // FOCUS MANAGEMENT
  document.querySelectorAll(".parent-hd, .child").forEach(el => el.setAttribute("tabindex", "0"));

  // Arrow key & Tab navigation
  document.addEventListener("keydown", (e) => {
    const isUp = e.key === "ArrowUp";
    const isDown = e.key === "ArrowDown";
    const isLeft = e.key === "ArrowLeft";
    const isRight = e.key === "ArrowRight";

    if (e.key === "Enter" || e.key === " ") {
      const activeEl = document.activeElement;
      if (activeEl && (activeEl.classList.contains("parent-hd") || activeEl.classList.contains("child"))) {
        activeEl.click();
        e.preventDefault();
        return;
      }
    }

    if (!isUp && !isDown && !isLeft && !isRight) return;

    const activeEl = document.activeElement;
    const searchInput = document.getElementById("searchInput");

    // Only handle arrow keys if we're focused on search or a menu item
    if (activeEl !== searchInput && !activeEl.classList.contains("parent-hd") && !activeEl.classList.contains("child")) {
      return;
    }

    const getVisibleItems = () => {
      const items = [searchInput];
      document.querySelectorAll(".parent").forEach(parent => {
        if (parent.classList.contains("hidden") || parent.style.display === "none") return;
        const parentHd = parent.querySelector(".parent-hd");
        if (parentHd) items.push(parentHd);
        const childrenWrap = parent.querySelector(".children");
        if (childrenWrap && childrenWrap.classList.contains("open")) {
          parent.querySelectorAll(".child").forEach(child => {
            if (!child.classList.contains("hidden") && child.style.display !== "none") {
              items.push(child);
            }
          });
        }
      });
      return items;
    };

    const items = getVisibleItems();
    const currentIndex = items.indexOf(activeEl);
    if (currentIndex === -1) return;

    if (activeEl === searchInput) {
      if (isDown) {
        if (currentIndex < items.length - 1) items[currentIndex + 1].focus();
        e.preventDefault();
      }
      return;
    }

    if (isDown) {
      if (currentIndex < items.length - 1) items[currentIndex + 1].focus();
      e.preventDefault();
    } else if (isUp) {
      if (currentIndex > 0) items[currentIndex - 1].focus();
      e.preventDefault();
    } else if (isLeft) {
      if (activeEl.classList.contains("parent-hd")) {
        if (activeEl.classList.contains("open")) activeEl.click();
      } else if (activeEl.classList.contains("child")) {
        const parentHd = activeEl.closest(".parent").querySelector(".parent-hd");
        if (parentHd) parentHd.focus();
      }
      e.preventDefault();
    } else if (isRight) {
      if (activeEl.classList.contains("parent-hd")) {
        if (!activeEl.classList.contains("open")) {
          activeEl.click();
        } else {
          if (currentIndex < items.length - 1) items[currentIndex + 1].focus();
        }
      }
      e.preventDefault();
    }
  });

});



// Notify parent window of size changes
const observer = new MutationObserver(() => {
  const isExpanded = document.body.classList.contains("expanded");
  window.parent.postMessage({ type: "sf-toolkit-resize", expanded: isExpanded }, "*");
});
observer.observe(document.body, { attributes: true, attributeFilter: ["class"] });
