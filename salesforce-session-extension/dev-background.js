/**
 * Developer & SLDS Toolkit Background Message Handlers
 * Imported by background.js via importScripts('dev-background.js').
 */

const SF_API_VERSION = "v59.0";

/* ════════════════════════════════════════
   AUTO-UPDATE & VERSION TRACKING (70+ USERS)
   ════════════════════════════════════════ */
function checkForExtensionUpdate() {
  try {
    if (chrome.runtime.requestUpdateCheck) {
      chrome.runtime.requestUpdateCheck((status, details) => {
        if (chrome.runtime.lastError) return;
        if (status === "update_available" && details?.version) {
          chrome.storage.local.set({
            sfToolkitPendingUpdate: {
              version: details.version,
              detectedAt: Date.now()
            }
          });
        }
      });
    }
  } catch {
    // ignore if unpacked
  }
}

chrome.runtime.onInstalled?.addListener((details) => {
  const ver = chrome.runtime.getManifest().version;
  if (details.reason === "update") {
    chrome.storage.local.set({
      sfToolkitJustUpdated: {
        version: ver,
        previousVersion: details.previousVersion || "",
        at: Date.now()
      }
    });
    chrome.storage.local.remove(["sfToolkitPendingUpdate"]);
  }
  try {
    chrome.alarms?.create("sfToolkitUpdateCheck", { periodInMinutes: 240 });
  } catch {}
  checkForExtensionUpdate();
});

chrome.runtime.onStartup?.addListener(() => {
  checkForExtensionUpdate();
});

chrome.alarms?.onAlarm?.addListener((alarm) => {
  if (alarm?.name === "sfToolkitUpdateCheck") {
    checkForExtensionUpdate();
  }
});

chrome.runtime.onUpdateAvailable?.addListener((details) => {
  chrome.storage.local.set({
    sfToolkitPendingUpdate: {
      version: details?.version || "new",
      detectedAt: Date.now()
    }
  });
});

function buildSfHeaders(sid, extra = {}) {
  return {
    Authorization: `Bearer ${sid}`,
    "Content-Type": "application/json",
    ...extra
  };
}

function extractSfErrorMessage(data, status) {
  if (!data) return `HTTP ${status}`;
  if (Array.isArray(data) && data.length > 0) {
    return data[0].message || data[0].errorCode || `HTTP ${status}`;
  }
  if (typeof data === "string") return data || `HTTP ${status}`;
  if (data.message) return data.message;
  if (data.errors && data.errors.length > 0) return data.errors[0].message || `HTTP ${status}`;
  return `HTTP ${status}`;
}

async function sfJsonFetch(origin, sid, path, options = {}) {
  const url = path.startsWith("http") ? path : `${origin}${path}`;
  const res = await fetch(url, {
    ...options,
    headers: buildSfHeaders(sid, options.headers || {})
  });
  if (res.status === 204) return { ok: true, status: 204, data: null };
  const text = await res.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text;
  }
  if (!res.ok) {
    throw new Error(extractSfErrorMessage(data, res.status));
  }
  return { ok: true, status: res.status, data };
}

async function ensureToolkitDebugLevel(origin, sid) {
  const devName = "SF_DEV_TOOLKIT_DEBUG";
  const q = encodeURIComponent(`SELECT Id FROM DebugLevel WHERE DeveloperName = '${devName}' LIMIT 1`);
  const existing = await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/tooling/query?q=${q}`);
  if (existing.data?.records?.length > 0) {
    return existing.data.records[0].Id;
  }
  const created = await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/tooling/sobjects/DebugLevel`, {
    method: "POST",
    body: JSON.stringify({
      DeveloperName: devName,
      MasterLabel: "SF Dev Toolkit Debug",
      ApexCode: "FINEST",
      ApexProfiling: "INFO",
      Callout: "INFO",
      Database: "INFO",
      System: "DEBUG",
      Validation: "INFO",
      Visualforce: "INFO",
      Workflow: "INFO"
    })
  });
  return created.data.id;
}

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  /* ───────── ORG INFO & CURRENT USER DEBUG MODE ───────── */
  if (request.type === "DEV_GET_ORG_INFO") {
    const { origin, sid } = request;
    (async () => {
      try {
        const orgQ = encodeURIComponent("SELECT Id, Name, IsSandbox, OrganizationType, InstanceName FROM Organization LIMIT 1");
        const [orgRes, meRes] = await Promise.all([
          sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/query?q=${orgQ}`),
          sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/chatter/users/me`).catch(() => ({ data: null }))
        ]);
        const org = orgRes.data?.records?.[0] || null;
        let userPref = null;
        if (meRes.data?.id) {
          const uQ = encodeURIComponent(`SELECT Id, Name, Username, UserPreferencesUserDebugModePref FROM User WHERE Id = '${meRes.data.id}' LIMIT 1`);
          const uRes = await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/query?q=${uQ}`).catch(() => ({ data: null }));
          userPref = uRes.data?.records?.[0] || { Id: meRes.data.id, Name: meRes.data.displayName, Username: meRes.data.username };
        }
        sendResponse({ ok: true, org, user: userPref });
      } catch (err) {
        sendResponse({ ok: false, error: err.message });
      }
    })();
    return true;
  }

  /* ───────── TOGGLE LIGHTNING DEBUG MODE ───────── */
  if (request.type === "DEV_TOGGLE_DEBUG_MODE") {
    const { origin, sid, userId, enabled } = request;
    (async () => {
      try {
        await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/sobjects/User/${userId}`, {
          method: "PATCH",
          body: JSON.stringify({ UserPreferencesUserDebugModePref: Boolean(enabled) })
        });
        sendResponse({ ok: true, enabled: Boolean(enabled) });
      } catch (err) {
        sendResponse({ ok: false, error: err.message });
      }
    })();
    return true;
  }

  /* ───────── SOQL & QUERY MORE ───────── */
  if (request.type === "DEV_EXECUTE_SOQL") {
    const { origin, sid, soql, tooling, nextRecordsUrl } = request;
    (async () => {
      try {
        const endpoint = nextRecordsUrl
          ? nextRecordsUrl
          : `/services/data/${SF_API_VERSION}/${tooling ? "tooling/" : ""}query?q=${encodeURIComponent(soql)}`;
        const res = await sfJsonFetch(origin, sid, endpoint);
        sendResponse({ ok: true, data: res.data });
      } catch (err) {
        sendResponse({ ok: false, error: err.message });
      }
    })();
    return true;
  }

  /* ───────── SOSL SEARCH ───────── */
  if (request.type === "DEV_EXECUTE_SOSL") {
    const { origin, sid, sosl } = request;
    (async () => {
      try {
        const res = await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/search/?q=${encodeURIComponent(sosl)}`);
        sendResponse({ ok: true, data: res.data });
      } catch (err) {
        sendResponse({ ok: false, error: err.message });
      }
    })();
    return true;
  }

  /* ───────── EXECUTE ANONYMOUS APEX ───────── */
  if (request.type === "DEV_EXECUTE_ANON") {
    const { origin, sid, code, captureLog, userId } = request;
    (async () => {
      try {
        let traceEnabled = false;
        if (captureLog && userId) {
          try {
            const debugLevelId = await ensureToolkitDebugLevel(origin, sid);
            const existingQ = encodeURIComponent(`SELECT Id, ExpirationDate FROM TraceFlag WHERE TracedEntityId = '${userId}' AND LogType = 'USER_DEBUG' ORDER BY ExpirationDate DESC LIMIT 1`);
            const existing = await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/tooling/query?q=${existingQ}`);
            const exp = new Date(Date.now() + 15 * 60 * 1000).toISOString();
            const start = new Date().toISOString();
            if (existing.data?.records?.length > 0 && new Date(existing.data.records[0].ExpirationDate) > new Date()) {
              traceEnabled = true;
            } else if (existing.data?.records?.length > 0) {
              await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/tooling/sobjects/TraceFlag/${existing.data.records[0].Id}`, {
                method: "PATCH",
                body: JSON.stringify({ DebugLevelId: debugLevelId, StartDate: start, ExpirationDate: exp })
              });
              traceEnabled = true;
            } else {
              await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/tooling/sobjects/TraceFlag`, {
                method: "POST",
                body: JSON.stringify({ TracedEntityId: userId, LogType: "USER_DEBUG", DebugLevelId: debugLevelId, StartDate: start, ExpirationDate: exp })
              });
              traceEnabled = true;
            }
          } catch {
            traceEnabled = false;
          }
        }

        const beforeTime = Date.now() - 2000;
        const execRes = await sfJsonFetch(
          origin,
          sid,
          `/services/data/${SF_API_VERSION}/tooling/executeAnonymous/?anonymousBody=${encodeURIComponent(code)}`
        );

        let logBody = null;
        let logId = null;
        if (captureLog && traceEnabled) {
          const logQ = encodeURIComponent(
            `SELECT Id, StartTime, Operation FROM ApexLog ORDER BY StartTime DESC LIMIT 3`
          );
          const logs = await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/tooling/query?q=${logQ}`).catch(() => ({ data: null }));
          const match = (logs.data?.records || []).find(l => new Date(l.StartTime).getTime() >= beforeTime) || logs.data?.records?.[0];
          if (match) {
            logId = match.Id;
            const bodyRes = await fetch(`${origin}/services/data/${SF_API_VERSION}/sobjects/ApexLog/${match.Id}/Body`, {
              headers: buildSfHeaders(sid)
            });
            if (bodyRes.ok) {
              logBody = await bodyRes.text();
            }
          }
        }

        sendResponse({ ok: true, result: execRes.data, logId, logBody });
      } catch (err) {
        sendResponse({ ok: false, error: err.message });
      }
    })();
    return true;
  }

  /* ───────── DEBUG LOGS & TRACE FLAGS ───────── */
  if (request.type === "DEV_FETCH_DEBUG_LOGS") {
    const { origin, sid } = request;
    (async () => {
      try {
        const logQ = encodeURIComponent(
          "SELECT Id, LogUser.Name, Operation, Application, Status, DurationMilliseconds, LogLength, StartTime FROM ApexLog ORDER BY StartTime DESC LIMIT 40"
        );
        const tfQ = encodeURIComponent(
          "SELECT Id, TracedEntityId, TracedEntity.Name, LogType, StartDate, ExpirationDate, DebugLevel.DeveloperName FROM TraceFlag ORDER BY ExpirationDate DESC LIMIT 20"
        );
        const [logsRes, tfRes] = await Promise.all([
          sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/query?q=${logQ}`),
          sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/tooling/query?q=${tfQ}`).catch(() => ({ data: { records: [] } }))
        ]);
        sendResponse({
          ok: true,
          logs: logsRes.data?.records || [],
          traceFlags: tfRes.data?.records || []
        });
      } catch (err) {
        sendResponse({ ok: false, error: err.message });
      }
    })();
    return true;
  }

  if (request.type === "DEV_ENABLE_TRACE_FLAG") {
    const { origin, sid, userId, minutes = 30 } = request;
    (async () => {
      try {
        const debugLevelId = await ensureToolkitDebugLevel(origin, sid);
        const start = new Date().toISOString();
        const exp = new Date(Date.now() + minutes * 60 * 1000).toISOString();
        const existingQ = encodeURIComponent(`SELECT Id FROM TraceFlag WHERE TracedEntityId = '${userId}' AND LogType = 'USER_DEBUG' LIMIT 1`);
        const existing = await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/tooling/query?q=${existingQ}`);
        if (existing.data?.records?.length > 0) {
          await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/tooling/sobjects/TraceFlag/${existing.data.records[0].Id}`, {
            method: "PATCH",
            body: JSON.stringify({ DebugLevelId: debugLevelId, StartDate: start, ExpirationDate: exp })
          });
        } else {
          await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/tooling/sobjects/TraceFlag`, {
            method: "POST",
            body: JSON.stringify({
              TracedEntityId: userId,
              LogType: "USER_DEBUG",
              DebugLevelId: debugLevelId,
              StartDate: start,
              ExpirationDate: exp
            })
          });
        }
        sendResponse({ ok: true, expirationDate: exp });
      } catch (err) {
        sendResponse({ ok: false, error: err.message });
      }
    })();
    return true;
  }

  if (request.type === "DEV_FETCH_LOG_BODY") {
    const { origin, sid, logId } = request;
    (async () => {
      try {
        const res = await fetch(`${origin}/services/data/${SF_API_VERSION}/sobjects/ApexLog/${logId}/Body`, {
          headers: buildSfHeaders(sid)
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const body = await res.text();
        sendResponse({ ok: true, body });
      } catch (err) {
        sendResponse({ ok: false, error: err.message });
      }
    })();
    return true;
  }

  if (request.type === "DEV_DELETE_APEX_LOGS") {
    const { origin, sid, logIds } = request;
    (async () => {
      try {
        if (!logIds || !logIds.length) {
          sendResponse({ ok: true, deleted: 0 });
          return;
        }
        // Delete in batches of 200 via composite sobjects delete
        let deleted = 0;
        for (let i = 0; i < logIds.length; i += 200) {
          const chunk = logIds.slice(i, i + 200).join(",");
          await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/composite/sobjects?ids=${chunk}&allOrNone=false`, {
            method: "DELETE"
          });
          deleted += logIds.slice(i, i + 200).length;
        }
        sendResponse({ ok: true, deleted });
      } catch (err) {
        sendResponse({ ok: false, error: err.message });
      }
    })();
    return true;
  }

  /* ───────── RECORD DATA INSPECTOR ("SHOW ALL DATA") ───────── */
  if (request.type === "DEV_FETCH_RECORD_DATA") {
    const { origin, sid, recordId, sObjectName } = request;
    (async () => {
      try {
        let resolvedObject = sObjectName;
        if (!resolvedObject) {
          const prefix = recordId.substring(0, 3);
          const globalRes = await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/sobjects`);
          const match = (globalRes.data?.sobjects || []).find(s => s.keyPrefix === prefix);
          if (!match) throw new Error(`Could not resolve SObject for key prefix "${prefix}"`);
          resolvedObject = match.name;
        }

        const [descRes, recRes] = await Promise.all([
          sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/sobjects/${resolvedObject}/describe`),
          sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/sobjects/${resolvedObject}/${recordId}`)
        ]);

        const describe = descRes.data;
        const record = recRes.data;
        const fields = (describe.fields || []).map(f => ({
          name: f.name,
          label: f.label,
          type: f.type,
          custom: f.custom,
          updateable: f.updateable,
          nillable: f.nillable,
          referenceTo: f.referenceTo || [],
          value: record[f.name]
        }));

        sendResponse({
          ok: true,
          sObjectName: describe.name,
          sObjectLabel: describe.label,
          recordId,
          fields
        });
      } catch (err) {
        sendResponse({ ok: false, error: err.message });
      }
    })();
    return true;
  }

  if (request.type === "DEV_UPDATE_RECORD_FIELD") {
    const { origin, sid, sObjectName, recordId, fieldName, value } = request;
    (async () => {
      try {
        await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/sobjects/${sObjectName}/${recordId}`, {
          method: "PATCH",
          body: JSON.stringify({ [fieldName]: value })
        });
        sendResponse({ ok: true });
      } catch (err) {
        sendResponse({ ok: false, error: err.message });
      }
    })();
    return true;
  }

  /* ───────── REST API EXPLORER ───────── */
  if (request.type === "DEV_REST_EXPLORER") {
    const { origin, sid, method, endpoint, body } = request;
    (async () => {
      const started = performance.now();
      try {
        const cleanPath = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
        const url = endpoint.startsWith("http") ? endpoint : `${origin}${cleanPath}`;
        const fetchOpts = {
          method: method || "GET",
          headers: buildSfHeaders(sid)
        };
        if (method && method !== "GET" && method !== "DELETE" && body && body.trim()) {
          fetchOpts.body = body;
        }
        const res = await fetch(url, fetchOpts);
        const text = await res.text();
        let parsed = text;
        try {
          parsed = text ? JSON.parse(text) : null;
        } catch {
          // keep raw text
        }
        sendResponse({
          ok: true,
          status: res.status,
          statusText: res.statusText,
          elapsedMs: Math.round(performance.now() - started),
          data: parsed
        });
      } catch (err) {
        sendResponse({
          ok: false,
          elapsedMs: Math.round(performance.now() - started),
          error: err.message
        });
      }
    })();
    return true;
  }

  /* ───────── LWC / AURA / FLEXIPAGE EXPLORER ───────── */
  if (request.type === "DEV_FETCH_LWC_AURA") {
    const { origin, sid } = request;
    (async () => {
      try {
        const lwcQ = encodeURIComponent("SELECT Id, DeveloperName, MasterLabel, ApiVersion, IsExposed, NamespacePrefix, Description FROM LightningComponentBundle ORDER BY DeveloperName LIMIT 500");
        const auraQ = encodeURIComponent("SELECT Id, DeveloperName, MasterLabel, ApiVersion, NamespacePrefix, Description FROM AuraDefinitionBundle ORDER BY DeveloperName LIMIT 500");
        const flexiQ = encodeURIComponent("SELECT Id, DeveloperName, MasterLabel, EntityDefinitionId, Type FROM FlexiPage ORDER BY MasterLabel LIMIT 300");
        const [lwcRes, auraRes, flexiRes] = await Promise.all([
          sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/tooling/query?q=${lwcQ}`).catch(() => ({ data: { records: [] } })),
          sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/tooling/query?q=${auraQ}`).catch(() => ({ data: { records: [] } })),
          sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/tooling/query?q=${flexiQ}`).catch(() => ({ data: { records: [] } }))
        ]);
        sendResponse({
          ok: true,
          lwc: lwcRes.data?.records || [],
          aura: auraRes.data?.records || [],
          flexipages: flexiRes.data?.records || []
        });
      } catch (err) {
        sendResponse({ ok: false, error: err.message });
      }
    })();
    return true;
  }

  if (request.type === "DEV_FETCH_BUNDLE_RESOURCES") {
    const { origin, sid, bundleType, bundleId } = request;
    (async () => {
      try {
        if (bundleType === "LWC") {
          const q = encodeURIComponent(`SELECT Id, FilePath, Format, Source FROM LightningComponentResource WHERE LightningComponentBundleId = '${bundleId}' ORDER BY FilePath`);
          const res = await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/tooling/query?q=${q}`);
          sendResponse({ ok: true, files: res.data?.records || [] });
        } else if (bundleType === "AURA") {
          const q = encodeURIComponent(`SELECT Id, DefType, Format, Source FROM AuraDefinition WHERE AuraDefinitionBundleId = '${bundleId}' ORDER BY DefType`);
          const res = await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/tooling/query?q=${q}`);
          sendResponse({ ok: true, files: res.data?.records || [] });
        } else {
          const q = encodeURIComponent(`SELECT Id, DeveloperName, MasterLabel, Metadata FROM FlexiPage WHERE Id = '${bundleId}' LIMIT 1`);
          const res = await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/tooling/query?q=${q}`);
          const fp = res.data?.records?.[0];
          sendResponse({
            ok: true,
            files: fp ? [{ FilePath: `${fp.DeveloperName}.flexipage-meta.xml`, Format: "json", Source: JSON.stringify(fp.Metadata, null, 2) }] : []
          });
        }
      } catch (err) {
        sendResponse({ ok: false, error: err.message });
      }
    })();
    return true;
  }

  /* ───────── APEX CLASSES, TRIGGERS & COVERAGE ───────── */
  if (request.type === "DEV_FETCH_APEX_CODE") {
    const { origin, sid } = request;
    (async () => {
      try {
        const clsQ = encodeURIComponent("SELECT Id, Name, ApiVersion, Status, NamespacePrefix, LengthWithoutComments FROM ApexClass ORDER BY Name LIMIT 1000");
        const trgQ = encodeURIComponent("SELECT Id, Name, TableEnumOrId, ApiVersion, Status, NamespacePrefix FROM ApexTrigger ORDER BY Name LIMIT 500");
        const covQ = encodeURIComponent("SELECT ApexClassOrTriggerId, NumLinesCovered, NumLinesUncovered FROM ApexCodeCoverageAggregate");
        const [clsRes, trgRes, covRes] = await Promise.all([
          sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/query?q=${clsQ}`),
          sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/query?q=${trgQ}`),
          sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/tooling/query?q=${covQ}`).catch(() => ({ data: { records: [] } }))
        ]);
        sendResponse({
          ok: true,
          classes: clsRes.data?.records || [],
          triggers: trgRes.data?.records || [],
          coverage: covRes.data?.records || []
        });
      } catch (err) {
        sendResponse({ ok: false, error: err.message });
      }
    })();
    return true;
  }

  if (request.type === "DEV_FETCH_APEX_SOURCE") {
    const { origin, sid, itemType, itemId } = request;
    (async () => {
      try {
        const obj = itemType === "Trigger" ? "ApexTrigger" : "ApexClass";
        const q = encodeURIComponent(`SELECT Id, Name, Body, ApiVersion, Status FROM ${obj} WHERE Id = '${itemId}' LIMIT 1`);
        const res = await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/query?q=${q}`);
        sendResponse({ ok: true, record: res.data?.records?.[0] || null });
      } catch (err) {
        sendResponse({ ok: false, error: err.message });
      }
    })();
    return true;
  }

  /* ───────── GOVERNOR LIMITS, ASYNC JOBS & DEPLOYMENTS ───────── */
  if (request.type === "DEV_FETCH_LIMITS_JOBS") {
    const { origin, sid } = request;
    (async () => {
      try {
        const jobsQ = encodeURIComponent("SELECT Id, JobType, Status, ApexClass.Name, NumberOfErrors, JobItemsProcessed, TotalJobItems, CreatedDate, CompletedDate FROM AsyncApexJob ORDER BY CreatedDate DESC LIMIT 30");
        const depQ = encodeURIComponent("SELECT Id, Status, NumberComponentsDeployed, NumberComponentsTotal, NumberTestsCompleted, NumberTestsTotal, StartDate, CompletedDate, CreatedBy.Name FROM DeployRequest ORDER BY StartDate DESC LIMIT 15");
        const [limitsRes, jobsRes, depRes] = await Promise.all([
          sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/limits`),
          sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/query?q=${jobsQ}`).catch(() => ({ data: { records: [] } })),
          sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/tooling/query?q=${depQ}`).catch(() => ({ data: { records: [] } }))
        ]);
        sendResponse({
          ok: true,
          limits: limitsRes.data || {},
          jobs: jobsRes.data?.records || [],
          deployments: depRes.data?.records || []
        });
      } catch (err) {
        sendResponse({ ok: false, error: err.message });
      }
    })();
    return true;
  }

  /* ───────── DATA EXPORT & IMPORT: DESCRIBE SOBJECT ───────── */
  if (request.type === "DEV_DESCRIBE_SOBJECT") {
    const { origin, sid, sObjectName } = request;
    (async () => {
      try {
        const res = await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/sobjects/${encodeURIComponent(sObjectName)}/describe`);
        const d = res.data;
        const fields = (d.fields || []).map((f) => ({
          name: f.name,
          label: f.label,
          type: f.type,
          length: f.length,
          createable: f.createable,
          updateable: f.updateable,
          nillable: f.nillable,
          defaultedOnCreate: f.defaultedOnCreate,
          externalId: f.externalId,
          idLookup: f.idLookup,
          compoundFieldName: f.compoundFieldName,
          calculated: f.calculated,
          autoNumber: f.autoNumber,
          relationshipName: f.relationshipName || null,
          referenceTo: f.referenceTo || [],
          picklistValues: (f.picklistValues || []).filter((p) => p.active).map((p) => p.value)
        }));
        const childRelationships = (d.childRelationships || [])
          .filter((c) => c.relationshipName)
          .map((c) => ({
            relationshipName: c.relationshipName,
            childSObject: c.childSObject,
            field: c.field
          }));
        sendResponse({
          ok: true,
          describe: {
            name: d.name,
            label: d.label,
            createable: d.createable,
            updateable: d.updateable,
            deletable: d.deletable,
            queryable: d.queryable,
            fields,
            childRelationships
          }
        });
      } catch (err) {
        sendResponse({ ok: false, error: err.message });
      }
    })();
    return true;
  }

  /* ───────── SOQL QUERY PLAN (EXPLAIN) ───────── */
  if (request.type === "DEV_SOQL_EXPLAIN") {
    const { origin, sid, soql } = request;
    (async () => {
      try {
        const res = await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/query/?explain=${encodeURIComponent(soql)}`);
        sendResponse({ ok: true, plans: res.data?.plans || [] });
      } catch (err) {
        sendResponse({ ok: false, error: err.message });
      }
    })();
    return true;
  }

  /* ───────── DATA EXPORT: FULL PAGINATED QUERY ───────── */
  if (request.type === "DEV_EXPORT_QUERY_PAGE") {
    const { origin, sid, soql, includeDeleted, nextRecordsUrl } = request;
    (async () => {
      try {
        const queryEndpoint = includeDeleted ? "queryAll" : "query";
        const path = nextRecordsUrl
          ? nextRecordsUrl
          : `/services/data/${SF_API_VERSION}/${queryEndpoint}?q=${encodeURIComponent(soql)}`;
        const res = await sfJsonFetch(origin, sid, path);
        sendResponse({
          ok: true,
          records: res.data?.records || [],
          totalSize: res.data?.totalSize ?? 0,
          done: Boolean(res.data?.done),
          nextRecordsUrl: res.data?.nextRecordsUrl || null
        });
      } catch (err) {
        sendResponse({ ok: false, error: err.message });
      }
    })();
    return true;
  }

  /* ───────── DATA IMPORT: COMPOSITE SOBJECT COLLECTIONS (MAX 200/BATCH) ───────── */
  if (request.type === "DEV_DATA_IMPORT_BATCH") {
    const { origin, sid, operation, sObjectName, externalIdField, allOrNone, records } = request;
    (async () => {
      try {
        if (!Array.isArray(records) || !records.length) {
          sendResponse({ ok: true, results: [] });
          return;
        }
        if (records.length > 200) {
          throw new Error("Batch size cannot exceed 200 records.");
        }

        let res;
        if (operation === "delete") {
          const ids = records.map((r) => encodeURIComponent(r.Id)).join(",");
          res = await sfJsonFetch(
            origin,
            sid,
            `/services/data/${SF_API_VERSION}/composite/sobjects?ids=${ids}&allOrNone=${Boolean(allOrNone)}`,
            { method: "DELETE" }
          );
        } else {
          const payloadRecords = records.map((rec) => ({
            attributes: { type: sObjectName },
            ...rec
          }));
          let path = `/services/data/${SF_API_VERSION}/composite/sobjects`;
          let method = "POST";
          if (operation === "update") {
            method = "PATCH";
          } else if (operation === "upsert") {
            if (!externalIdField) throw new Error("External ID field is required for Upsert.");
            method = "PATCH";
            path = `/services/data/${SF_API_VERSION}/composite/sobjects/${encodeURIComponent(sObjectName)}/${encodeURIComponent(externalIdField)}`;
          }
          res = await sfJsonFetch(origin, sid, path, {
            method,
            body: JSON.stringify({
              allOrNone: Boolean(allOrNone),
              records: payloadRecords
            })
          });
        }

        const results = Array.isArray(res.data) ? res.data : [];
        sendResponse({ ok: true, results });
      } catch (err) {
        sendResponse({ ok: false, error: err.message });
      }
    })();
    return true;
  }

  /* ───────── DEPLOYMENT HUB: LIST DEPLOYMENTS ───────── */
  if (request.type === "DEV_FETCH_DEPLOYMENTS") {
    const { origin, sid } = request;
    (async () => {
      try {
        const q = encodeURIComponent(
          "SELECT Id, Status, CheckOnly, IgnoreWarnings, RollbackOnError, NumberComponentsDeployed, NumberComponentsTotal, NumberComponentErrors, NumberTestsCompleted, NumberTestsTotal, NumberTestErrors, ErrorMessage, StartDate, CompletedDate, CreatedBy.Name, LastModifiedBy.Name FROM DeployRequest ORDER BY StartDate DESC LIMIT 30"
        );
        const res = await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/tooling/query?q=${q}`);
        sendResponse({ ok: true, deployments: res.data?.records || [] });
      } catch (err) {
        sendResponse({ ok: false, error: err.message });
      }
    })();
    return true;
  }

  /* ───────── DEPLOYMENT HUB: SOAP CHECK DEPLOY DETAILS & CANCEL ───────── */
  if (request.type === "DEV_CHECK_DEPLOY_DETAILS" || request.type === "DEV_CANCEL_DEPLOY") {
    const { origin, sid, deployId } = request;
    const isCancel = request.type === "DEV_CANCEL_DEPLOY";
    (async () => {
      try {
        const safeSid = String(sid).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
        const safeId = String(deployId).replace(/[^a-zA-Z0-9]/g, "");
        const bodyTag = isCancel
          ? `<met:cancelDeploy><met:String>${safeId}</met:String></met:cancelDeploy>`
          : `<met:checkDeployStatus><met:asyncProcessId>${safeId}</met:asyncProcessId><met:includeDetails>true</met:includeDetails></met:checkDeployStatus>`;

        const soap = `<?xml version="1.0" encoding="utf-8"?>
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:met="http://soap.sforce.com/2006/04/metadata">
  <soapenv:Header>
    <met:SessionHeader><met:sessionId>${safeSid}</met:sessionId></met:SessionHeader>
  </soapenv:Header>
  <soapenv:Body>${bodyTag}</soapenv:Body>
</soapenv:Envelope>`;

        const res = await fetch(`${origin}/services/Soap/m/${SF_API_VERSION.replace("v", "")}`, {
          method: "POST",
          headers: {
            "Content-Type": "text/xml; charset=UTF-8",
            SOAPAction: '""'
          },
          body: soap
        });
        const xml = await res.text();
        if (!res.ok) throw new Error(`Metadata SOAP HTTP ${res.status}`);
        sendResponse({ ok: true, xml });
      } catch (err) {
        sendResponse({ ok: false, error: err.message });
      }
    })();
    return true;
  }

  /* ───────── DEPLOYMENT HUB: METADATA INVENTORY FOR PACKAGE.XML ───────── */
  if (request.type === "DEV_FETCH_METADATA_INVENTORY") {
    const { origin, sid } = request;
    (async () => {
      try {
        const queries = [
          { type: "ApexClass", path: `/services/data/${SF_API_VERSION}/query?q=${encodeURIComponent("SELECT Id, Name, LastModifiedDate, LastModifiedBy.Name FROM ApexClass WHERE NamespacePrefix = null ORDER BY LastModifiedDate DESC LIMIT 400")}` },
          { type: "ApexTrigger", path: `/services/data/${SF_API_VERSION}/query?q=${encodeURIComponent("SELECT Id, Name, LastModifiedDate, LastModifiedBy.Name FROM ApexTrigger WHERE NamespacePrefix = null ORDER BY LastModifiedDate DESC LIMIT 300")}` },
          { type: "LightningComponentBundle", path: `/services/data/${SF_API_VERSION}/tooling/query?q=${encodeURIComponent("SELECT Id, DeveloperName, LastModifiedDate, LastModifiedBy.Name FROM LightningComponentBundle WHERE NamespacePrefix = null ORDER BY LastModifiedDate DESC LIMIT 300")}` },
          { type: "AuraDefinitionBundle", path: `/services/data/${SF_API_VERSION}/tooling/query?q=${encodeURIComponent("SELECT Id, DeveloperName, LastModifiedDate, LastModifiedBy.Name FROM AuraDefinitionBundle WHERE NamespacePrefix = null ORDER BY LastModifiedDate DESC LIMIT 200")}` },
          { type: "FlexiPage", path: `/services/data/${SF_API_VERSION}/tooling/query?q=${encodeURIComponent("SELECT Id, DeveloperName, LastModifiedDate, LastModifiedBy.Name FROM FlexiPage WHERE NamespacePrefix = null ORDER BY LastModifiedDate DESC LIMIT 200")}` },
          { type: "Flow", path: `/services/data/${SF_API_VERSION}/tooling/query?q=${encodeURIComponent("SELECT Id, DeveloperName, LastModifiedDate, LastModifiedBy.Name FROM FlowDefinition WHERE NamespacePrefix = null ORDER BY LastModifiedDate DESC LIMIT 200")}` },
          { type: "PermissionSet", path: `/services/data/${SF_API_VERSION}/query?q=${encodeURIComponent("SELECT Id, Name, LastModifiedDate, LastModifiedBy.Name FROM PermissionSet WHERE IsOwnedByProfile = false AND NamespacePrefix = null ORDER BY LastModifiedDate DESC LIMIT 200")}` },
          { type: "CustomObject", path: `/services/data/${SF_API_VERSION}/tooling/query?q=${encodeURIComponent("SELECT Id, DeveloperName, LastModifiedDate, LastModifiedBy.Name FROM CustomObject WHERE NamespacePrefix = null ORDER BY LastModifiedDate DESC LIMIT 200")}` },
          { type: "CustomField", path: `/services/data/${SF_API_VERSION}/tooling/query?q=${encodeURIComponent("SELECT Id, DeveloperName, TableEnumOrId, LastModifiedDate, LastModifiedBy.Name FROM CustomField WHERE NamespacePrefix = null ORDER BY LastModifiedDate DESC LIMIT 300")}` },
          { type: "StaticResource", path: `/services/data/${SF_API_VERSION}/query?q=${encodeURIComponent("SELECT Id, Name, LastModifiedDate, LastModifiedBy.Name FROM StaticResource WHERE NamespacePrefix = null ORDER BY LastModifiedDate DESC LIMIT 200")}` }
        ];

        const settled = await Promise.all(
          queries.map(async (qItem) => {
            try {
              const res = await sfJsonFetch(origin, sid, qItem.path);
              return (res.data?.records || []).map((r) => {
                let member = r.Name || r.DeveloperName;
                if (qItem.type === "CustomObject" && member && !member.endsWith("__c") && !member.endsWith("__mdt")) {
                  member = `${member}__c`;
                } else if (qItem.type === "CustomField") {
                  const objPart = r.TableEnumOrId || "";
                  member = objPart ? `${objPart}.${r.DeveloperName}__c` : `${r.DeveloperName}__c`;
                }
                return {
                  id: r.Id,
                  metadataType: qItem.type,
                  member,
                  lastModifiedDate: r.LastModifiedDate,
                  lastModifiedBy: r.LastModifiedBy?.Name || ""
                };
              });
            } catch {
              return [];
            }
          })
        );

        const allItems = settled.flat();
        const customObjMap = {};
        allItems.forEach((it) => {
          if (it.metadataType === "CustomObject" && it.id) {
            customObjMap[it.id] = it.member;
          }
        });
        allItems.forEach((it) => {
          if (it.metadataType === "CustomField" && it.member.includes(".")) {
            const [prefix, fieldPart] = it.member.split(".");
            if (customObjMap[prefix]) {
              it.member = `${customObjMap[prefix]}.${fieldPart}`;
            }
          }
        });

        sendResponse({ ok: true, items: allItems });
      } catch (err) {
        sendResponse({ ok: false, error: err.message });
      }
    })();
    return true;
  }

  /* ───────── CODE EDITOR: SAVE LWC / AURA / APEX VIA TOOLING API ───────── */
  if (request.type === "DEV_SAVE_CODE_RESOURCE") {
    const { origin, sid, kind, resourceId, entityId, body } = request;
    (async () => {
      try {
        if (kind === "LWC") {
          await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/tooling/sobjects/LightningComponentResource/${resourceId}`, {
            method: "PATCH",
            body: JSON.stringify({ Source: body })
          });
          sendResponse({ ok: true, message: "LWC file saved to org." });
          return;
        }
        if (kind === "AURA") {
          await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/tooling/sobjects/AuraDefinition/${resourceId}`, {
            method: "PATCH",
            body: JSON.stringify({ Source: body })
          });
          sendResponse({ ok: true, message: "Aura file saved to org." });
          return;
        }

        // ApexClass or ApexTrigger via MetadataContainer + ContainerAsyncRequest
        const containerName = `SFToolkit_${Date.now()}`;
        const contRes = await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/tooling/sobjects/MetadataContainer`, {
          method: "POST",
          body: JSON.stringify({ Name: containerName })
        });
        const containerId = contRes.data.id;

        try {
          const memberObj = kind === "Trigger" ? "ApexTriggerMember" : "ApexClassMember";
          await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/tooling/sobjects/${memberObj}`, {
            method: "POST",
            body: JSON.stringify({
              MetadataContainerId: containerId,
              ContentEntityId: entityId,
              Body: body
            })
          });

          const reqRes = await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/tooling/sobjects/ContainerAsyncRequest`, {
            method: "POST",
            body: JSON.stringify({
              MetadataContainerId: containerId,
              IsCheckOnly: false
            })
          });
          const asyncId = reqRes.data.id;

          let state = "Queued";
          let finalRec = null;
          for (let attempt = 0; attempt < 25; attempt++) {
            await new Promise((r) => setTimeout(r, 700));
            const q = encodeURIComponent(
              `SELECT Id, State, ErrorMsg, DeployDetails FROM ContainerAsyncRequest WHERE Id = '${asyncId}' LIMIT 1`
            );
            const pollRes = await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/tooling/query?q=${q}`);
            finalRec = pollRes.data?.records?.[0];
            state = finalRec?.State || "Queued";
            if (state !== "Queued") break;
          }

          if (state === "Completed") {
            sendResponse({ ok: true, message: `${kind} compiled & saved to org!` });
          } else {
            const compErrs = finalRec?.DeployDetails?.componentFailures || [];
            const errText = compErrs.length
              ? compErrs.map((e) => `Line ${e.lineNumber || "?"}: ${e.problem}`).join(" | ")
              : finalRec?.ErrorMsg || `Compile state: ${state}`;
            throw new Error(errText);
          }
        } finally {
          // Clean up temporary MetadataContainer
          await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/tooling/sobjects/MetadataContainer/${containerId}`, {
            method: "DELETE"
          }).catch(() => {});
        }
      } catch (err) {
        sendResponse({ ok: false, error: err.message });
      }
    })();
    return true;
  }

  /* ───────── CODE EDITOR: CREATE NEW FILE IN LWC OR AURA BUNDLE ───────── */
  if (request.type === "DEV_CREATE_BUNDLE_RESOURCE") {
    const { origin, sid, bundleType, bundleId, bundleName, fileKind, customFileName } = request;
    (async () => {
      try {
        if (bundleType === "LWC") {
          const ext = fileKind === "css" ? "css" : fileKind === "html" ? "html" : fileKind === "xml" ? "js-meta.xml" : "js";
          const fileName = customFileName || `${bundleName}.${ext}`;
          const format = ext === "js-meta.xml" ? "xml" : ext;
          const templates = {
            js: `import { LightningElement } from 'lwc';\n\nexport default class ${bundleName.charAt(0).toUpperCase() + bundleName.slice(1)} extends LightningElement {\n}\n`,
            html: `<template>\n  <lightning-card title="${bundleName}">\n    <div class="slds-p-around_medium">Hello ${bundleName}</div>\n  </lightning-card>\n</template>\n`,
            css: `:host {\n  display: block;\n}\n`,
            "js-meta.xml": `<?xml version="1.0" encoding="UTF-8"?>\n<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">\n    <apiVersion>59.0</apiVersion>\n    <isExposed>true</isExposed>\n</LightningComponentBundle>\n`
          };
          const source = templates[ext] || "";
          const created = await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/tooling/sobjects/LightningComponentResource`, {
            method: "POST",
            body: JSON.stringify({
              LightningComponentBundleId: bundleId,
              FilePath: `lwc/${bundleName}/${fileName}`,
              Format: format,
              Source: source
            })
          });
          sendResponse({
            ok: true,
            resource: { Id: created.data.id, FilePath: `lwc/${bundleName}/${fileName}`, Format: format, Source: source }
          });
          return;
        }

        // AURA
        const auraMap = {
          js: { defType: "CONTROLLER", format: "JS", source: `({\n  doInit : function(component, event, helper) {\n  }\n})\n` },
          helper: { defType: "HELPER", format: "JS", source: `({\n  helperMethod : function(component) {\n  }\n})\n` },
          css: { defType: "STYLE", format: "CSS", source: `.THIS {\n}\n` },
          html: { defType: "COMPONENT", format: "XML", source: `<aura:component implements="flexipage:availableForAllPageTypes" access="global">\n</aura:component>\n` }
        };
        const spec = auraMap[fileKind] || auraMap.js;
        const created = await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/tooling/sobjects/AuraDefinition`, {
          method: "POST",
          body: JSON.stringify({
            AuraDefinitionBundleId: bundleId,
            DefType: spec.defType,
            Format: spec.format,
            Source: spec.source
          })
        });
        sendResponse({
          ok: true,
          resource: { Id: created.data.id, DefType: spec.defType, Format: spec.format, Source: spec.source }
        });
      } catch (err) {
        sendResponse({ ok: false, error: err.message });
      }
    })();
    return true;
  }

  /* ───────── BULK RETRIEVE ORG CODE FOR LOCAL ZIP BACKUP ───────── */
  if (request.type === "DEV_RETRIEVE_BULK_BACKUP") {
    const { origin, sid, includeTypes = ["ApexClass", "ApexTrigger", "LWC", "Aura", "ApexPage"] } = request;
    (async () => {
      try {
        const files = [];

        if (includeTypes.includes("ApexClass")) {
          const q = encodeURIComponent("SELECT Name, ApiVersion, Body FROM ApexClass WHERE NamespacePrefix = null ORDER BY Name LIMIT 500");
          const res = await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/query?q=${q}`).catch(() => ({ data: { records: [] } }));
          (res.data?.records || []).forEach((r) => {
            if (!r.Body) return;
            files.push({ path: `force-app/main/default/classes/${r.Name}.cls`, content: r.Body, type: "ApexClass", member: r.Name });
            files.push({
              path: `force-app/main/default/classes/${r.Name}.cls-meta.xml`,
              content: `<?xml version="1.0" encoding="UTF-8"?>\n<ApexClass xmlns="http://soap.sforce.com/2006/04/metadata">\n    <apiVersion>${r.ApiVersion || "59.0"}</apiVersion>\n    <status>Active</status>\n</ApexClass>\n`
            });
          });
        }

        if (includeTypes.includes("ApexTrigger")) {
          const q = encodeURIComponent("SELECT Name, ApiVersion, Body FROM ApexTrigger WHERE NamespacePrefix = null ORDER BY Name LIMIT 300");
          const res = await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/query?q=${q}`).catch(() => ({ data: { records: [] } }));
          (res.data?.records || []).forEach((r) => {
            if (!r.Body) return;
            files.push({ path: `force-app/main/default/triggers/${r.Name}.trigger`, content: r.Body, type: "ApexTrigger", member: r.Name });
            files.push({
              path: `force-app/main/default/triggers/${r.Name}.trigger-meta.xml`,
              content: `<?xml version="1.0" encoding="UTF-8"?>\n<ApexTrigger xmlns="http://soap.sforce.com/2006/04/metadata">\n    <apiVersion>${r.ApiVersion || "59.0"}</apiVersion>\n    <status>Active</status>\n</ApexTrigger>\n`
            });
          });
        }

        if (includeTypes.includes("LWC")) {
          const q = encodeURIComponent("SELECT FilePath, Source, LightningComponentBundle.DeveloperName FROM LightningComponentResource WHERE LightningComponentBundle.NamespacePrefix = null ORDER BY FilePath LIMIT 1000");
          const res = await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/tooling/query?q=${q}`).catch(() => ({ data: { records: [] } }));
          (res.data?.records || []).forEach((r) => {
            if (!r.FilePath || r.Source === undefined) return;
            const clean = r.FilePath.replace(/^lwc\//, "");
            files.push({
              path: `force-app/main/default/lwc/${clean}`,
              content: r.Source || "",
              type: "LightningComponentBundle",
              member: r.LightningComponentBundle?.DeveloperName || clean.split("/")[0]
            });
          });
        }

        if (includeTypes.includes("Aura")) {
          const q = encodeURIComponent("SELECT DefType, Format, Source, AuraDefinitionBundle.DeveloperName FROM AuraDefinition WHERE AuraDefinitionBundle.NamespacePrefix = null LIMIT 1000");
          const res = await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/tooling/query?q=${q}`).catch(() => ({ data: { records: [] } }));
          const extMap = {
            COMPONENT: ".cmp",
            CONTROLLER: "Controller.js",
            HELPER: "Helper.js",
            STYLE: ".css",
            RENDERER: "Renderer.js",
            DESIGN: ".design",
            SVG: ".svg",
            DOCUMENTATION: ".auradoc"
          };
          (res.data?.records || []).forEach((r) => {
            const name = r.AuraDefinitionBundle?.DeveloperName;
            if (!name || r.Source === undefined) return;
            const suffix = extMap[r.DefType] || `.${(r.DefType || "txt").toLowerCase()}`;
            files.push({
              path: `force-app/main/default/aura/${name}/${name}${suffix}`,
              content: r.Source || "",
              type: "AuraDefinitionBundle",
              member: name
            });
          });
        }

        if (includeTypes.includes("ApexPage")) {
          const q = encodeURIComponent("SELECT Name, ApiVersion, Markup FROM ApexPage WHERE NamespacePrefix = null ORDER BY Name LIMIT 200");
          const res = await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/query?q=${q}`).catch(() => ({ data: { records: [] } }));
          (res.data?.records || []).forEach((r) => {
            if (!r.Markup) return;
            files.push({ path: `force-app/main/default/pages/${r.Name}.page`, content: r.Markup, type: "ApexPage", member: r.Name });
          });
        }

        sendResponse({ ok: true, files });
      } catch (err) {
        sendResponse({ ok: false, error: err.message });
      }
    })();
    return true;
  }

  /* ───────── APPLY EXTENSION UPDATE IMMEDIATELY ───────── */
  if (request.type === "DEV_APPLY_UPDATE") {
    chrome.storage.local.remove(["sfToolkitPendingUpdate"], () => {
      try {
        chrome.runtime.reload();
      } catch {}
    });
    return false;
  }

  /* ───────── CREATE NEW APEX CLASS / TRIGGER / LWC / AURA BUNDLE ───────── */
  if (request.type === "DEV_CREATE_NEW_COMPONENT") {
    const { origin, sid, kind: rawKind, name, sObjectName, isTest } = request;
    (async () => {
      try {
        const kLow = String(rawKind || "").trim().toLowerCase();
        const kind =
          kLow === "apexclass" || kLow === "class" ? "ApexClass" :
          kLow === "apextrigger" || kLow === "trigger" ? "ApexTrigger" :
          kLow === "lwc" || kLow === "lightningwebcomponent" ? "LWC" :
          kLow === "aura" || kLow === "aurabundle" ? "Aura" : "";
        if (!kind) {
          throw new Error("Unsupported component type. Select ApexClass, ApexTrigger, LWC, or Aura.");
        }
        if (!name || !/^[A-Za-z][A-Za-z0-9_]*$/.test(name)) {
          throw new Error("Invalid API Name. Use letters, numbers, and underscores starting with a letter.");
        }

        if (kind === "ApexClass") {
          const body = isTest
            ? `@isTest\nprivate class ${name} {\n  @isTest\n  static void testBehavior() {\n    // TODO: add assertions\n  }\n}\n`
            : `public with sharing class ${name} {\n  public ${name}() {\n  }\n}\n`;
          const res = await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/tooling/sobjects/ApexClass`, {
            method: "POST",
            body: JSON.stringify({ Name: name, Body: body })
          });
          sendResponse({ ok: true, id: res.data.id, name, body });
          return;
        }

        if (kind === "ApexTrigger") {
          const obj = (sObjectName || "Account").trim() || "Account";
          const body = `trigger ${name} on ${obj} (before insert, before update) {\n  if (Trigger.isBefore) {\n  }\n}\n`;
          const res = await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/tooling/sobjects/ApexTrigger`, {
            method: "POST",
            body: JSON.stringify({ Name: name, TableEnumOrId: obj, Body: body })
          });
          sendResponse({ ok: true, id: res.data.id, name, body });
          return;
        }

        if (kind === "LWC") {
          const lwcName = name.charAt(0).toLowerCase() + name.slice(1);
          const className = name.charAt(0).toUpperCase() + name.slice(1);

          // Check if bundle already exists (e.g. an empty orphan bundle from an earlier failed attempt)
          const existingQ = encodeURIComponent(`SELECT Id FROM LightningComponentBundle WHERE DeveloperName = '${lwcName.replace(/'/g, "\\'")}' LIMIT 1`);
          const existingRes = await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/tooling/query?q=${existingQ}`).catch(() => ({ data: { records: [] } }));
          let bundleId = existingRes.data?.records?.[0]?.Id || "";
          let createdNewBundle = false;
          let existingResources = [];

          if (bundleId) {
            const resQ = encodeURIComponent(`SELECT Id, FilePath, Format FROM LightningComponentResource WHERE LightningComponentBundleId = '${bundleId}'`);
            const resList = await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/tooling/query?q=${resQ}`).catch(() => ({ data: { records: [] } }));
            existingResources = resList.data?.records || [];
            if (existingResources.some((r) => String(r.Format || "").toLowerCase() === "js")) {
              throw new Error(`LWC "${lwcName}" already exists in org. Refresh the list and open it from the sidebar.`);
            }
          } else {
            const bundleRes = await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/tooling/sobjects/LightningComponentBundle`, {
              method: "POST",
              body: JSON.stringify({
                FullName: lwcName,
                Metadata: { apiVersion: 59, isExposed: true }
              })
            });
            bundleId = bundleRes.data.id;
            createdNewBundle = true;
          }

          const jsSrc = `import { LightningElement } from 'lwc';\n\nexport default class ${className} extends LightningElement {\n}\n`;
          const htmlSrc = `<template>\n  <lightning-card title="${lwcName}">\n    <div class="slds-p-around_medium">${lwcName}</div>\n  </lightning-card>\n</template>\n`;
          const metaSrc = `<?xml version="1.0" encoding="UTF-8"?>\n<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">\n    <apiVersion>59.0</apiVersion>\n    <isExposed>true</isExposed>\n    <targets>\n        <target>lightning__RecordPage</target>\n        <target>lightning__AppPage</target>\n        <target>lightning__HomePage</target>\n    </targets>\n</LightningComponentBundle>\n`;

          try {
            // IMPORTANT: Salesforce requires the .js base file to be created FIRST before .html / .xml!
            const jsRes = await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/tooling/sobjects/LightningComponentResource`, {
              method: "POST",
              body: JSON.stringify({ LightningComponentBundleId: bundleId, FilePath: `lwc/${lwcName}/${lwcName}.js`, Format: "js", Source: jsSrc })
            });

            let htmlRes = existingResources.find((r) => String(r.Format || "").toLowerCase() === "html");
            if (!htmlRes) {
              const createdHtml = await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/tooling/sobjects/LightningComponentResource`, {
                method: "POST",
                body: JSON.stringify({ LightningComponentBundleId: bundleId, FilePath: `lwc/${lwcName}/${lwcName}.html`, Format: "html", Source: htmlSrc })
              });
              htmlRes = { Id: createdHtml.data.id };
            }

            if (!existingResources.some((r) => String(r.Format || "").toLowerCase() === "xml")) {
              try {
                await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/tooling/sobjects/LightningComponentResource`, {
                  method: "POST",
                  body: JSON.stringify({ LightningComponentBundleId: bundleId, FilePath: `lwc/${lwcName}/${lwcName}.js-meta.xml`, Format: "xml", Source: metaSrc })
                });
              } catch {
                // Ignore if already auto-created by LightningComponentBundle Metadata
              }
            }

            sendResponse({
              ok: true,
              id: bundleId,
              name: lwcName,
              mainFile: {
                fileName: `${lwcName}.js`,
                resourceId: jsRes.data.id,
                body: jsSrc,
                htmlId: htmlRes?.Id
              }
            });
          } catch (resErr) {
            if (createdNewBundle && bundleId) {
              try {
                await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/tooling/sobjects/LightningComponentBundle/${bundleId}`, { method: "DELETE" });
              } catch {}
            }
            throw resErr;
          }
          return;
        }

        // Aura Bundle
        const auraRes = await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/tooling/sobjects/AuraDefinitionBundle`, {
          method: "POST",
          body: JSON.stringify({
            FullName: name,
            Metadata: { apiVersion: 59, description: `Created by SF Admin Toolkit` }
          })
        });
        const auraId = auraRes.data.id;
        try {
          const cmpSrc = `<aura:component implements="flexipage:availableForAllPageTypes" access="global">\n</aura:component>\n`;
          const cmpRes = await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/tooling/sobjects/AuraDefinition`, {
            method: "POST",
            body: JSON.stringify({
              AuraDefinitionBundleId: auraId,
              DefType: "COMPONENT",
              Format: "XML",
              Source: cmpSrc
            })
          });
          sendResponse({
            ok: true,
            id: auraId,
            name,
            mainFile: {
              fileName: `${name}.cmp`,
              resourceId: cmpRes.data.id,
              body: cmpSrc
            }
          });
        } catch (auraErr) {
          try {
            await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/tooling/sobjects/AuraDefinitionBundle/${auraId}`, { method: "DELETE" });
          } catch {}
          throw auraErr;
        }
      } catch (err) {
        sendResponse({ ok: false, error: err.message });
      }
    })();
    return true;
  }

  /* ───────── RUN APEX TEST FROM EDITOR ───────── */
  if (request.type === "DEV_RUN_EDITOR_TEST") {
    const { origin, sid, classId, className } = request;
    (async () => {
      try {
        const payload = classId
          ? { tests: [{ classId }] }
          : className
            ? { classes: className }
            : null;
        if (!payload) throw new Error("Missing Apex Test Class ID or Name.");

        const runRes = await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/tooling/runTestsAsynchronous/`, {
          method: "POST",
          body: JSON.stringify(payload)
        });
        const jobId = String(runRes.data || "").replace(/"/g, "");
        if (!jobId) throw new Error("Failed to enqueue Apex test run.");

        for (let i = 0; i < 40; i++) {
          await new Promise((r) => setTimeout(r, 1200));
          const qQ = encodeURIComponent(`SELECT Status, ExtendedStatus FROM ApexTestQueueItem WHERE ParentJobId = '${jobId}' LIMIT 1`);
          const qRes = await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/query?q=${qQ}`).catch(() => ({ data: { records: [] } }));
          const st = qRes.data?.records?.[0]?.Status;
          if (st && ["Completed", "Failed", "Aborted"].includes(st)) break;
        }

        const rQ = encodeURIComponent(
          `SELECT MethodName, Outcome, Message, StackTrace, RunTime FROM ApexTestResult WHERE AsyncApexJobId = '${jobId}' ORDER BY MethodName`
        );
        const res = await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/query?q=${rQ}`);
        sendResponse({ ok: true, jobId, results: res.data?.records || [] });
      } catch (err) {
        sendResponse({ ok: false, error: err.message });
      }
    })();
    return true;
  }

  /* ───────── SCHEMA EXPLORER EXTRAS (VALIDATION RULES, TRIGGERS, RECORD TYPES) ───────── */
  if (request.type === "DEV_FETCH_SCHEMA_EXTRAS") {
    const { origin, sid, sObjectName } = request;
    (async () => {
      try {
        const vrQ = encodeURIComponent(`SELECT Id, ValidationName, Active, ErrorDisplayField, ErrorMessage, Description FROM ValidationRule WHERE EntityDefinition.QualifiedApiName = '${sObjectName}' ORDER BY ValidationName`);
        const trgQ = encodeURIComponent(`SELECT Id, Name, Status, ApiVersion FROM ApexTrigger WHERE TableEnumOrId = '${sObjectName}' ORDER BY Name`);
        const rtQ = encodeURIComponent(`SELECT Id, Name, DeveloperName, IsActive FROM RecordType WHERE SobjectType = '${sObjectName}' ORDER BY Name`);
        const [vrRes, trgRes, rtRes] = await Promise.all([
          sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/tooling/query?q=${vrQ}`).catch(() => ({ data: { records: [] } })),
          sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/query?q=${trgQ}`).catch(() => ({ data: { records: [] } })),
          sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/query?q=${rtQ}`).catch(() => ({ data: { records: [] } }))
        ]);
        sendResponse({
          ok: true,
          validationRules: vrRes.data?.records || [],
          triggers: trgRes.data?.records || [],
          recordTypes: rtRes.data?.records || []
        });
      } catch (err) {
        sendResponse({ ok: false, error: err.message });
      }
    })();
    return true;
  }

  /* ───────── SECURITY & AUDIT: SETUP AUDIT TRAIL ───────── */
  if (request.type === "DEV_FETCH_SETUP_AUDIT") {
    const { origin, sid, days = 30 } = request;
    (async () => {
      try {
        const since = new Date(Date.now() - Number(days) * 86400000).toISOString();
        const q = encodeURIComponent(
          `SELECT Id, Action, Section, Display, CreatedDate, CreatedBy.Name, DelegateUser FROM SetupAuditTrail WHERE CreatedDate >= ${since} ORDER BY CreatedDate DESC LIMIT 400`
        );
        const res = await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/query?q=${q}`);
        sendResponse({ ok: true, records: res.data?.records || [] });
      } catch (err) {
        sendResponse({ ok: false, error: err.message });
      }
    })();
    return true;
  }

  /* ───────── SECURITY & AUDIT: WHO HAS ACCESS? ───────── */
  if (request.type === "DEV_WHO_HAS_ACCESS") {
    const { origin, sid, targetKind, targetName, fieldName } = request;
    (async () => {
      try {
        let q = "";
        if (targetKind === "object") {
          q = `SELECT ParentId, Parent.Name, Parent.Label, Parent.IsOwnedByProfile, Parent.Profile.Name, SobjectType, PermissionsRead, PermissionsCreate, PermissionsEdit, PermissionsDelete, PermissionsViewAllRecords, PermissionsModifyAllRecords FROM ObjectPermissions WHERE SobjectType = '${targetName}' ORDER BY Parent.Label LIMIT 500`;
        } else if (targetKind === "field") {
          const fullField = fieldName.includes(".") ? fieldName : `${targetName}.${fieldName}`;
          q = `SELECT ParentId, Parent.Name, Parent.Label, Parent.IsOwnedByProfile, Parent.Profile.Name, Field, PermissionsRead, PermissionsEdit FROM FieldPermissions WHERE Field = '${fullField}' ORDER BY Parent.Label LIMIT 500`;
        } else {
          // apex class ID or name
          let entityId = targetName;
          if (!/^[a-zA-Z0-9]{15,18}$/.test(targetName)) {
            const clsQ = encodeURIComponent(`SELECT Id FROM ApexClass WHERE Name = '${targetName}' LIMIT 1`);
            const clsRes = await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/query?q=${clsQ}`);
            entityId = clsRes.data?.records?.[0]?.Id;
            if (!entityId) throw new Error(`ApexClass "${targetName}" not found.`);
          }
          q = `SELECT ParentId, Parent.Name, Parent.Label, Parent.IsOwnedByProfile, Parent.Profile.Name, SetupEntityId FROM SetupEntityAccess WHERE SetupEntityId = '${entityId}' ORDER BY Parent.Label LIMIT 500`;
        }
        const res = await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/query?q=${encodeURIComponent(q)}`);
        sendResponse({ ok: true, records: res.data?.records || [] });
      } catch (err) {
        sendResponse({ ok: false, error: err.message });
      }
    })();
    return true;
  }

  /* ───────── SECURITY & AUDIT: PERMSET / PROFILE LIST & COMPARE ───────── */
  if (request.type === "DEV_FETCH_PERM_SOURCES") {
    const { origin, sid } = request;
    (async () => {
      try {
        const q = encodeURIComponent(
          "SELECT Id, Name, Label, IsOwnedByProfile, Profile.Name FROM PermissionSet ORDER BY IsOwnedByProfile DESC, Label ASC LIMIT 1000"
        );
        const res = await sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/query?q=${q}`);
        sendResponse({ ok: true, records: res.data?.records || [] });
      } catch (err) {
        sendResponse({ ok: false, error: err.message });
      }
    })();
    return true;
  }

  if (request.type === "DEV_COMPARE_PERMS") {
    const { origin, sid, psIdA, psIdB } = request;
    (async () => {
      try {
        const qObjA = encodeURIComponent(`SELECT SobjectType, PermissionsRead, PermissionsCreate, PermissionsEdit, PermissionsDelete, PermissionsViewAllRecords, PermissionsModifyAllRecords FROM ObjectPermissions WHERE ParentId = '${psIdA}'`);
        const qObjB = encodeURIComponent(`SELECT SobjectType, PermissionsRead, PermissionsCreate, PermissionsEdit, PermissionsDelete, PermissionsViewAllRecords, PermissionsModifyAllRecords FROM ObjectPermissions WHERE ParentId = '${psIdB}'`);
        const [resA, resB] = await Promise.all([
          sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/query?q=${qObjA}`),
          sfJsonFetch(origin, sid, `/services/data/${SF_API_VERSION}/query?q=${qObjB}`)
        ]);
        sendResponse({
          ok: true,
          objA: resA.data?.records || [],
          objB: resB.data?.records || []
        });
      } catch (err) {
        sendResponse({ ok: false, error: err.message });
      }
    })();
    return true;
  }
});
