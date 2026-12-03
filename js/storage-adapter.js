/**
 * Consultation Request Storage & Admin Auth Adapter
 * Supports:
 * 1. "supabase"     -> Supabase PostgREST + Supabase Auth via js/supabase-config.js
 * 2. "rest-api"     -> Custom REST API endpoint
 * 3. "unconfigured" -> Browser-only local preview storage (explicitly labeled)
 */
window.ASTRO_STORAGE = (function () {
  var LOCAL_PREVIEW_KEY = "abinash_sharma_preview_consultations_v2";
  var SUPABASE_SESSION_KEY = "abinash_sharma_supabase_session_v2";

  function getBackendConfig() {
    var base = (window.ASTRO_CONFIG && window.ASTRO_CONFIG.backend) || { mode: "unconfigured" };
    var supa = window.ASTRO_SUPABASE ? window.ASTRO_SUPABASE.getConfig() : { url: "", anonKey: "" };
    return {
      mode: base.mode || "unconfigured",
      supabaseUrl: (base.supabaseUrl || supa.url || "").trim(),
      supabaseAnonKey: (base.supabaseAnonKey || supa.anonKey || "").trim(),
      apiBaseUrl: (base.apiBaseUrl || "").trim()
    };
  }

  function isBackendConfigured() {
    var cfg = getBackendConfig();
    if (cfg.mode === "supabase") {
      return Boolean(cfg.supabaseUrl && cfg.supabaseAnonKey);
    }
    if (cfg.mode === "rest-api") {
      return Boolean(cfg.apiBaseUrl);
    }
    return false;
  }

  function generateReferenceId() {
    var stamp = new Date().toISOString().slice(2, 10).replace(/-/g, "");
    var rand = Math.random().toString(36).substring(2, 6).toUpperCase();
    return "AS-" + stamp + "-" + rand;
  }

  function generateLocalUuid() {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
      return crypto.randomUUID();
    }
    return "local-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8);
  }

  function readLocalPreviewRequests() {
    try {
      var raw = localStorage.getItem(LOCAL_PREVIEW_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function writeLocalPreviewRequests(list) {
    try {
      localStorage.setItem(LOCAL_PREVIEW_KEY, JSON.stringify(list));
    } catch (e) {
      // Ignore storage quota errors in private browsing
    }
  }

  function getSavedSession() {
    try {
      var raw = sessionStorage.getItem(SUPABASE_SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function setSavedSession(session) {
    try {
      if (session) {
        sessionStorage.setItem(SUPABASE_SESSION_KEY, JSON.stringify(session));
      } else {
        sessionStorage.removeItem(SUPABASE_SESSION_KEY);
      }
    } catch (e) {}
  }

  async function getValidAccessToken() {
    var session = getSavedSession();
    if (!session || !session.accessToken) return null;

    var nowSec = Math.floor(Date.now() / 1000);
    if (session.expiresAt && session.expiresAt - nowSec < 60 && session.refreshToken && window.ASTRO_SUPABASE) {
      var refreshed = await window.ASTRO_SUPABASE.refreshSession(session.refreshToken);
      if (refreshed && refreshed.access_token) {
        var updated = {
          accessToken: refreshed.access_token,
          refreshToken: refreshed.refresh_token || session.refreshToken,
          expiresAt: refreshed.expires_at || (nowSec + (refreshed.expires_in || 3600)),
          userId: (refreshed.user && refreshed.user.id) || session.userId,
          email: (refreshed.user && refreshed.user.email) || session.email,
          isAdmin: session.isAdmin
        };
        setSavedSession(updated);
        return updated.accessToken;
      }
    }
    return session.accessToken;
  }

  async function submitRequest(payload) {
    var cfg = getBackendConfig();
    var referenceId = generateReferenceId();
    var nowIso = new Date().toISOString();

    var record = {
      reference_id: referenceId,
      full_name: payload.name,
      email: payload.email || null,
      phone: payload.mobile,
      service_type: payload.serviceId,
      preferred_language: payload.preferredLanguage || "en",
      birth_date: payload.dob || null,
      birth_time: payload.birthTime || null,
      birth_place: payload.birthPlace || null,
      notes: payload.query || "",
      admin_notes: "",
      status: "Pending"
    };

    if (cfg.mode === "supabase" && window.ASTRO_SUPABASE && window.ASTRO_SUPABASE.isConfigured()) {
      await window.ASTRO_SUPABASE.restRequest("consultations", {
        method: "POST",
        prefer: "return=minimal",
        body: record
      });

      return {
        persistedToServer: true,
        mode: "supabase",
        referenceId: referenceId,
        record: Object.assign({ created_at: nowIso }, record)
      };
    }

    if (cfg.mode === "rest-api" && cfg.apiBaseUrl) {
      var apiUrl = cfg.apiBaseUrl.replace(/\/$/, "") + "/requests";
      var apiRes = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record)
      });
      if (!apiRes.ok) {
        throw new Error("API insert failed: " + apiRes.status);
      }
      var body = {};
      try { body = await apiRes.json(); } catch (e) {}
      return {
        persistedToServer: true,
        mode: "rest-api",
        referenceId: body.reference_id || referenceId,
        record: Object.assign({ created_at: nowIso }, record)
      };
    }

    var localRecord = Object.assign({
      id: generateLocalUuid(),
      created_at: nowIso,
      updated_at: nowIso
    }, record);
    var existing = readLocalPreviewRequests();
    existing.unshift(localRecord);
    writeLocalPreviewRequests(existing);

    return {
      persistedToServer: false,
      mode: "unconfigured",
      referenceId: referenceId,
      record: localRecord
    };
  }

  async function adminSignIn(email, password) {
    var cfg = getBackendConfig();
    if (cfg.mode === "supabase" && window.ASTRO_SUPABASE && window.ASTRO_SUPABASE.isConfigured()) {
      var data = await window.ASTRO_SUPABASE.signInWithPassword(email, password);
      var userId = data.user && data.user.id;
      var accessCheck = await window.ASTRO_SUPABASE.checkAdminAccess(data.access_token, userId);

      var nowSec = Math.floor(Date.now() / 1000);
      setSavedSession({
        accessToken: data.access_token,
        refreshToken: data.refresh_token || "",
        expiresAt: data.expires_at || (nowSec + (data.expires_in || 3600)),
        userId: userId || "",
        email: (data.user && data.user.email) || email,
        isAdmin: accessCheck.isAdmin
      });

      return { isAdmin: accessCheck.isAdmin };
    }

    if (cfg.mode === "rest-api" && cfg.apiBaseUrl) {
      var apiAuthUrl = cfg.apiBaseUrl.replace(/\/$/, "") + "/admin/login";
      var apiRes = await fetch(apiAuthUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email: email, password: password })
      });
      if (!apiRes.ok) {
        throw new Error("Authentication failed");
      }
      var apiData = await apiRes.json();
      setSavedSession({ accessToken: apiData.token || "cookie", email: email, isAdmin: true });
      return { isAdmin: true };
    }

    throw new Error("Backend authentication is not configured.");
  }

  function adminSignOut() {
    var session = getSavedSession();
    if (session && session.accessToken && window.ASTRO_SUPABASE && getBackendConfig().mode === "supabase") {
      window.ASTRO_SUPABASE.signOutSession(session.accessToken);
    }
    setSavedSession(null);
  }

  async function verifyAdminStatus() {
    var cfg = getBackendConfig();
    var session = getSavedSession();
    if (cfg.mode !== "supabase" || !session || !session.userId || !window.ASTRO_SUPABASE) {
      return { isAdmin: true };
    }
    var token = await getValidAccessToken();
    var check = await window.ASTRO_SUPABASE.checkAdminAccess(token, session.userId);
    if (check.isAdmin !== session.isAdmin) {
      setSavedSession(Object.assign({}, session, { isAdmin: check.isAdmin }));
    }
    return check;
  }

  async function fetchAdminRequests(previewUnlocked) {
    var cfg = getBackendConfig();
    var session = getSavedSession();

    if (cfg.mode === "supabase" && window.ASTRO_SUPABASE && window.ASTRO_SUPABASE.isConfigured()) {
      var token = await getValidAccessToken();
      if (!token) throw new Error("Not authenticated");

      try {
        var rows = await window.ASTRO_SUPABASE.restRequest(
          "consultations?select=*&order=created_at.desc",
          { method: "GET", accessToken: token }
        );
        return Array.isArray(rows) ? rows : [];
      } catch (err) {
        if (err && err.status === 401) {
          setSavedSession(null);
        }
        throw err;
      }
    }

    if (cfg.mode === "rest-api" && cfg.apiBaseUrl) {
      if (!session) throw new Error("Not authenticated");
      var apiUrl = cfg.apiBaseUrl.replace(/\/$/, "") + "/requests";
      var apiRes = await fetch(apiUrl, {
        credentials: "include",
        headers: session.accessToken && session.accessToken !== "cookie"
          ? { "Authorization": "Bearer " + session.accessToken }
          : {}
      });
      if (!apiRes.ok) throw new Error("Failed to fetch requests");
      return await apiRes.json();
    }

    if (previewUnlocked) {
      return readLocalPreviewRequests();
    }
    return [];
  }

  async function updateRequest(recordId, updates, previewUnlocked) {
    var cfg = getBackendConfig();
    var session = getSavedSession();

    if (cfg.mode === "supabase" && window.ASTRO_SUPABASE && window.ASTRO_SUPABASE.isConfigured()) {
      var token = await getValidAccessToken();
      if (!token) throw new Error("Not authenticated");

      var updated = await window.ASTRO_SUPABASE.restRequest(
        "consultations?id=eq." + encodeURIComponent(recordId),
        {
          method: "PATCH",
          accessToken: token,
          prefer: "return=representation",
          body: updates
        }
      );

      if (!Array.isArray(updated) || updated.length === 0) {
        throw new Error("Update blocked or record not found. Verify admin permissions in public.admin_users.");
      }
      return updated[0];
    }

    if (cfg.mode === "rest-api" && cfg.apiBaseUrl) {
      if (!session) throw new Error("Not authenticated");
      var apiUrl = cfg.apiBaseUrl.replace(/\/$/, "") + "/requests/" + encodeURIComponent(recordId);
      var apiRes = await fetch(apiUrl, {
        method: "PATCH",
        credentials: "include",
        headers: Object.assign(
          { "Content-Type": "application/json" },
          session.accessToken && session.accessToken !== "cookie"
            ? { "Authorization": "Bearer " + session.accessToken }
            : {}
        ),
        body: JSON.stringify(updates)
      });
      if (!apiRes.ok) throw new Error("Failed to update consultation");
      return true;
    }

    if (previewUnlocked) {
      var found = null;
      var list = readLocalPreviewRequests().map(function (item) {
        if (item.id === recordId || item.reference_id === recordId) {
          found = Object.assign({}, item, updates, { updated_at: new Date().toISOString() });
          return found;
        }
        return item;
      });
      writeLocalPreviewRequests(list);
      return found;
    }
    return false;
  }

  async function deleteRequest(recordId, previewUnlocked) {
    var cfg = getBackendConfig();
    var session = getSavedSession();

    if (cfg.mode === "supabase" && window.ASTRO_SUPABASE && window.ASTRO_SUPABASE.isConfigured()) {
      var token = await getValidAccessToken();
      if (!token) throw new Error("Not authenticated");

      var deleted = await window.ASTRO_SUPABASE.restRequest(
        "consultations?id=eq." + encodeURIComponent(recordId),
        {
          method: "DELETE",
          accessToken: token,
          prefer: "return=representation"
        }
      );

      if (!Array.isArray(deleted) || deleted.length === 0) {
        throw new Error("Delete blocked or record not found. Verify admin permissions in public.admin_users.");
      }
      return true;
    }

    if (cfg.mode === "rest-api" && cfg.apiBaseUrl) {
      if (!session) throw new Error("Not authenticated");
      var apiUrl = cfg.apiBaseUrl.replace(/\/$/, "") + "/requests/" + encodeURIComponent(recordId);
      var apiRes = await fetch(apiUrl, {
        method: "DELETE",
        credentials: "include",
        headers: session.accessToken && session.accessToken !== "cookie"
          ? { "Authorization": "Bearer " + session.accessToken }
          : {}
      });
      if (!apiRes.ok) throw new Error("Failed to delete consultation");
      return true;
    }

    if (previewUnlocked) {
      var list = readLocalPreviewRequests().filter(function (item) {
        return item.id !== recordId && item.reference_id !== recordId;
      });
      writeLocalPreviewRequests(list);
      return true;
    }
    return false;
  }

  return {
    isBackendConfigured: isBackendConfigured,
    getBackendConfig: getBackendConfig,
    submitRequest: submitRequest,
    getSavedSession: getSavedSession,
    adminSignIn: adminSignIn,
    adminSignOut: adminSignOut,
    verifyAdminStatus: verifyAdminStatus,
    fetchAdminRequests: fetchAdminRequests,
    updateRequest: updateRequest,
    deleteRequest: deleteRequest
  };
})();
