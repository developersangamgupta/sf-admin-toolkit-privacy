importScripts("dev-background.js");

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {

  /* ───────── FETCH SITES ───────── */

  if (request.type === "FETCH_SITES") {

    const { origin, sid } = request;

    const headers = {
      Authorization: `Bearer ${sid}`,
      "Content-Type": "application/json"
    };

    const siteQ =
      `${origin}/services/data/v59.0/query?q=` +
      `SELECT Id,Name,Status,Subdomain,UrlPathPrefix,SiteType,MasterLabel FROM Site ORDER BY Name`;

    const networkQ =
      `${origin}/services/data/v59.0/query?q=` +
      `SELECT Id,Name,UrlPathPrefix FROM Network ORDER BY Name`;

    Promise.all([
      fetch(siteQ, { headers }).then(r => r.json()),
      fetch(networkQ, { headers }).then(r => r.json()).catch(() => ({ records: [] }))
    ])
      .then(([siteData, networkData]) => {

        const sites = siteData.records || [];
        const networks = networkData.records || [];

        const networkPrefixMap = {};
        const networkNameMap = {};

        networks.forEach(n => {
          if (n.UrlPathPrefix) {
            networkPrefixMap[n.UrlPathPrefix.toLowerCase()] = n;
          }
          if (n.Name) {
            networkNameMap[n.Name.toLowerCase()] = n;
          }
        });

        sites.forEach(site => {
          // Attempt match by prefix first, then by name/label
          let match = site.UrlPathPrefix ? networkPrefixMap[site.UrlPathPrefix.toLowerCase()] : null;
          if (!match && site.MasterLabel) match = networkNameMap[site.MasterLabel.toLowerCase()];
          if (!match && site.Name) match = networkNameMap[site.Name.toLowerCase()];

          site._networkId = match ? match.Id : null;
          site._networkName = match ? match.Name : null;
          site._networkUrlPathPrefix = match ? match.UrlPathPrefix : null;
        });

        sendResponse({ ok: true, records: sites });

      })
      .catch(err => sendResponse({ ok: false, error: err.message }));

    return true;
  }

  /* ───────── FETCH ALL SOBJECTS ───────── */
  if (request.type === "FETCH_ALL_SOBJECTS") {
    const { origin, sid } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };
    const url = `${origin}/services/data/v59.0/sobjects`;

    fetch(url, { headers })
      .then(r => r.json())
      .then(data => {
        if (data.sobjects) {
           const records = data.sobjects.map(obj => ({ name: obj.name, label: obj.label, keyPrefix: obj.keyPrefix || null }));
           sendResponse({ ok: true, records });
        } else {
           sendResponse({ ok: false, error: "No sobjects found in response" });
        }
      })
      .catch(err => sendResponse({ ok: false, error: err.message }));

    return true;
  }

  if (request.type === "FETCH_USER_PERMISSION_SETS") {
    const { origin, sid, userId } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };
    const q = encodeURIComponent(`SELECT PermissionSet.Name, PermissionSet.Label, PermissionSet.IsOwnedByProfile FROM PermissionSetAssignment WHERE AssigneeId = '${userId}'`);
    const url = `${origin}/services/data/v59.0/query?q=${q}`;

    fetch(url, { headers })
      .then(r => r.json())
      .then(data => sendResponse({ ok: true, records: data.records || [] }))
      .catch(err => sendResponse({ ok: false, error: err.message }));
    return true;
  }

  /* ───────── FETCH FLEXIPAGES ───────── */
  if (request.type === "FETCH_FLEXIPAGES") {
    const { origin, sid } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };
    const q = encodeURIComponent("SELECT Id, DeveloperName, MasterLabel, EntityDefinitionId, Type FROM FlexiPage WHERE Type = 'RecordPage' ORDER BY MasterLabel");
    const url = `${origin}/services/data/v59.0/tooling/query?q=${q}`;

    fetch(url, { headers })
      .then(r => r.json())
      .then(data => {
        sendResponse({ ok: true, records: data.records || [] });
      })
      .catch(err => sendResponse({ ok: false, error: err.message }));
    return true;
  }

  /* ───────── FETCH PROFILE SYSTEM PERMS ───────── */
  if (request.type === "FETCH_PROFILE_SYSTEM_PERMS") {
    const { origin, sid, profileId } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };

    async function fetchSysPerms() {
      try {
        let parentId = profileId;
        if (profileId.startsWith('00e')) {
          const psQuery = `SELECT Id FROM PermissionSet WHERE ProfileId='${profileId}' AND IsOwnedByProfile=true LIMIT 1`;
          const psUrl = `${origin}/services/data/v59.0/query?q=${encodeURIComponent(psQuery)}`;
          const psRes = await fetch(psUrl, { headers });
          const psData = await psRes.json();
          if (psData.records && psData.records.length > 0) {
            parentId = psData.records[0].Id;
          } else {
            throw new Error("No PermissionSet found for Profile");
          }
        }

        // Full set of permission fields we want to check
        const targetFields = [
          "PermissionsApiEnabled", "PermissionsViewSetup", "PermissionsModifyAllData",
          "PermissionsCustomizeApplication", "PermissionsViewAllData", "PermissionsAuthorApex",
          "PermissionsManageUsers", "PermissionsBulkApiHardDelete", "PermissionsRunReports",
          "PermissionsExportReport", "PermissionsScheduleReports", "PermissionsEmailSingle",
          "PermissionsMassEmail", "PermissionsTransferAnyEntity"
        ];

        // Retrieve the describe layout of PermissionSet dynamically
        const descUrl = `${origin}/services/data/v59.0/sobjects/PermissionSet/describe`;
        const descRes = await fetch(descUrl, { headers });
        if (!descRes.ok) {
          const errData = await descRes.json().catch(() => ({}));
          const errMsg = errData[0]?.message || `HTTP ${descRes.status} on describe`;
          throw new Error(`Failed to describe PermissionSet: ${errMsg}`);
        }
        const descData = await descRes.json();
        const availableFieldsSet = new Set((descData.fields || []).map(f => f.name));

        // Keep only the target fields that actually exist in this Salesforce org
        const validFields = targetFields.filter(fieldName => availableFieldsSet.has(fieldName));

        if (validFields.length === 0) {
          throw new Error("No valid system permission fields found on PermissionSet");
        }

        const fieldsStr = validFields.join(",");
        const q = `${origin}/services/data/v59.0/query?q=${encodeURIComponent(`SELECT Id, ${fieldsStr} FROM PermissionSet WHERE Id='${parentId}'`)}`;
        const res = await fetch(q, { headers });
        const data = await res.json();

        if (!res.ok) {
          const errMsg = Array.isArray(data) ? data[0]?.message : (data.message || `HTTP ${res.status}`);
          throw new Error(`Salesforce API Error: ${errMsg}`);
        }

        if (data.records && data.records.length > 0) {
          sendResponse({ ok: true, records: data.records[0], permissionSetId: parentId, availableFields: validFields });
        } else {
          throw new Error("No PermissionSet records found");
        }
      } catch (err) {
        sendResponse({ ok: false, error: err.message });
      }
    }
    fetchSysPerms();
    return true;
  }

  /* ───────── UPDATE PROFILE SYSTEM PERMS ───────── */
  if (request.type === "UPDATE_PROFILE_SYSTEM_PERMS") {
    const { origin, sid, permissionSetId, permissions } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };
    const url = `${origin}/services/data/v59.0/sobjects/PermissionSet/${permissionSetId}`;

    fetch(url, {
      method: "PATCH",
      headers,
      body: JSON.stringify(permissions)
    })
      .then(r => {
        if (r.status === 204 || r.ok) {
          sendResponse({ ok: true });
        } else {
          return r.json().then(err => { throw new Error(err[0]?.message || "Update failed"); });
        }
      })
      .catch(err => sendResponse({ ok: false, error: err.message }));
    return true;
  }

  /* ───────── FETCH ALL APPLICATIONS ───────── */
  if (request.type === "FETCH_ALL_APPLICATIONS") {
    const { origin, sid } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };

    async function fetchAllApps() {
      try {
        let allRecords = [];
        let queryUrl = `${origin}/services/data/v59.0/tooling/query?q=` +
          encodeURIComponent(`SELECT Id, Label, DeveloperName FROM CustomApplication ORDER BY Label`);

        while (queryUrl) {
          const res = await fetch(queryUrl, { headers });
          const data = await res.json();

          if (Array.isArray(data) && data[0]?.errorCode) {
            throw new Error(`${data[0].errorCode}: ${data[0].message}`);
          }
          if (data.errorCode) {
            throw new Error(`${data.errorCode}: ${data.message}`);
          }

          if (data.records) {
            allRecords = allRecords.concat(data.records);
          }
          queryUrl = data.nextRecordsUrl ? `${origin}${data.nextRecordsUrl}` : null;
        }

        const records = allRecords.map(r => ({
          Id: r.Id,
          Label: r.Label || r.DeveloperName,
          DeveloperName: r.DeveloperName,
          Type: 'CustomApp'
        }));

        sendResponse({ ok: true, records });
      } catch (err) {
        sendResponse({ ok: false, error: err.message });
      }
    }
    fetchAllApps();
    return true;
  }

  /* ───────── FETCH PROFILE APP PERMS ───────── */
  if (request.type === "FETCH_PROFILE_APP_PERMS") {
    const { origin, sid, profileId } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };

    async function fetchAppPerms() {
      try {
        let parentId = profileId;
        if (profileId.startsWith('00e')) {
          const psQuery = `SELECT Id FROM PermissionSet WHERE ProfileId='${profileId}' AND IsOwnedByProfile=true LIMIT 1`;
          const psUrl = `${origin}/services/data/v59.0/query?q=${encodeURIComponent(psQuery)}`;
          const psRes = await fetch(psUrl, { headers });
          const psData = await psRes.json();
          if (psData.records && psData.records.length > 0) {
            parentId = psData.records[0].Id;
          } else {
            throw new Error("No PermissionSet found for Profile");
          }
        }
        
        const q = `${origin}/services/data/v59.0/query?q=${encodeURIComponent(`SELECT Id, SetupEntityId FROM SetupEntityAccess WHERE ParentId='${parentId}' AND SetupEntityType IN ('CustomApplication','TabSet')`)}`;
        const res = await fetch(q, { headers });
        const data = await res.json();
        if (Array.isArray(data) && data[0]?.errorCode) {
          throw new Error(`${data[0].errorCode}: ${data[0].message}`);
        }
        sendResponse({ ok: true, records: data.records || [], permissionSetId: parentId });
      } catch (err) {
        sendResponse({ ok: false, error: err.message });
      }
    }
    fetchAppPerms();
    return true;
  }

  /* ───────── ASSIGN PROFILE APP PERM ───────── */
  if (request.type === "ASSIGN_PROFILE_APP_PERM") {
    const { origin, sid, permissionSetId, appId } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };
    const url = `${origin}/services/data/v59.0/sobjects/SetupEntityAccess`;
    const body = { ParentId: permissionSetId, SetupEntityId: appId };

    fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify(body)
    })
      .then(r => r.json())
      .then(data => {
        // Salesforce error comes as array: [{errorCode, message, fields}]
        if (Array.isArray(data)) {
          if (data[0]?.errorCode === "DUPLICATE_VALUE" || (data[0]?.message && data[0].message.includes("Duplicate SetupEntityAccess"))) {
            return sendResponse({ ok: true, id: null });
          }
          if (data[0]?.errorCode || data[0]?.message) {
            const errMsg = data.map(e => e.message || e.errorCode).join("; ");
            return sendResponse({ ok: false, error: errMsg });
          }
          // POST success sometimes returns array with {id, success}
          if (data[0]?.id || data[0]?.success) {
            return sendResponse({ ok: true, id: data[0].id });
          }
        }
        if (data.success || data.id) {
          sendResponse({ ok: true, id: data.id });
        } else {
          const errMsg = data.message || JSON.stringify(data);
          sendResponse({ ok: false, error: errMsg });
        }
      })
      .catch(err => sendResponse({ ok: false, error: err.message }));
    return true;
  }

  /* ───────── REMOVE PROFILE APP PERM ───────── */
  if (request.type === "REMOVE_PROFILE_APP_PERM") {
    const { origin, sid, setupEntityAccessId } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };
    const url = `${origin}/services/data/v59.0/sobjects/SetupEntityAccess/${setupEntityAccessId}`;

    fetch(url, {
      method: "DELETE",
      headers
    })
      .then(r => {
        if (r.status === 204 || r.ok) {
          sendResponse({ ok: true });
        } else {
          throw new Error("Removal failed");
        }
      })
      .catch(err => sendResponse({ ok: false, error: err.message }));
    return true;
  }

  /* ───────── FETCH ALL RECORD TYPES ───────── */
  if (request.type === "FETCH_ALL_RECORD_TYPES") {
    const { origin, sid } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };
    const q = encodeURIComponent("SELECT Id, Name, SobjectType, DeveloperName, IsActive FROM RecordType WHERE IsActive = true ORDER BY SobjectType, Name");
    const url = `${origin}/services/data/v59.0/query?q=${q}`;

    fetch(url, { headers })
      .then(r => r.json())
      .then(data => sendResponse({ ok: true, records: data.records || [] }))
      .catch(err => sendResponse({ ok: false, error: err.message }));
    return true;
  }

  /* ───────── FETCH FLOWS ───────── */

  if (request.type === "FETCH_FLOWS") {

    const { origin, sid } = request;

    const headers = {
      Authorization: `Bearer ${sid}`,
      "Content-Type": "application/json"
    };

    console.log("FETCH_FLOWS: Starting flow fetch...");

    // Step 1: Get all FlowDefinitions (without ProcessType)
    const flowDefQ =
      `${origin}/services/data/v59.0/tooling/query?q=` +
      encodeURIComponent(`SELECT Id,ActiveVersionId,DeveloperName,MasterLabel FROM FlowDefinition WHERE ActiveVersionId != null ORDER BY MasterLabel`);

    console.log("FETCH_FLOWS: Query URL:", flowDefQ);

    fetch(flowDefQ, { headers })
      .then(r => {
        console.log("FETCH_FLOWS: Response status:", r.status);
        console.log("FETCH_FLOWS: Response headers:", [...r.headers.entries()]);
        return r.text().then(text => {
          console.log("FETCH_FLOWS: Raw response:", text);
          try {
            return JSON.parse(text);
          } catch (e) {
            console.error("FETCH_FLOWS: JSON parse error:", e);
            throw new Error("Invalid JSON response: " + text.substring(0, 200));
          }
        });
      })
      .then(flowDefData => {
        console.log("FETCH_FLOWS: FlowDefinition data:", flowDefData);
        console.log("FETCH_FLOWS: FlowDefinition data type:", typeof flowDefData);
        console.log("FETCH_FLOWS: FlowDefinition keys:", Object.keys(flowDefData || {}));

        if (flowDefData.errorCode || flowDefData[0]?.errorCode) {
          const error = flowDefData[0] || flowDefData;
          const errorText = error.message || error.errorCode || JSON.stringify(error);
          console.error("FETCH_FLOWS: API Error:", errorText);
          sendResponse({ ok: false, error: errorText });
          return;
        }

        const flowDefs = flowDefData.records || [];
        console.log("FETCH_FLOWS: Found", flowDefs.length, "flow definitions");

        if (flowDefs.length === 0) {
          console.log("FETCH_FLOWS: No flows found, returning empty array");
          sendResponse({ ok: true, records: [] });
          return;
        }

        // Step 2: Get all versions for these flows (with ProcessType)
        const defIds = flowDefs.map(f => f.Id);
        const flowVersionQ =
          `${origin}/services/data/v59.0/tooling/query?q=` +
          encodeURIComponent(`SELECT Id,Status,VersionNumber,DefinitionId,ProcessType FROM Flow WHERE DefinitionId IN ('${defIds.join("','")}')`);

        console.log("FETCH_FLOWS: Fetching versions...");

        fetch(flowVersionQ, { headers })
          .then(r => r.json())
          .then(versionData => {
            console.log("FETCH_FLOWS: Version data:", versionData);

            const versions = versionData.records || [];
            console.log("FETCH_FLOWS: Found", versions.length, "versions");

            // Group versions by DefinitionId
            const versionsByDef = {};
            versions.forEach(v => {
              if (!versionsByDef[v.DefinitionId]) {
                versionsByDef[v.DefinitionId] = [];
              }
              versionsByDef[v.DefinitionId].push(v);
            });

            // Step 3: Try to get object associations (optional, may fail)
            const flowRecordQ =
              `${origin}/services/data/v59.0/tooling/query?q=` +
              encodeURIComponent(`SELECT RelatedRecordId,RelatedRecord FROM FlowRecordRelation WHERE RelatedRecordId IN ('${defIds.join("','")}')`);

            console.log("FETCH_FLOWS: Fetching object relations...");

            fetch(flowRecordQ, { headers })
              .then(r => r.json())
              .catch(() => ({ records: [] }))
              .then(flowRecordData => {
                console.log("FETCH_FLOWS: FlowRecordRelation data:", flowRecordData);

                const flowRecords = flowRecordData.records || [];
                console.log("FETCH_FLOWS: Found", flowRecords.length, "object relations");

                // Map flow relations to objects
                const flowToObjects = {};
                flowRecords.forEach(fr => {
                  const objName = fr.RelatedRecord;
                  if (!flowToObjects[fr.RelatedRecordId]) {
                    flowToObjects[fr.RelatedRecordId] = [];
                  }
                  if (objName && !flowToObjects[fr.RelatedRecordId].includes(objName)) {
                    flowToObjects[fr.RelatedRecordId].push(objName);
                  }
                });

                // Build final flow data
                const flows = flowDefs.map(fd => {
                  const flowVersions = versionsByDef[fd.Id] || [];
                  const activeVersion = flowVersions.find(v => v.Id === fd.ActiveVersionId);
                  const objects = flowToObjects[fd.Id] || [];

                  return {
                    Id: fd.Id,
                    ActiveVersionId: fd.ActiveVersionId,
                    ApiName: fd.DeveloperName,
                    MasterLabel: fd.MasterLabel,
                    ProcessType: activeVersion?.ProcessType || "Unknown",
                    Status: activeVersion?.Status || "Draft",
                    ActiveVersionNumber: activeVersion?.VersionNumber || null,
                    TotalVersions: flowVersions.length,
                    Objects: objects,
                    AllVersions: flowVersions.map(v => ({
                      Id: v.Id,
                      VersionNumber: v.VersionNumber,
                      Status: v.Status,
                      ProcessType: v.ProcessType,
                      IsActive: v.Id === fd.ActiveVersionId
                    })).sort((a, b) => b.VersionNumber - a.VersionNumber)
                  };
                });

                console.log("FETCH_FLOWS: Final processed flows:", flows.length);
                console.log("FETCH_FLOWS: Sample flow:", flows[0]);
                sendResponse({ ok: true, records: flows });

              });

          })
          .catch(err => {
            console.error("FETCH_FLOWS: Version fetch error:", err);
            sendResponse({ ok: false, error: "Version fetch failed: " + err.message });
          });

      })
      .catch(err => {
        console.error("FETCH_FLOWS: FlowDefinition fetch error:", err);
        sendResponse({ ok: false, error: "FlowDefinition fetch failed: " + err.message });
      });

    return true;
  }

  /* ───────── FETCH WORKFLOWS ───────── */

  if (request.type === "FETCH_WORKFLOWS") {

    const { origin, sid } = request;

    const headers = {
      Authorization: `Bearer ${sid}`,
      "Content-Type": "application/json"
    };

    console.log("FETCH_WORKFLOWS: Starting workflow fetch...");

    // Query WorkflowRule using Tooling API
    // Note: WorkflowRule doesn't have State field, we need to use Metadata API or check Active field
    const workflowQ =
      `${origin}/services/data/v59.0/tooling/query?q=` +
      encodeURIComponent(`SELECT Id,Name,TableEnumOrId FROM WorkflowRule ORDER BY Name`);

    console.log("FETCH_WORKFLOWS: Query URL:", workflowQ);

    fetch(workflowQ, { headers })
      .then(r => {
        console.log("FETCH_WORKFLOWS: Response status:", r.status);
        return r.text().then(text => {
          console.log("FETCH_WORKFLOWS: Raw response:", text);
          try {
            return JSON.parse(text);
          } catch (e) {
            console.error("FETCH_WORKFLOWS: JSON parse error:", e);
            throw new Error("Invalid JSON response: " + text.substring(0, 200));
          }
        });
      })
      .then(workflowData => {
        console.log("FETCH_WORKFLOWS: Workflow data:", workflowData);

        if (workflowData.errorCode || workflowData[0]?.errorCode) {
          const error = workflowData[0] || workflowData;
          const errorText = error.message || error.errorCode || JSON.stringify(error);
          console.error("FETCH_WORKFLOWS: API Error:", errorText);
          sendResponse({ ok: false, error: errorText });
          return;
        }

        const workflows = workflowData.records || [];
        console.log("FETCH_WORKFLOWS: Found", workflows.length, "workflow rules");

        sendResponse({ ok: true, records: workflows });

      })
      .catch(err => {
        console.error("FETCH_WORKFLOWS: Workflow fetch error:", err);
        sendResponse({ ok: false, error: "Workflow fetch failed: " + err.message });
      });

    return true;
  }

  /* ───────── FETCH TEST CLASSES ───────── */

  if (request.type === "FETCH_TEST_CLASSES") {

    const { origin, sid } = request;

    const headers = {
      Authorization: `Bearer ${sid}`,
      "Content-Type": "application/json"
    };

    // Use standard query for names containing 'Test' + Pagination
    // We avoid querying 'Body' because it reduces the API batch size to 200 records, 
    // causing missing classes in large orgs unless we paginate many times.
    async function fetchTestClasses() {
      try {
        let allRecords = [];
        let queryUrl = `${origin}/services/data/v59.0/query?q=` +
          encodeURIComponent(`SELECT Id, Name FROM ApexClass WHERE Name LIKE '%Test%' AND Status = 'Active' ORDER BY Name`);

        while (queryUrl) {
          const res = await fetch(queryUrl, { headers });
          const data = await res.json();

          if (data.errorCode || data[0]?.errorCode) {
            const error = data[0] || data;
            sendResponse({ ok: false, error: error.message || error.errorCode });
            return;
          }

          if (data.records) {
            allRecords = allRecords.concat(data.records);
          }

          // Handle pagination if there are more than 2000 records
          if (data.nextRecordsUrl) {
            queryUrl = `${origin}${data.nextRecordsUrl}`;
          } else {
            queryUrl = null;
          }
        }

        sendResponse({ ok: true, records: allRecords });

      } catch (err) {
        sendResponse({ ok: false, error: err.message });
      }
    }

    fetchTestClasses();
    return true;
  }

  /* ───────── FETCH STATIC RESOURCES ───────── */

  if (request.type === "FETCH_STATIC_RESOURCES") {
    const { origin, sid } = request;
    const headers = {
      Authorization: `Bearer ${sid}`,
      "Content-Type": "application/json"
    };

    const staticResourceQ =
      `${origin}/services/data/v59.0/query?q=` +
      encodeURIComponent(`SELECT Id,Name,ContentType,BodyLength,Description,CacheControl FROM StaticResource ORDER BY Name`);

    fetch(staticResourceQ, { headers })
      .then(r => r.json())
      .then(data => {
        if (data.errorCode || data[0]?.errorCode) {
          const error = data[0] || data;
          sendResponse({ ok: false, error: error.message || error.errorCode });
          return;
        }
        sendResponse({ ok: true, records: data.records || [] });
      })
      .catch(err => sendResponse({ ok: false, error: err.message }));

    return true;
  }

  /* ───────── UPLOAD STATIC RESOURCE ───────── */

  if (request.type === "UPLOAD_STATIC_RESOURCE") {
    const { origin, sid, name, description, cacheControl, contentType, body } = request;
    const headers = {
      Authorization: `Bearer ${sid}`,
      "Content-Type": "application/json"
    };

    // Use REST API (not Tooling API) for StaticResource
    const url = `${origin}/services/data/v59.0/sobjects/StaticResource`;
    const payload = {
      Name: name,
      ContentType: contentType,
      CacheControl: cacheControl,
      Body: body
    };

    if (description) {
      payload.Description = description;
    }

    fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify(payload)
    })
      .then(r => r.json())
      .then(data => {
        if (data.success || data.id) {
          sendResponse({ ok: true, data });
        } else {
          const errStr = Array.isArray(data) ? data.map(e => e.message).join(", ") : JSON.stringify(data);
          sendResponse({ ok: false, error: errStr });
        }
      })
      .catch(err => sendResponse({ ok: false, error: err.message }));

    return true;
  }

  /* ───────── DOWNLOAD STATIC RESOURCE ───────── */

  if (request.type === "DOWNLOAD_STATIC_RESOURCE") {
    const { origin, sid, resourceId } = request;
    const headers = {
      Authorization: `Bearer ${sid}`,
      "Content-Type": "application/json"
    };

    // First get the resource metadata to get content type
    const metadataUrl = `${origin}/services/data/v59.0/sobjects/StaticResource/${resourceId}`;

    fetch(metadataUrl, { headers })
      .then(r => r.json())
      .then(metadata => {
        const contentType = metadata.ContentType || "application/octet-stream";

        // Now get the body
        const bodyUrl = `${origin}/services/data/v59.0/sobjects/StaticResource/${resourceId}/Body`;

        return fetch(bodyUrl, { headers })
          .then(r => r.text())
          .then(body => {
            sendResponse({ ok: true, body, contentType });
          });
      })
      .catch(err => sendResponse({ ok: false, error: err.message }));

    return true;
  }

  /* ───────── DELETE STATIC RESOURCE ───────── */

  if (request.type === "DELETE_STATIC_RESOURCE") {
    const { origin, sid, resourceId } = request;
    const headers = {
      Authorization: `Bearer ${sid}`,
      "Content-Type": "application/json"
    };

    // Use REST API (not Tooling API) for StaticResource
    const url = `${origin}/services/data/v59.0/sobjects/StaticResource/${resourceId}`;

    fetch(url, {
      method: "DELETE",
      headers
    })
      .then(r => {
        if (r.status === 204 || r.status === 200) {
          sendResponse({ ok: true });
        } else {
          return r.json().then(data => {
            const errStr = Array.isArray(data) ? data.map(e => e.message).join(", ") : JSON.stringify(data);
            sendResponse({ ok: false, error: errStr });
          });
        }
      })
      .catch(err => sendResponse({ ok: false, error: err.message }));

    return true;
  }

  /* ───────── FETCH CUSTOM METADATA TYPES ───────── */

  if (request.type === "FETCH_CUSTOM_METADATA_TYPES") {
    const { origin, sid } = request;
    const headers = {
      Authorization: `Bearer ${sid}`,
      "Content-Type": "application/json"
    };

    // Query EntityDefinition for Custom Metadata Types
    const query = `${origin}/services/data/v59.0/tooling/query?q=` +
      encodeURIComponent(`SELECT Id,DeveloperName,Label,QualifiedApiName FROM EntityDefinition WHERE IsCustomizable=true AND QualifiedApiName LIKE '%__mdt' ORDER BY Label`);

    fetch(query, { headers })
      .then(r => r.json())
      .then(data => {
        if (data.errorCode || data[0]?.errorCode) {
          const error = data[0] || data;
          sendResponse({ ok: false, error: error.message || error.errorCode });
          return;
        }
        sendResponse({ ok: true, records: data.records || [] });
      })
      .catch(err => sendResponse({ ok: false, error: err.message }));

    return true;
  }

  /* ───────── CREATE CUSTOM METADATA TYPE ───────── */

  if (request.type === "CREATE_CUSTOM_METADATA_TYPE") {
    const { origin, sid, label, pluralLabel, name, description, visibility } = request;
    const headers = {
      Authorization: `Bearer ${sid}`,
      "Content-Type": "application/json"
    };

    const url = `${origin}/services/data/v59.0/tooling/sobjects/CustomObject`;

    const payload = {
      FullName: `${name}__mdt`,
      Metadata: {
        label: label,
        pluralLabel: pluralLabel,
        description: description || "",
        visibility: visibility || "Public"
      }
    };

    console.log("Creating Custom Metadata Type with payload:", JSON.stringify(payload, null, 2));

    fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify(payload)
    })
      .then(r => r.json())
      .then(data => {
        console.log("Create response:", data);
        if (data.success || data.id) {
          sendResponse({ ok: true, data });
        } else {
          const errStr = Array.isArray(data) ? data.map(e => e.message).join(", ") : JSON.stringify(data);
          sendResponse({ ok: false, error: errStr });
        }
      })
      .catch(err => sendResponse({ ok: false, error: err.message }));

    return true;
  }

  /* ───────── FETCH METADATA TYPE FIELDS ───────── */

  if (request.type === "FETCH_METADATA_TYPE_FIELDS") {
    const { origin, sid, metadataTypeName } = request;
    const headers = {
      Authorization: `Bearer ${sid}`,
      "Content-Type": "application/json"
    };

    const query = `${origin}/services/data/v59.0/tooling/query?q=` +
      encodeURIComponent(`SELECT DeveloperName,Label,DataType FROM FieldDefinition WHERE EntityDefinition.QualifiedApiName='${metadataTypeName}' AND IsCustom=true`);

    fetch(query, { headers })
      .then(r => r.json())
      .then(data => {
        if (data.errorCode || data[0]?.errorCode) {
          const error = data[0] || data;
          sendResponse({ ok: false, error: error.message || error.errorCode });
          return;
        }
        sendResponse({ ok: true, fields: data.records || [] });
      })
      .catch(err => sendResponse({ ok: false, error: err.message }));

    return true;
  }

  /* ───────── FETCH METADATA RECORDS ───────── */

  if (request.type === "FETCH_METADATA_RECORDS") {
    const { origin, sid, metadataTypeName } = request;
    const headers = {
      Authorization: `Bearer ${sid}`,
      "Content-Type": "application/json"
    };

    const query = `${origin}/services/data/v59.0/query?q=` +
      encodeURIComponent(`SELECT Id,Label,DeveloperName,QualifiedApiName FROM ${metadataTypeName} ORDER BY Label`);

    fetch(query, { headers })
      .then(r => r.json())
      .then(data => {
        if (data.errorCode || data[0]?.errorCode) {
          const error = data[0] || data;
          sendResponse({ ok: false, error: error.message || error.errorCode });
          return;
        }
        sendResponse({ ok: true, records: data.records || [] });
      })
      .catch(err => sendResponse({ ok: false, error: err.message }));

    return true;
  }

  /* ───────── CREATE METADATA RECORD ───────── */
  if (request.type === "CREATE_METADATA_RECORD") {
    const { origin, sid, metadataTypeName, fieldValues } = request;
    const headers = {
      Authorization: `Bearer ${sid}`,
      "Content-Type": "application/json"
    };

    const url = `${origin}/services/data/v59.0/tooling/sobjects/CustomMetadata`;
    
    // Salesforce Tooling API format: CustomMetadataTypeName.DeveloperName (without __mdt)
    const cleanTypeName = metadataTypeName.replace(/__mdt$/i, '');
    const fullName = `${cleanTypeName}.${fieldValues.DeveloperName}`;

    const customFields = [];
    Object.keys(fieldValues).forEach(k => {
      if (k !== 'Label' && k !== 'DeveloperName' && k !== 'Id' && k !== 'attributes' && k !== 'QualifiedApiName') {
         // Handle nulls and stringify objects if needed, but normally raw value is fine
         customFields.push({ field: k, value: fieldValues[k] });
      }
    });

    const payload = {
      FullName: fullName,
      Metadata: {
        label: fieldValues.Label,
        values: customFields
      }
    };

    console.log("Creating Metadata Record:", JSON.stringify(payload, null, 2));

    fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify(payload)
    })
      .then(r => r.json())
      .then(data => {
        if (data.success || data.id) {
          sendResponse({ ok: true, data });
        } else {
          const errStr = Array.isArray(data) ? data.map(e => e.message).join(", ") : (data.message || JSON.stringify(data));
          sendResponse({ ok: false, error: errStr });
        }
      })
      .catch(err => sendResponse({ ok: false, error: err.message }));

    return true;
  }

  /* ───────── UPDATE METADATA RECORD ───────── */
  if (request.type === "UPDATE_METADATA_RECORD") {
    const { origin, sid, metadataTypeName, recordId, fieldValues } = request;
    const headers = {
      Authorization: `Bearer ${sid}`,
      "Content-Type": "application/json"
    };

    // Use Tooling API CustomMetadata endpoint
    const url = `${origin}/services/data/v59.0/tooling/sobjects/CustomMetadata/${recordId}`;

    const customFields = [];
    Object.keys(fieldValues).forEach(k => {
      if (k !== 'Label' && k !== 'DeveloperName' && k !== 'Id' && k !== 'attributes' && k !== 'QualifiedApiName' && k !== 'NamespacePrefix') {
         customFields.push({ field: k, value: fieldValues[k] });
      }
    });

    const payload = {
      Metadata: {
        label: fieldValues.Label,
        values: customFields
      }
    };

    console.log("Updating Metadata Record:", JSON.stringify(payload, null, 2));

    fetch(url, {
      method: "PATCH",
      headers,
      body: JSON.stringify(payload)
    })
      .then(r => {
        if (r.status === 204 || r.status === 200) {
          sendResponse({ ok: true });
        } else {
          return r.json().then(data => {
            const errStr = Array.isArray(data) ? data.map(e => e.message).join(", ") : (data.message || JSON.stringify(data));
            sendResponse({ ok: false, error: errStr });
          });
        }
      })
      .catch(err => sendResponse({ ok: false, error: err.message }));

    return true;
  }

  /* ───────── DELETE METADATA RECORD ───────── */

  if (request.type === "DELETE_METADATA_RECORD") {
    const { origin, sid, metadataTypeName, recordId } = request;
    const headers = {
      Authorization: `Bearer ${sid}`,
      "Content-Type": "application/json"
    };

    const url = `${origin}/services/data/v59.0/sobjects/${metadataTypeName}/${recordId}`;

    fetch(url, {
      method: "DELETE",
      headers
    })
      .then(r => {
        if (r.status === 204 || r.status === 200) {
          sendResponse({ ok: true });
        } else {
          return r.json().then(data => {
            const errStr = Array.isArray(data) ? data.map(e => e.message).join(", ") : JSON.stringify(data);
            sendResponse({ ok: false, error: errStr });
          });
        }
      })
      .catch(err => sendResponse({ ok: false, error: err.message }));

    return true;
  }

  /* ───────── DELETE CUSTOM FIELD ───────── */
  if (request.type === "DELETE_CUSTOM_FIELD") {
    const { origin, sid, objName, fieldApiName } = request;
    const headers = {
      Authorization: `Bearer ${sid}`,
      "Content-Type": "application/json"
    };

    if (!fieldApiName.endsWith("__c")) {
      sendResponse({ ok: false, error: "Only custom fields (ending in __c) can be deleted." });
      return true;
    }

    // Use TableEnumOrId (direct object name) — avoids cross-reference issues with EntityDefinition joins
    const developerName = fieldApiName.replace(/__c$/, '');
    const queryUrl = `${origin}/services/data/v59.0/tooling/query?q=` +
      encodeURIComponent(`SELECT Id FROM CustomField WHERE TableEnumOrId='${objName}' AND DeveloperName='${developerName}' LIMIT 1`);

    fetch(queryUrl, { headers })
      .then(r => r.json())
      .then(data => {
        if (!data.records || data.records.length === 0) {
          sendResponse({ ok: false, error: `Custom field '${fieldApiName}' not found. It may be a managed/standard field.` });
          return;
        }
        const fieldId = data.records[0].Id;
        const deleteUrl = `${origin}/services/data/v59.0/tooling/sobjects/CustomField/${fieldId}`;

        return fetch(deleteUrl, { method: "DELETE", headers }).then(r => {
          if (r.status === 204 || r.status === 200) {
            sendResponse({ ok: true });
          } else {
            return r.json().then(errData => {
              const errStr = Array.isArray(errData) ? errData.map(e => e.message).join(", ") : JSON.stringify(errData);
              sendResponse({ ok: false, error: errStr });
            });
          }
        });
      })
      .catch(err => sendResponse({ ok: false, error: err.message }));

    return true;
  }

  /* ───────── DELETE CUSTOM METADATA TYPE ───────── */

  if (request.type === "DELETE_CUSTOM_METADATA_TYPE") {
    const { origin, sid, typeId, apiName } = request;
    const headers = {
      Authorization: `Bearer ${sid}`,
      "Content-Type": "application/json"
    };

    // Use Tooling API to delete CustomObject
    const url = `${origin}/services/data/v59.0/tooling/sobjects/CustomObject/${typeId}`;

    fetch(url, {
      method: "DELETE",
      headers
    })
      .then(r => {
        if (r.status === 204 || r.status === 200) {
          sendResponse({ ok: true });
        } else {
          return r.json().then(data => {
            const errStr = Array.isArray(data) ? data.map(e => e.message).join(", ") : JSON.stringify(data);
            sendResponse({ ok: false, error: errStr });
          });
        }
      })
      .catch(err => sendResponse({ ok: false, error: err.message }));

    return true;
  }

  /* ───────── FETCH PERMISSION SETS ───────── */

  /* ───────── RUN APEX TEST ───────── */

  if (request.type === "RUN_APEX_TEST") {

    const { origin, sid, classId } = request;

    const headers = {
      Authorization: `Bearer ${sid}`,
      "Content-Type": "application/json"
    };

    console.log("RUN_APEX_TEST: Starting test run for class:", classId);

    async function runTest() {
      try {
        // Step 1: Use the Tooling API runTestsAsynchronous endpoint (same as Developer Console)
        const runTestUrl = `${origin}/services/data/v59.0/tooling/runTestsAsynchronous`;
        const runPayload = {
          classids: classId,
          testLevel: "RunSpecifiedTests"
        };

        console.log("Submitting test run via runTestsAsynchronous...");
        const runRes = await fetch(runTestUrl, {
          method: "POST",
          headers,
          body: JSON.stringify(runPayload)
        });

        // Check for HTTP errors first
        if (!runRes.ok) {
          let errorDetail = `HTTP ${runRes.status}`;
          try {
            const errBody = await runRes.text();
            const errJson = JSON.parse(errBody);
            if (Array.isArray(errJson)) {
              errorDetail = errJson.map(e => e.message || e.errorCode).join(", ");
            } else if (errJson.message) {
              errorDetail = errJson.message;
            } else {
              errorDetail = errBody.substring(0, 500);
            }
          } catch (e) {
            // If can't parse, use status text
            errorDetail = `HTTP ${runRes.status} - ${runRes.statusText}`;
          }
          throw new Error("API Error: " + errorDetail);
        }

        // runTestsAsynchronous returns the AsyncApexJob Id as plain text
        const parentJobId = (await runRes.text()).replace(/"/g, '').trim();
        console.log("Test run submitted, AsyncApexJob ID:", parentJobId);

        if (!parentJobId || parentJobId.length < 10) {
          throw new Error("Failed to start test run. Response: " + parentJobId);
        }

        // Step 2: Poll for completion using AsyncApexJob
        let attempts = 0;
        const maxAttempts = 120; // 4 minutes max (120 * 2 seconds)

        while (attempts < maxAttempts) {
          await new Promise(resolve => setTimeout(resolve, 2000));
          attempts++;

          console.log(`Polling attempt ${attempts}...`);

          const statusUrl = `${origin}/services/data/v59.0/tooling/query?q=` +
            encodeURIComponent(`SELECT Id,Status,ExtendedStatus,TotalJobItems,JobItemsProcessed,NumberOfErrors FROM AsyncApexJob WHERE Id='${parentJobId}'`);

          const statusRes = await fetch(statusUrl, { headers });
          const statusData = await statusRes.json();
          const job = statusData.records?.[0];

          console.log("Job status:", job?.Status, "| Processed:", job?.JobItemsProcessed, "/", job?.TotalJobItems);

          if (!job) continue;

          if (job.Status === "Completed" || job.Status === "Failed" || job.Status === "Aborted") {
            console.log("Test execution completed with status:", job.Status);

            // Step 3: Get test results for THIS SPECIFIC run using AsyncApexJobId
            const resultsUrl = `${origin}/services/data/v59.0/tooling/query?q=` +
              encodeURIComponent(`SELECT Id,Outcome,MethodName,Message,StackTrace,RunTime,ApexClassId,ApexClass.Name,AsyncApexJobId FROM ApexTestResult WHERE AsyncApexJobId='${parentJobId}' ORDER BY MethodName`);

            const resultsRes = await fetch(resultsUrl, { headers });
            const resultsData = await resultsRes.json();
            const testResults = resultsData.records || [];

            console.log("Test results for this run:", testResults.length);

            // Step 4: Get the test class name to derive the target class
            const testClassQuery = `${origin}/services/data/v59.0/tooling/query?q=` +
              encodeURIComponent(`SELECT Name FROM ApexClass WHERE Id='${classId}'`);
            const testClassRes = await fetch(testClassQuery, { headers });
            const testClassData = await testClassRes.json();
            const testClassName = testClassData.records?.[0]?.Name || "";

            console.log("Test class name:", testClassName);

            // Derive the target class name by removing "Test" from the test class name
            // Handles: "AccountControllerExtTest" -> "AccountControllerExt"
            //          "TestAccountController" -> "AccountController"  
            //          "Account_Controller_Test" -> "Account_Controller"
            let targetClassName = "";
            if (testClassName.toLowerCase().endsWith("test")) {
              targetClassName = testClassName.slice(0, -4); // Remove "Test" suffix
            } else if (testClassName.toLowerCase().startsWith("test")) {
              targetClassName = testClassName.slice(4); // Remove "Test" prefix
            } else {
              // Try removing "Test" from anywhere
              targetClassName = testClassName.replace(/test/i, "");
            }
            // Also handle underscore patterns like "My_Class_Test" -> "My_Class"
            targetClassName = targetClassName.replace(/_$/, ""); // Remove trailing underscore

            console.log("Target class name:", targetClassName);

            // Step 5: Get code coverage generated by this test class using the exact Coverage arrays
            const coverageUrl = `${origin}/services/data/v59.0/tooling/query?q=` +
              encodeURIComponent(`SELECT ApexClassOrTriggerId,ApexClassOrTrigger.Name,Coverage FROM ApexCodeCoverage WHERE ApexTestClassId='${classId}'`);

            const coverageRes = await fetch(coverageUrl, { headers });
            const coverageData = await coverageRes.json();

            console.log("Raw coverage records:", (coverageData.records || []).length);

            // Group coverage by class and merge the exact lines covered/uncovered
            // Because ApexCodeCoverage returns 1 row PER TEST METHOD, we MUST union 
            // the exact line numbers. Summing integers will multiply totals by the number of methods!
            const coverageByClass = {};

            (coverageData.records || []).forEach(cov => {
              const covClassName = cov.ApexClassOrTrigger?.Name || "Unknown";
              const covClassId = cov.ApexClassOrTriggerId;

              if (!coverageByClass[covClassId]) {
                coverageByClass[covClassId] = {
                  className: covClassName,
                  classId: covClassId,
                  coveredLines: new Set(),
                  uncoveredLines: new Set()
                };
              }

              if (cov.Coverage) {
                const covered = cov.Coverage.coveredLines || [];
                const uncovered = cov.Coverage.uncoveredLines || [];

                covered.forEach(line => coverageByClass[covClassId].coveredLines.add(line));
                uncovered.forEach(line => coverageByClass[covClassId].uncoveredLines.add(line));
              }
            });

            // Calculate true covered and uncovered totals
            // A line is only truly uncovered if it's in uncoveredLines but was NEVER hit by ANY method (not in coveredLines)
            Object.values(coverageByClass).forEach(item => {
              let trueUncovered = 0;
              item.uncoveredLines.forEach(line => {
                if (!item.coveredLines.has(line)) {
                  trueUncovered++;
                }
              });

              item.covered = item.coveredLines.size;
              item.uncovered = trueUncovered;
            });

            // Filter to only show the TARGET class being tested
            const allCoverageArr = Object.values(coverageByClass).filter(cov => {
              const totalLines = cov.covered + cov.uncovered;
              if (totalLines === 0) return false;

              // Match: exact name match (case-insensitive)
              const covNameLower = cov.className.toLowerCase();
              const targetLower = targetClassName.toLowerCase();

              return covNameLower === targetLower;
            });

            // If exact match not found, try startsWith / contains as fallback
            if (allCoverageArr.length === 0 && targetClassName) {
              const fallback = Object.values(coverageByClass).filter(cov => {
                const totalLines = cov.covered + cov.uncovered;
                if (totalLines === 0) return false;

                const covNameLower = cov.className.toLowerCase();
                const targetLower = targetClassName.toLowerCase();

                // Exclude test class itself
                if (covNameLower === testClassName.toLowerCase()) return false;

                return covNameLower.startsWith(targetLower) ||
                  targetLower.startsWith(covNameLower);
              });

              if (fallback.length > 0) {
                allCoverageArr.push(...fallback);
              }
            }

            console.log("Filtered coverage (target class only):", allCoverageArr.length, allCoverageArr.map(c => c.className));

            // Calculate summary
            const passing = testResults.filter(t => t.Outcome === "Pass").length;
            const failing = testResults.filter(t => t.Outcome === "Fail").length;
            const skipped = testResults.filter(t => t.Outcome === "Skip").length;
            const compileFail = testResults.filter(t => t.Outcome === "CompileFail").length;

            // Calculate coverage percentage from the TARGET class only
            let totalCoverage = 0;
            if (allCoverageArr.length > 0) {
              let totalCovered = 0;
              let totalLines = 0;

              allCoverageArr.forEach(cov => {
                totalCovered += cov.covered;
                totalLines += cov.covered + cov.uncovered;
              });

              totalCoverage = totalLines > 0 ? Math.round((totalCovered / totalLines) * 100) : 0;
            }

            // Format coverage data
            const formattedCoverage = allCoverageArr.map(cov => ({
              ApexClassName: cov.className,
              ApexClassOrTriggerId: cov.classId,
              NumLocationsCovered: cov.covered,
              NumLocationsNotCovered: cov.uncovered
            }));

            // Format test results (include class name)
            const formattedTests = testResults.map(t => ({
              Outcome: t.Outcome,
              MethodName: t.MethodName,
              Message: t.Message || null,
              StackTrace: t.StackTrace || null,
              RunTime: t.RunTime || 0,
              ClassName: t.ApexClass?.Name || ""
            }));

            sendResponse({
              ok: true,
              results: {
                summary: {
                  passing,
                  failing,
                  skipped,
                  compileFail,
                  total: testResults.length,
                  totalCoverage,
                  jobStatus: job.Status,
                  extendedStatus: job.ExtendedStatus || null
                },
                tests: formattedTests,
                coverage: formattedCoverage
              }
            });

            return;
          }
        }

        // Timeout
        throw new Error("Test execution timeout after 4 minutes. Check Apex Jobs in Setup.");

      } catch (err) {
        console.error("Test execution error:", err);
        sendResponse({ ok: false, error: err.message });
      }
    }

    runTest();
    return true;
  }

  /* ───────── FETCH OBJECTS ───────── */

  if (request.type === "FETCH_OBJECTS") {

    const { origin, sid } = request;

    const headers = {
      Authorization: `Bearer ${sid}`,
      "Content-Type": "application/json"
    };

    const url = `${origin}/services/data/v59.0/sobjects`;

    fetch(url, { headers })
      .then(r => r.json())
      .then(data => {

        sendResponse({
          ok: true,
          records: data.sobjects || []
        });

      })
      .catch(err => sendResponse({ ok: false, error: err.message }));

    return true;
  }
  /* ───────── FETCH USERS ───────── */

  if (request.type === "FETCH_USERS") {

    const { origin, sid } = request;

    const headers = {
      Authorization: `Bearer ${sid}`,
      "Content-Type": "application/json"
    };

    const q =
      `${origin}/services/data/v59.0/query?q=` +
      `SELECT Id,Name,Username,Email,ProfileId,Profile.Name,Profile.UserLicenseId,UserRoleId,IsActive FROM User ORDER BY Name LIMIT 200`;

    fetch(q, { headers })
      .then(r => r.json())
      .then(data => {

        sendResponse({
          ok: true,
          records: data.records || []
        });

      })
      .catch(err => sendResponse({ ok: false, error: err.message }));

    return true;
  }

  /* ───────── GET ORG ID ───────── */
  if (request.type === "GET_ORG_ID") {
    const { origin, sid } = request;

    const headers = {
      Authorization: `Bearer ${sid}`,
      "Content-Type": "application/json"
    };

    // Query Organization to get Org ID
    const q = `${origin}/services/data/v59.0/query?q=SELECT+Id+FROM+Organization+LIMIT+1`;

    fetch(q, { headers })
      .then(r => r.json())
      .then(data => {
        if (data.records && data.records.length > 0) {
          sendResponse({
            ok: true,
            orgId: data.records[0].Id
          });
        } else {
          sendResponse({ ok: false, error: "Organization not found" });
        }
      })
      .catch(err => sendResponse({ ok: false, error: err.message }));

    return true;
  }

  /* ───────── FETCH ALL PROFILES ───────── */

  if (request.type === "FETCH_ALL_PROFILES") {

    const { origin, sid } = request;

    const headers = {
      Authorization: `Bearer ${sid}`,
      "Content-Type": "application/json"
    };

    const q =
      `${origin}/services/data/v59.0/query?q=` +
      `SELECT Id,Name,UserLicense.Name FROM Profile ORDER BY Name`;

    fetch(q, { headers })
      .then(r => r.json())
      .then(data => {

        sendResponse({
          ok: true,
          records: data.records || []
        });

      })
      .catch(err => sendResponse({ ok: false, error: err.message }));

    return true;
  }
  /* ───────── CREATE PROFILE (Clone via Internal API) ───────── */
  if (request.type === "CREATE_PROFILE") {
    try {
      const { origin, sid, name, cloneFromId, description } = request;

      const headers = {
        Authorization: `Bearer ${sid}`,
        "Content-Type": "application/json"
      };

      console.log("CREATE_PROFILE request:", { name, cloneFromId, description });

      // Profile creation is different from Field creation
      // We need to use a different approach - clone via internal action API

      // Step 1: Get source profile details
      const profileQuery = `${origin}/services/data/v59.0/query?q=SELECT+Id,Name,UserLicenseId+FROM+Profile+WHERE+Id='${cloneFromId}'`;

      fetch(profileQuery, { headers })
        .then(r => r.json())
        .then(data => {
          console.log("Source profile data:", data);

          if (!data.records || data.records.length === 0) {
            sendResponse({ ok: false, error: "Source profile not found" });
            return;
          }

          const sourceProfile = data.records[0];

          // Step 2: Try using UI API clone action (what Salesforce Setup uses)
          const uiApiUrl = `${origin}/services/data/v59.0/ui-api/actions/record/${cloneFromId}/clone`;

          console.log("Attempting UI API clone:", uiApiUrl);

          return fetch(uiApiUrl, {
            method: "POST",
            headers: {
              ...headers,
              "Accept": "application/json"
            },
            body: JSON.stringify({
              inputs: [{
                recordId: cloneFromId
              }]
            })
          }).then(r => {
            console.log("UI API response status:", r.status);
            return r.json().then(j => ({ status: r.status, data: j })).catch(() => ({ status: r.status, data: null }));
          });
        })
        .then(result => {
          if (!result) return;

          const { status, data } = result;
          console.log("UI API result:", { status, data });

          // UI API doesn't work for Profile cloning
          // Let's try direct POST to Profile sobject with proper structure
          if (status >= 400 || !data || data.errors) {
            console.log("UI API failed, trying direct Tooling API...");

            // Get source profile full details via Tooling API
            const toolingQuery = `${origin}/services/data/v59.0/tooling/query?q=SELECT+Id,Name,UserLicenseId,Description+FROM+Profile+WHERE+Id='${cloneFromId}'`;

            return fetch(toolingQuery, { headers })
              .then(r => r.json())
              .then(toolingData => {
                console.log("Tooling profile data:", toolingData);

                if (!toolingData.records || toolingData.records.length === 0) {
                  throw new Error("Cannot fetch source profile from Tooling API");
                }

                const sourceProf = toolingData.records[0];

                // Try creating via Tooling API sobjects endpoint
                const createUrl = `${origin}/services/data/v59.0/tooling/sobjects/Profile`;

                // Profile payload - must match Salesforce structure
                const payload = {
                  Name: name,
                  UserLicenseId: sourceProf.UserLicenseId,
                  Description: description || `Cloned from ${sourceProf.Name}`
                };

                console.log("Creating profile with Tooling API payload:", payload);

                return fetch(createUrl, {
                  method: "POST",
                  headers,
                  body: JSON.stringify(payload)
                }).then(r => r.json().then(j => ({ status: r.status, data: j })));
              });
          }

          return result;
        })
        .then(finalResult => {
          if (!finalResult) return;

          const { status, data } = finalResult;
          console.log("Final result:", { status, data });

          if (status >= 200 && status < 300 && (data.success || data.id)) {
            sendResponse({ ok: true, profileId: data.id });
          } else {
            const errStr = Array.isArray(data)
              ? data.map(e => e.message || e.errorCode).join(", ")
              : (data.message || data[0]?.message || "Profile creation not supported via API");

            console.error("Profile creation failed:", errStr);
            sendResponse({
              ok: false,
              error: "REDIRECT_REQUIRED",
              message: errStr
            });
          }
        })
        .catch(err => {
          console.error("Profile creation error:", err);
          sendResponse({
            ok: false,
            error: "REDIRECT_REQUIRED",
            message: err.message
          });
        });

    } catch (err) {
      console.error("Sync Error:", err);
      sendResponse({
        ok: false,
        error: "REDIRECT_REQUIRED",
        message: "Sync Error: " + err.message
      });
    }
    return true;
  }

  /* ───────── FETCH PROFILE APEX PERMISSIONS ───────── */
  /* ───────── FETCH PROFILE APEX PERMISSIONS ───────── */
  if (request.type === "FETCH_PROFILE_APEX_PERMS") {
    const { origin, sid, profileId } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };

    // Use ApexClassAccess for Profile-specific permissions
    async function fetchApexPermissions() {
      try {
        console.log("Fetching ApexClassAccess for Profile:", profileId);

        // Query ApexClassAccess records
        const q = `SELECT ApexClassId FROM ApexClassAccess WHERE ProfileId='${profileId}'`;
        const queryUrl = `${origin}/services/data/v59.0/tooling/query?q=${encodeURIComponent(q)}`;

        const res = await fetch(queryUrl, { headers });

        if (!res.ok) {
          throw new Error(`HTTP ${res.status}: ${res.statusText}`);
        }

        const data = await res.json();

        if (!data.records || data.records.length === 0) {
          sendResponse({ ok: true, records: [] });
          return;
        }

        // Get class IDs
        const classIds = data.records.map(r => r.ApexClassId);
        console.log("Fetching names for class IDs:", classIds);

        // Fetch actual class names using Tooling API
        const batchSize = 100;
        const allClassData = [];

        for (let i = 0; i < classIds.length; i += batchSize) {
          const batch = classIds.slice(i, i + batchSize);
          const classQuery = `SELECT Id, Name FROM ApexClass WHERE Id IN ('${batch.join("','")}')`;
          const classUrl = `${origin}/services/data/v59.0/tooling/query?q=${encodeURIComponent(classQuery)}`;

          const classRes = await fetch(classUrl, { headers });

          if (!classRes.ok) {
            console.warn("Could not fetch class names batch", i / batchSize + 1);
            continue;
          }

          const classData = await classRes.json();
          if (classData.records) {
            allClassData.push(...classData.records);
          }
        }

        console.log("Fetched class data:", allClassData);

        // Map ID to Name
        const idToName = {};
        allClassData.forEach(cls => {
          idToName[cls.Id] = cls.Name;
        });

        // Add names to records
        const enrichedRecords = data.records.map(r => ({
          SetupEntityId: r.ApexClassId,
          Name: idToName[r.ApexClassId] || r.ApexClassId
        }));

        console.log("Enriched records:", enrichedRecords);

        sendResponse({ ok: true, records: enrichedRecords });
      } catch (err) {
        console.error("Error fetching profile apex permissions:", err);
        sendResponse({ ok: false, error: err.message });
      }
    }

    fetchApexPermissions();
    return true;
  }

  /* ───────── FETCH PROFILE OBJECT PERMISSIONS ───────── */
  if (request.type === "FETCH_PROFILE_OBJECT_PERMS") {
    const { origin, sid, profileId } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };

    // First get PermissionSet ID for the Profile
    async function fetchPermissions() {
      try {
        let parentId = profileId;

        // If profileId is a Profile ID (starts with 00e), get PermissionSet ID
        if (profileId.startsWith('00e')) {
          console.log("Fetching PermissionSet ID for Profile:", profileId);
          const psQuery = `SELECT Id FROM PermissionSet WHERE ProfileId='${profileId}' AND IsOwnedByProfile=true LIMIT 1`;
          const psUrl = `${origin}/services/data/v59.0/query?q=${encodeURIComponent(psQuery)}`;

          const psRes = await fetch(psUrl, { headers });
          const psData = await psRes.json();

          if (psData.records && psData.records.length > 0) {
            parentId = psData.records[0].Id;
            console.log("Found PermissionSet ID:", parentId);
          } else {
            throw new Error("No PermissionSet found for Profile");
          }
        }

        // Now fetch ObjectPermissions using PermissionSet ID
        const q = `${origin}/services/data/v59.0/query?q=SELECT SobjectType,PermissionsRead,PermissionsCreate,PermissionsEdit,PermissionsDelete,PermissionsViewAllRecords,PermissionsModifyAllRecords FROM ObjectPermissions WHERE ParentId='${parentId}' ORDER BY SobjectType`;

        const res = await fetch(q, { headers });
        const data = await res.json();

        sendResponse({ ok: true, records: data.records || [] });
      } catch (err) {
        console.error("Error fetching profile object permissions:", err);
        sendResponse({ ok: false, error: err.message });
      }
    }

    fetchPermissions();
    return true;
  }

  /* ───────── FETCH PROFILE TAB PERMISSIONS ───────── */
  if (request.type === "FETCH_PROFILE_TAB_PERMS") {
    const { origin, sid, profileId } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };

    // First get PermissionSet ID for the Profile
    async function fetchTabPermissions() {
      try {
        let parentId = profileId;

        // If profileId is a Profile ID (starts with 00e), get PermissionSet ID
        if (profileId.startsWith('00e')) {
          console.log("Fetching PermissionSet ID for Profile:", profileId);
          const psQuery = `SELECT Id FROM PermissionSet WHERE ProfileId='${profileId}' AND IsOwnedByProfile=true LIMIT 1`;
          const psUrl = `${origin}/services/data/v59.0/query?q=${encodeURIComponent(psQuery)}`;

          const psRes = await fetch(psUrl, { headers });
          const psData = await psRes.json();

          if (psData.records && psData.records.length > 0) {
            parentId = psData.records[0].Id;
            console.log("Found PermissionSet ID:", parentId);
          } else {
            throw new Error("No PermissionSet found for Profile");
          }
        }

        // Now fetch PermissionSetTabSetting using PermissionSet ID
        const q = `${origin}/services/data/v59.0/query?q=SELECT Name,Visibility FROM PermissionSetTabSetting WHERE ParentId='${parentId}' ORDER BY Name`;

        const res = await fetch(q, { headers });
        const data = await res.json();

        if (data.errorCode || data[0]?.errorCode) {
          throw new Error(data.message || data[0]?.message || "Query failed");
        }

        sendResponse({ ok: true, records: data.records || [] });
      } catch (err) {
        console.error("Error fetching profile tab permissions:", err);
        sendResponse({ ok: false, error: err.message });
      }
    }

    fetchTabPermissions();
    return true;
  }

  /* ───────── FETCH ALL APEX CLASSES ───────── */
  if (request.type === "FETCH_ALL_APEX_CLASSES") {
    const { origin, sid } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };

    const q = `${origin}/services/data/v59.0/tooling/query?q=SELECT Name FROM ApexClass ORDER BY Name LIMIT 500`;

    fetch(q, { headers })
      .then(r => r.json())
      .then(data => sendResponse({ ok: true, records: data.records || [] }))
      .catch(err => sendResponse({ ok: false, error: err.message }));

    return true;
  }

  /* ───────── CREATE FIELD ───────── */

  if (request.type === "CREATE_FIELD") {
    try {
      const { origin, sid, objName, fName, fLabel, fieldType, length } = request;

      const headers = {
        Authorization: `Bearer ${sid}`,
        "Content-Type": "application/json"
      };

      const url = `${origin}/services/data/v59.0/tooling/sobjects/CustomField/`;

      const payload = {
        FullName: `${objName}.${fName}`,
        Metadata: {
          label: fLabel,
          type: fieldType,
          externalId: false
        }
      };

      if (["Text", "Html", "TextArea", "LongTextArea"].includes(fieldType)) {
        if (fieldType === "LongTextArea" || fieldType === "Html") {
          payload.Metadata.length = length && length > 255 ? length : 32000;
          payload.Metadata.visibleLines = 3;
        } else if (fieldType === "TextArea") {
          // TextArea does not require length in Tooling API natively, but often defaults to 255
        } else {
          payload.Metadata.length = length && length <= 255 ? length : 255;
        }
      } else if (fieldType === "Number" || fieldType === "Currency" || fieldType === "Percent") {
        payload.Metadata.precision = 18;
        payload.Metadata.scale = 0;
      } else if (fieldType === "Checkbox") {
        payload.Metadata.defaultValue = "false";
      }

      fetch(url, {
        method: "POST",
        headers,
        body: JSON.stringify(payload)
      })
        .then(r => r.json().then(j => ({ status: r.status, data: j })).catch(() => ({ status: r.status, data: null })))
        .then(({ status, data }) => {
          if (status >= 200 && status < 300) {
            sendResponse({ ok: true, data });
          } else {
            const errStr = Array.isArray(data) ? data.map(e => e.message).join(", ") : JSON.stringify(data);
            sendResponse({ ok: false, error: errStr || "Unknown Tooling API Error" });
          }
        })
        .catch(err => sendResponse({ ok: false, error: err.message }));

    } catch (err) {
      sendResponse({ ok: false, error: "Sync Error: " + err.message });
    }
    return true;
  }

  /* ───────── UPDATE FIELD (Label only — type changes require recreation) ───────── */
  if (request.type === "UPDATE_FIELD") {
    const { origin, sid, objName, fieldApiName, fLabel } = request;
    const headers = {
      Authorization: `Bearer ${sid}`,
      "Content-Type": "application/json"
    };

    // Guard: only custom fields can be updated via Tooling API
    if (!fieldApiName.endsWith("__c")) {
      sendResponse({ ok: false, error: "Only custom fields (ending in __c) can be edited via the extension." });
      return true;
    }

    // Use TableEnumOrId — avoids cross-reference join issues
    const developerName = fieldApiName.replace(/__c$/, '');
    const queryUrl = `${origin}/services/data/v59.0/tooling/query?q=` +
      encodeURIComponent(`SELECT Id, Metadata FROM CustomField WHERE TableEnumOrId='${objName}' AND DeveloperName='${developerName}' LIMIT 1`);

    fetch(queryUrl, { headers })
      .then(r => r.json())
      .then(data => {
        if (!data.records || data.records.length === 0) {
          sendResponse({ ok: false, error: `Custom field '${fieldApiName}' not found. It may be a standard or managed field.` });
          return;
        }
        const record = data.records[0];
        const fieldId = record.Id;

        // Merge existing Metadata with just the new label — Tooling API requires full Metadata object
        const existingMeta = record.Metadata || {};
        const updatedMeta = { ...existingMeta, label: fLabel };

        const patchUrl = `${origin}/services/data/v59.0/tooling/sobjects/CustomField/${fieldId}`;

        return fetch(patchUrl, {
          method: "PATCH",
          headers,
          body: JSON.stringify({ Metadata: updatedMeta })
        }).then(r => {
          if (r.status === 204 || r.status === 200) {
            sendResponse({ ok: true });
          } else {
            return r.json().then(errData => {
              const errStr = Array.isArray(errData) ? errData.map(e => e.message).join(", ") : JSON.stringify(errData);
              sendResponse({ ok: false, error: errStr });
            });
          }
        });
      })
      .catch(err => sendResponse({ ok: false, error: err.message }));

    return true;
  }



  if (request.type === "FETCH_OBJECT_FIELDS") {
    const { origin, sid, objName } = request;

    const headers = {
      Authorization: `Bearer ${sid}`,
      "Content-Type": "application/json"
    };

    // Use Tooling query for FieldDefinition instead of standard describe 
    // so we can see newly created fields that lack FLS.
    const q = `SELECT Label, QualifiedApiName, DataType FROM FieldDefinition WHERE EntityDefinition.QualifiedApiName = '${objName}'`;
    const url = `${origin}/services/data/v59.0/tooling/query?q=${encodeURIComponent(q)}`;

    fetch(url, { headers })
      .then(r => r.json().then(j => ({ status: r.status, data: j })).catch(() => ({ status: r.status, data: null })))
      .then(({ status, data }) => {
        if (status >= 200 && status < 300) {
          let fields = data.records || [];
          fields = fields.map(f => ({
            label: f.Label || '',
            name: f.QualifiedApiName || '',
            type: f.DataType || '',
            custom: f.QualifiedApiName && f.QualifiedApiName.includes('__c')
          }));
          fields.sort((a, b) => a.label.localeCompare(b.label));
          sendResponse({ ok: true, records: fields });
        } else {
          const errStr = Array.isArray(data) ? data.map(e => e.message).join(", ") : JSON.stringify(data);
          // Fallback to standard describe if tooling fails (e.g. standard object weirdness)
          const fallbackUrl = `${origin}/services/data/v59.0/sobjects/${objName}/describe`;
          fetch(fallbackUrl, { headers })
            .then(rf => rf.json())
            .then(fallbackData => {
              if (fallbackData.fields) {
                const fbFields = fallbackData.fields.sort((a, b) => a.label.localeCompare(b.label));
                sendResponse({ ok: true, records: fbFields });
              } else {
                sendResponse({ ok: false, error: errStr || "Error fetching fields" });
              }
            }).catch(e => sendResponse({ ok: false, error: e.message }));
        }
      })
      .catch(err => sendResponse({ ok: false, error: err.message }));

    return true;
  }

  /* ───────── FETCH PROFILES ───────── */
  if (request.type === "FETCH_PROFILES") {
    const { origin, sid } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };
    const q = `${origin}/services/data/v59.0/query?q=SELECT Id,Name FROM Profile WHERE UserLicenseId != null ORDER BY Name`;

    fetch(q, { headers })
      .then(r => r.json())
      .then(data => sendResponse({ ok: true, records: data.records || [] }))
      .catch(err => sendResponse({ ok: false, error: err.message }));

    return true;
  }

  /* ───────── FETCH ROLES ───────── */
  if (request.type === "FETCH_ROLES") {
    const { origin, sid } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };
    const q = `${origin}/services/data/v59.0/query?q=SELECT Id,Name FROM UserRole ORDER BY Name`;

    fetch(q, { headers })
      .then(r => r.json())
      .then(data => sendResponse({ ok: true, records: data.records || [] }))
      .catch(err => sendResponse({ ok: false, error: err.message }));

    return true;
  }

  /* ───────── UPDATE USER ───────── */
  if (request.type === "UPDATE_USER") {
    const { origin, sid, userData } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };
    const url = `${origin}/services/data/v59.0/sobjects/User/${userData.Id}`;

    const payload = {
      FirstName: userData.FirstName,
      LastName: userData.LastName,
      Email: userData.Email,
      Username: userData.Username,
      ProfileId: userData.ProfileId,
      IsActive: userData.IsActive
    };

    if (userData.UserRoleId) {
      payload.UserRoleId = userData.UserRoleId;
    }

    fetch(url, { method: "PATCH", headers, body: JSON.stringify(payload) })
      .then(r => {
        if (r.status === 204) {
          sendResponse({ ok: true });
        } else {
          return r.json().then(data => {
            const errStr = Array.isArray(data) ? data.map(e => e.message).join(", ") : JSON.stringify(data);
            sendResponse({ ok: false, error: errStr });
          });
        }
      })
      .catch(err => sendResponse({ ok: false, error: err.message }));

    return true;
  }

  /* ───────── CREATE USER ───────── */
  if (request.type === "CREATE_USER") {
    const { origin, sid, userData } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };
    const url = `${origin}/services/data/v59.0/sobjects/User/`;

    const payload = {
      FirstName: userData.FirstName,
      LastName: userData.LastName,
      Email: userData.Email,
      Username: userData.Username,
      ProfileId: userData.ProfileId,
      IsActive: userData.IsActive,
      Alias: userData.Alias,
      TimeZoneSidKey: userData.TimeZoneSidKey,
      LocaleSidKey: userData.LocaleSidKey,
      EmailEncodingKey: userData.EmailEncodingKey,
      LanguageLocaleKey: userData.LanguageLocaleKey
    };

    if (userData.UserRoleId) {
      payload.UserRoleId = userData.UserRoleId;
    }

    console.log("Creating user with payload:", payload);

    fetch(url, { method: "POST", headers, body: JSON.stringify(payload) })
      .then(r => r.json().then(data => ({ status: r.status, data })))
      .then(({ status, data }) => {
        console.log("Create user response:", { status, data });

        if (status >= 200 && status < 300 && data.success) {
          sendResponse({ ok: true, userId: data.id });
        } else {
          const errStr = Array.isArray(data) ? data.map(e => e.message).join(", ") : (data.message || JSON.stringify(data));
          sendResponse({ ok: false, error: errStr });
        }
      })
      .catch(err => {
        console.error("Create user error:", err);
        sendResponse({ ok: false, error: err.message });
      });

    return true;
  }

  /* ───────── RESET PASSWORD ───────── */
  if (request.type === "RESET_PASSWORD") {
    const { origin, sid, userId } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };
    const url = `${origin}/services/data/v59.0/sobjects/User/${userId}/password`;

    fetch(url, { method: "DELETE", headers })
      .then(r => {
        if (r.status === 204) {
          sendResponse({ ok: true });
        } else {
          return r.json().then(data => {
            const errStr = Array.isArray(data) ? data.map(e => e.message).join(", ") : JSON.stringify(data);
            sendResponse({ ok: false, error: errStr });
          });
        }
      })
      .catch(err => sendResponse({ ok: false, error: err.message }));

    return true;
  }

  /* ───────── FETCH PERMISSION SETS ───────── */
  if (request.type === "FETCH_PERMISSION_SETS") {
    const { origin, sid } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };

    const q = `${origin}/services/data/v59.0/query?q=` +
      encodeURIComponent(`SELECT Id, Name, Label, LicenseId, IsOwnedByProfile FROM PermissionSet ORDER BY Name`);

    fetch(q, { headers })
      .then(r => r.json())
      .then(data => {
        if (data.errorCode || data[0]?.errorCode) {
          const error = data[0] || data;
          sendResponse({ ok: false, error: error.message || error.errorCode });
          return;
        }
        sendResponse({ ok: true, records: data.records || [] });
      })
      .catch(err => sendResponse({ ok: false, error: err.message }));

    return true;
  }

  /* ───────── CREATE PERMISSION SET ───────── */
  if (request.type === "CREATE_PERMISSION_SET") {
    const { origin, sid, label, name, description, license } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };
    const url = `${origin}/services/data/v59.0/tooling/sobjects/PermissionSet`;

    async function createPermSet() {
      try {
        const payload = {
          Label: label,
          Name: name,
          Description: description || ""
        };

        if (license && license.trim() !== "") {
          if (/^[a-zA-Z0-9]{15,18}$/.test(license)) {
            payload.LicenseId = license;
          } else {
            const q = `SELECT Id FROM UserLicense WHERE Name='${license}' OR LicenseDefinitionKey='${license}' LIMIT 1`;
            const queryUrl = `${origin}/services/data/v59.0/query?q=${encodeURIComponent(q)}`;
            const qRes = await fetch(queryUrl, { headers });
            const qData = await qRes.json();
            if (qData.records && qData.records.length > 0) {
              payload.LicenseId = qData.records[0].Id;
            } else {
              console.warn(`UserLicense named '${license}' not found. Creating without license constraint.`);
            }
          }
        }

        const res = await fetch(url, {
          method: "POST",
          headers,
          body: JSON.stringify(payload)
        });
        const data = await res.json();
        
        if (res.ok && (data.success || data.id)) {
          sendResponse({ ok: true, data });
        } else {
          const errStr = Array.isArray(data) ? data.map(e => e.message).join(", ") : (data.message || JSON.stringify(data));
          sendResponse({ ok: false, error: errStr });
        }
      } catch (err) {
        sendResponse({ ok: false, error: err.message });
      }
    }
    createPermSet();
    return true;
  }

  /* ───────── UPDATE PERMISSION SET ───────── */
  if (request.type === "UPDATE_PERMISSION_SET") {
    const { origin, sid, permSetId, label, description } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };
    const url = `${origin}/services/data/v59.0/tooling/sobjects/PermissionSet/${permSetId}`;

    const payload = {
      Label: label,
      Description: description || ""
    };

    fetch(url, {
      method: "PATCH",
      headers,
      body: JSON.stringify(payload)
    })
      .then(r => {
        if (r.status === 204 || r.ok) {
          sendResponse({ ok: true });
        } else {
          return r.json().then(err => { throw new Error(err[0]?.message || "Update failed"); });
        }
      })
      .catch(err => sendResponse({ ok: false, error: err.message }));

    return true;
  }

  /* ───────── DELETE PERMISSION SET ───────── */
  if (request.type === "DELETE_PERMISSION_SET") {
    const { origin, sid, permSetId } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };

    async function deletePermSet() {
      try {
        const queryUrl = `${origin}/services/data/v59.0/query?q=${encodeURIComponent(`SELECT Id FROM PermissionSetAssignment WHERE PermissionSetId='${permSetId}'`)}`;
        const qRes = await fetch(queryUrl, { headers });
        const qData = await qRes.json();
        
        if (qData.records && qData.records.length > 0) {
          for (const assignment of qData.records) {
            const delAssUrl = `${origin}/services/data/v59.0/sobjects/PermissionSetAssignment/${assignment.Id}`;
            await fetch(delAssUrl, { method: "DELETE", headers });
          }
        }

        const url = `${origin}/services/data/v59.0/tooling/sobjects/PermissionSet/${permSetId}`;
        const res = await fetch(url, { method: "DELETE", headers });
        if (res.status === 204 || res.ok) {
          sendResponse({ ok: true });
        } else {
          let errMsg = "Delete failed";
          try {
            const errData = await res.json();
            errMsg = errData[0]?.message || errMsg;
          } catch (e) {}
          throw new Error(errMsg);
        }
      } catch (err) {
        sendResponse({ ok: false, error: err.message });
      }
    }
    deletePermSet();
    return true;
  }

  /* ───────── FETCH PERMISSION SET GROUPS ───────── */
  if (request.type === "FETCH_PERMISSION_SET_GROUPS") {
    const { origin, sid } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };

    const q = `${origin}/services/data/v59.0/query?q=` +
      encodeURIComponent(`SELECT Id,DeveloperName,MasterLabel,Description,Status FROM PermissionSetGroup ORDER BY MasterLabel`);

    fetch(q, { headers })
      .then(r => r.json())
      .then(data => {
        if (data.errorCode || data[0]?.errorCode) {
          const error = data[0] || data;
          sendResponse({ ok: false, error: error.message || error.errorCode });
          return;
        }
        sendResponse({ ok: true, records: data.records || [] });
      })
      .catch(err => sendResponse({ ok: false, error: err.message }));

    return true;
  }

  /* ───────── CREATE PERMISSION SET GROUP ───────── */
  if (request.type === "CREATE_PERMISSION_SET_GROUP") {
    const { origin, sid, label, name, description } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };
    const url = `${origin}/services/data/v59.0/sobjects/PermissionSetGroup`;

    const payload = {
      MasterLabel: label,
      DeveloperName: name,
      Description: description || ""
    };

    fetch(url, { method: "POST", headers, body: JSON.stringify(payload) })
      .then(r => r.json())
      .then(data => {
        if (data.success || data.id) {
          sendResponse({ ok: true, data });
        } else {
          const errStr = Array.isArray(data) ? data.map(e => e.message).join(", ") : JSON.stringify(data);
          sendResponse({ ok: false, error: errStr });
        }
      })
      .catch(err => sendResponse({ ok: false, error: err.message }));

    return true;
  }

  /* ───────── UPDATE PERMISSION SET GROUP ───────── */
  if (request.type === "UPDATE_PERMISSION_SET_GROUP") {
    const { origin, sid, groupId, label, description } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };
    const url = `${origin}/services/data/v59.0/sobjects/PermissionSetGroup/${groupId}`;

    const payload = {
      MasterLabel: label,
      Description: description || ""
    };

    fetch(url, {
      method: "PATCH",
      headers,
      body: JSON.stringify(payload)
    })
      .then(r => {
        if (r.status === 204 || r.ok) {
          sendResponse({ ok: true });
        } else {
          return r.json().then(err => { throw new Error(err[0]?.message || "Update failed"); });
        }
      })
      .catch(err => sendResponse({ ok: false, error: err.message }));

    return true;
  }

  /* ───────── DELETE PERMISSION SET GROUP ───────── */
  if (request.type === "DELETE_PERMISSION_SET_GROUP") {
    const { origin, sid, groupId } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };
    const url = `${origin}/services/data/v59.0/sobjects/PermissionSetGroup/${groupId}`;

    fetch(url, {
      method: "DELETE",
      headers
    })
      .then(r => {
        if (r.status === 204 || r.ok) {
          sendResponse({ ok: true });
        } else {
          return r.json().then(err => { throw new Error(err[0]?.message || "Delete failed"); });
        }
      })
      .catch(err => sendResponse({ ok: false, error: err.message }));

    return true;
  }

  /* ───────── FETCH PSG COMPONENTS ───────── */
  if (request.type === "FETCH_PSG_COMPONENTS") {
    const { origin, sid, groupId } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };
    const q = `${origin}/services/data/v59.0/query?q=` +
      encodeURIComponent(`SELECT Id, PermissionSetId, PermissionSet.Name, PermissionSet.Label, PermissionSet.Description FROM PermissionSetGroupComponent WHERE PermissionSetGroupId = '${groupId}' ORDER BY PermissionSet.Label`);

    fetch(q, { headers })
      .then(r => r.json())
      .then(data => {
        if (data.errorCode || data[0]?.errorCode) {
          const error = data[0] || data;
          sendResponse({ ok: false, error: error.message || error.errorCode });
        } else {
          sendResponse({ ok: true, records: data.records || [] });
        }
      })
      .catch(err => sendResponse({ ok: false, error: err.message }));

    return true;
  }

  /* ───────── ADD PSG COMPONENT ───────── */
  if (request.type === "ADD_PSG_COMPONENT") {
    const { origin, sid, groupId, permSetId } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };
    const url = `${origin}/services/data/v59.0/sobjects/PermissionSetGroupComponent`;

    const payload = {
      PermissionSetGroupId: groupId,
      PermissionSetId: permSetId
    };

    fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify(payload)
    })
      .then(r => r.json())
      .then(data => {
        if (data.success || data.id) {
          sendResponse({ ok: true, data });
        } else {
          const errStr = Array.isArray(data) ? data.map(e => e.message).join(", ") : JSON.stringify(data);
          sendResponse({ ok: false, error: errStr });
        }
      })
      .catch(err => sendResponse({ ok: false, error: err.message }));

    return true;
  }

  /* ───────── REMOVE PSG COMPONENT ───────── */
  if (request.type === "REMOVE_PSG_COMPONENT") {
    const { origin, sid, componentId } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };
    const url = `${origin}/services/data/v59.0/sobjects/PermissionSetGroupComponent/${componentId}`;

    fetch(url, {
      method: "DELETE",
      headers
    })
      .then(r => {
        if (r.status === 204 || r.ok) {
          sendResponse({ ok: true });
        } else {
          throw new Error("Removal failed");
        }
      })
      .catch(err => sendResponse({ ok: false, error: err.message }));

    return true;
  }

  /* ───────── FETCH CUSTOM PERMISSIONS ───────── */
  if (request.type === "FETCH_CUSTOM_PERMISSIONS") {
    const { origin, sid } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };

    const q = `${origin}/services/data/v59.0/query?q=` +
      encodeURIComponent(`SELECT Id,DeveloperName,MasterLabel,Description FROM CustomPermission ORDER BY MasterLabel`);

    fetch(q, { headers })
      .then(r => r.json())
      .then(data => {
        if (data.errorCode || data[0]?.errorCode) {
          const error = data[0] || data;
          sendResponse({ ok: false, error: error.message || error.errorCode });
          return;
        }
        sendResponse({ ok: true, records: data.records || [] });
      })
      .catch(err => sendResponse({ ok: false, error: err.message }));

    return true;
  }

  /* ───────── CREATE CUSTOM PERMISSION ───────── */
  if (request.type === "CREATE_CUSTOM_PERMISSION") {
    const { origin, sid, label, name, description } = request;
    const headers = {
      "Content-Type": "text/xml",
      "SOAPAction": '""'
    };
    const soapUrl = `${origin}/services/Soap/m/59.0`;

    const body = `<?xml version="1.0" encoding="utf-8"?>
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:met="http://soap.sforce.com/2006/04/metadata">
  <soapenv:Header>
    <met:SessionHeader>
      <met:sessionId>${sid}</met:sessionId>
    </met:SessionHeader>
  </soapenv:Header>
  <soapenv:Body>
    <met:createMetadata>
      <met:metadata xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:type="met:CustomPermission">
        <met:fullName>${name}</met:fullName>
        <met:label>${label}</met:label>
        <met:description>${description || ""}</met:description>
        <met:isLicensed>false</met:isLicensed>
      </met:metadata>
    </met:createMetadata>
  </soapenv:Body>
</soapenv:Envelope>`;

    fetch(soapUrl, { method: "POST", headers, body })
      .then(r => r.text())
      .then(text => {
        if (text.includes("<success>true</success>")) {
          sendResponse({ ok: true });
        } else {
          const match = text.match(/<message>([^<]+)<\/message>/);
          const errMsg = match ? match[1] : "Failed to create custom permission via SOAP Metadata API";
          sendResponse({ ok: false, error: errMsg });
        }
      })
      .catch(err => sendResponse({ ok: false, error: err.message }));

    return true;
  }

  /* ───────── UPDATE CUSTOM PERMISSION ───────── */
  if (request.type === "UPDATE_CUSTOM_PERMISSION") {
    const { origin, sid, customPermId, label, description } = request;

    async function updateCustomPerm() {
      try {
        const q = `SELECT DeveloperName FROM CustomPermission WHERE Id='${customPermId}' LIMIT 1`;
        const res = await fetch(`${origin}/services/data/v59.0/query?q=${encodeURIComponent(q)}`, {
          headers: { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" }
        });
        const data = await res.json();
        if (!data.records || data.records.length === 0) {
          throw new Error("Custom Permission not found");
        }
        const name = data.records[0].DeveloperName;

        const headers = {
          "Content-Type": "text/xml",
          "SOAPAction": '""'
        };
        const soapUrl = `${origin}/services/Soap/m/59.0`;

        const body = `<?xml version="1.0" encoding="utf-8"?>
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:met="http://soap.sforce.com/2006/04/metadata">
  <soapenv:Header>
    <met:SessionHeader>
      <met:sessionId>${sid}</met:sessionId>
    </met:SessionHeader>
  </soapenv:Header>
  <soapenv:Body>
    <met:updateMetadata>
      <met:metadata xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:type="met:CustomPermission">
        <met:fullName>${name}</met:fullName>
        <met:label>${label}</met:label>
        <met:description>${description || ""}</met:description>
        <met:isLicensed>false</met:isLicensed>
      </met:metadata>
    </met:updateMetadata>
  </soapenv:Body>
</soapenv:Envelope>`;

        const soapRes = await fetch(soapUrl, { method: "POST", headers, body });
        const text = await soapRes.text();
        if (text.includes("<success>true</success>")) {
          sendResponse({ ok: true });
        } else {
          const match = text.match(/<message>([^<]+)<\/message>/);
          const errMsg = match ? match[1] : "Failed to update custom permission via SOAP Metadata API";
          sendResponse({ ok: false, error: errMsg });
        }
      } catch (err) {
        sendResponse({ ok: false, error: err.message });
      }
    }
    updateCustomPerm();
    return true;
  }

  /* ───────── DELETE CUSTOM PERMISSION ───────── */
  if (request.type === "DELETE_CUSTOM_PERMISSION") {
    const { origin, sid, customPermId } = request;

    async function deleteCustomPerm() {
      try {
        const q = `SELECT DeveloperName FROM CustomPermission WHERE Id='${customPermId}' LIMIT 1`;
        const res = await fetch(`${origin}/services/data/v59.0/query?q=${encodeURIComponent(q)}`, {
          headers: { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" }
        });
        const data = await res.json();
        if (!data.records || data.records.length === 0) {
          throw new Error("Custom Permission not found");
        }
        const name = data.records[0].DeveloperName;

        const headers = {
          "Content-Type": "text/xml",
          "SOAPAction": '""'
        };
        const soapUrl = `${origin}/services/Soap/m/59.0`;

        const body = `<?xml version="1.0" encoding="utf-8"?>
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:met="http://soap.sforce.com/2006/04/metadata">
  <soapenv:Header>
    <met:SessionHeader>
      <met:sessionId>${sid}</met:sessionId>
    </met:SessionHeader>
  </soapenv:Header>
  <soapenv:Body>
    <met:deleteMetadata>
      <met:type>CustomPermission</met:type>
      <met:fullNames>${name}</met:fullNames>
    </met:deleteMetadata>
  </soapenv:Body>
</soapenv:Envelope>`;

        const soapRes = await fetch(soapUrl, { method: "POST", headers, body });
        const text = await soapRes.text();
        if (text.includes("<success>true</success>")) {
          sendResponse({ ok: true });
        } else {
          const match = text.match(/<message>([^<]+)<\/message>/);
          const errMsg = match ? match[1] : "Failed to delete custom permission via SOAP Metadata API";
          sendResponse({ ok: false, error: errMsg });
        }
      } catch (err) {
        sendResponse({ ok: false, error: err.message });
      }
    }
    deleteCustomPerm();
    return true;
  }

  /* ───────── FETCH USER PERMISSION SETS ───────── */
  if (request.type === "FETCH_USER_PERMSETS") {
    const { origin, sid, userId } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };
    const q = `${origin}/services/data/v59.0/query?q=` +
      encodeURIComponent(`SELECT Id,PermissionSetId FROM PermissionSetAssignment WHERE AssigneeId='${userId}' AND PermissionSet.IsOwnedByProfile=false`);

    fetch(q, { headers })
      .then(r => r.json())
      .then(data => sendResponse({ ok: true, records: data.records || [] }))
      .catch(err => sendResponse({ ok: false, error: err.message }));

    return true;
  }

  /* ───────── ASSIGN PERMISSION SET ───────── */
  if (request.type === "ASSIGN_PERMSET") {
    const { origin, sid, userId, permSetId } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };
    const url = `${origin}/services/data/v59.0/sobjects/PermissionSetAssignment`;

    const payload = {
      AssigneeId: userId,
      PermissionSetId: permSetId
    };

    fetch(url, { method: "POST", headers, body: JSON.stringify(payload) })
      .then(r => r.json())
      .then(data => {
        if (data.success) {
          sendResponse({ ok: true, data });
        } else {
          const errStr = Array.isArray(data.errors) ? data.errors.map(e => e.message).join(", ") : JSON.stringify(data);
          sendResponse({ ok: false, error: errStr });
        }
      })
      .catch(err => sendResponse({ ok: false, error: err.message }));

    return true;
  }

  /* ───────── REMOVE PERMISSION SET ───────── */
  if (request.type === "REMOVE_PERMSET") {
    const { origin, sid, assignmentId } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };
    const url = `${origin}/services/data/v59.0/sobjects/PermissionSetAssignment/${assignmentId}`;

    fetch(url, { method: "DELETE", headers })
      .then(r => {
        if (r.status === 204) {
          sendResponse({ ok: true });
        } else {
          return r.json().then(data => {
            const errStr = Array.isArray(data) ? data.map(e => e.message).join(", ") : JSON.stringify(data);
            sendResponse({ ok: false, error: errStr });
          });
        }
      })
      .catch(err => sendResponse({ ok: false, error: err.message }));

    return true;
  }

  /* ───────── FETCH PERMISSION SET DETAILS ───────── */
  if (request.type === "FETCH_PERMSET_DETAILS") {
    const { origin, sid, permSetId } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };

    async function fetchAllDetails() {
      try {
        console.log(`[FETCH_PERMSET_DETAILS] Fetching details for permSetId: ${permSetId}`);

        // Helper to query with logging and error capture
        const querySafe = async (soql, label) => {
          try {
            const url = `${origin}/services/data/v59.0/query?q=${encodeURIComponent(soql)}`;
            console.log(`[FETCH_PERMSET_DETAILS] [${label}] Querying: ${soql}`);
            const res = await fetch(url, { headers });
            const data = await res.json();
            if (!res.ok || data.errorCode || (Array.isArray(data) && data[0]?.errorCode)) {
              const err = Array.isArray(data) ? data[0] : data;
              console.error(`[FETCH_PERMSET_DETAILS] [${label}] API Error:`, err);
              return { records: [], error: err.message || err.errorCode };
            }
            console.log(`[FETCH_PERMSET_DETAILS] [${label}] Success: found ${data.records?.length || 0} records`);
            return { records: data.records || [], error: null };
          } catch (e) {
            console.error(`[FETCH_PERMSET_DETAILS] [${label}] Fetch Exception:`, e);
            return { records: [], error: e.message };
          }
        };

        // Step 1: Describe PermissionSet dynamically to get all available fields starting with "Permissions"
        const descUrl = `${origin}/services/data/v59.0/sobjects/PermissionSet/describe`;
        let systemPermFields = [];
        try {
          const descRes = await fetch(descUrl, { headers });
          if (descRes.ok) {
            const descData = await descRes.json();
            systemPermFields = (descData.fields || [])
              .map(f => f.name)
              .filter(name => name.startsWith("Permissions"));
            console.log(`[FETCH_PERMSET_DETAILS] Discovered ${systemPermFields.length} system permission fields`);
          } else {
            console.warn(`[FETCH_PERMSET_DETAILS] Describe failed with status ${descRes.status}`);
          }
        } catch (e) {
          console.error(`[FETCH_PERMSET_DETAILS] Describe Exception:`, e);
        }

        // Step 2: Query the system permissions for the specific PermissionSet
        let systemPermsRecord = {};
        let systemPermsError = null;
        if (systemPermFields.length > 0) {
          const qSys = `SELECT Id,${systemPermFields.join(",")} FROM PermissionSet WHERE Id='${permSetId}'`;
          const sysRes = await querySafe(qSys, "System Permissions");
          systemPermsRecord = sysRes.records?.[0] || {};
          systemPermsError = sysRes.error;
        }

        // Step 3: Run the other queries in parallel
        const [objPerms, fieldPerms, setupAccess, tabPerms, psInfo] = await Promise.all([
          querySafe(`SELECT SobjectType,PermissionsRead,PermissionsCreate,PermissionsEdit,PermissionsDelete,PermissionsViewAllRecords,PermissionsModifyAllRecords FROM ObjectPermissions WHERE ParentId='${permSetId}' ORDER BY SobjectType`, "Object Permissions"),
          querySafe(`SELECT Field,PermissionsRead,PermissionsEdit FROM FieldPermissions WHERE ParentId='${permSetId}' ORDER BY Field LIMIT 1000`, "Field Permissions"),
          querySafe(`SELECT SetupEntityId,SetupEntityType FROM SetupEntityAccess WHERE ParentId='${permSetId}'`, "Setup Access"),
          querySafe(`SELECT Name,Visibility FROM PermissionSetTabSetting WHERE ParentId='${permSetId}' ORDER BY Name`, "Tab Permissions"),
          querySafe(`SELECT Id,Name,Label,Description FROM PermissionSet WHERE Id='${permSetId}'`, "Permission Set Info")
        ]);

        // Step 4: Resolve polymorphic SetupEntityIds to human-readable Names in parallel
        const setupRecords = setupAccess.records || [];
        const resolvedSetupAccess = [...setupRecords];

        if (setupRecords.length > 0) {
          const grouped = {};
          setupRecords.forEach(r => {
            if (r.SetupEntityId && r.SetupEntityType) {
              if (r.SetupEntityType === "TabSet") {
                r.SetupEntityType = "CustomApplication";
              }
              if (!grouped[r.SetupEntityType]) grouped[r.SetupEntityType] = [];
              grouped[r.SetupEntityType].push(r.SetupEntityId);
            }
          });

          await Promise.all(Object.keys(grouped).map(async type => {
            try {
              const ids = grouped[type];
              const idList = ids.map(id => `'${id}'`).join(",");
              let query = "";
              let nameField = "Name";

              if (type === "ApexClass") {
                query = `SELECT Id, Name FROM ApexClass WHERE Id IN (${idList})`;
              } else if (type === "ApexPage") {
                query = `SELECT Id, Name FROM ApexPage WHERE Id IN (${idList})`;
              } else if (type === "CustomPermission") {
                query = `SELECT Id, DeveloperName FROM CustomPermission WHERE Id IN (${idList})`;
                nameField = "DeveloperName";
              } else if (type === "RecordType") {
                query = `SELECT Id, Name, SobjectType FROM RecordType WHERE Id IN (${idList})`;
              } else if (type === "FlowDefinition") {
                query = `SELECT Id, DeveloperName FROM FlowDefinition WHERE Id IN (${idList})`;
                nameField = "DeveloperName";
              } else if (type === "CustomApplication") {
                query = `SELECT Id, Label FROM CustomApplication WHERE Id IN (${idList})`;
                nameField = "Label";
              } else if (type === "ConnectedApplication") {
                const connRes = await fetch(`${origin}/services/data/v59.0/tooling/query?q=${encodeURIComponent(`SELECT Id, Name FROM ConnectedApplication WHERE Id IN (${idList})`)}`, { headers });
                if (connRes.ok) {
                  const connData = await connRes.json();
                  const nameMap = {};
                  (connData.records || []).forEach(rec => { nameMap[rec.Id] = rec.Name; });
                  resolvedSetupAccess.forEach(r => {
                    if (r.SetupEntityType === type && nameMap[r.SetupEntityId]) {
                      r.SetupEntityName = nameMap[r.SetupEntityId];
                    }
                  });
                }
                return;
              } else if (type === "CustomComponent") {
                const lwcRes = await fetch(`${origin}/services/data/v59.0/tooling/query?q=${encodeURIComponent(`SELECT Id, DeveloperName FROM LightningComponentBundle WHERE Id IN (${idList})`)}`, { headers });
                const lwcNames = lwcRes.ok ? await lwcRes.json() : { records: [] };
                
                const auraRes = await fetch(`${origin}/services/data/v59.0/tooling/query?q=${encodeURIComponent(`SELECT Id, DeveloperName FROM AuraDefinitionBundle WHERE Id IN (${idList})`)}`, { headers });
                const auraNames = auraRes.ok ? await auraRes.json() : { records: [] };

                const nameMap = {};
                (lwcNames.records || []).forEach(rec => { nameMap[rec.Id] = rec.DeveloperName; });
                (auraNames.records || []).forEach(rec => { nameMap[rec.Id] = rec.DeveloperName; });

                resolvedSetupAccess.forEach(r => {
                  if (r.SetupEntityType === type && nameMap[r.SetupEntityId]) {
                    r.SetupEntityName = nameMap[r.SetupEntityId];
                  }
                });
                return;
              }

              if (query) {
                const queryPath = (type === "CustomApplication" || type === "FlowDefinition") ? "tooling/query" : "query";
                const res = await fetch(`${origin}/services/data/v59.0/${queryPath}?q=${encodeURIComponent(query)}`, { headers });
                if (res.ok) {
                  const data = await res.json();
                  const nameMap = {};
                  (data.records || []).forEach(rec => {
                    nameMap[rec.Id] = rec[nameField] || rec.Name || rec.Id;
                    if (type === "RecordType" && rec.SobjectType) {
                      nameMap[rec.Id] = `${rec.SobjectType}: ${rec.Name}`;
                    }
                  });

                  resolvedSetupAccess.forEach(r => {
                    if (r.SetupEntityType === type && nameMap[r.SetupEntityId]) {
                      r.SetupEntityName = nameMap[r.SetupEntityId];
                    }
                  });
                }
              }
            } catch (e) {
              console.error(`[FETCH_PERMSET_DETAILS] Name resolution failed for ${type}:`, e);
            }
          }));
        }

        // Retrieve Record Type visibilities via SOAP Metadata API
        if (psInfo.records && psInfo.records.length > 0) {
          const permSetName = psInfo.records[0].Name;
          try {
            const soapHeaders = {
              "Content-Type": "text/xml",
              "SOAPAction": '""'
            };
            const soapUrl = `${origin}/services/Soap/m/59.0`;
            const body = `<?xml version="1.0" encoding="utf-8"?>
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:met="http://soap.sforce.com/2006/04/metadata">
  <soapenv:Header>
    <met:SessionHeader>
      <met:sessionId>${sid}</met:sessionId>
    </met:SessionHeader>
  </soapenv:Header>
  <soapenv:Body>
    <met:readMetadata>
      <met:type>PermissionSet</met:type>
      <met:fullNames>${permSetName}</met:fullNames>
    </met:readMetadata>
  </soapenv:Body>
</soapenv:Envelope>`;

            const soapRes = await fetch(soapUrl, { method: "POST", headers: soapHeaders, body });
            const text = await soapRes.text();
            
            // Parse recordTypeVisibilities
            const recordTypeVisibilities = [];
            const rtRegex = /<recordTypeVisibilities>([\s\S]*?)<\/recordTypeVisibilities>/g;
            let match;
            while ((match = rtRegex.exec(text)) !== null) {
              const block = match[1];
              const rtMatch = block.match(/<recordType>([^<]+)<\/recordType>/);
              const visMatch = block.match(/<visible>([^<]+)<\/visible>/);
              if (rtMatch) {
                const recordTypeFullName = rtMatch[1]; // SobjectType.DeveloperName e.g. Account.Business
                const visible = visMatch ? visMatch[1] === "true" : false;
                if (visible) {
                  recordTypeVisibilities.push(recordTypeFullName);
                }
              }
            }

            console.log(`[FETCH_PERMSET_DETAILS] Found ${recordTypeVisibilities.length} visible record types`);

            if (recordTypeVisibilities.length > 0) {
              const clauses = recordTypeVisibilities.map(rt => {
                const parts = rt.split('.');
                if (parts.length === 2) {
                  return `(SobjectType='${parts[0]}' AND DeveloperName='${parts[1]}')`;
                }
                return null;
              }).filter(Boolean);

              const queriedFullNames = new Set();

              if (clauses.length > 0) {
                const rtQuery = `SELECT Id, DeveloperName, SobjectType FROM RecordType WHERE ${clauses.join(" OR ")}`;
                const rtRes = await fetch(`${origin}/services/data/v59.0/query?q=${encodeURIComponent(rtQuery)}`, { headers });
                if (rtRes.ok) {
                  const rtData = await rtRes.json();
                  (rtData.records || []).forEach(rec => {
                    resolvedSetupAccess.push({
                      SetupEntityId: rec.Id,
                      SetupEntityType: "RecordType",
                      SetupEntityName: `${rec.SobjectType}:${rec.DeveloperName}`
                    });
                    queriedFullNames.add(`${rec.SobjectType}.${rec.DeveloperName}`);
                  });
                }
              }

              // Fallback for any record types we couldn't query (e.g. inactive or query limit/failure)
              recordTypeVisibilities.forEach(rt => {
                if (!queriedFullNames.has(rt)) {
                  const parts = rt.split('.');
                  if (parts.length === 2) {
                    resolvedSetupAccess.push({
                      SetupEntityId: `${parts[0]}:${parts[1]}`,
                      SetupEntityType: "RecordType",
                      SetupEntityName: `${parts[0]}:${parts[1]}`
                    });
                  }
                }
              });
            }
          } catch (soapErr) {
            console.error("[FETCH_PERMSET_DETAILS] SOAP readMetadata for RecordType failed:", soapErr);
          }
        }

        sendResponse({
          ok: true,
          objectPermissions: objPerms.records || [],
          fieldPermissions: fieldPerms.records || [],
          setupAccess: resolvedSetupAccess,
          tabPermissions: tabPerms.records || [],
          systemPermissions: systemPermsRecord,
          permSetInfo: psInfo.records?.[0] || {},
          errors: {
            objectPermissions: objPerms.error,
            fieldPermissions: fieldPerms.error,
            setupAccess: setupAccess.error,
            tabPermissions: tabPerms.error,
            systemPermissions: systemPermsError,
            psInfo: psInfo.error
          }
        });

      } catch (err) {
        console.error(`[FETCH_PERMSET_DETAILS] Exception:`, err);
        sendResponse({ ok: false, error: err.message });
      }
    }

    fetchAllDetails();
    return true;
  }

  /* ───────── FETCH USER APEX PERMISSIONS ───────── */
  if (request.type === "FETCH_USER_APEX_PERMS") {
    const { origin, sid, userId } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };

    // Get user's profile and permission sets
    const q = `${origin}/services/data/v59.0/query?q=SELECT PermissionSet.Label,SetupEntityId FROM SetupEntityAccess WHERE ParentId IN (SELECT PermissionSetId FROM PermissionSetAssignment WHERE AssigneeId='${userId}') AND SetupEntityType='ApexClass' ORDER BY SetupEntityId`;

    fetch(q, { headers })
      .then(r => r.json())
      .then(data => {
        const records = (data.records || []).map(r => ({
          SetupEntityId: r.SetupEntityId,
          PermissionSetLabel: r.PermissionSet?.Label
        }));
        sendResponse({ ok: true, records });
      })
      .catch(err => sendResponse({ ok: false, error: err.message }));

    return true;
  }

  /* ───────── FETCH USER OBJECT PERMISSIONS ───────── */
  if (request.type === "FETCH_USER_OBJECT_PERMS") {
    const { origin, sid, userId } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };

    const q = `${origin}/services/data/v59.0/query?q=SELECT PermissionSet.Label,SobjectType,PermissionsRead,PermissionsCreate,PermissionsEdit,PermissionsDelete,PermissionsViewAllRecords,PermissionsModifyAllRecords FROM ObjectPermissions WHERE ParentId IN (SELECT PermissionSetId FROM PermissionSetAssignment WHERE AssigneeId='${userId}') ORDER BY SobjectType`;

    fetch(q, { headers })
      .then(r => r.json())
      .then(data => {
        const records = (data.records || []).map(r => ({
          SobjectType: r.SobjectType,
          PermissionsRead: r.PermissionsRead,
          PermissionsCreate: r.PermissionsCreate,
          PermissionsEdit: r.PermissionsEdit,
          PermissionsDelete: r.PermissionsDelete,
          PermissionsViewAllRecords: r.PermissionsViewAllRecords,
          PermissionsModifyAllRecords: r.PermissionsModifyAllRecords,
          PermissionSetLabel: r.PermissionSet?.Label
        }));
        sendResponse({ ok: true, records });
      })
      .catch(err => sendResponse({ ok: false, error: err.message }));

    return true;
  }

  /* ───────── FETCH USER TAB PERMISSIONS ───────── */
  if (request.type === "FETCH_USER_TAB_PERMS") {
    const { origin, sid, userId } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };

    const q = `${origin}/services/data/v59.0/query?q=SELECT PermissionSet.Label,Name,PermissionsAvailable FROM PermissionSetTabSetting WHERE ParentId IN (SELECT PermissionSetId FROM PermissionSetAssignment WHERE AssigneeId='${userId}') ORDER BY Name`;

    fetch(q, { headers })
      .then(r => r.json())
      .then(data => {
        const records = (data.records || []).map(r => ({
          Name: r.Name,
          PermissionsAvailable: r.PermissionsAvailable,
          PermissionSetLabel: r.PermissionSet?.Label
        }));
        sendResponse({ ok: true, records });
      })
      .catch(err => sendResponse({ ok: false, error: err.message }));

    return true;
  }

  /* ───────── FETCH USER FIELD PERMISSIONS ───────── */
  if (request.type === "FETCH_USER_FIELD_PERMS") {
    const { origin, sid, userId } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };

    const q = `${origin}/services/data/v59.0/query?q=SELECT PermissionSet.Label,Field,PermissionsRead,PermissionsEdit FROM FieldPermissions WHERE ParentId IN (SELECT PermissionSetId FROM PermissionSetAssignment WHERE AssigneeId='${userId}') ORDER BY Field LIMIT 500`;

    fetch(q, { headers })
      .then(r => r.json())
      .then(data => {
        const records = (data.records || []).map(r => ({
          Field: r.Field,
          PermissionsRead: r.PermissionsRead,
          PermissionsEdit: r.PermissionsEdit,
          PermissionSetLabel: r.PermissionSet?.Label
        }));
        sendResponse({ ok: true, records });
      })
      .catch(err => sendResponse({ ok: false, error: err.message }));

    return true;
  }

  /* ───────── ASSIGN APEX PERMISSION ───────── */
  if (request.type === "ASSIGN_APEX_PERM") {
    const { origin, sid, userId, className } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };

    const permSetName = `User_${userId.substring(0, 8)}_Custom`;
    const permSetLabel = `Custom Permissions for User`;

    const checkQ = `${origin}/services/data/v59.0/query?q=SELECT Id FROM PermissionSet WHERE Name='${permSetName}' LIMIT 1`;

    fetch(checkQ, { headers })
      .then(r => r.json())
      .then(data => {
        if (data.records && data.records.length > 0) {
          const psId = data.records[0].Id;
          return addApexClassAccess(origin, sid, psId, className, userId);
        } else {
          return createPermissionSet(origin, sid, permSetName, permSetLabel, userId)
            .then(psId => addApexClassAccess(origin, sid, psId, className, userId));
        }
      })
      .then(() => sendResponse({ ok: true }))
      .catch(err => sendResponse({ ok: false, error: err.message }));

    return true;
  }

  /* ───────── REMOVE APEX PERMISSION ───────── */
  if (request.type === "REMOVE_APEX_PERM") {
    const { origin, sid, userId, className } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };

    const q = `${origin}/services/data/v59.0/query?q=SELECT Id FROM SetupEntityAccess WHERE ParentId IN (SELECT PermissionSetId FROM PermissionSetAssignment WHERE AssigneeId='${userId}') AND SetupEntityId='${className}' AND SetupEntityType='ApexClass'`;

    fetch(q, { headers })
      .then(r => r.json())
      .then(data => {
        if (!data.records || data.records.length === 0) {
          throw new Error('No apex permissions found to remove');
        }

        const deletePromises = data.records.map(rec =>
          fetch(`${origin}/services/data/v59.0/sobjects/SetupEntityAccess/${rec.Id}`, {
            method: 'DELETE',
            headers
          })
        );

        return Promise.all(deletePromises);
      })
      .then(() => sendResponse({ ok: true }))
      .catch(err => sendResponse({ ok: false, error: err.message }));

    return true;
  }

  /* ───────── ASSIGN OBJECT PERMISSION ───────── */
  if (request.type === "ASSIGN_OBJECT_PERM") {
    const { origin, sid, userId, objName, permissions } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };

    const permSetName = `User_${userId.substring(0, 8)}_Custom`;
    const permSetLabel = `Custom Permissions for User`;

    const checkQ = `${origin}/services/data/v59.0/query?q=SELECT Id FROM PermissionSet WHERE Name='${permSetName}' LIMIT 1`;

    fetch(checkQ, { headers })
      .then(r => r.json())
      .then(data => {
        if (data.records && data.records.length > 0) {
          const psId = data.records[0].Id;
          return addObjectPermission(origin, sid, psId, objName, permissions, userId);
        } else {
          return createPermissionSet(origin, sid, permSetName, permSetLabel, userId)
            .then(psId => addObjectPermission(origin, sid, psId, objName, permissions, userId));
        }
      })
      .then(() => sendResponse({ ok: true }))
      .catch(err => sendResponse({ ok: false, error: err.message }));

    return true;
  }

  /* ───────── REMOVE OBJECT PERMISSION ───────── */
  if (request.type === "REMOVE_OBJECT_PERM") {
    const { origin, sid, userId, objName } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };

    const q = `${origin}/services/data/v59.0/query?q=SELECT Id FROM ObjectPermissions WHERE ParentId IN (SELECT PermissionSetId FROM PermissionSetAssignment WHERE AssigneeId='${userId}') AND SobjectType='${objName}'`;

    fetch(q, { headers })
      .then(r => r.json())
      .then(data => {
        if (!data.records || data.records.length === 0) {
          throw new Error('No object permissions found to remove');
        }

        const deletePromises = data.records.map(rec =>
          fetch(`${origin}/services/data/v59.0/sobjects/ObjectPermissions/${rec.Id}`, {
            method: 'DELETE',
            headers
          })
        );

        return Promise.all(deletePromises);
      })
      .then(() => sendResponse({ ok: true }))
      .catch(err => sendResponse({ ok: false, error: err.message }));

    return true;
  }

  /* ───────── ASSIGN PROFILE APEX PERMISSIONS (MULTIPLE) ───────── */
  if (request.type === "ASSIGN_PROFILE_APEX_PERMS") {
    const { origin, sid, profileId, classNames } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };

    console.log("ASSIGN_PROFILE_APEX_PERMS called:", { profileId, classNames });

    // Use ApexClassAccess for Profile-specific permissions
    async function assignApexPermissions() {
      try {
        console.log("Assigning apex classes:", classNames);

        const results = await Promise.all(classNames.map(async className => {
          console.log("Assigning class:", className);

          // Use ApexClassAccess for Profile permissions
          const res = await fetch(`${origin}/services/data/v59.0/tooling/sobjects/ApexClassAccess`, {
            method: 'POST',
            headers,
            body: JSON.stringify({
              ProfileId: profileId,
              ApexClassId: className
            })
          });

          const data = await res.json();
          console.log("Response for", className, ":", data);

          if (!res.ok || !data.success) {
            // Check if it's a "not found" error
            if (data.errors && data.errors.length > 0) {
              const error = data.errors[0];
              if (error.errorCode === 'NOT_FOUND') {
                throw new Error(`Apex class not found or deleted: ${className}`);
              }
            }
            throw new Error(`Failed to assign ${className}: ${JSON.stringify(data)}`);
          }

          return data;
        }));

        console.log("All apex classes assigned successfully");
        sendResponse({ ok: true });
      } catch (err) {
        console.error("Error assigning apex permissions:", err);
        sendResponse({ ok: false, error: err.message });
      }
    }

    assignApexPermissions();
    return true;
  }

  /* ───────── REMOVE PROFILE APEX PERMISSION ───────── */
  if (request.type === "REMOVE_PROFILE_APEX_PERM") {
    const { origin, sid, profileId, className } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };

    console.log("REMOVE_PROFILE_APEX_PERM called:", { profileId, className });

    // Use ApexClassAccess for Profile-specific permissions
    async function removeApexPermission() {
      try {
        // Query ApexClassAccess to find the record
        const q = `SELECT Id FROM ApexClassAccess WHERE ProfileId='${profileId}' AND ApexClassId='${className}'`;
        const queryUrl = `${origin}/services/data/v59.0/tooling/query?q=${encodeURIComponent(q)}`;
        console.log("Query URL:", queryUrl);

        const res = await fetch(queryUrl, { headers });
        const data = await res.json();

        console.log("Query result:", data);

        if (!data.records || data.records.length === 0) {
          console.log('Permission not found - may be already removed. Treating as success.');
          sendResponse({ ok: true });
          return;
        }

        const recordId = data.records[0].Id;
        console.log("Found ApexClassAccess record ID:", recordId);

        // Delete using Tooling API
        const deleteUrl = `${origin}/services/data/v59.0/tooling/sobjects/ApexClassAccess/${recordId}`;
        console.log("Deleting via Tooling API:", deleteUrl);

        const deleteRes = await fetch(deleteUrl, {
          method: 'DELETE',
          headers
        });

        console.log("Delete response status:", deleteRes.status);

        if (deleteRes.status === 204 || deleteRes.status === 200) {
          console.log("Delete successful");
          sendResponse({ ok: true });
        } else if (!deleteRes.ok) {
          const errorText = await deleteRes.text();
          console.error("Delete failed:", deleteRes.status, errorText);
          throw new Error(`Delete failed: ${deleteRes.status} - ${errorText}`);
        } else {
          console.log("Delete successful");
          sendResponse({ ok: true });
        }
      } catch (err) {
        console.error("Error removing apex permission:", err);
        sendResponse({ ok: false, error: err.message });
      }
    }

    removeApexPermission();
    return true;
  }

  /* ───────── ASSIGN PROFILE OBJECT PERMISSION (SINGLE) ───────── */
  if (request.type === "ASSIGN_PROFILE_OBJECT_PERM") {
    const { origin, sid, profileId, objName, permissions } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };

    console.log("ASSIGN_PROFILE_OBJECT_PERM called:", { objName, permissions });

    // Get PermissionSet ID first
    async function assignSingleObjectPermission() {
      try {
        let parentId = profileId;

        if (profileId.startsWith('00e')) {
          const psQuery = `SELECT Id FROM PermissionSet WHERE ProfileId='${profileId}' AND IsOwnedByProfile=true LIMIT 1`;
          const psUrl = `${origin}/services/data/v59.0/query?q=${encodeURIComponent(psQuery)}`;

          const psRes = await fetch(psUrl, { headers });
          const psData = await psRes.json();

          if (psData.records && psData.records.length > 0) {
            parentId = psData.records[0].Id;
          } else {
            throw new Error("No PermissionSet found for Profile");
          }
        }

        const checkQ = `${origin}/services/data/v59.0/query?q=SELECT Id FROM ObjectPermissions WHERE ParentId='${parentId}' AND SobjectType='${objName}' LIMIT 1`;

        const checkRes = await fetch(checkQ, { headers });
        const data = await checkRes.json();

        const payload = {
          PermissionsRead: permissions.read || false,
          PermissionsCreate: permissions.create || false,
          PermissionsEdit: permissions.edit || false,
          PermissionsDelete: permissions.delete || false,
          PermissionsViewAllRecords: permissions.viewAll || false,
          PermissionsModifyAllRecords: permissions.modifyAll || false
        };

        console.log("Payload to send:", payload);

        if (data.records && data.records.length > 0) {
          console.log("Updating existing permission:", data.records[0].Id);
          const updateRes = await fetch(`${origin}/services/data/v59.0/sobjects/ObjectPermissions/${data.records[0].Id}`, {
            method: 'PATCH',
            headers,
            body: JSON.stringify(payload)
          });

          if (!updateRes.ok) {
            const errorText = await updateRes.text();
            console.error("Update failed:", updateRes.status, errorText);
            throw new Error(`Update failed: ${updateRes.status} - ${errorText}`);
          }

          console.log("Update successful");
        } else {
          console.log("Creating new permission");
          payload.ParentId = parentId;
          payload.SobjectType = objName;

          const createRes = await fetch(`${origin}/services/data/v59.0/sobjects/ObjectPermissions`, {
            method: 'POST',
            headers,
            body: JSON.stringify(payload)
          });

          const createData = await createRes.json();

          if (!createData.success) {
            console.error("Create failed:", createData);
            throw new Error(`Create failed: ${JSON.stringify(createData)}`);
          }

          console.log("Create successful");
        }

        sendResponse({ ok: true });
      } catch (err) {
        console.error("Error in assignSingleObjectPermission:", err);
        sendResponse({ ok: false, error: err.message });
      }
    }

    assignSingleObjectPermission();
    return true;
  }

  /* ───────── ASSIGN PROFILE OBJECT PERMISSIONS (MULTIPLE) ───────── */
  /* ───────── ASSIGN PROFILE OBJECT PERMISSIONS (MULTIPLE) ───────── */
  if (request.type === "ASSIGN_PROFILE_OBJECT_PERMS") {
    const { origin, sid, profileId, objNames, permissions } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };

    console.log("ASSIGN_PROFILE_OBJECT_PERMS called:", { profileId, objNames, permissions });

    // Get PermissionSet ID if profileId is a Profile ID (starts with 00e)
    async function getPermissionSetId() {
      if (!profileId.startsWith('00e')) {
        console.log("Already a PermissionSet ID:", profileId);
        return profileId;
      }

      console.log("Profile ID detected, fetching PermissionSet ID...");
      const query = `SELECT Id FROM PermissionSet WHERE ProfileId='${profileId}' AND IsOwnedByProfile=true LIMIT 1`;
      const queryUrl = `${origin}/services/data/v59.0/query?q=${encodeURIComponent(query)}`;

      try {
        const res = await fetch(queryUrl, { headers });
        const data = await res.json();

        if (data.records && data.records.length > 0) {
          const permSetId = data.records[0].Id;
          console.log("Found PermissionSet ID:", permSetId);
          return permSetId;
        } else {
          throw new Error("No PermissionSet found for Profile");
        }
      } catch (err) {
        console.error("Error fetching PermissionSet ID:", err);
        throw err;
      }
    }

    // Function to assign or update a single object permission
    async function assignObjectPermission(objName, parentId) {
      const payload = {
        PermissionsRead: permissions.read || false,
        PermissionsCreate: permissions.create || false,
        PermissionsEdit: permissions.edit || false,
        PermissionsDelete: permissions.delete || false,
        PermissionsViewAllRecords: permissions.viewAll || false,
        PermissionsModifyAllRecords: permissions.modifyAll || false
      };

      console.log(`Processing ${objName}:`, payload);

      // Check if permission already exists
      const checkQ = `${origin}/services/data/v59.0/query?q=SELECT Id FROM ObjectPermissions WHERE ParentId='${parentId}' AND SobjectType='${objName}' LIMIT 1`;

      try {
        const checkRes = await fetch(checkQ, { headers });
        const checkData = await checkRes.json();

        if (checkData.records && checkData.records.length > 0) {
          // Update existing permission
          const permId = checkData.records[0].Id;
          console.log(`Updating existing permission for ${objName} (ID: ${permId})`);

          const updateRes = await fetch(`${origin}/services/data/v59.0/sobjects/ObjectPermissions/${permId}`, {
            method: 'PATCH',
            headers,
            body: JSON.stringify(payload)
          });

          if (updateRes.status === 204 || updateRes.status === 200) {
            console.log(`Updated ${objName}`);
            return { ok: true, objName, action: 'updated' };
          } else {
            const errorData = await updateRes.json();
            console.error(`Failed to update ${objName}:`, errorData);
            return { ok: false, objName, error: errorData };
          }
        } else {
          // Create new permission
          console.log(`Creating new permission for ${objName}`);

          payload.ParentId = parentId;
          payload.SobjectType = objName;

          const createRes = await fetch(`${origin}/services/data/v59.0/sobjects/ObjectPermissions`, {
            method: 'POST',
            headers,
            body: JSON.stringify(payload)
          });

          const createData = await createRes.json();

          if (createData.success) {
            console.log(`Created ${objName}`);
            return { ok: true, objName, action: 'created' };
          } else {
            console.error(`Failed to create ${objName}:`, createData);
            // Extract readable error message
            let errorMsg = 'Unknown error';
            if (createData.errors && createData.errors.length > 0) {
              errorMsg = createData.errors[0].message || JSON.stringify(createData.errors[0]);
            } else if (createData[0] && createData[0].message) {
              errorMsg = createData[0].message;
            }
            return { ok: false, objName, error: errorMsg };
          }
        }
      } catch (err) {
        console.error(`Error processing ${objName}:`, err);
        return { ok: false, objName, error: err.message };
      }
    }

    // Get PermissionSet ID first, then process all objects
    getPermissionSetId()
      .then(permSetId => {
        return Promise.all(objNames.map(objName => assignObjectPermission(objName, permSetId)));
      })
      .then(results => {
        console.log("All results:", results);

        const failures = results.filter(r => !r.ok);

        if (failures.length > 0) {
          console.error("Some permissions failed:", failures);
          const errors = failures.map(f => {
            const errorText = typeof f.error === 'string' ? f.error : JSON.stringify(f.error);
            return `${f.objName}: ${errorText}`;
          }).join('\n\n');
          sendResponse({ ok: false, error: errors });
        } else {
          const created = results.filter(r => r.action === 'created').length;
          const updated = results.filter(r => r.action === 'updated').length;
          console.log(`Success! Created: ${created}, Updated: ${updated}`);
          sendResponse({ ok: true, created, updated });
        }
      })
      .catch(err => {
        console.error("Error assigning permissions:", err);
        sendResponse({ ok: false, error: err.message });
      });

    return true;
  }

  /* ───────── REMOVE PROFILE OBJECT PERMISSION ───────── */
  if (request.type === "REMOVE_PROFILE_OBJECT_PERM") {
    const { origin, sid, profileId, objName } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };

    // Get PermissionSet ID first
    async function removeObjectPermission() {
      try {
        let parentId = profileId;

        if (profileId.startsWith('00e')) {
          const psQuery = `SELECT Id FROM PermissionSet WHERE ProfileId='${profileId}' AND IsOwnedByProfile=true LIMIT 1`;
          const psUrl = `${origin}/services/data/v59.0/query?q=${encodeURIComponent(psQuery)}`;

          const psRes = await fetch(psUrl, { headers });
          const psData = await psRes.json();

          if (psData.records && psData.records.length > 0) {
            parentId = psData.records[0].Id;
          } else {
            throw new Error("No PermissionSet found for Profile");
          }
        }

        const q = `${origin}/services/data/v59.0/query?q=SELECT Id FROM ObjectPermissions WHERE ParentId='${parentId}' AND SobjectType='${objName}'`;

        const res = await fetch(q, { headers });
        const data = await res.json();

        if (!data.records || data.records.length === 0) {
          throw new Error('Permission not found');
        }

        await fetch(`${origin}/services/data/v59.0/sobjects/ObjectPermissions/${data.records[0].Id}`, {
          method: 'DELETE',
          headers
        });

        sendResponse({ ok: true });
      } catch (err) {
        sendResponse({ ok: false, error: err.message });
      }
    }

    removeObjectPermission();
    return true;
  }

  /* ───────── UPDATE PROFILE TAB VISIBILITY (SINGLE) ───────── */
  if (request.type === "UPDATE_PROFILE_TAB_VISIBILITY") {
    const { origin, sid, profileId, tabName, visibility } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };

    // Get PermissionSet ID for Profile if needed
    async function doUpdate() {
      try {
        let parentId = profileId;
        if (profileId.startsWith('00e')) {
          const psQuery = `SELECT Id FROM PermissionSet WHERE ProfileId='${profileId}' AND IsOwnedByProfile=true LIMIT 1`;
          const psRes = await fetch(`${origin}/services/data/v59.0/query?q=${encodeURIComponent(psQuery)}`, { headers });
          const psData = await psRes.json();
          if (psData.records && psData.records.length > 0) parentId = psData.records[0].Id;
        }

        const checkQ = `${origin}/services/data/v59.0/query?q=SELECT Id FROM PermissionSetTabSetting WHERE ParentId='${parentId}' AND Name='${tabName}' LIMIT 1`;
        const checkRes = await fetch(checkQ, { headers });
        const checkData = await checkRes.json();

        const payload = { Visibility: visibility };

        if (checkData.records && checkData.records.length > 0) {
          if (visibility === 'None') {
            // Delete record to hide tab
            await fetch(`${origin}/services/data/v59.0/sobjects/PermissionSetTabSetting/${checkData.records[0].Id}`, {
              method: 'DELETE',
              headers
            });
          } else {
            // Update existing
            await fetch(`${origin}/services/data/v59.0/sobjects/PermissionSetTabSetting/${checkData.records[0].Id}`, {
              method: 'PATCH',
              headers,
              body: JSON.stringify(payload)
            });
          }
        } else if (visibility !== 'None') {
          // Create new record
          payload.ParentId = parentId;
          payload.Name = tabName;
          await fetch(`${origin}/services/data/v59.0/sobjects/PermissionSetTabSetting`, {
            method: 'POST',
            headers,
            body: JSON.stringify(payload)
          });
        }
        sendResponse({ ok: true });
      } catch (err) {
        sendResponse({ ok: false, error: err.message });
      }
    }
    doUpdate();
    return true;
  }

  /* ───────── UPDATE MULTIPLE TAB VISIBILITY ───────── */
  if (request.type === "UPDATE_MULTIPLE_TAB_VISIBILITY") {
    const { origin, sid, profileId, updates } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };

    async function doUpdates() {
      try {
        let parentId = profileId;
        if (profileId.startsWith('00e')) {
          const psQuery = `SELECT Id FROM PermissionSet WHERE ProfileId='${profileId}' AND IsOwnedByProfile=true LIMIT 1`;
          const psRes = await fetch(`${origin}/services/data/v59.0/query?q=${encodeURIComponent(psQuery)}`, { headers });
          const psData = await psRes.json();
          if (psData.records && psData.records.length > 0) parentId = psData.records[0].Id;
        }

        for (const update of updates) {
          const { tabName, visibility } = update;
          const checkQ = `${origin}/services/data/v59.0/query?q=SELECT Id FROM PermissionSetTabSetting WHERE ParentId='${parentId}' AND Name='${tabName}' LIMIT 1`;
          const checkRes = await fetch(checkQ, { headers });
          const checkData = await checkRes.json();

          const payload = { Visibility: visibility };

          if (checkData.records && checkData.records.length > 0) {
            if (visibility === 'None') {
              await fetch(`${origin}/services/data/v59.0/sobjects/PermissionSetTabSetting/${checkData.records[0].Id}`, {
                method: 'DELETE',
                headers
              });
            } else {
              await fetch(`${origin}/services/data/v59.0/sobjects/PermissionSetTabSetting/${checkData.records[0].Id}`, {
                method: 'PATCH',
                headers,
                body: JSON.stringify(payload)
              });
            }
          } else if (visibility !== 'None') {
            payload.ParentId = parentId;
            payload.Name = tabName;
            await fetch(`${origin}/services/data/v59.0/sobjects/PermissionSetTabSetting`, {
              method: 'POST',
              headers,
              body: JSON.stringify(payload)
            });
          }
        }
        sendResponse({ ok: true });
      } catch (err) {
        sendResponse({ ok: false, error: err.message });
      }
    }
    doUpdates();
    return true;
  }

  /* ───────── FETCH ALL TABS ───────── */
  if (request.type === "FETCH_ALL_TABS") {
    const { origin, sid } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };
    const url = `${origin}/services/data/v59.0/tabs`;

    fetch(url, { headers })
      .then(r => r.json())
      .then(data => sendResponse({ ok: true, tabs: data }))
      .catch(err => sendResponse({ ok: false, error: err.message }));
    return true;
  }

  /* ───────── FETCH PROFILE FLS ───────── */
  if (request.type === "FETCH_PROFILE_FLS") {
    const { origin, sid, profileId, objectName } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };

    async function fetchFLS() {
      try {
        let parentId = profileId;
        if (profileId.startsWith('00e')) {
          const psQuery = `SELECT Id FROM PermissionSet WHERE ProfileId='${profileId}' AND IsOwnedByProfile=true LIMIT 1`;
          const psRes = await fetch(`${origin}/services/data/v59.0/query?q=${encodeURIComponent(psQuery)}`, { headers });
          const psData = await psRes.json();
          if (psData.records && psData.records.length > 0) parentId = psData.records[0].Id;
        }

        // Use Describe call instead of FieldDefinition query - much more reliable
        const describeUrl = `${origin}/services/data/v59.0/sobjects/${objectName}/describe`;
        const describeRes = await fetch(describeUrl, { headers });
        const describeData = await describeRes.json();

        if (describeData.errorCode || (Array.isArray(describeData) && describeData[0]?.errorCode)) {
          const err = Array.isArray(describeData) ? describeData[0] : describeData;
          throw new Error(err.message || "Object describe failed");
        }

        // Filter out fields that claim to be permissionable but often fail in FieldPermissions API
        // Especially address components and certain system fields
        const restrictedSuffixes = ['Street', 'City', 'State', 'PostalCode', 'Country', 'Latitude', 'Longitude', 'GeocodeAccuracy', 'StateCode', 'CountryCode'];
        const systemFields = ['CreatedDate', 'CreatedById', 'LastModifiedDate', 'LastModifiedById', 'SystemModstamp', 'LastViewedDate', 'LastReferencedDate', 'IsDeleted'];

        // Filter only fields that are permissionable (can have FLS)
        const fields = (describeData.fields || []).filter(f => {
          if (!f.permissionable) return false;
          
          // Skip system audit fields
          if (systemFields.includes(f.name)) return false;

          // Skip if it's a standard field address component (Standard or Person Account)
          // Person Account fields often end in __pc or are standard fields like PersonMailingStreet
          const isCustom = f.custom || f.name.endsWith('__c') || f.name.endsWith('__pc');
          if (!isCustom) {
            if (restrictedSuffixes.some(suffix => f.name.endsWith(suffix))) return false;
          }
          
          // Skip address compound fields themselves
          if (f.type === 'address') return false;
          return true;
        });

        // Fetch current FLS permissions
        const permQ = `${origin}/services/data/v59.0/query?q=SELECT Id, Field, PermissionsEdit, PermissionsRead FROM FieldPermissions WHERE ParentId='${parentId}' AND SobjectType='${objectName}'`;
        const permRes = await fetch(permQ, { headers });
        const permData = await permRes.json();

        // Fetch current Object Permissions
        const objPermQ = `${origin}/services/data/v59.0/query?q=SELECT Id, PermissionsRead, PermissionsCreate, PermissionsEdit, PermissionsDelete, PermissionsViewAllRecords, PermissionsModifyAllRecords FROM ObjectPermissions WHERE ParentId='${parentId}' AND SobjectType='${objectName}'`;
        const objPermRes = await fetch(objPermQ, { headers });
        const objPermData = await objPermRes.json();

        const permsMap = {};
        if (permData.records) {
          permData.records.forEach(p => {
            permsMap[p.Field] = p;
          });
        }

        const merged = fields.map(f => {
          const fieldFullName = `${objectName}.${f.name}`;
          const existing = permsMap[fieldFullName];
          return {
            Field: fieldFullName,
            Label: f.label,
            PermissionsRead: existing ? existing.PermissionsRead : false,
            PermissionsEdit: existing ? existing.PermissionsEdit : false,
            Id: existing ? existing.Id : null
          };
        });

        sendResponse({
          ok: true,
          records: merged,
          objectPerms: objPermData.records?.[0] || null
        });
      } catch (err) {
        sendResponse({ ok: false, error: err.message });
      }
    }
    fetchFLS();
    return true;
  }

  /* ───────── UPDATE PROFILE FLS ───────── */
  if (request.type === "UPDATE_PROFILE_FLS") {
    const { origin, sid, profileId, objectName, updates, objectPerms } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };

    async function doUpdates() {
      try {
        let parentId = profileId;
        if (profileId.startsWith('00e')) {
          const psQuery = `SELECT Id FROM PermissionSet WHERE ProfileId='${profileId}' AND IsOwnedByProfile=true LIMIT 1`;
          const psRes = await fetch(`${origin}/services/data/v59.0/query?q=${encodeURIComponent(psQuery)}`, { headers });
          const psData = await psRes.json();
          if (psData.records && psData.records.length > 0) parentId = psData.records[0].Id;
        }

        // Fetch current Object Permissions to see if we need to create or update
        const objPermQ = `SELECT Id FROM ObjectPermissions WHERE ParentId='${parentId}' AND SobjectType='${objectName}' LIMIT 1`;
        const objPermRes = await fetch(`${origin}/services/data/v59.0/query?q=${encodeURIComponent(objPermQ)}`, { headers });
        const objPermData = await objPermRes.json();
        const existingObjPermId = objPermData.records?.[0]?.Id;

        // Fetch current Field Permissions to know existing IDs
        const existingFLSQ = `SELECT Id, Field FROM FieldPermissions WHERE ParentId='${parentId}' AND SobjectType='${objectName}'`;
        const existingFLSRes = await fetch(`${origin}/services/data/v59.0/query?q=${encodeURIComponent(existingFLSQ)}`, { headers });
        const existingFLSData = await existingFLSRes.json();
        const existingFLSMap = {};
        if (existingFLSData.records) existingFLSData.records.forEach(r => existingFLSMap[r.Field] = r.Id);

        // Prepare Composite Request
        const compositeRequests = [];

        // 1. Object Permissions Update/Create (Only if provided)
        if (objectPerms) {
          if (existingObjPermId) {
            compositeRequests.push({
              method: "PATCH",
              url: `/services/data/v59.0/sobjects/ObjectPermissions/${existingObjPermId}`,
              referenceId: "updateObjPerm",
              body: objectPerms
            });
          } else {
            compositeRequests.push({
              method: "POST",
              url: "/services/data/v59.0/sobjects/ObjectPermissions",
              referenceId: "createObjPerm",
              body: { ...objectPerms, ParentId: parentId, SobjectType: objectName }
            });
          }
        }

        // 2. Field Permissions Updates
        updates.forEach((u, index) => {
          const existingId = existingFLSMap[u.Field];
          const payload = {
            PermissionsRead: u.PermissionsRead,
            PermissionsEdit: u.PermissionsEdit
          };

          if (existingId) {
            compositeRequests.push({
              method: "PATCH",
              url: `/services/data/v59.0/sobjects/FieldPermissions/${existingId}`,
              referenceId: `updFLS_${index}`,
              body: payload
            });
          } else if (u.PermissionsRead || u.PermissionsEdit) {
            compositeRequests.push({
              method: "POST",
              url: "/services/data/v59.0/sobjects/FieldPermissions",
              referenceId: `creFLS_${index}`,
              body: { ...payload, ParentId: parentId, SobjectType: objectName, Field: u.Field }
            });
          }
        });

        // Split into batches of 25 (Composite API limit)
        const allErrors = [];
        for (let i = 0; i < compositeRequests.length; i += 25) {
          const batch = compositeRequests.slice(i, i + 25);
          const response = await fetch(`${origin}/services/data/v59.0/composite`, {
            method: "POST",
            headers,
            body: JSON.stringify({ 
              allOrNone: false, // CRITICAL: Allow partial success
              compositeRequest: batch 
            })
          });
          const resData = await response.json();
          
          if (resData.compositeResponse) {
             const errors = resData.compositeResponse.filter(r => r.httpStatusCode >= 400);
             if (errors.length > 0) {
                 errors.forEach(err => {
                    const msg = err.body?.[0]?.message || err.body?.message || "Error";
                    allErrors.push(`${err.referenceId}: ${msg}`);
                 });
             }
          } else if (resData.errorCode) {
             throw new Error(resData.message || "Composite API failed");
          }
        }

        if (allErrors.length > 0) {
          // If we had some errors but also some successes
          const successCount = compositeRequests.length - allErrors.length;
          if (successCount > 0) {
            sendResponse({ ok: true, warning: `Saved ${successCount} fields, but ${allErrors.length} failed: ${allErrors[0]}` });
          } else {
            sendResponse({ ok: false, error: allErrors[0] });
          }
        } else {
          sendResponse({ ok: true });
        }
      } catch (err) {
        console.error("UPDATE_PROFILE_FLS Error:", err);
        sendResponse({ ok: false, error: err.message });
      }
    }
    doUpdates();
    return true;
  }

  /* ───────── EXECUTE SOQL (GENERIC) ───────── */
  if (request.type === "EXECUTE_SOQL") {
    const { origin, sid, soql, tooling } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };
    
    const apiPath = tooling ? "tooling/query" : "query";
    const url = `${origin}/services/data/v59.0/${apiPath}?q=${encodeURIComponent(soql)}`;

    fetch(url, { headers })
      .then(r => r.json())
      .then(data => {
        if (data.errorCode || data[0]?.errorCode) {
          const error = data[0] || data;
          sendResponse({ ok: false, error: error.message || error.errorCode });
        } else {
          sendResponse({ ok: true, records: data.records || [] });
        }
      })
      .catch(err => sendResponse({ ok: false, error: err.message }));

    return true;
  }

  /* ───────── ADD PERMSET OBJECT PERMISSION ───────── */
  if (request.type === "ADD_PERMSET_OBJECT_PERM") {
    const { origin, sid, permSetId, sobjectType, permissions } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };

    async function addObjPerm() {
      try {
        const q = `SELECT Id FROM ObjectPermissions WHERE ParentId='${permSetId}' AND SobjectType='${sobjectType}' LIMIT 1`;
        const res = await fetch(`${origin}/services/data/v59.0/query?q=${encodeURIComponent(q)}`, { headers });
        const data = await res.json();

        const payload = {
          PermissionsRead: permissions.read,
          PermissionsCreate: permissions.create,
          PermissionsEdit: permissions.edit,
          PermissionsDelete: permissions.delete,
          PermissionsViewAllRecords: permissions.viewAll,
          PermissionsModifyAllRecords: permissions.modifyAll
        };

        if (data.records && data.records.length > 0) {
          const recId = data.records[0].Id;
          const patchUrl = `${origin}/services/data/v59.0/sobjects/ObjectPermissions/${recId}`;
          const patchRes = await fetch(patchUrl, {
            method: "PATCH",
            headers,
            body: JSON.stringify(payload)
          });
          if (!patchRes.ok) {
            const errData = await patchRes.json();
            let errMsg = "Failed to update object permissions";
            if (Array.isArray(errData) && errData[0]?.message) errMsg = errData[0].message;
            else if (errData.message) errMsg = errData.message;
            else if (errData.errors?.[0]?.message) errMsg = errData.errors[0].message;
            throw new Error(errMsg);
          }
          sendResponse({ ok: true });
        } else {
          payload.ParentId = permSetId;
          payload.SobjectType = sobjectType;
          const postUrl = `${origin}/services/data/v59.0/sobjects/ObjectPermissions`;
          const postRes = await fetch(postUrl, {
            method: "POST",
            headers,
            body: JSON.stringify(payload)
          });
          const postData = await postRes.json();
          if (!postRes.ok || (postData && postData.success === false)) {
            let errMsg = "Failed to create object permissions";
            if (Array.isArray(postData) && postData[0]?.message) errMsg = postData[0].message;
            else if (postData.message) errMsg = postData.message;
            else if (postData.errors?.[0]?.message) errMsg = postData.errors[0].message;
            throw new Error(errMsg);
          }
          sendResponse({ ok: true });
        }
      } catch (err) {
        console.error("ADD_PERMSET_OBJECT_PERM error:", err);
        sendResponse({ ok: false, error: err.message });
      }
    }
    addObjPerm();
    return true;
  }

  /* ───────── REMOVE PERMSET OBJECT PERMISSION ───────── */
  if (request.type === "REMOVE_PERMSET_OBJECT_PERM") {
    const { origin, sid, permSetId, sobjectType } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };

    async function removeObjPerm() {
      try {
        const q = `SELECT Id FROM ObjectPermissions WHERE ParentId='${permSetId}' AND SobjectType='${sobjectType}' LIMIT 1`;
        const res = await fetch(`${origin}/services/data/v59.0/query?q=${encodeURIComponent(q)}`, { headers });
        const data = await res.json();

        if (data.records && data.records.length > 0) {
          const recId = data.records[0].Id;
          const delUrl = `${origin}/services/data/v59.0/sobjects/ObjectPermissions/${recId}`;
          const delRes = await fetch(delUrl, { method: "DELETE", headers });
          if (!delRes.ok && delRes.status !== 204) {
            const errData = await delRes.json();
            throw new Error(errData[0]?.message || "Failed to delete object permissions");
          }
          sendResponse({ ok: true });
        } else {
          sendResponse({ ok: true });
        }
      } catch (err) {
        console.error("REMOVE_PERMSET_OBJECT_PERM error:", err);
        sendResponse({ ok: false, error: err.message });
      }
    }
    removeObjPerm();
    return true;
  }

  if (request.type === "ADD_PERMSET_SETUP_ENTITY") {
    const { origin, sid, permSetId, setupEntityId, setupEntityType } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };

    async function addSetupEntity() {
      try {
        let resolvedId = setupEntityId;

        if (setupEntityType === "RecordType") {
          const psQ = `SELECT Name, Label FROM PermissionSet WHERE Id='${permSetId}' LIMIT 1`;
          const psRes = await fetch(`${origin}/services/data/v59.0/query?q=${encodeURIComponent(psQ)}`, { headers });
          const psData = await psRes.json();
          if (!psData.records || psData.records.length === 0) {
            throw new Error("Permission Set not found");
          }
          const permSetName = psData.records[0].Name;
          const permSetLabel = psData.records[0].Label;

          let rtQ = `SELECT DeveloperName, SobjectType FROM RecordType WHERE Id='${setupEntityId}' LIMIT 1`;
          if (!/^[a-zA-Z0-9]{15,18}$/.test(setupEntityId)) {
            let rtName = setupEntityId;
            if (setupEntityId.includes(':')) {
              rtName = setupEntityId.split(':')[1].trim();
            }
            rtQ = `SELECT DeveloperName, SobjectType FROM RecordType WHERE DeveloperName='${rtName}' OR Name='${rtName}' LIMIT 1`;
          }
          const rtRes = await fetch(`${origin}/services/data/v59.0/query?q=${encodeURIComponent(rtQ)}`, { headers });
          const rtData = await rtRes.json();
          if (!rtData.records || rtData.records.length === 0) {
            throw new Error(`Record Type '${setupEntityId}' not found`);
          }
          const rtDevName = rtData.records[0].DeveloperName;
          const rtSobject = rtData.records[0].SobjectType;
          const recordTypeFullName = `${rtSobject}.${rtDevName}`;

          const soapHeaders = {
            "Content-Type": "text/xml",
            "SOAPAction": '""'
          };
          const soapUrl = `${origin}/services/Soap/m/59.0`;

          const body = `<?xml version="1.0" encoding="utf-8"?>
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:met="http://soap.sforce.com/2006/04/metadata">
  <soapenv:Header>
    <met:SessionHeader>
      <met:sessionId>${sid}</met:sessionId>
    </met:SessionHeader>
  </soapenv:Header>
  <soapenv:Body>
    <met:updateMetadata>
      <met:metadata xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:type="met:PermissionSet">
        <met:fullName>${permSetName}</met:fullName>
        <met:label>${permSetLabel}</met:label>
        <met:recordTypeVisibilities>
          <met:recordType>${recordTypeFullName}</met:recordType>
          <met:visible>true</met:visible>
        </met:recordTypeVisibilities>
      </met:metadata>
    </met:updateMetadata>
  </soapenv:Body>
</soapenv:Envelope>`;

          const soapRes = await fetch(soapUrl, { method: "POST", headers: soapHeaders, body });
          const text = await soapRes.text();
          if (text.includes("<success>true</success>")) {
            sendResponse({ ok: true });
          } else {
            const match = text.match(/<message>([^<]+)<\/message>/);
            const errMsg = match ? match[1] : "Failed to update record type visibility via SOAP Metadata API";
            sendResponse({ ok: false, error: errMsg });
          }
          return;
        }

        // Helper to check if string matches typical 15/18 char Salesforce ID prefix for the type
        const hasSalesforceIdPrefix = (str, type) => {
          if (!/^[a-zA-Z0-9]{15,18}$/.test(str)) return false;
          const prefix = str.substring(0, 3);
          if (type === "ApexClass" && prefix === "01p") return true;
          if (type === "ApexPage" && prefix === "01q") return true;
          if (type === "CustomPermission" && prefix === "0H0") return true;
          if (type === "FlowDefinition" && (prefix === "300" || prefix === "301")) return true;
          if (type === "CustomApplication" && prefix === "060") return true;
          if (type === "CustomComponent" && (prefix === "0Rb" || prefix === "01N")) return true;
          if (type === "ConnectedApplication" && prefix === "04V") return true;
          return false;
        };

        const isStandardIdPattern = (str) => /^[a-zA-Z0-9]{15,18}$/.test(str);

        // If it doesn't have the typical prefix, try to resolve it as a DeveloperName/Name first!
        if (!hasSalesforceIdPrefix(resolvedId, setupEntityType)) {
          console.log(`[ADD_PERMSET_SETUP_ENTITY] Input '${resolvedId}' does not have standard ID prefix. Resolving Name for type: ${setupEntityType}`);
          
          let query = "";
          let endpoint = "query";

          if (setupEntityType === "ApexClass") {
            query = `SELECT Id FROM ApexClass WHERE Name='${resolvedId}' LIMIT 1`;
          } else if (setupEntityType === "ApexPage") {
            query = `SELECT Id FROM ApexPage WHERE Name='${resolvedId}' LIMIT 1`;
          } else if (setupEntityType === "CustomPermission") {
            query = `SELECT Id FROM CustomPermission WHERE DeveloperName='${resolvedId}' OR MasterLabel='${resolvedId}' LIMIT 1`;
          } else if (setupEntityType === "FlowDefinition") {
            query = `SELECT Id FROM FlowDefinition WHERE DeveloperName='${resolvedId}' LIMIT 1`;
            endpoint = "tooling/query";
          } else if (setupEntityType === "CustomApplication") {
            query = `SELECT Id FROM CustomApplication WHERE DeveloperName='${resolvedId}' OR Label='${resolvedId}' LIMIT 1`;
            endpoint = "tooling/query";
          } else if (setupEntityType === "ConnectedApplication") {
            query = `SELECT Id FROM ConnectedApplication WHERE Name='${resolvedId}' OR DeveloperName='${resolvedId}' LIMIT 1`;
            endpoint = "tooling/query";
          }

          let found = false;

          if (setupEntityType === "CustomComponent") {
            // First we try LightningComponentBundle via Tooling
            const lwcUrl = `${origin}/services/data/v59.0/tooling/query?q=${encodeURIComponent(`SELECT Id FROM LightningComponentBundle WHERE DeveloperName='${resolvedId}' LIMIT 1`)}`;
            const lwcRes = await fetch(lwcUrl, { headers });
            if (lwcRes.ok) {
              const lwcData = await lwcRes.json();
              if (lwcData.records && lwcData.records.length > 0) {
                resolvedId = lwcData.records[0].Id;
                found = true;
                console.log(`[ADD_PERMSET_SETUP_ENTITY] Resolved CustomComponent '${setupEntityId}' to LWC ID: ${resolvedId}`);
              }
            }
            if (!found) {
              // Try AuraDefinitionBundle via Tooling
              const auraUrl = `${origin}/services/data/v59.0/tooling/query?q=${encodeURIComponent(`SELECT Id FROM AuraDefinitionBundle WHERE DeveloperName='${resolvedId}' LIMIT 1`)}`;
              const auraRes = await fetch(auraUrl, { headers });
              if (auraRes.ok) {
                const auraData = await auraRes.json();
                if (auraData.records && auraData.records.length > 0) {
                  resolvedId = auraData.records[0].Id;
                  found = true;
                  console.log(`[ADD_PERMSET_SETUP_ENTITY] Resolved CustomComponent '${setupEntityId}' to Aura ID: ${resolvedId}`);
                }
              }
            }
          } else if (query) {
            const res = await fetch(`${origin}/services/data/v59.0/${endpoint}?q=${encodeURIComponent(query)}`, { headers });
            if (res.ok) {
              const data = await res.json();
              if (data.records && data.records.length > 0) {
                resolvedId = data.records[0].Id;
                found = true;
                console.log(`[ADD_PERMSET_SETUP_ENTITY] Resolved name '${setupEntityId}' to ID: ${resolvedId}`);
              }
            }
          }

          if (!found) {
            // If name resolution failed, check if the input is a valid 15 or 18 character ID
            if (isStandardIdPattern(setupEntityId)) {
              resolvedId = setupEntityId;
              console.log(`[ADD_PERMSET_SETUP_ENTITY] Name resolution returned no matches. Falling back to input ID: ${resolvedId}`);
            } else {
              throw new Error(`No ${setupEntityType} found matching name/label '${setupEntityId}'`);
            }
          }
        }

        let apiEntityType = setupEntityType;
        if (setupEntityType === "CustomApplication") {
          apiEntityType = "TabSet";
        }

        const q = `SELECT Id FROM SetupEntityAccess WHERE ParentId='${permSetId}' AND SetupEntityId='${resolvedId}' AND SetupEntityType='${apiEntityType}' LIMIT 1`;
        const res = await fetch(`${origin}/services/data/v59.0/query?q=${encodeURIComponent(q)}`, { headers });
        const data = await res.json();

        if (data.records && data.records.length > 0) {
          sendResponse({ ok: true });
        } else {
          const payload = {
            ParentId: permSetId,
            SetupEntityId: resolvedId
          };
          const postUrl = `${origin}/services/data/v59.0/sobjects/SetupEntityAccess`;
          const postRes = await fetch(postUrl, {
            method: "POST",
            headers,
            body: JSON.stringify(payload)
          });
          const postData = await postRes.json();
          if (!postRes.ok || (postData && postData.success === false)) {
            let errMsg = "Failed to assign setup permission";
            if (Array.isArray(postData) && postData[0]?.message) errMsg = postData[0].message;
            else if (postData.message) errMsg = postData.message;
            else if (postData.errors?.[0]?.message) errMsg = postData.errors[0].message;

            const errCode = Array.isArray(postData) ? postData[0]?.errorCode : (postData.errorCode || postData.errors?.[0]?.errorCode);
            if (errCode === 'DUPLICATE_VALUE' || errMsg.includes('Duplicate SetupEntityAccess') || errMsg.includes('already exists')) {
              sendResponse({ ok: true });
              return;
            }
            throw new Error(errMsg);
          }
          sendResponse({ ok: true });
        }
      } catch (err) {
        console.error("ADD_PERMSET_SETUP_ENTITY error:", err);
        sendResponse({ ok: false, error: err.message });
      }
    }
    addSetupEntity();
    return true;
  }

  /* ───────── REMOVE PERMSET SETUP ENTITY ───────── */
  if (request.type === "REMOVE_PERMSET_SETUP_ENTITY") {
    const { origin, sid, permSetId, setupEntityId, setupEntityType } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };

    async function removeSetupEntity() {
      try {
        if (setupEntityType === "RecordType") {
          const psQ = `SELECT Name, Label FROM PermissionSet WHERE Id='${permSetId}' LIMIT 1`;
          const psRes = await fetch(`${origin}/services/data/v59.0/query?q=${encodeURIComponent(psQ)}`, { headers });
          const psData = await psRes.json();
          if (!psData.records || psData.records.length === 0) {
            throw new Error("Permission Set not found");
          }
          const permSetName = psData.records[0].Name;
          const permSetLabel = psData.records[0].Label;

          let rtQ = `SELECT DeveloperName, SobjectType FROM RecordType WHERE Id='${setupEntityId}' LIMIT 1`;
          if (!/^[a-zA-Z0-9]{15,18}$/.test(setupEntityId)) {
            let rtName = setupEntityId;
            if (setupEntityId.includes(':')) {
              rtName = setupEntityId.split(':')[1].trim();
            }
            rtQ = `SELECT DeveloperName, SobjectType FROM RecordType WHERE DeveloperName='${rtName}' OR Name='${rtName}' LIMIT 1`;
          }
          const rtRes = await fetch(`${origin}/services/data/v59.0/query?q=${encodeURIComponent(rtQ)}`, { headers });
          const rtData = await rtRes.json();
          if (!rtData.records || rtData.records.length === 0) {
            throw new Error(`Record Type '${setupEntityId}' not found`);
          }
          const rtDevName = rtData.records[0].DeveloperName;
          const rtSobject = rtData.records[0].SobjectType;
          const recordTypeFullName = `${rtSobject}.${rtDevName}`;

          const soapHeaders = {
            "Content-Type": "text/xml",
            "SOAPAction": '""'
          };
          const soapUrl = `${origin}/services/Soap/m/59.0`;

          const body = `<?xml version="1.0" encoding="utf-8"?>
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:met="http://soap.sforce.com/2006/04/metadata">
  <soapenv:Header>
    <met:SessionHeader>
      <met:sessionId>${sid}</met:sessionId>
    </met:SessionHeader>
  </soapenv:Header>
  <soapenv:Body>
    <met:updateMetadata>
      <met:metadata xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:type="met:PermissionSet">
        <met:fullName>${permSetName}</met:fullName>
        <met:label>${permSetLabel}</met:label>
        <met:recordTypeVisibilities>
          <met:recordType>${recordTypeFullName}</met:recordType>
          <met:visible>false</met:visible>
        </met:recordTypeVisibilities>
      </met:metadata>
    </met:updateMetadata>
  </soapenv:Body>
</soapenv:Envelope>`;

          const soapRes = await fetch(soapUrl, { method: "POST", headers: soapHeaders, body });
          const text = await soapRes.text();
          if (text.includes("<success>true</success>")) {
            sendResponse({ ok: true });
          } else {
            const match = text.match(/<message>([^<]+)<\/message>/);
            const errMsg = match ? match[1] : "Failed to update record type visibility via SOAP Metadata API";
            sendResponse({ ok: false, error: errMsg });
          }
          return;
        }

        let apiEntityType = setupEntityType;
        if (setupEntityType === "CustomApplication") {
          apiEntityType = "TabSet";
        }
        const q = `SELECT Id FROM SetupEntityAccess WHERE ParentId='${permSetId}' AND SetupEntityId='${setupEntityId}' AND SetupEntityType='${apiEntityType}' LIMIT 1`;
        const res = await fetch(`${origin}/services/data/v59.0/query?q=${encodeURIComponent(q)}`, { headers });
        const data = await res.json();

        if (data.records && data.records.length > 0) {
          const recId = data.records[0].Id;
          const delUrl = `${origin}/services/data/v59.0/sobjects/SetupEntityAccess/${recId}`;
          const delRes = await fetch(delUrl, { method: "DELETE", headers });
          if (!delRes.ok && delRes.status !== 204) {
            const errData = await delRes.json();
            throw new Error(errData[0]?.message || "Failed to remove setup permission");
          }
          sendResponse({ ok: true });
        } else {
          sendResponse({ ok: true });
        }
      } catch (err) {
        console.error("REMOVE_PERMSET_SETUP_ENTITY error:", err);
        sendResponse({ ok: false, error: err.message });
      }
    }
    removeSetupEntity();
    return true;
  }

  /* ───────── ADD PERMSET FIELD PERMISSION ───────── */
  if (request.type === "ADD_PERMSET_FIELD_PERM") {
    const { origin, sid, permSetId, field, permissions } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };

    async function addFieldPerm() {
      try {
        const q = `SELECT Id FROM FieldPermissions WHERE ParentId='${permSetId}' AND Field='${field}' LIMIT 1`;
        const res = await fetch(`${origin}/services/data/v59.0/query?q=${encodeURIComponent(q)}`, { headers });
        const data = await res.json();
        const recordExists = data.records && data.records.length > 0;

        if (!permissions.read) {
          if (recordExists) {
            const recId = data.records[0].Id;
            const delUrl = `${origin}/services/data/v59.0/sobjects/FieldPermissions/${recId}`;
            const delRes = await fetch(delUrl, { method: "DELETE", headers });
            if (!delRes.ok && delRes.status !== 204) {
              throw new Error("Failed to delete field permissions");
            }
          }
          sendResponse({ ok: true });
          return;
        }

        const payload = {
          PermissionsRead: true,
          PermissionsEdit: !!permissions.edit
        };

        if (recordExists) {
          const recId = data.records[0].Id;
          const patchUrl = `${origin}/services/data/v59.0/sobjects/FieldPermissions/${recId}`;
          const patchRes = await fetch(patchUrl, {
            method: "PATCH",
            headers,
            body: JSON.stringify(payload)
          });
          if (!patchRes.ok) {
            let errMsg = "Failed to update field permissions";
            try {
              const errData = await patchRes.json();
              errMsg = errData[0]?.message || errMsg;
            } catch (e) {}
            throw new Error(errMsg);
          }
          sendResponse({ ok: true });
        } else {
          payload.ParentId = permSetId;
          payload.Field = field;
          const parts = field.split('.');
          if (parts.length === 2) {
            payload.SobjectType = parts[0];
          }
          const postUrl = `${origin}/services/data/v59.0/sobjects/FieldPermissions`;
          const postRes = await fetch(postUrl, {
            method: "POST",
            headers,
            body: JSON.stringify(payload)
          });
          if (!postRes.ok) {
            let errMsg = "Failed to create field permissions";
            try {
              const postData = await postRes.json();
              errMsg = postData[0]?.message || postData.errors?.[0]?.message || errMsg;
            } catch (e) {}
            throw new Error(errMsg);
          }
          sendResponse({ ok: true });
        }
      } catch (err) {
        console.error("ADD_PERMSET_FIELD_PERM error:", err);
        sendResponse({ ok: false, error: err.message });
      }
    }
    addFieldPerm();
    return true;
  }

  /* ───────── REMOVE PERMSET FIELD PERMISSION ───────── */
  if (request.type === "REMOVE_PERMSET_FIELD_PERM") {
    const { origin, sid, permSetId, field } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };

    async function removeFieldPerm() {
      try {
        const q = `SELECT Id FROM FieldPermissions WHERE ParentId='${permSetId}' AND Field='${field}' LIMIT 1`;
        const res = await fetch(`${origin}/services/data/v59.0/query?q=${encodeURIComponent(q)}`, { headers });
        const data = await res.json();

        if (data.records && data.records.length > 0) {
          const recId = data.records[0].Id;
          const delUrl = `${origin}/services/data/v59.0/sobjects/FieldPermissions/${recId}`;
          const delRes = await fetch(delUrl, { method: "DELETE", headers });
          if (!delRes.ok && delRes.status !== 204) {
            const errData = await delRes.json();
            throw new Error(errData[0]?.message || "Failed to delete field permissions");
          }
          sendResponse({ ok: true });
        } else {
          sendResponse({ ok: true });
        }
      } catch (err) {
        console.error("REMOVE_PERMSET_FIELD_PERM error:", err);
        sendResponse({ ok: false, error: err.message });
      }
    }
    removeFieldPerm();
    return true;
  }

  /* ───────── UPDATE PERMSET TAB VISIBILITY ───────── */
  if (request.type === "UPDATE_PERMSET_TAB_VISIBILITY") {
    const { origin, sid, permSetId, tabName, visibility } = request;
    const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };

    async function updateTabVisibility() {
      try {
        const q = `SELECT Id FROM PermissionSetTabSetting WHERE ParentId='${permSetId}' AND Name='${tabName}' LIMIT 1`;
        const res = await fetch(`${origin}/services/data/v59.0/query?q=${encodeURIComponent(q)}`, { headers });
        const data = await res.json();
        const recordExists = data.records && data.records.length > 0;

        if (visibility === 'None') {
          if (recordExists) {
            const recId = data.records[0].Id;
            const delUrl = `${origin}/services/data/v59.0/sobjects/PermissionSetTabSetting/${recId}`;
            const delRes = await fetch(delUrl, { method: "DELETE", headers });
            if (!delRes.ok && delRes.status !== 204) {
              throw new Error("Failed to delete tab setting");
            }
          }
          sendResponse({ ok: true });
          return;
        }

        const payload = {
          Visibility: visibility
        };

        if (recordExists) {
          const recId = data.records[0].Id;
          const patchUrl = `${origin}/services/data/v59.0/sobjects/PermissionSetTabSetting/${recId}`;
          const patchRes = await fetch(patchUrl, {
            method: "PATCH",
            headers,
            body: JSON.stringify(payload)
          });
          if (!patchRes.ok) {
            const errData = await patchRes.json();
            let errMsg = "Failed to update tab visibility";
            if (Array.isArray(errData) && errData[0]?.message) errMsg = errData[0].message;
            else if (errData.message) errMsg = errData.message;
            throw new Error(errMsg);
          }
          sendResponse({ ok: true });
        } else {
          payload.ParentId = permSetId;
          payload.Name = tabName;
          const postUrl = `${origin}/services/data/v59.0/sobjects/PermissionSetTabSetting`;
          const postRes = await fetch(postUrl, {
            method: "POST",
            headers,
            body: JSON.stringify(payload)
          });
          const postData = await postRes.json();
          if (!postRes.ok || (postData && postData.success === false)) {
            let errMsg = "Failed to create tab visibility";
            if (Array.isArray(postData) && postData[0]?.message) errMsg = postData[0].message;
            else if (postData.message) errMsg = postData.message;
            else if (postData.errors?.[0]?.message) errMsg = postData.errors[0].message;

            const errCode = Array.isArray(postData) ? postData[0]?.errorCode : (postData.errorCode || postData.errors?.[0]?.errorCode);
            if (errCode === 'DUPLICATE_VALUE' || errMsg.includes('Duplicate tab visibility') || errMsg.includes('already exists')) {
              sendResponse({ ok: true });
              return;
            }
            throw new Error(errMsg);
          }
          sendResponse({ ok: true });
        }
      } catch (err) {
        console.error("UPDATE_PERMSET_TAB_VISIBILITY error:", err);
        sendResponse({ ok: false, error: err.message });
      }
    }
    updateTabVisibility();
    return true;
  }

});

// Helper functions for permission management
async function createPermissionSet(origin, sid, name, label, userId) {
  const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };

  const payload = {
    Name: name,
    Label: label
  };

  const response = await fetch(`${origin}/services/data/v59.0/sobjects/PermissionSet`, {
    method: 'POST',
    headers,
    body: JSON.stringify(payload)
  });

  const data = await response.json();
  if (!data.success) {
    throw new Error(data.errors?.[0]?.message || 'Failed to create permission set');
  }

  const psId = data.id;

  // Assign permission set to user
  const assignPayload = {
    AssigneeId: userId,
    PermissionSetId: psId
  };

  await fetch(`${origin}/services/data/v59.0/sobjects/PermissionSetAssignment`, {
    method: 'POST',
    headers,
    body: JSON.stringify(assignPayload)
  });

  return psId;
}

async function addApexClassAccess(origin, sid, permSetId, className, userId) {
  const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };

  const payload = {
    ParentId: permSetId,
    SetupEntityId: className
  };

  const response = await fetch(`${origin}/services/data/v59.0/sobjects/SetupEntityAccess`, {
    method: 'POST',
    headers,
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const error = await response.json();
    if (error[0]?.errorCode === 'DUPLICATE_VALUE' || (error[0]?.message && error[0].message.includes('Duplicate SetupEntityAccess'))) {
      return { success: true, id: null };
    }
    throw new Error(error[0]?.message || 'Failed to add apex class access');
  }

  return response.json();
}

async function addObjectPermission(origin, sid, permSetId, objName, permissions, userId) {
  const headers = { Authorization: `Bearer ${sid}`, "Content-Type": "application/json" };

  // Check if object permission already exists
  const checkQ = `${origin}/services/data/v59.0/query?q=SELECT Id FROM ObjectPermissions WHERE ParentId='${permSetId}' AND SobjectType='${objName}' LIMIT 1`;
  const checkRes = await fetch(checkQ, { headers });
  const checkData = await checkRes.json();

  if (checkData.records && checkData.records.length > 0) {
    // Update existing
    const objPermId = checkData.records[0].Id;
    const payload = {
      PermissionsRead: permissions.read,
      PermissionsCreate: permissions.create,
      PermissionsEdit: permissions.edit,
      PermissionsDelete: permissions.delete,
      PermissionsViewAllRecords: permissions.viewAll,
      PermissionsModifyAllRecords: permissions.modifyAll
    };

    const response = await fetch(`${origin}/services/data/v59.0/sobjects/ObjectPermissions/${objPermId}`, {
      method: 'PATCH',
      headers,
      body: JSON.stringify(payload)
    });

    if (!response.ok && response.status !== 204) {
      const error = await response.json();
      throw new Error(error[0]?.message || 'Failed to update object permission');
    }
  } else {
    // Create new
    const payload = {
      ParentId: permSetId,
      SobjectType: objName,
      PermissionsRead: permissions.read,
      PermissionsCreate: permissions.create,
      PermissionsEdit: permissions.edit,
      PermissionsDelete: permissions.delete,
      PermissionsViewAllRecords: permissions.viewAll,
      PermissionsModifyAllRecords: permissions.modifyAll
    };

    const response = await fetch(`${origin}/services/data/v59.0/sobjects/ObjectPermissions`, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload)
    });

    const data = await response.json();
    if (!data.success) {
      throw new Error(data.errors?.[0]?.message || 'Failed to create object permission');
    }
  }
}

/* ───────── GLOBAL KEYBOARD SHORTCUT COMMANDS ───────── */
if (chrome.commands?.onCommand) {
  chrome.commands.onCommand.addListener(async (command) => {
    if (command !== "open-code-editor") return;
    let originParam = "";
    try {
      const allTabs = await chrome.tabs.query({ currentWindow: true });
      const activeFirst = [...allTabs].sort((a, b) => (b.active ? 1 : 0) - (a.active ? 1 : 0));
      const sfTab = activeFirst.find((t) => {
        try {
          const h = new URL(t.url || "").hostname;
          return (
            h.endsWith(".salesforce.com") ||
            h.endsWith(".force.com") ||
            h.endsWith(".salesforce-setup.com") ||
            h.endsWith(".my.site.com") ||
            h.endsWith(".site.com")
          );
        } catch {
          return false;
        }
      });
      if (sfTab?.url) {
        originParam = `&origin=${encodeURIComponent(new URL(sfTab.url).origin)}`;
      }
    } catch {
      // dev-workspace.js discovers open org tabs automatically
    }
    chrome.tabs.create({ url: chrome.runtime.getURL(`dev-workspace.html?tool=editor${originParam}`) });
  });
}