/* PyForge account + progress sync.
 *
 * Professional, honest architecture:
 * - Supabase Auth REST API for email/password accounts.
 * - PostgREST for one RLS-protected public.progress row per user.
 * - No SDK, no service-role key, and passwords are never stored locally.
 *
 * ACTIVATION (parent/Siddhesh): create the free Supabase project, run
 * supabase-schema.sql, disable email confirmation for instant signup, then
 * fill ONLY these two public values. The anon/publishable key is safe in a
 * browser when RLS policies are enabled; never put a secret/service key here.
 */
(function (global) {
  "use strict";

  var SUPABASE_URL = "https://rwrrvygpacowwpgyjbau.supabase.co";
  var SUPABASE_ANON_KEY = "sb_publishable_AEM6aXedDEj3U18PtVwDqA_JTAphXej";  // public publishable key only
  var SESSION_KEY = "pyforge_auth_v1";

  function isConfigured() {
    return /^https:\/\/[^/]+\.supabase\.co\/?$/.test(SUPABASE_URL) &&
      typeof SUPABASE_ANON_KEY === "string" && SUPABASE_ANON_KEY.length > 20;
  }
  function apiBase() { return SUPABASE_URL.replace(/\/+$/, ""); }

  /* ---------------- pure progress merge (unit-tested) ---------------- */
  function cleanStringArray(value) {
    var seen = {}, out = [];
    if (!Array.isArray(value)) return out;
    value.forEach(function (item) {
      if (typeof item !== "string" || seen[item]) return;
      seen[item] = true;
      out.push(item);
    });
    return out;
  }
  function cleanNumber(value) {
    var n = Number(value);
    return Number.isFinite(n) && n > 0 ? n : 0;
  }
  function cleanMistakes(value) {
    var byId = {}, out = [];
    if (!Array.isArray(value)) return out;
    value.forEach(function (m) {
      if (!m || typeof m !== "object" || typeof m.id !== "string" || !m.id) return;
      if (typeof m.q !== "string" || !Array.isArray(m.options)) return;
      var clean = {
        id: m.id.slice(0, 120),
        q: m.q.slice(0, 500),
        options: m.options.filter(function (o) { return typeof o === "string"; })
          .slice(0, 6).map(function (o) { return o.slice(0, 300); }),
        answer: Math.max(0, Math.floor(cleanNumber(m.answer))),
        why: typeof m.why === "string" ? m.why.slice(0, 600) : "",
        lessonId: typeof m.lessonId === "string" ? m.lessonId.slice(0, 80) : "",
        at: cleanNumber(m.at)
      };
      if (clean.options.length < 2 || clean.answer >= clean.options.length) return;
      if (!byId[clean.id] || clean.at >= byId[clean.id].at) byId[clean.id] = clean;
    });
    Object.keys(byId).forEach(function (id) { out.push(byId[id]); });
    return out.sort(function (a, b) { return b.at - a.at; }).slice(0, 100);
  }
  function cleanPrograms(value) {
    var byId = {}, out = [];
    if (!Array.isArray(value)) return out;
    value.forEach(function (pr) {
      if (!pr || typeof pr !== "object" || typeof pr.id !== "string" || !pr.id) return;
      var clean = {
        id: pr.id.slice(0, 80),
        name: (typeof pr.name === "string" && pr.name.trim() ? pr.name.trim() : "Mera program").slice(0, 60),
        code: typeof pr.code === "string" ? pr.code.slice(0, 20000) : "",
        updatedAt: cleanNumber(pr.updatedAt),
        deleted: pr.deleted === true
      };
      if (!byId[clean.id] || clean.updatedAt >= byId[clean.id].updatedAt) byId[clean.id] = clean;
    });
    Object.keys(byId).forEach(function (id) { out.push(byId[id]); });
    /* Tombstones bhi rakho taaki delete dusre device pe bhi lage; kul cap 60. */
    return out.sort(function (a, b) { return b.updatedAt - a.updatedAt; }).slice(0, 60);
  }
  function cleanEditorPrefs(value) {
    var v = value && typeof value === "object" ? value : {};
    var fs = Math.round(cleanNumber(v.fontSize)) || 16;
    return { fontSize: Math.min(20, Math.max(14, fs)) };
  }
  function normalizeProgress(input) {
    var s = input && typeof input === "object" ? input : {};
    return {
      done: cleanStringArray(s.done),
      exerciseDone: cleanStringArray(s.exerciseDone),
      xp: cleanNumber(s.xp),
      quizBest: cleanNumber(s.quizBest),
      streakDates: cleanStringArray(s.streakDates).sort(),
      playground: typeof s.playground === "string" ? s.playground : null,
      playgroundUpdatedAt: cleanNumber(s.playgroundUpdatedAt),
      certName: typeof s.certName === "string" ? s.certName : "",
      celebrated: s.celebrated === true,
      badges: cleanStringArray(s.badges),
      dailyDone: cleanStringArray(s.dailyDone).sort(),
      flashKnown: cleanStringArray(s.flashKnown),
      mistakes: cleanMistakes(s.mistakes),
      programs: cleanPrograms(s.programs),
      editorPrefs: cleanEditorPrefs(s.editorPrefs),
      editorPrefsUpdatedAt: cleanNumber(s.editorPrefsUpdatedAt),
      installDismissed: s.installDismissed === true,
      updatedAt: cleanNumber(s.updatedAt)
    };
  }
  function unionArrays(a, b) {
    return cleanStringArray([].concat(a || [], b || []));
  }
  function mergeProgress(localInput, cloudInput) {
    var local = normalizeProgress(localInput);
    var cloud = normalizeProgress(cloudInput);
    var playground = null;
    var playgroundUpdatedAt = Math.max(local.playgroundUpdatedAt, cloud.playgroundUpdatedAt);

    if (local.playgroundUpdatedAt > cloud.playgroundUpdatedAt) playground = local.playground;
    else if (cloud.playgroundUpdatedAt > local.playgroundUpdatedAt) playground = cloud.playground;
    else if (local.playground && cloud.playground) {
      playground = local.playground.length >= cloud.playground.length ?
        local.playground : cloud.playground;
    } else {
      playground = local.playground || cloud.playground || null;
    }

    var certName = "";
    if (local.certName && cloud.certName) {
      certName = local.updatedAt >= cloud.updatedAt ? local.certName : cloud.certName;
    } else {
      certName = local.certName || cloud.certName || "";
    }

    var editorPrefs = local.editorPrefsUpdatedAt >= cloud.editorPrefsUpdatedAt ?
      local.editorPrefs : cloud.editorPrefs;
    return {
      done: unionArrays(local.done, cloud.done),
      exerciseDone: unionArrays(local.exerciseDone, cloud.exerciseDone),
      xp: Math.max(local.xp, cloud.xp),
      quizBest: Math.max(local.quizBest, cloud.quizBest),
      streakDates: unionArrays(local.streakDates, cloud.streakDates).sort(),
      playground: playground,
      playgroundUpdatedAt: playgroundUpdatedAt,
      certName: certName,
      celebrated: local.celebrated || cloud.celebrated,
      badges: unionArrays(local.badges, cloud.badges),
      dailyDone: unionArrays(local.dailyDone, cloud.dailyDone).sort(),
      flashKnown: unionArrays(local.flashKnown, cloud.flashKnown),
      mistakes: cleanMistakes([].concat(local.mistakes, cloud.mistakes)),
      programs: cleanPrograms([].concat(local.programs, cloud.programs)),
      editorPrefs: editorPrefs,
      editorPrefsUpdatedAt: Math.max(local.editorPrefsUpdatedAt, cloud.editorPrefsUpdatedAt),
      installDismissed: local.installDismissed || cloud.installDismissed,
      updatedAt: Math.max(local.updatedAt, cloud.updatedAt)
    };
  }

  function friendlyAuthError(error) {
    var raw = String((error && (error.message || error.msg || error.error_description)) || error || "");
    var lower = raw.toLowerCase();
    if (/invalid login credentials|invalid credentials|wrong password/.test(lower)) {
      return "Email ya password galat hai. Dheere se check karke phir try karo.";
    }
    if (/already registered|already exists|user already/.test(lower)) {
      return "Is email se account pehle se hai. Login wala tab kholo aur andar aao.";
    }
    if (/password.*(short|weak|least|characters)|weak password/.test(lower)) {
      return "Password thoda mazboot rakho — kam se kam 6 characters, number mila lo toh aur achha.";
    }
    if (/email.*(invalid|not valid)|invalid email/.test(lower)) {
      return "Email sahi format mein likho, jaise naam@example.com.";
    }
    if (/rate limit|too many|security purposes|after \d+ seconds/.test(lower)) {
      return "Bahut jaldi-jaldi try ho gaya. Ek minute ruko, phir try karo.";
    }
    if (/failed to fetch|network|offline|load failed|timed out|timeout/.test(lower)) {
      return "Internet se connection nahi ban raha. Net check karke phir try karo — progress device mein safe hai.";
    }
    if (/email not confirmed|confirm your email/.test(lower)) {
      return "Pehle email mein aaya confirmation link kholo, phir login karo.";
    }
    return raw || "Kuch gadbad ho gayi. Thodi der baad phir try karo.";
  }

  var api = {
    SUPABASE_URL: SUPABASE_URL,
    SUPABASE_ANON_KEY: SUPABASE_ANON_KEY,
    isConfigured: isConfigured,
    normalizeProgress: normalizeProgress,
    mergeProgress: mergeProgress,
    friendlyAuthError: friendlyAuthError
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  if (!global || !global.document) return;

  /* ---------------- browser auth client ---------------- */
  var hooks = {};
  var session = null;
  var mode = "login"; // login | signup | forgot | reset | profile
  var syncTimer = null;
  var refreshTimer = null;
  var syncInFlight = null;
  var syncPending = false;
  var lastFocus = null;
  var initialized = false;

  function $(id) { return document.getElementById(id); }
  function toast(msg) { if (hooks.toast) hooks.toast(msg); }
  function currentUser() { return session && session.user ? session.user : null; }
  function displayName(user) {
    if (!user) return "";
    var meta = user.user_metadata || {};
    return meta.display_name || meta.name || (user.email || "").split("@")[0] || "Coder";
  }
  function shortName(user) {
    var name = displayName(user);
    return name.length > 14 ? name.slice(0, 13) + "…" : name;
  }

  function setStatus(kind, text) {
    var els = [$("syncStatus"), $("profileSyncStatus")];
    els.forEach(function (el) {
      if (!el) return;
      el.textContent = text;
      el.setAttribute("data-sync-state", kind);
    });
    if (hooks.onStatus) hooks.onStatus(kind, text);
  }
  function guestStatus() {
    if (!isConfigured()) {
      setStatus("setup", "💾 Progress isi device mein save hai · Cloud login setup pending hai");
    } else {
      setStatus("guest", "💾 Guest mode · Progress isi device mein save hai");
    }
  }

  function saveSession(next) {
    session = next;
    try {
      if (session) localStorage.setItem(SESSION_KEY, JSON.stringify(session));
      else localStorage.removeItem(SESSION_KEY);
    } catch (e) {}
    scheduleRefresh();
    updateAccountUi();
  }
  function loadSession() {
    try {
      var raw = localStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (!parsed || !parsed.access_token || !parsed.refresh_token || !parsed.user) return null;
      return parsed;
    } catch (e) { return null; }
  }
  function normalizeSession(data) {
    if (!data || !data.access_token || !data.refresh_token || !data.user) return null;
    var expiresAt = Number(data.expires_at) ||
      Math.floor(Date.now() / 1000) + (Number(data.expires_in) || 3600);
    return {
      access_token: data.access_token,
      refresh_token: data.refresh_token,
      expires_at: expiresAt,
      token_type: data.token_type || "bearer",
      user: {
        id: data.user.id,
        email: data.user.email || "",
        user_metadata: data.user.user_metadata || {}
      }
    };
  }

  function request(path, options) {
    options = options || {};
    if (!isConfigured()) return Promise.reject(new Error("Cloud login setup pending hai"));
    var headers = {
      "apikey": SUPABASE_ANON_KEY,
      "Accept": "application/json"
    };
    if (options.body !== undefined) headers["Content-Type"] = "application/json";
    if (options.auth !== false && session && session.access_token) {
      headers.Authorization = "Bearer " + session.access_token;
    }
    if (options.prefer) headers.Prefer = options.prefer;

    var controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    var timeout = controller ? setTimeout(function () { controller.abort(); }, 15000) : null;
    return fetch(apiBase() + path, {
      method: options.method || "GET",
      headers: headers,
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
      signal: controller ? controller.signal : undefined
    }).then(function (res) {
      if (timeout) clearTimeout(timeout);
      return res.text().then(function (text) {
        var data = null;
        if (text) {
          try { data = JSON.parse(text); } catch (e) { data = { message: text }; }
        }
        if (!res.ok) {
          var err = new Error(
            (data && (data.msg || data.message || data.error_description || data.error)) ||
            ("Request fail ho gayi (" + res.status + ")")
          );
          err.status = res.status;
          err.data = data;
          throw err;
        }
        return data;
      });
    }, function (err) {
      if (timeout) clearTimeout(timeout);
      if (err && err.name === "AbortError") throw new Error("Network timeout ho gaya");
      throw err;
    });
  }

  function refreshSession() {
    if (!session || !session.refresh_token) return Promise.reject(new Error("Session nahi hai"));
    return request("/auth/v1/token?grant_type=refresh_token", {
      method: "POST",
      auth: false,
      body: { refresh_token: session.refresh_token }
    }).then(function (data) {
      var next = normalizeSession(data);
      if (!next) throw new Error("Session refresh nahi hua");
      saveSession(next);
      return next;
    });
  }
  function scheduleRefresh() {
    clearTimeout(refreshTimer);
    if (!session || !session.expires_at) return;
    var delay = Math.max(5000, (session.expires_at * 1000) - Date.now() - 60000);
    refreshTimer = setTimeout(function () {
      refreshSession().catch(function () {
        setStatus("offline", "⚠️ Session refresh nahi hua · Progress device mein safe hai");
      });
    }, Math.min(delay, 2147483647));
  }
  function ensureSession() {
    if (!session) return Promise.reject(new Error("Login nahi hai"));
    if (session.expires_at && session.expires_at * 1000 < Date.now() + 60000) {
      return refreshSession();
    }
    return Promise.resolve(session);
  }
  function authedRequest(path, options) {
    return ensureSession().then(function () {
      return request(path, options);
    }).catch(function (err) {
      if (err && err.status === 401 && session) {
        return refreshSession().then(function () { return request(path, options); });
      }
      throw err;
    });
  }

  function fetchCloudProgress() {
    var user = currentUser();
    if (!user) return Promise.reject(new Error("Login nahi hai"));
    return authedRequest(
      "/rest/v1/progress?select=data,updated_at&user_id=eq." + encodeURIComponent(user.id),
      { method: "GET" }
    ).then(function (rows) {
      if (!Array.isArray(rows) || !rows.length) return null;
      return rows[0].data || {};
    });
  }
  function upsertCloudProgress(progress) {
    var user = currentUser();
    if (!user) return Promise.reject(new Error("Login nahi hai"));
    var data = normalizeProgress(progress);
    return authedRequest("/rest/v1/progress", {
      method: "POST",
      prefer: "resolution=merge-duplicates,return=representation",
      body: {
        user_id: user.id,
        data: data,
        updated_at: new Date().toISOString()
      }
    });
  }

  function syncNow(reason) {
    if (!isConfigured() || !currentUser()) {
      guestStatus();
      return Promise.resolve(false);
    }
    if (!navigator.onLine) {
      syncPending = true;
      setStatus("offline", "📴 Offline — device mein save hai, net aate hi sync hoga");
      return Promise.resolve(false);
    }
    if (syncInFlight) {
      syncPending = true;
      return syncInFlight;
    }
    setStatus("syncing", "☁️ Sync ho raha hai…");
    var snapshot = hooks.getState ? hooks.getState() : {};
    syncInFlight = upsertCloudProgress(snapshot).then(function () {
      syncInFlight = null;
      if (syncPending) {
        syncPending = false;
        return syncNow("queued");
      }
      setStatus("saved", "☁️ Save ho gaya · Account mein progress safe hai");
      return true;
    }).catch(function (err) {
      syncInFlight = null;
      syncPending = true;
      if (!navigator.onLine || /fetch|network|timeout/i.test(String(err && err.message))) {
        setStatus("offline", "📴 Offline — device mein save hai, net aate hi sync hoga");
      } else {
        setStatus("error", "⚠️ Cloud sync nahi hua · Progress device mein safe hai");
      }
      if (reason === "manual") toast("Sync nahi hua — net check karke phir try karo");
      return false;
    });
    return syncInFlight;
  }

  function scheduleSync() {
    if (!isConfigured() || !currentUser()) return;
    syncPending = true;
    setStatus("pending", "☁️ Progress save hone wali hai…");
    clearTimeout(syncTimer);
    syncTimer = setTimeout(function () {
      syncPending = false;
      syncNow("change");
    }, 900);
  }

  function pullMergeAndPush() {
    if (!currentUser()) return Promise.resolve(false);
    setStatus("syncing", "☁️ Tumhari progress la rahe hain…");
    return fetchCloudProgress().then(function (cloud) {
      var local = hooks.getState ? hooks.getState() : {};
      var merged = mergeProgress(local, cloud || {});
      if (hooks.applyState) hooks.applyState(merged);
      return upsertCloudProgress(merged).then(function () {
        syncPending = false;
        setStatus("saved", "☁️ Save ho gaya · Saari progress account mein hai");
        return true;
      });
    }).catch(function (err) {
      syncPending = true;
      if (!navigator.onLine || /fetch|network|timeout/i.test(String(err && err.message))) {
        setStatus("offline", "📴 Offline — device mein save hai, net aate hi sync hoga");
      } else {
        setStatus("error", "⚠️ Progress cloud se nahi aayi · Device wali progress safe hai");
      }
      return false;
    });
  }

  /* ---------------- account UI ---------------- */
  function updateAccountUi() {
    var btn = $("accountBtn");
    var avatar = $("accountAvatar");
    var label = $("accountLabel");
    if (!btn || !avatar || !label) return;
    var user = currentUser();
    if (user) {
      var name = displayName(user);
      avatar.hidden = false;
      avatar.textContent = (name.charAt(0) || "P").toUpperCase();
      label.textContent = shortName(user);
      btn.setAttribute("aria-label", "Account kholo — " + (user.email || name));
      btn.title = user.email || name;
    } else {
      avatar.hidden = true;
      avatar.textContent = "";
      label.textContent = "Login karo";
      btn.setAttribute("aria-label", "Login karo ya account banao");
      btn.title = "Login karo — progress har device pe milegi";
    }
    updateProfileUi();
  }
  function updateProfileUi() {
    var user = currentUser();
    if (!user) return;
    var avatar = $("profileAvatar");
    var email = $("profileEmail");
    var summary = $("profileSummary");
    if (avatar) avatar.textContent = (displayName(user).charAt(0) || "P").toUpperCase();
    if (email) email.textContent = user.email || displayName(user);
    if (summary && hooks.getSummary) summary.textContent = hooks.getSummary();
  }

  function setMessage(text, kind) {
    var el = $("authMessage");
    if (!el) return;
    el.hidden = !text;
    el.textContent = text || "";
    el.className = "auth-message" + (kind ? " is-" + kind : "");
  }
  function setBusy(busy, label) {
    var submit = $("authSubmit");
    if (!submit) return;
    submit.disabled = busy || !isConfigured();
    submit.textContent = busy ? (label || "Ruko, ho raha hai…") : submitLabel();
  }
  function submitLabel() {
    if (!isConfigured()) return "Cloud setup pending hai";
    if (mode === "signup") return "Account banao aur shuru karo";
    if (mode === "forgot") return "Password reset link bhejo";
    if (mode === "reset") return "Naya password save karo";
    return "Login karo";
  }
  function setMode(next) {
    mode = next;
    var isProfile = mode === "profile";
    var authPanel = $("authPanel");
    var profilePanel = $("profilePanel");
    if (authPanel) authPanel.hidden = isProfile;
    if (profilePanel) profilePanel.hidden = !isProfile;

    document.querySelectorAll("[data-auth-mode]").forEach(function (btn) {
      var active = btn.getAttribute("data-auth-mode") === mode;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });

    var title = $("authTitle");
    var subtitle = $("authSubtitle");
    var emailWrap = $("emailWrap");
    var passwordWrap = $("passwordWrap");
    var forgotBtn = $("forgotPasswordBtn");
    var backBtn = $("authBackBtn");
    var tabs = $("authTabs");
    if (tabs) tabs.hidden = mode === "forgot" || mode === "reset" || isProfile;
    if (emailWrap) emailWrap.hidden = mode === "reset";
    if (passwordWrap) passwordWrap.hidden = mode === "forgot";
    if (forgotBtn) forgotBtn.hidden = mode !== "login";
    if (backBtn) backBtn.hidden = mode !== "forgot";

    if (title) {
      title.textContent = isProfile ? "Tumhara account" :
        mode === "signup" ? "Account banao" :
        mode === "forgot" ? "Password bhool gaye?" :
        mode === "reset" ? "Naya password banao" : "Wapas swagat hai 👋";
    }
    if (subtitle) {
      subtitle.textContent = isProfile ?
        "Progress account mein save hoti hai — dusre phone pe login karte hi wapas aa jayegi." :
        mode === "signup" ?
          "Ek account, saari progress safe. Lessons, XP aur streak har device pe milenge." :
          mode === "forgot" ?
            "Email likho, password badalne ka link bhej denge. Koi tension nahi." :
          mode === "reset" ?
            "Reset link kaam kar gaya. Ab naya password likho aur save karo." :
            "Login karte hi tumhari saari progression turant aa jayegi.";
    }

    var setup = $("authSetupNote");
    if (setup) setup.hidden = isConfigured() || isProfile;
    ["authEmail", "authPassword"].forEach(function (id) {
      var input = $(id);
      if (input) input.disabled = !isConfigured();
    });
    var password = $("authPassword");
    if (password) {
      password.setAttribute("autocomplete",
        mode === "signup" || mode === "reset" ? "new-password" : "current-password");
    }
    setMessage("");
    setBusy(false);
    updateProfileUi();
  }

  function openAuth(nextMode) {
    var overlay = $("authOverlay");
    if (!overlay) return;
    lastFocus = document.activeElement;
    setMode(nextMode || (currentUser() ? "profile" : "login"));
    overlay.hidden = false;
    document.body.classList.add("auth-open");
    setTimeout(function () {
      var target = mode === "profile" ? $("authClose") :
        mode === "reset" ? $("authPassword") : $("authEmail");
      if (target && !target.disabled) target.focus();
      else if ($("authClose")) $("authClose").focus();
    }, 30);
  }
  function closeAuth() {
    var overlay = $("authOverlay");
    if (!overlay) return;
    overlay.hidden = true;
    document.body.classList.remove("auth-open");
    var password = $("authPassword");
    if (password) password.value = "";
    setMessage("");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function validateForm(email, password) {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return "Email sahi format mein likho, jaise naam@example.com.";
    }
    if (mode === "reset") {
      return password.length < 6 ? "Naya password kam se kam 6 characters ka rakho." : "";
    }
    if (mode !== "forgot" && password.length < 6) {
      return "Password kam se kam 6 characters ka rakho.";
    }
    return "";
  }

  function afterSession(data, successMessage) {
    var next = normalizeSession(data);
    if (!next) throw new Error("Login session nahi mila");
    saveSession(next);
    return pullMergeAndPush().then(function (synced) {
      closeAuth();
      toast(synced ? successMessage : "Login ho gaya — sync net aate hi ho jayega");
      updateAccountUi();
      return true;
    });
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!isConfigured()) {
      setMessage("Cloud login setup pending hai. Abhi progress isi device mein safe save ho rahi hai.", "info");
      return;
    }
    var email = $("authEmail").value.trim().toLowerCase();
    var passwordInput = $("authPassword");
    var password = passwordInput.value;
    var validation = validateForm(email, password);
    if (validation) {
      setMessage(validation, "error");
      return;
    }
    setMessage("");
    setBusy(true, mode === "signup" ? "Account ban raha hai…" :
      mode === "forgot" ? "Link bheja ja raha hai…" :
      mode === "reset" ? "Password save ho raha hai…" : "Login ho raha hai…");

    var action;
    if (mode === "reset") {
      action = authedRequest("/auth/v1/user", {
        method: "PUT",
        body: { password: password }
      }).then(function () {
        return pullMergeAndPush();
      }).then(function () {
        closeAuth();
        toast("✅ Naya password save ho gaya — progress bhi aa gayi!");
      });
    } else if (mode === "forgot") {
      action = request("/auth/v1/recover", {
        method: "POST",
        auth: false,
        body: { email: email }
      }).then(function () {
        setMessage("Agar is email se account hai, toh password reset link bhej diya hai. Inbox aur spam dono check karna. 📩", "success");
      });
    } else if (mode === "signup") {
      action = request("/auth/v1/signup", {
        method: "POST",
        auth: false,
        body: { email: email, password: password }
      }).then(function (data) {
        if (data && data.access_token) {
          return afterSession(data, "🎉 Account ban gaya — progress save ho gayi!");
        }
        var identities = data && data.user && data.user.identities;
        if (Array.isArray(identities) && identities.length === 0) {
          setMode("login");
          setMessage("Is email se account pehle se hai. Password daal ke login karo.", "info");
          return false;
        }
        setMode("login");
        setMessage("Account ban gaya! Email mein confirmation link aaya hoga — use kholo, phir yahan login karo. 📩", "success");
        return false;
      });
    } else {
      action = request("/auth/v1/token?grant_type=password", {
        method: "POST",
        auth: false,
        body: { email: email, password: password }
      }).then(function (data) {
        return afterSession(data, "👋 Login ho gaya — saari progress aa gayi!");
      });
    }

    action.catch(function (err) {
      setMessage(friendlyAuthError(err), "error");
    }).then(function () {
      passwordInput.value = "";
      setBusy(false);
    });
  }

  function logout() {
    var finish = function () {
      clearTimeout(syncTimer);
      syncPending = false;
      saveSession(null);
      guestStatus();
      closeAuth();
      toast("Logout ho gaya — progress is device mein ab bhi safe hai 👋");
    };
    if (!isConfigured() || !session) {
      finish();
      return;
    }
    request("/auth/v1/logout", { method: "POST", body: {} })
      .then(finish, finish);
  }

  function bindUi() {
    var accountBtn = $("accountBtn");
    if (accountBtn) {
      accountBtn.addEventListener("click", function () {
        openAuth(currentUser() ? "profile" : "login");
      });
    }
    document.querySelectorAll("[data-auth-mode]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setMode(btn.getAttribute("data-auth-mode"));
        var email = $("authEmail");
        if (email && !email.disabled) email.focus();
      });
    });
    var close = $("authClose");
    if (close) close.addEventListener("click", closeAuth);
    var overlay = $("authOverlay");
    if (overlay) {
      overlay.addEventListener("click", function (event) {
        if (event.target === overlay) closeAuth();
      });
    }
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && overlay && !overlay.hidden) closeAuth();
    });
    var form = $("authForm");
    if (form) form.addEventListener("submit", handleSubmit);
    var forgot = $("forgotPasswordBtn");
    if (forgot) forgot.addEventListener("click", function () { setMode("forgot"); });
    var back = $("authBackBtn");
    if (back) back.addEventListener("click", function () { setMode("login"); });
    var toggle = $("passwordToggle");
    if (toggle) {
      toggle.addEventListener("click", function () {
        var input = $("authPassword");
        var show = input.type === "password";
        input.type = show ? "text" : "password";
        toggle.textContent = show ? "Chhupao" : "Dikhao";
        toggle.setAttribute("aria-pressed", show ? "true" : "false");
        input.focus();
      });
    }
    var syncBtn = $("syncNowBtn");
    if (syncBtn) {
      syncBtn.addEventListener("click", function () {
        syncBtn.disabled = true;
        syncNow("manual").then(function () { syncBtn.disabled = false; });
      });
    }
    var logoutBtn = $("logoutBtn");
    if (logoutBtn) logoutBtn.addEventListener("click", logout);
    global.addEventListener("online", function () {
      if (currentUser() && syncPending) syncNow("online");
    });
    global.addEventListener("offline", function () {
      if (currentUser()) {
        syncPending = true;
        setStatus("offline", "📴 Offline — device mein save hai, net aate hi sync hoga");
      }
    });
  }

  function consumeAuthHash() {
    if (!global.location || !global.location.hash || global.location.hash.length < 2) {
      return Promise.resolve(null);
    }
    var params;
    try { params = new URLSearchParams(global.location.hash.slice(1)); }
    catch (e) { return Promise.resolve(null); }
    var error = params.get("error_description") || params.get("error");
    var accessToken = params.get("access_token");
    var refreshToken = params.get("refresh_token");
    var type = params.get("type") || "";
    if (!error && !accessToken) return Promise.resolve(null);

    /* Tokens URL mein rehna nahi chahiye — turant saaf karo. */
    if (global.history && global.history.replaceState) {
      global.history.replaceState(null, "", global.location.pathname + global.location.search);
    }
    if (error) {
      openAuth("login");
      setMessage(friendlyAuthError(new Error(error)), "error");
      return Promise.resolve("error");
    }
    if (!accessToken || !refreshToken) return Promise.resolve(null);

    session = {
      access_token: accessToken,
      refresh_token: refreshToken,
      expires_at: Math.floor(Date.now() / 1000) + (Number(params.get("expires_in")) || 3600),
      token_type: params.get("token_type") || "bearer",
      user: null
    };
    return request("/auth/v1/user", { method: "GET" }).then(function (user) {
      var next = normalizeSession({
        access_token: accessToken,
        refresh_token: refreshToken,
        expires_at: session.expires_at,
        token_type: session.token_type,
        user: user
      });
      if (!next) throw new Error("Account session nahi mila");
      saveSession(next);
      return type || "session";
    }).catch(function () {
      saveSession(null);
      openAuth("login");
      setMessage("Link purana ya expire ho gaya hai. Phir se login ya reset try karo.", "error");
      return "error";
    });
  }

  function init(nextHooks) {
    hooks = nextHooks || {};
    if (!initialized) {
      initialized = true;
      bindUi();
    }
    session = isConfigured() ? loadSession() : null;
    updateAccountUi();
    setMode(currentUser() ? "profile" : "login");
    if (!isConfigured()) {
      guestStatus();
      return Promise.resolve(false);
    }
    if (!currentUser()) {
      guestStatus();
      return Promise.resolve(false);
    }
    return consumeAuthHash().then(function (hashType) {
      if (hashType === "recovery" && currentUser()) {
        scheduleRefresh();
        openAuth("reset");
        return true;
      }
      if (hashType && hashType !== "error" && currentUser()) {
        return pullMergeAndPush().then(function () {
          toast("👋 Login ho gaya — saari progress aa gayi!");
          return true;
        });
      }
      if (!currentUser()) {
        guestStatus();
        return false;
      }
      scheduleRefresh();
      return ensureSession()
        .then(function () { return pullMergeAndPush(); })
        .catch(function () {
          /* Expired/revoked refresh token: return to guest, keep local progress. */
          saveSession(null);
          guestStatus();
          return false;
        });
    });
  }

  api.init = init;
  api.scheduleSync = scheduleSync;
  api.syncNow = syncNow;
  api.open = openAuth;
  api.close = closeAuth;
  api.currentUser = currentUser;
  api.updateAccountUi = updateAccountUi;
  global.PyForgeAuth = api;
})(typeof window !== "undefined" ? window : null);
