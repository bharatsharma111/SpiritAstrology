/**
 * Dedicated Supabase Configuration & Lightweight Client Helper
 * ---------------------------------------------------------------------------
 * Spirit Astrology by Abinash Sharma
 *
 * SECURITY NOTE:
 * - Only store your public Supabase Project URL and public Publishable / Anon Key here.
 * - NEVER place secret keys (`sb_secret_...`), `service_role` keys, or admin
 *   passwords in frontend files. Security is enforced by PostgreSQL Row Level
 *   Security (RLS) in backend/supabase-schema.sql.
 */
(function () {
  var env = (typeof window !== "undefined" && window.__ENV__) || {};

  window.SUPABASE_CONFIG = {
    SUPABASE_URL: env.SUPABASE_URL || "https://twredthcfzqwaxgrbnsn.supabase.co",
    SUPABASE_ANON_KEY: env.SUPABASE_ANON_KEY || "sb_publishable_bLMNtKoRmjbScbXEPSebzw_egRs72pX"
  };

  function getConfig() {
    var cfg = window.SUPABASE_CONFIG || {};
    var backend = (window.ASTRO_CONFIG && window.ASTRO_CONFIG.backend) || {};
    var url = (backend.supabaseUrl || cfg.SUPABASE_URL || "").trim().replace(/\/$/, "");
    var anonKey = (backend.supabaseAnonKey || cfg.SUPABASE_ANON_KEY || "").trim();
    return {
      url: url,
      anonKey: anonKey
    };
  }

  function isConfigured() {
    var c = getConfig();
    return Boolean(c.url && /^https?:\/\//i.test(c.url) && c.anonKey);
  }

  function buildHeaders(options) {
    var opts = options || {};
    var c = getConfig();
    var headers = {
      "apikey": c.anonKey
    };

    if (opts.contentType !== false) {
      headers["Content-Type"] = opts.contentType || "application/json";
    }

    // Use user session JWT when authenticated.
    // For unauthenticated calls: legacy anon JWTs ("eyJ...") can be sent in Authorization,
    // whereas modern opaque publishable keys ("sb_publishable_...") must only be sent in apikey.
    if (opts.accessToken) {
      headers["Authorization"] = "Bearer " + opts.accessToken;
    } else if (c.anonKey.indexOf("eyJ") === 0) {
      headers["Authorization"] = "Bearer " + c.anonKey;
    }

    if (opts.prefer) {
      headers["Prefer"] = opts.prefer;
    }

    return headers;
  }

  async function parseErrorMessage(res, fallbackMessage) {
    try {
      var text = await res.text();
      if (!text) return fallbackMessage + " (HTTP " + res.status + ")";
      var data = JSON.parse(text);
      return (
        data.error_description ||
        data.message ||
        data.msg ||
        data.hint ||
        data.error ||
        fallbackMessage + " (HTTP " + res.status + ")"
      );
    } catch (e) {
      return fallbackMessage + " (HTTP " + res.status + ")";
    }
  }

  async function restRequest(path, options) {
    var opts = options || {};
    var c = getConfig();
    if (!isConfigured()) {
      throw new Error("Supabase URL or public key is not configured in js/supabase-config.js.");
    }

    var res = await fetch(c.url + "/rest/v1/" + path.replace(/^\//, ""), {
      method: opts.method || "GET",
      headers: buildHeaders({
        accessToken: opts.accessToken,
        prefer: opts.prefer,
        contentType: opts.body === undefined ? false : "application/json"
      }),
      body: opts.body === undefined ? undefined : JSON.stringify(opts.body)
    });

    if (!res.ok) {
      var msg = await parseErrorMessage(res, "Supabase request failed");
      var err = new Error(msg);
      err.status = res.status;
      throw err;
    }

    if (res.status === 204) return null;
    var text = await res.text();
    return text ? JSON.parse(text) : null;
  }

  async function signInWithPassword(email, password) {
    var c = getConfig();
    if (!isConfigured()) {
      throw new Error("Supabase is not configured in js/supabase-config.js.");
    }

    var res = await fetch(c.url + "/auth/v1/token?grant_type=password", {
      method: "POST",
      headers: buildHeaders({}),
      body: JSON.stringify({ email: email, password: password })
    });

    if (!res.ok) {
      throw new Error(await parseErrorMessage(res, "Authentication failed"));
    }

    var data = await res.json();
    if (!data || !data.access_token) {
      throw new Error("Authentication succeeded but no session token was returned.");
    }
    return data;
  }

  async function refreshSession(refreshToken) {
    var c = getConfig();
    if (!isConfigured() || !refreshToken) return null;

    var res = await fetch(c.url + "/auth/v1/token?grant_type=refresh_token", {
      method: "POST",
      headers: buildHeaders({}),
      body: JSON.stringify({ refresh_token: refreshToken })
    });

    if (!res.ok) return null;
    return await res.json();
  }

  async function signOutSession(accessToken) {
    var c = getConfig();
    if (!isConfigured() || !accessToken) return;

    try {
      await fetch(c.url + "/auth/v1/logout", {
        method: "POST",
        headers: buildHeaders({ accessToken: accessToken, contentType: false })
      });
    } catch (e) {
      // Ignore network errors during local logout cleanup
    }
  }

  async function checkAdminAccess(accessToken, userId) {
    if (!accessToken || !userId) return { isAdmin: false, role: null };
    try {
      var rows = await restRequest(
        "admin_users?select=user_id,email,role&user_id=eq." + encodeURIComponent(userId),
        { method: "GET", accessToken: accessToken }
      );
      if (Array.isArray(rows) && rows.length > 0) {
        return { isAdmin: true, role: rows[0].role || "owner" };
      }
      return { isAdmin: false, role: null };
    } catch (e) {
      return { isAdmin: false, role: null, error: e.message };
    }
  }

  window.ASTRO_SUPABASE = {
    getConfig: getConfig,
    isConfigured: isConfigured,
    restRequest: restRequest,
    signInWithPassword: signInWithPassword,
    refreshSession: refreshSession,
    signOutSession: signOutSession,
    checkAdminAccess: checkAdminAccess
  };
})();
