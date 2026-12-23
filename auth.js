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
        name: (typeof pr.name === "string" && pr.name.trim() ? pr.name.trim() : "My program").slice(0, 60),
        code: typeof pr.code === "string" ? pr.code.slice(0, 20000) : "",
        updatedAt: cleanNumber(pr.updatedAt),
        deleted: pr.deleted === true
      };
      if (!byId[clean.id] || clean.updatedAt >= byId[clean.id].updatedAt) byId[clean.id] = clean;
    });
    Object.keys(byId).forEach(function (id) { out.push(byId[id]); });
    /* Keep tombstones too, so deletes apply on other devices; total cap 60. */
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
      return "That email or password is wrong. Check slowly, then try again.";
    }
    if (/already registered|already exists|user already/.test(lower)) {
      return "An account with this email already exists. Open the Log in tab and come in.";
    }
    if (/password.*(short|weak|least|characters)|weak password/.test(lower)) {
      return "Make your password a little stronger — at least 6 characters. Adding a number is even better.";
    }
    if (/email.*(invalid|not valid)|invalid email/.test(lower)) {
      return "Write your email in the right format, like name@example.com.";
    }
    if (/rate limit|too many|security purposes|after \d+ seconds/.test(lower)) {
      return "That was too many tries, too fast. Wait one minute, then try again.";
    }
    if (/failed to fetch|network|offline|load failed|timed out|timeout/.test(lower)) {
      return "We cannot connect to the internet. Check your connection and try again — your progress is safe on this device.";
    }
    if (/email not confirmed|confirm your email/.test(lower)) {
      return "First open the confirmation link in your email, then log in.";
    }
    return raw || "Something went wrong. Please try again in a little while.";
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
      setStatus("setup", "💾 Your progress is saved on this device · Cloud login setup is pending");
    } else {
      setStatus("guest", "💾 Guest mode · Your progress is saved on this device");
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
    if (!isConfigured()) return Promise.reject(new Error("Cloud login setup is pending"));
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
            ("Request failed (" + res.status + ")")
          );
          err.status = res.status;
          err.data = data;
          throw err;
        }
        return data;
      });
    }, function (err) {
      if (timeout) clearTimeout(timeout);
      if (err && err.name === "AbortError") throw new Error("Network timed out");
      throw err;
    });
  }

  function refreshSession() {
    if (!session || !session.refresh_token) return Promise.reject(new Error("No session"));
    return request("/auth/v1/token?grant_type=refresh_token", {
      method: "POST",
      auth: false,
      body: { refresh_token: session.refresh_token }
    }).then(function (data) {
      var next = normalizeSession(data);
      if (!next) throw new Error("Session refresh failed");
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
        setStatus("offline", "⚠️ Session refresh failed · Your progress is safe on this device");
      });
    }, Math.min(delay, 2147483647));
  }
  function ensureSession() {
    if (!session) return Promise.reject(new Error("Not logged in"));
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
    if (!user) return Promise.reject(new Error("Not logged in"));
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
    if (!user) return Promise.reject(new Error("Not logged in"));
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
      setStatus("offline", "📴 Offline — saved on this device, it will sync when you are back online");
      return Promise.resolve(false);
    }
    if (syncInFlight) {
      syncPending = true;
      return syncInFlight;
    }
    setStatus("syncing", "☁️ Syncing…");
    var snapshot = hooks.getState ? hooks.getState() : {};
    syncInFlight = upsertCloudProgress(snapshot).then(function () {
      syncInFlight = null;
      if (syncPending) {
        syncPending = false;
        return syncNow("queued");
      }
      setStatus("saved", "☁️ Saved · Your progress is safe in your account");
      return true;
    }).catch(function (err) {
      syncInFlight = null;
      syncPending = true;
      if (!navigator.onLine || /fetch|network|timeout/i.test(String(err && err.message))) {
        setStatus("offline", "📴 Offline — saved on this device, it will sync when you are back online");
      } else {
        setStatus("error", "⚠️ Cloud sync failed · Your progress is safe on this device");
      }
      if (reason === "manual") toast("Sync failed — check your connection and try again");
      return false;
    });
    return syncInFlight;
  }

  function scheduleSync() {
    if (!isConfigured() || !currentUser()) return;
    syncPending = true;
    setStatus("pending", "☁️ Your progress is about to save…");
    clearTimeout(syncTimer);
    syncTimer = setTimeout(function () {
      syncPending = false;
      syncNow("change");
    }, 900);
  }

  function pullMergeAndPush() {
    if (!currentUser()) return Promise.resolve(false);
    setStatus("syncing", "☁️ Bringing back your progress…");
    return fetchCloudProgress().then(function (cloud) {
      var local = hooks.getState ? hooks.getState() : {};
      var merged = mergeProgress(local, cloud || {});
      if (hooks.applyState) hooks.applyState(merged);
      return upsertCloudProgress(merged).then(function () {
        syncPending = false;
        setStatus("saved", "☁️ Saved · All your progress is in your account");
        return true;
      });
    }).catch(function (err) {
      syncPending = true;
      if (!navigator.onLine || /fetch|network|timeout/i.test(String(err && err.message))) {
        setStatus("offline", "📴 Offline — saved on this device, it will sync when you are back online");
      } else {
        setStatus("error", "⚠️ Your progress did not come from the cloud · The progress on this device is safe");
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
      btn.setAttribute("aria-label", "Open account — " + (user.email || name));
      btn.title = user.email || name;
    } else {
      avatar.hidden = true;
      avatar.textContent = "";
      label.textContent = "Log in";
      btn.setAttribute("aria-label", "Log in or create an account");
      btn.title = "Log in — get your progress on every device";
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
    submit.textContent = busy ? (label || "Wait, working on it…") : submitLabel();
  }
  function submitLabel() {
    if (!isConfigured()) return "Cloud setup is pending";
    if (mode === "signup") return "Create account and start";
    if (mode === "forgot") return "Send password reset link";
    if (mode === "reset") return "Save new password";
    return "Log in";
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
      title.textContent = isProfile ? "Your account" :
        mode === "signup" ? "Create account" :
        mode === "forgot" ? "Forgot your password?" :
        mode === "reset" ? "Create a new password" : "Welcome back 👋";
    }
    if (subtitle) {
      subtitle.textContent = isProfile ?
        "Your progress is saved in your account — log in on another phone and it comes right back." :
        mode === "signup" ?
          "One account, all your progress safe. Lessons, XP and your streak on every device." :
          mode === "forgot" ?
            "Type your email and we will send a link to change your password. No worries." :
          mode === "reset" ?
            "The reset link worked. Now type a new password and save it." :
            "Log in, and all your progress will come back right away.";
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
      return "Write your email in the right format, like name@example.com.";
    }
    if (mode === "reset") {
      return password.length < 6 ? "Make your new password at least 6 characters long." : "";
    }
    if (mode !== "forgot" && password.length < 6) {
      return "Make your password at least 6 characters long.";
    }
    return "";
  }

  function afterSession(data, successMessage) {
    var next = normalizeSession(data);
    if (!next) throw new Error("Login session not found");
    saveSession(next);
    return pullMergeAndPush().then(function (synced) {
      closeAuth();
      toast(synced ? successMessage : "You are logged in — sync will finish when you are back online");
      updateAccountUi();
      return true;
    });
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!isConfigured()) {
      setMessage("Cloud login setup is pending. For now, your progress is saved safely on this device.", "info");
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
    setBusy(true, mode === "signup" ? "Creating your account…" :
      mode === "forgot" ? "Sending the link…" :
      mode === "reset" ? "Saving your password…" : "Logging you in…");

    var action;
    if (mode === "reset") {
      action = authedRequest("/auth/v1/user", {
        method: "PUT",
        body: { password: password }
      }).then(function () {
        return pullMergeAndPush();
      }).then(function () {
        closeAuth();
        toast("✅ New password saved — and your progress is back!");
      });
    } else if (mode === "forgot") {
      action = request("/auth/v1/recover", {
        method: "POST",
        auth: false,
        body: { email: email }
      }).then(function () {
        setMessage("If an account exists with this email, we have sent a password reset link. Check both your inbox and spam. 📩", "success");
      });
    } else if (mode === "signup") {
      action = request("/auth/v1/signup", {
        method: "POST",
        auth: false,
        body: { email: email, password: password }
      }).then(function (data) {
        if (data && data.access_token) {
          return afterSession(data, "🎉 Account created — your progress is saved!");
        }
        var identities = data && data.user && data.user.identities;
        if (Array.isArray(identities) && identities.length === 0) {
          setMode("login");
          setMessage("An account with this email already exists. Enter your password and log in.", "info");
          return false;
        }
        setMode("login");
        setMessage("Account created! A confirmation link should be in your email — open it, then log in here. 📩", "success");
        return false;
      });
    } else {
      action = request("/auth/v1/token?grant_type=password", {
        method: "POST",
        auth: false,
        body: { email: email, password: password }
      }).then(function (data) {
        return afterSession(data, "👋 You are logged in — all your progress is back!");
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
      toast("You are logged out — your progress is still safe on this device 👋");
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
        toggle.textContent = show ? "Hide" : "Show";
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
        setStatus("offline", "📴 Offline — saved on this device, it will sync when you are back online");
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

    /* Tokens should not stay in the URL — clear them right away. */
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
      if (!next) throw new Error("Account session not found");
      saveSession(next);
      return type || "session";
    }).catch(function () {
      saveSession(null);
      openAuth("login");
      setMessage("That link is old or has expired. Try logging in or resetting again.", "error");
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
          toast("👋 You are logged in — all your progress is back!");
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
