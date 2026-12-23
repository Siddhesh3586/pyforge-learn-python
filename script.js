/* PyForge — app logic. Real Python via Pyodide (lazy CDN load on first Run). */
(function () {
  "use strict";
  var LESSONS = window.PYFORGE_LESSONS || [];
  var LS_KEY = "pyforge_v1";
  var PYODIDE_VERSION = "0.26.4";
  var PYODIDE_INDEX = "https://cdn.jsdelivr.net/pyodide/v" + PYODIDE_VERSION + "/full/";

  /* ---------------- state ---------------- */
  function defaultState() {
    return { done: [], exerciseDone: [], xp: 0, quizBest: 0, streakDates: [],
             playground: null, playgroundUpdatedAt: 0, certName: "",
             celebrated: false, badges: [], dailyDone: [], flashKnown: [],
             mistakes: [], programs: [], editorPrefs: { fontSize: 16 },
             editorPrefsUpdatedAt: 0, installDismissed: false, updatedAt: 0 };
  }
  function normalizeState(input) {
    if (window.PyForgeAuth && window.PyForgeAuth.normalizeProgress) {
      return window.PyForgeAuth.normalizeProgress(input);
    }
    var d = defaultState(), s = input && typeof input === "object" ? input : {};
    for (var k in d) if (s[k] !== undefined) d[k] = s[k];
    return d;
  }
  function loadState() {
    try {
      var raw = localStorage.getItem(LS_KEY);
      if (!raw) return defaultState();
      return normalizeState(JSON.parse(raw));
    } catch (e) { return defaultState(); }
  }
  var state = loadState();
  var applyingRemoteState = false;
  function save(opts) {
    opts = opts || {};
    if (!opts.preserveTimestamp) state.updatedAt = Date.now();
    try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch (e) {}
    if (!applyingRemoteState && !opts.skipSync &&
        window.PyForgeAuth && window.PyForgeAuth.scheduleSync) {
      window.PyForgeAuth.scheduleSync();
    }
  }

  function todayKey() {
    /* India (IST) calendar date — daily challenge/streak sabke liye ek saath badle. */
    try {
      var parts = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata",
        year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
      if (/^\d{4}-\d{2}-\d{2}$/.test(parts)) return parts;
    } catch (e) {}
    var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" +
           String(d.getDate()).padStart(2, "0");
  }
  function istDateOffset(daysAgo) {
    var base = new Date(todayKey() + "T12:00:00Z");
    base.setUTCDate(base.getUTCDate() - daysAgo);
    return base.toISOString().slice(0, 10);
  }
  function touchStreak() {
    var t = todayKey();
    if (state.streakDates.indexOf(t) === -1) { state.streakDates.push(t); save(); }
  }
  function streakCount() {
    var set = {};
    state.streakDates.forEach(function (d) { set[d] = true; });
    var count = 0;
    var startAgo = set[todayKey()] ? 0 : 1; /* kal tak ki streak aaj bhi zinda */
    while (set[istDateOffset(startAgo + count)]) count++;
    return count;
  }
  var LEVELS = ["Naya Khiladi", "Seekhne Wala", "Code Dost", "Python Yodha", "Code Ustad", "Python Raja"];
  function levelInfo() {
    var lvl = Math.floor(state.xp / 120) + 1;
    return { level: lvl, name: LEVELS[Math.min(lvl - 1, LEVELS.length - 1)] };
  }
  function addXp(n, why) {
    if (n <= 0) return;
    state.xp += n; touchStreak(); save(); renderProgress();
    toast("⭐ +" + n + " XP" + (why ? " — " + why : ""));
    if (window.PyForgeFeatures) window.PyForgeFeatures.checkBadges();
  }

  /* ---------------- helpers ---------------- */
  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
                    .replace(/"/g, "&quot;");
  }
  var toastTimer = null;
  function toast(msg) {
    var t = $("toast");
    t.textContent = msg; t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 3200);
  }
  function copyText(text, okMsg) {
    function done() { toast(okMsg || "📋 Copy ho gaya!"); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallback(); });
    } else fallback();
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(); }
      catch (e) { toast("Copy nahi hua — code select karke khud copy karo"); }
      document.body.removeChild(ta);
    }
  }

  /* ---------------- confetti (no library) ---------------- */
  function confetti() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var cv = $("confettiCanvas"), ctx = cv.getContext("2d");
    cv.width = innerWidth; cv.height = innerHeight;
    var colors = ["#FFD43B", "#4b8bbe", "#3ddc84", "#ff7a7a", "#ffffff"];
    var parts = [];
    for (var i = 0; i < 160; i++) {
      parts.push({ x: Math.random() * cv.width, y: -20 - Math.random() * cv.height * 0.4,
        w: 6 + Math.random() * 7, h: 8 + Math.random() * 8,
        vy: 2.4 + Math.random() * 3.4, vx: -1.6 + Math.random() * 3.2,
        rot: Math.random() * Math.PI, vr: -0.12 + Math.random() * 0.24,
        c: colors[i % colors.length] });
    }
    var start = performance.now();
    (function frame(now) {
      ctx.clearRect(0, 0, cv.width, cv.height);
      parts.forEach(function (p) {
        p.x += p.vx; p.y += p.vy; p.rot += p.vr;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore();
      });
      if (now - start < 3200) requestAnimationFrame(frame);
      else ctx.clearRect(0, 0, cv.width, cv.height);
    })(start);
  }

  /* ---------------- Pyodide engine (lazy) ---------------- */
  var pyodidePromise = null, pyodideReady = false;
  var stdoutBuf = "", stderrBuf = "";

  function loadPyodideEngine(onStatus) {
    if (pyodidePromise) return pyodidePromise;
    onStatus("Python engine load ho raha hai… pehli baar thoda time lagega (net pe depend hai). Ek baar load ho gaya toh phir sab tez chalega. ☕");
    pyodidePromise = new Promise(function (resolve, reject) {
      var script = document.createElement("script");
      script.src = PYODIDE_INDEX + "pyodide.js";
      script.onload = function () {
        if (typeof window.loadPyodide !== "function") {
          reject(new Error("Engine file aayi lekin loadPyodide nahi mila"));
          return;
        }
        window.loadPyodide({ indexURL: PYODIDE_INDEX }).then(function (py) {
          py.setStdout({ batched: function (s) { stdoutBuf += s + "\n"; } });
          py.setStderr({ batched: function (s) { stderrBuf += s + "\n"; } });
          pyodideReady = true;
          resolve(py);
        }, reject);
      };
      script.onerror = function () {
        reject(new Error("CDN se engine download nahi hua"));
      };
      document.head.appendChild(script);
    });
    /* fail hua toh agli baar phir try karne do */
    pyodidePromise.catch(function () { pyodidePromise = null; });
    return pyodidePromise;
  }

  var INPUT_SHIM = [
    "import builtins as _pf_builtins",
    "from js import prompt as _pf_prompt",
    "def _pf_input(p=''):",
    "    _r = _pf_prompt(str(p) if p else 'Python kuch pooch raha hai:')",
    "    if _r is None:",
    "        raise EOFError('Input cancel ho gaya')",
    "    print(str(p) + str(_r))",
    "    return str(_r)",
    "_pf_builtins.input = _pf_input"
  ].join("\n");

  var FRIENDLY_ERRORS = {
    NameError: "Koi naam computer ko mila hi nahi. Dabbe ka naam galat likha hai, ya dabba banaya hi nahi. Naam ki spelling check karo — bada/chhota akshar bhi matter karta hai (Naam aur naam alag hain).",
    SyntaxError: "Likha hua order computer ko samajh nahi aaya — jaise aadhi baat. Quotes band hue? Brackets band hue? Line ke aakhir mein colon (:) chahiye tha kya? Upar wali line bhi check karo.",
    IndentationError: "Line ke aage wali jagah (space) gadbad hai. if/for/def ke andar wali line 4 space andar honi chahiye, aur sab andar wali lines ek barabar.",
    TypeError: "Galat type ki cheez mila di — jaise word aur number ko jodna. Number chahiye toh int() lagao, word chahiye toh str() lagao.",
    ValueError: "Cheez sahi type ki hai lekin value galat hai — jaise int(\"abc\") number nahi ban sakta. Jo type kiya, woh check karo.",
    ZeroDivisionError: "0 se bhaag (divide) dene ki koshish hui — maths mein yeh impossible hai. Neeche wala number 0 toh nahi, check karo.",
    IndexError: "List mein utni cheezein hain hi nahi jitna number maanga. Yaad rakho ginti 0 se shuru hoti hai — 3 cheezon ki list mein aakhri number 2 hai.",
    KeyError: "Diary (dictionary) mein woh chaabi (key) hai hi nahi. Chaabi ki spelling check karo.",
    EOFError: "Input wala box cancel ho gaya, isliye program ruk gaya. Koi baat nahi — phir se chalao aur jawab type karo.",
    AttributeError: "Dot (.) ke baad wala naam us cheez ke paas hai hi nahi. Jaise shabd.upper() sahi hai, lekin shabd.galat() nahi chalega. Dot ke baad ki spelling check karo.",
    ModuleNotFoundError: "Jo library bulayi hai, woh mili nahi. Naam ki spelling check karo — is website mein Python ki aam libraries hi milengi.",
    ImportError: "Library se cheez laane mein gadbad hui. Library aur cheez, dono ke naam check karo.",
    RecursionError: "Function khud ko bina ruke baar-baar bula raha hai. Rukne wali shart (base case) lagao."
  };
  function friendlyError(errText) {
    for (var name in FRIENDLY_ERRORS) {
      if (errText.indexOf(name) !== -1) return { name: name, msg: FRIENDLY_ERRORS[name] };
    }
    return null;
  }
  /* Pyodide ki andar wali traceback lines user ko mat dikhao — sirf aakhri
     asal exception line rakho, woh bhi chhoti mono line mein. */
  function extractFinalError(errText) {
    var lines = String(errText || "").split("\n")
      .map(function (l) { return l.trim(); })
      .filter(Boolean);
    for (var i = lines.length - 1; i >= 0; i--) {
      if (/^[A-Za-z_][\w.]*(Error|Exception|Interrupt|Exit)(:.*)?$/.test(lines[i])) {
        return lines[i];
      }
    }
    for (var j = lines.length - 1; j >= 0; j--) {
      var line = lines[j];
      if (/^(Traceback|File\s|coroutine\s*=|eval\(|\^+|During handling|The above exception)/.test(line)) continue;
      if (line.indexOf("self.code") !== -1 || line.indexOf("<exec>") !== -1) continue;
      return line;
    }
    return "Program ruk gaya";
  }
  function errorCardHtml(title, msg, rawLine, gentle) {
    var html = '<div class="friendly' + (gentle ? " is-gentle" : "") + '">' +
      '<b class="error-title">' + esc(title) + "</b>" +
      '<span class="error-msg">' + esc(msg) + "</span>";
    if (rawLine) {
      html += '<span class="raw">Computer ki bhasha mein: ' + esc(rawLine) + "</span>";
    }
    return html + "</div>";
  }
  function stdoutHtml(text) {
    return text ? '<span class="stdout">' + esc(text) + "</span>" : "";
  }

  /* code chalao, output element mein dikhao. Returns Promise<{ok, stdout, error}> */
  function runPython(code, outputEl, opts) {
    opts = opts || {};
    outputEl.hidden = false;
    outputEl.classList.remove("is-error");

    if (/while\s+True\s*:/.test(code) && code.indexOf("break") === -1) {
      var go = window.confirm(
        "Ruko bhai! Is code mein while True hai lekin break nahi hai — " +
        "yeh gol-gol hamesha ghum sakta hai aur page atak sakta hai.\n\n" +
        "Phir bhi chalana hai?");
      if (!go) {
        outputEl.innerHTML = '<span class="out-label">OUTPUT / JAWAB</span>' +
          "Theek hai, nahi chalaya. Loop rokne ke liye andar break lagao, ya shart badlo. 👍";
        return Promise.resolve({ ok: false, stdout: "", error: "cancelled" });
      }
    }

    function setLoading(msg) {
      outputEl.innerHTML = '<span class="out-label">OUTPUT / JAWAB</span>' +
        '<div class="loading"><span class="spinner"></span><span>' + esc(msg) + "</span></div>";
    }
    if (!pyodideReady) setLoading("Python engine load ho raha hai… pehli baar thoda time lagega. ☕");
    else setLoading("Chal raha hai…");

    return loadPyodideEngine(setLoading).then(function (py) {
      stdoutBuf = ""; stderrBuf = "";
      var globals = py.toPy({ __name__: "__main__" });
      function cleanup() { try { globals.destroy(); } catch (e) {} }
      return py.runPythonAsync(INPUT_SHIM, { globals: globals })
        .then(function () { return py.runPythonAsync(code, { globals: globals }); })
        .then(function () {
          if (opts.testCode) return py.runPythonAsync(opts.testCode, { globals: globals });
        })
        .then(function () {
          var out = stdoutBuf;
          outputEl.innerHTML = '<span class="out-label">OUTPUT / JAWAB</span>' +
            stdoutHtml(out || "(kuch print nahi hua — print() lagaya tha kya?)");
          cleanup();
          return { ok: true, stdout: out, error: null };
        })
        .catch(function (err) {
          var raw = String((err && err.message) || err);
          var finalLine = extractFinalError(raw);
          var friendly = friendlyError(raw);
          var html = '<span class="out-label">OUTPUT / JAWAB</span>' + stdoutHtml(stdoutBuf);
          if (opts.testCode && raw.indexOf("AssertionError") !== -1) {
            var assertMsg = finalLine.replace(/^AssertionError:\s*/, "");
            html += errorCardHtml("Abhi nahi hua, lekin paas ho! 💪",
              assertMsg || "Jawab expected se alag hai.", null, true);
          } else if (friendly) {
            html += errorCardHtml("Galti hui — koi baat nahi, sabse hoti hai! 🙌",
              friendly.msg, finalLine, false);
          } else {
            html += errorCardHtml("Galti hui — koi baat nahi, sabse hoti hai! 🙌",
              "Program beech mein ruk gaya. Neeche wali chhoti line computer ki bhasha mein wajah batati hai — upar wale steps se mila ke dekho.",
              finalLine, false);
          }
          outputEl.classList.add("is-error");
          outputEl.innerHTML = html;
          cleanup();
          return { ok: false, stdout: stdoutBuf, error: raw };
        });
    }).catch(function (err) {
      outputEl.classList.add("is-error");
      outputEl.innerHTML = '<span class="out-label">OUTPUT / JAWAB</span>' +
        errorCardHtml("Python engine load nahi hua 😕",
          "Pehli baar engine internet se aata hai — net check karke phir ▶ dabao. " +
          "Tab tak lessons padho, quiz khelo, cheat sheet dekho — woh bina engine ke bhi chalte hain.",
          extractFinalError(String((err && err.message) || err)), false);
      return { ok: false, stdout: "", error: "engine-load-failed" };
    });
  }

  /* ---------------- editor component ---------------- */
  function createEditor(opts) {
    opts = opts || {};
    var wrap = document.createElement("div");

    var editor = document.createElement("div");
    editor.className = "editor";
    editor.innerHTML =
      '<div class="editor-bar"><span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>' +
      '<span class="editor-title">' + esc(opts.title || "mera_code.py") + "</span>" +
      '<span class="editor-tools">' +
      '<button type="button" class="editor-tool" data-font-dec aria-label="Code ke akshar chhote karo">A−</button>' +
      '<button type="button" class="editor-tool" data-font-inc aria-label="Code ke akshar bade karo">A+</button>' +
      '<button type="button" class="editor-tool" data-editor-full aria-label="Editor poori screen karo" aria-pressed="false">⛶</button>' +
      "</span></div>" +
      '<div class="editor-body"><div class="line-nums" aria-hidden="true"><span class="line-nums-inner">1</span></div></div>';
    var body = editor.querySelector(".editor-body");
    var nums = editor.querySelector(".line-nums");
    var numsInner = editor.querySelector(".line-nums-inner");
    var ta = document.createElement("textarea");
    ta.className = "code-input";
    ta.value = opts.code || "";
    ta.spellcheck = false;
    ta.setAttribute("aria-label", opts.ariaLabel || "Python code yahan likho");
    ta.setAttribute("autocapitalize", "off");
    ta.setAttribute("autocomplete", "off");
    ta.setAttribute("autocorrect", "off");
    body.appendChild(ta);

    var output = document.createElement("div");
    output.className = "output";
    output.hidden = true;
    output.setAttribute("aria-live", "polite");
    editor.appendChild(output);

    function syncNums() {
      var n = ta.value.split("\n").length, s = "";
      for (var i = 1; i <= n; i++) s += i + (i < n ? "\n" : "");
      numsInner.textContent = s;
      ta.style.height = "auto";
      var maxHeight = wrap.classList.contains("editor-fullscreen") ?
        window.innerHeight * 0.62 : Math.min(window.innerHeight * 0.52, 420);
      ta.style.height = Math.max(132, Math.min(ta.scrollHeight, maxHeight)) + "px";
      numsInner.style.transform = "translateY(" + (-ta.scrollTop) + "px)";
    }
    function guardBlank() {
      if (!opts.blankGuard) return false;
      var at = ta.value.indexOf("___");
      if (at === -1) return false;
      output.hidden = false;
      output.classList.remove("is-error");
      output.innerHTML = '<span class="out-label">OUTPUT / JAWAB</span>' +
        errorCardHtml("Pehle khaali jagah bharo ✏️",
          "Pehle ___ wali jagah sahi shabd bharo, phir chalao. Upar wale steps mein jawab chhupa hai — hint bhi le sakte ho.",
          null, true);
      ta.scrollIntoView({ block: "center", behavior: "smooth" });
      setTimeout(function () {
        ta.focus({ preventScroll: true });
        ta.setSelectionRange(at, at + 3);
      }, 250);
      return true;
    }
    ta.addEventListener("input", function () {
      syncNums();
      if (opts.onChange) opts.onChange(ta.value);
    });
    ta.addEventListener("scroll", function () {
      numsInner.style.transform = "translateY(" + (-ta.scrollTop) + "px)";
    });
    function insertAtCursor(text, cursorBack) {
      var start = ta.selectionStart;
      ta.setRangeText(text, start, ta.selectionEnd, "end");
      if (cursorBack) ta.setSelectionRange(start + text.length - cursorBack, start + text.length - cursorBack);
      ta.dispatchEvent(new Event("input"));
    }
    var PAIRS = { "(": ")", "[": "]", "{": "}", '"': '"', "'": "'" };
    var CLOSERS = { ")": true, "]": true, "}": true, '"': true, "'": true };
    ta.addEventListener("keydown", function (e) {
      if (e.key === "Tab") {
        e.preventDefault();
        insertAtCursor("    ");
        return;
      }
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      var start = ta.selectionStart, end = ta.selectionEnd;
      if (e.key === "Enter") {
        e.preventDefault();
        var before = ta.value.slice(0, start);
        var lineStart = before.lastIndexOf("\n") + 1;
        var line = before.slice(lineStart);
        var indent = (line.match(/^\s*/) || [""])[0];
        var extra = /:\s*(#.*)?$/.test(line) ? "    " : "";
        var after = ta.value.slice(end);
        if (extra && /^\s*[)\]}]/.test(after) && /[(\[{]\s*$/.test(line)) {
          insertAtCursor("\n" + indent + extra + "\n" + indent, indent.length + 1);
        } else {
          insertAtCursor("\n" + indent + extra);
        }
        return;
      }
      if (start === end && CLOSERS[e.key] && ta.value.charAt(start) === e.key) {
        e.preventDefault();
        ta.setSelectionRange(start + 1, start + 1);
        return;
      }
      if (PAIRS[e.key]) {
        if ((e.key === '"' || e.key === "'") && /[A-Za-z0-9_]/.test(ta.value.charAt(start - 1))) return;
        e.preventDefault();
        if (start !== end) {
          var selected = ta.value.slice(start, end);
          ta.setRangeText(e.key + selected + PAIRS[e.key], start, end, "end");
          ta.setSelectionRange(start + 1, start + 1 + selected.length);
          ta.dispatchEvent(new Event("input"));
        } else {
          insertAtCursor(e.key + PAIRS[e.key], 1);
        }
      }
    });
    function applyEditorFont() {
      var fs = (state.editorPrefs && state.editorPrefs.fontSize) || 16;
      document.documentElement.style.setProperty("--code-font-size", fs + "px");
      requestAnimationFrame(syncNums);
    }
    editor.querySelector("[data-font-dec]").addEventListener("click", function () {
      state.editorPrefs = state.editorPrefs || { fontSize: 16 };
      state.editorPrefs.fontSize = Math.max(14, (state.editorPrefs.fontSize || 16) - 1);
      state.editorPrefsUpdatedAt = Date.now(); save(); applyEditorFont();
      toast("Code ke akshar: " + state.editorPrefs.fontSize + "px");
    });
    editor.querySelector("[data-font-inc]").addEventListener("click", function () {
      state.editorPrefs = state.editorPrefs || { fontSize: 16 };
      state.editorPrefs.fontSize = Math.min(20, (state.editorPrefs.fontSize || 16) + 1);
      state.editorPrefsUpdatedAt = Date.now(); save(); applyEditorFont();
      toast("Code ke akshar: " + state.editorPrefs.fontSize + "px");
    });
    var fullBtn = editor.querySelector("[data-editor-full]");
    fullBtn.addEventListener("click", function () {
      var on = wrap.classList.toggle("editor-fullscreen");
      document.body.classList.toggle("editor-full-open", on);
      fullBtn.textContent = on ? "✕ Band karo" : "⛶";
      fullBtn.setAttribute("aria-pressed", on ? "true" : "false");
      fullBtn.setAttribute("aria-label", on ? "Poori screen band karo" : "Editor poori screen karo");
      requestAnimationFrame(syncNums);
      ta.focus();
    });
    applyEditorFont();

    var actions = document.createElement("div");
    actions.className = "editor-actions run-actions";
    var runBtn = document.createElement("button");
    runBtn.type = "button"; runBtn.className = "btn primary";
    runBtn.textContent = opts.runLabel || "▶ Chala ke dekho";
    runBtn.addEventListener("click", function () {
      if (guardBlank()) return;
      runBtn.disabled = true;
      var old = runBtn.textContent;
      runBtn.textContent = "⏳ Chal raha hai…";
      runPython(ta.value, output, opts.runOpts || {}).then(function (res) {
        runBtn.disabled = false; runBtn.textContent = old;
        if (opts.onRun) opts.onRun(res);
      });
    });
    actions.appendChild(runBtn);

    var clearBtn = document.createElement("button");
    clearBtn.type = "button"; clearBtn.className = "btn ghost small";
    clearBtn.textContent = "Output saaf karo";
    clearBtn.addEventListener("click", function () { output.hidden = true; output.innerHTML = ""; });
    actions.appendChild(clearBtn);

    var copyBtn = document.createElement("button");
    copyBtn.type = "button"; copyBtn.className = "btn ghost small";
    copyBtn.textContent = "📋 Code copy karo";
    copyBtn.addEventListener("click", function () { copyText(ta.value, "📋 Code copy ho gaya!"); });
    actions.appendChild(copyBtn);

    wrap.appendChild(editor);
    wrap.appendChild(actions);
    requestAnimationFrame(syncNums);

    return {
      el: wrap, textarea: ta, output: output, actions: actions, runBtn: runBtn,
      guardBlank: guardBlank,
      getCode: function () { return ta.value; },
      setCode: function (c) { ta.value = c; syncNums(); if (opts.onChange) opts.onChange(c); },
      run: function (runOpts) {
        if (guardBlank()) {
          return Promise.resolve({ ok: false, stdout: "", error: "blank-not-filled" });
        }
        runBtn.disabled = true;
        return runPython(ta.value, output, runOpts || {}).then(function (res) {
          runBtn.disabled = false;
          return res;
        });
      }
    };
  }

  /* ---------------- navigation ---------------- */
  var currentView = "home";
  function showView(name) {
    currentView = name;
    ["home", "lesson", "playground", "quiz", "cheat", "practice"].forEach(function (v) {
      $("view-" + v).classList.toggle("is-active", v === name);
    });
    document.querySelectorAll("[data-view]").forEach(function (b) {
      b.classList.toggle("is-active", b.getAttribute("data-view") === name ||
        ((name === "lesson" || name === "practice") && b.getAttribute("data-view") === "home"));
    });
    window.scrollTo({ top: 0, behavior: "auto" });
  }
  document.querySelectorAll("[data-view]").forEach(function (b) {
    b.addEventListener("click", function () { showView(b.getAttribute("data-view")); });
  });
  $("brandHome").addEventListener("click", function (e) { e.preventDefault(); showView("home"); });
  $("heroPlayBtn").addEventListener("click", function () { showView("playground"); });
  $("lessonBackBtn").addEventListener("click", function () { renderHome(); showView("home"); });

  /* ---------------- home ---------------- */
  function nextLesson() {
    for (var i = 0; i < LESSONS.length; i++) {
      if (state.done.indexOf(LESSONS[i].id) === -1) return LESSONS[i];
    }
    return null;
  }
  function renderProgress() {
    var done = state.done.length, total = LESSONS.length;
    var pct = total ? Math.round(done / total * 100) : 0;
    $("ringPct").textContent = pct + "%";
    $("ringFg").style.strokeDashoffset = String(226.2 * (1 - pct / 100));
    $("statLessons").textContent = done + "/" + total;
    $("statXp").textContent = state.xp;
    var li = levelInfo();
    $("statLevel").textContent = "Level " + li.level;
    $("statLevelName").textContent = li.name;
    $("statStreak").textContent = streakCount() + " din";
    $("progressFill").style.width = pct + "%";
    $("progressBar").setAttribute("aria-valuenow", String(pct));
    $("xpPill").textContent = "⭐ " + state.xp + " XP";
    var msg;
    if (done === 0) msg = "Pehla kadam sabse bada hota hai. Lesson 0 sirf 2 minute ka hai. 🌱";
    else if (done === total) msg = "Saare lessons poore! Tum ab Python ki neev wale coder ho. 🏆 Playground mein apne program banao!";
    else if (done >= total - 2) msg = "Bas " + (total - done) + " lesson bache hain — finish line dikh rahi hai! 🏁";
    else msg = "Shabash! " + done + " lesson ho gaye. Roj ek lesson = ek hafte mein Python ki neev pakki. 🚀";
    $("progressMsg").textContent = msg;
    var nxt = nextLesson();
    $("continueBtn").textContent = !nxt ? "🏆 Sab ho gaya — Playground khelo"
      : done === 0 ? "▶ Shuru karo — Lesson 0"
      : "▶ Aage badho — Lesson " + nxt.num + ": " + nxt.title.split("—")[0].trim();
    $("certCard").hidden = done !== total;
    if (done === total && !state.celebrated) {
      state.celebrated = true; save(); confetti();
    }
  }
  function renderHome() {
    renderProgress();
    var nxt = nextLesson();
    var html = "";
    LESSONS.forEach(function (lesson, i) {
      var isDone = state.done.indexOf(lesson.id) !== -1;
      var isNext = nxt && nxt.id === lesson.id;
      html += '<li class="path-item" style="animation-delay:' + Math.min(i * 45, 500) + 'ms">' +
        '<button type="button" class="lesson-card' + (isDone ? " is-done" : "") +
        (isNext ? " is-next" : "") + '" data-lesson="' + lesson.id + '">' +
        '<span class="lesson-icon" aria-hidden="true">' + lesson.icon + "</span>" +
        '<span class="lesson-meta"><b>Lesson ' + lesson.num + " · " + esc(lesson.title) + "</b>" +
        "<span>" + esc(lesson.sub) + "</span></span>" +
        '<span class="lesson-side"><span class="lesson-xp">⭐ ' + lesson.xp + " XP</span>" +
        '<span class="lesson-state">' +
        (isDone ? "✅ Ho gaya" : isNext ? "👉 Yahi se shuru karo" : "Khula hai") +
        "</span></span></button></li>";
    });
    $("lessonPath").innerHTML = html;
    document.querySelectorAll("[data-lesson]").forEach(function (b) {
      b.addEventListener("click", function () { openLesson(b.getAttribute("data-lesson")); });
    });
  }
  $("continueBtn").addEventListener("click", function () {
    var nxt = nextLesson();
    if (nxt) openLesson(nxt.id); else showView("playground");
  });
  $("resetBtn").addEventListener("click", function () {
    if (window.confirm("Pakka? Saari progress (lessons, XP, streak) mit jayegi aur zero se shuru hoga.")) {
      state = defaultState(); save(); renderHome();
      if (window.PyForgeFeatures) window.PyForgeFeatures.refresh();
      if (window.PyForgeAuth && window.PyForgeAuth.currentUser()) {
        window.PyForgeAuth.syncNow("manual");
      }
      toast("Progress reset ho gayi. Nayi shuruaat! 🌱");
    }
  });
  $("certName").addEventListener("input", function () {
    if (applyingRemoteState) return;
    state.certName = this.value; save();
  });
  $("certCopyBtn").addEventListener("click", function () {
    var name = state.certName.trim() || "________";
    copyText("🏆 PyForge Certificate of Awesomeness\n" +
      "Yeh certificate garv se diya jata hai " + name + " ko,\n" +
      "jisne PyForge ke saare 13 lessons poore karke Python ki neev pakki kar li. 🐍",
      "📋 Certificate copy ho gaya — kahin bhi chipka do!");
  });

  /* ---------------- exercise check ---------------- */
  function normalizeOut(s) {
    return String(s || "").replace(/\r\n/g, "\n").split("\n")
      .map(function (l) { return l.trimEnd(); }).join("\n").trim();
  }
  function checkExercise(lesson, editor, resultEl) {
    var check = lesson.exercise.check;
    var code = editor.getCode();
    resultEl.hidden = true;

    function verdict(pass, msg) {
      resultEl.hidden = false;
      resultEl.className = "check-result " + (pass ? "pass" : "fail");
      resultEl.innerHTML = msg;
      if (pass) {
        if (state.exerciseDone.indexOf(lesson.id) === -1) {
          state.exerciseDone.push(lesson.id); save();
          addXp(10, "exercise sahi!");
        } else toast("✅ Phir se sahi! Practice pakki ho rahi hai.");
        confetti();
      }
    }

    if (editor.guardBlank && editor.guardBlank()) {
      verdict(false, "Pehle ___ wali jagah sahi shabd bharo, phir check karo. Hint lene mein koi sharam nahi! 💡");
      return;
    }

    if (check.type === "codeContains") {
      var missing = check.values.filter(function (v) { return code.indexOf(v) === -1; });
      if (missing.length) {
        verdict(false, "Abhi kuch baki hai 💪 Code mein yeh hona chahiye: <b>" +
          esc(missing.join(", ")) + "</b>. Hint dekho, phir try karo.");
        return;
      }
      editor.run().then(function (res) {
        if (res.ok) verdict(true, "🎉 Shabash! Code sahi hai aur chala bhi. Tum toh coder ban rahe ho!");
        else verdict(false, "Code ke hisse sahi hain, lekin chalane mein galti aayi. Upar output mein samjhaya hai — theek karke phir check karo. 💪");
      });
      return;
    }

    var runOpts = {};
    if (check.type === "vars") runOpts.testCode = check.test;
    editor.run(runOpts).then(function (res) {
      if (!res.ok) {
        verdict(false, "Abhi nahi hua — koi baat nahi! Upar output padho, hint lo, phir try karo. Galti hi sabse badi teacher hai. 🙌");
        return;
      }
      var out = normalizeOut(res.stdout);
      if (check.type === "stdout") {
        if (out === normalizeOut(check.expected)) {
          verdict(true, "🎉 Ekdam sahi! Jawab bilkul waisa aaya jaisa chahiye tha: <b>" +
            esc(check.expected.replace(/\n/g, ", ")) + "</b>");
        } else {
          verdict(false, "Code chala, lekin jawab alag aaya. Chahiye tha: <b>" +
            esc(check.expected.replace(/\n/g, ", ")) + "</b> · Aaya: <b>" +
            esc(out.replace(/\n/g, ", ") || "(kuch nahi)") + "</b>. Hint dekh ke theek karo. 💪");
        }
      } else if (check.type === "stdoutContains" || check.type === "stdoutLines") {
        var need = check.values || check.contains || [];
        var miss = need.filter(function (v) { return out.indexOf(v) === -1; });
        var bad = (check.notContains || []).filter(function (v) { return out.indexOf(v) !== -1; });
        var linesOk = !check.minLines || out.split("\n").filter(Boolean).length >= check.minLines;
        if (!miss.length && !bad.length && linesOk) {
          verdict(true, "🎉 Shabash! Bilkul sahi kiya tumne!");
        } else if (bad.length) {
          verdict(false, "Paas ho! Bas ___ wali jagah apni cheez likhni baki hai. 💪");
        } else {
          verdict(false, "Code chala lekin kuch baki hai. Output mein yeh dikhna chahiye: <b>" +
            esc(miss.join(", ")) + "</b>. Steps phir se padho. 💪");
        }
      } else if (check.type === "vars") {
        var missOut = (check.stdoutContains || []).filter(function (v) { return out.indexOf(v) === -1; });
        if (missOut.length) {
          verdict(false, "Dabbe sahi hain! Bas print karna baki hai — output mein <b>" +
            esc(missOut.join(", ")) + "</b> dikhna chahiye. 💪");
        } else {
          verdict(true, "🎉 Ekdam sahi! Dabbe bhi sahi, print bhi sahi!");
        }
      }
    });
  }

  /* ---------------- lesson view ---------------- */
  function quizBlock(questions, opts) {
    opts = opts || {};
    var wrap = document.createElement("div");
    questions.forEach(function (q, qi) {
      var block = document.createElement("div");
      if (qi > 0) block.style.marginTop = "26px";
      var answered = false;
      block.innerHTML = '<p class="quiz-q">' + (opts.numbered ? (qi + 1) + ". " : "") + esc(q.q) + "</p>";
      var optsEl = document.createElement("div");
      optsEl.className = "quiz-opts";
      var why = document.createElement("div");
      why.className = "quiz-why"; why.hidden = true;
      q.options.forEach(function (opt, oi) {
        var b = document.createElement("button");
        b.type = "button"; b.className = "quiz-opt"; b.textContent = opt;
        b.addEventListener("click", function () {
          if (answered) return;
          answered = true;
          var correct = oi === q.answer;
          optsEl.querySelectorAll(".quiz-opt").forEach(function (el, i) {
            el.disabled = true;
            if (i === q.answer) el.classList.add("is-correct");
          });
          if (!correct) b.classList.add("is-wrong");
          why.hidden = false;
          why.innerHTML = "<b>" + (correct ? "✅ Sahi jawab!" : "❌ Koi baat nahi, ab samajh lo:") +
            "</b> " + esc(q.why);
          if (opts.onAnswer) opts.onAnswer(correct, q, oi);
        });
        optsEl.appendChild(b);
      });
      block.appendChild(optsEl);
      block.appendChild(why);
      wrap.appendChild(block);
    });
    return wrap;
  }

  function openLesson(id) {
    var idx = LESSONS.findIndex(function (l) { return l.id === id; });
    if (idx === -1) return;
    var lesson = LESSONS[idx];
    touchStreak();
    var body = $("lessonBody");
    body.innerHTML = "";

    var head = document.createElement("div");
    head.className = "lesson-head reveal";
    head.innerHTML = '<p class="eyebrow">LESSON ' + lesson.num + " / " + (LESSONS.length - 1) +
      " · ⭐ " + lesson.xp + " XP</p><h1>" + lesson.icon + " " + esc(lesson.title) + "</h1>" +
      '<p class="sub">' + esc(lesson.sub) + "</p>" +
      '<div class="suno-row"><button type="button" class="btn ghost small" data-suno-lesson="' +
      lesson.id + '">🔊 Suno — lesson padh ke sunao</button>' +
      '<button type="button" class="btn ghost small" data-suno-stop hidden>⏹ Roko</button></div>';
    body.appendChild(head);

    var analogy = document.createElement("div");
    analogy.className = "analogy reveal";
    analogy.innerHTML = '<b class="tag">💡 PEHLE ASAAAN BHASHA MEIN SAMJHO</b>' + esc(lesson.analogy);
    body.appendChild(analogy);

    if (lesson.words && lesson.words.length) {
      var words = document.createElement("div");
      words.className = "words reveal";
      words.innerHTML = lesson.words.map(function (w) {
        return '<div class="word"><b>' + esc(w[0]) + "</b><span>" + esc(w[1]) + "</span></div>";
      }).join("");
      body.appendChild(words);
    }

    var stepsCard = document.createElement("div");
    stepsCard.className = "card reveal";
    stepsCard.innerHTML = '<h2><span class="step-num">1</span>Chhote-chhote steps</h2>' +
      '<ol class="steps">' + lesson.steps.map(function (s) {
        return "<li>" + esc(s) + "</li>";
      }).join("") + "</ol>";
    body.appendChild(stepsCard);

    var exCard = document.createElement("div");
    exCard.className = "card reveal";
    exCard.innerHTML = '<h2><span class="step-num">2</span>Dekho aur chalao</h2>';
    var exEditor = createEditor({ code: lesson.example.code, title: "example.py",
      ariaLabel: "Example code — badal ke bhi chala sakte ho" });
    exCard.appendChild(exEditor.el);
    var exNote = document.createElement("p");
    exNote.className = "note";
    exNote.textContent = "👆 " + lesson.example.note + " Code badal ke chalane se kuch nahi bigdega — befikar try karo!";
    exCard.appendChild(exNote);
    body.appendChild(exCard);

    var pracCard = document.createElement("div");
    pracCard.className = "card reveal";
    pracCard.innerHTML = '<h2><span class="step-num">3</span>Ab tumhari baari</h2>' +
      "<p style='font-size:18px;margin:0 0 10px'><b>" + esc(lesson.exercise.task) + "</b></p>" +
      '<ol class="steps" style="margin-bottom:16px">' + lesson.exercise.steps.map(function (s) {
        return "<li>" + esc(s) + "</li>";
      }).join("") + "</ol>";
    var pracEditor = createEditor({ code: lesson.exercise.starter, title: "meri_practice.py",
      runLabel: "▶ Chala ke dekho", ariaLabel: "Exercise ka code yahan likho",
      blankGuard: true });
    pracCard.appendChild(pracEditor.el);

    var exActions = document.createElement("div");
    exActions.className = "editor-actions";
    var checkBtn = document.createElement("button");
    checkBtn.type = "button"; checkBtn.className = "btn blue";
    checkBtn.textContent = "✔ Check karo — sahi hai kya?";
    var hintBtn = document.createElement("button");
    hintBtn.type = "button"; hintBtn.className = "btn ghost small";
    hintBtn.textContent = "💡 Hint do";
    var solBtn = document.createElement("button");
    solBtn.type = "button"; solBtn.className = "btn ghost small";
    solBtn.textContent = "👀 Jawab dikhao";
    exActions.appendChild(checkBtn); exActions.appendChild(hintBtn); exActions.appendChild(solBtn);
    pracCard.appendChild(exActions);

    var resultEl = document.createElement("div");
    resultEl.hidden = true;
    pracCard.appendChild(resultEl);
    var hintBox = document.createElement("div");
    hintBox.className = "hint-box"; hintBox.hidden = true;
    pracCard.appendChild(hintBox);
    var solBox = document.createElement("div");
    solBox.className = "solution-box"; solBox.hidden = true;
    solBox.innerHTML = "<b>Jawab yeh hai</b> — pehle khud try karna zyada mazedaar hai, lekin dekhna bhi seekhna hai. " +
      "Samajh ke apne haath se likho, copy-paste se yaad nahi hota." +
      "<pre>" + esc(lesson.exercise.solution) + "</pre>";
    pracCard.appendChild(solBox);

    var hintIdx = 0;
    hintBtn.addEventListener("click", function () {
      var hints = lesson.exercise.hints;
      hintBox.hidden = false;
      hintBox.innerHTML = "<b>Hint " + (Math.min(hintIdx, hints.length - 1) + 1) + "/" + hints.length +
        ":</b> " + esc(hints[Math.min(hintIdx, hints.length - 1)]);
      hintIdx++;
      if (hintIdx >= hints.length) hintBtn.textContent = "💡 Yahi aakhri hint tha";
    });
    solBtn.addEventListener("click", function () {
      solBox.hidden = !solBox.hidden;
      solBtn.textContent = solBox.hidden ? "👀 Jawab dikhao" : "🙈 Jawab chhupao";
    });
    checkBtn.addEventListener("click", function () {
      checkBtn.disabled = true;
      checkExercise(lesson, pracEditor, resultEl);
      setTimeout(function () { checkBtn.disabled = false; }, 600);
    });
    body.appendChild(pracCard);

    var quizCard = document.createElement("div");
    quizCard.className = "card reveal";
    quizCard.innerHTML = '<h2><span class="step-num">4</span>Chhota sa quiz</h2>';
    quizCard.appendChild(quizBlock(lesson.quiz, { numbered: true,
      onAnswer: function (correct, q) {
        if (window.PyForgeFeatures) window.PyForgeFeatures.recordQuizAnswer(correct, q, lesson.id);
      } }));
    body.appendChild(quizCard);

    var encourage = document.createElement("div");
    encourage.className = "encourage reveal";
    encourage.textContent = "🌟 Yaad rakho: har bada coder kabhi bilkul zero pe tha. Galti hona matlab seekhna ho raha hai.";
    body.appendChild(encourage);

    var completeRow = document.createElement("div");
    completeRow.className = "complete-row";
    var isDone = state.done.indexOf(lesson.id) !== -1;
    var completeBtn = document.createElement("button");
    completeBtn.type = "button";
    completeBtn.setAttribute("data-complete-lesson", lesson.id);
    completeBtn.setAttribute("data-lesson-xp", String(lesson.xp));
    completeBtn.className = "btn " + (isDone ? "ghost" : "primary") + " big";
    completeBtn.textContent = isDone ? "✅ Yeh lesson ho gaya hai" :
      "🎉 Lesson poora ho gaya! (+" + lesson.xp + " XP)";
    completeBtn.addEventListener("click", function () {
      if (state.done.indexOf(lesson.id) === -1) {
        state.done.push(lesson.id); save();
        addXp(lesson.xp, "Lesson " + lesson.num + " poora!");
        confetti();
        completeBtn.className = "btn ghost big";
        completeBtn.textContent = "✅ Yeh lesson ho gaya hai";
        if (state.done.length === LESSONS.length) {
          toast("🏆 Saare 13 lessons poore! Certificate home pe hai!");
        }
      } else {
        toast("Yeh pehle se ho gaya hai — dohraana bhi achhi practice hai! 👍");
      }
    });
    completeRow.appendChild(completeBtn);
    body.appendChild(completeRow);

    var nav = document.createElement("div");
    nav.className = "lesson-nav";
    var prevBtn = document.createElement("button");
    prevBtn.type = "button"; prevBtn.className = "btn ghost";
    prevBtn.textContent = idx > 0 ? "← Lesson " + LESSONS[idx - 1].num : "← Home";
    prevBtn.addEventListener("click", function () {
      if (idx > 0) openLesson(LESSONS[idx - 1].id);
      else { renderHome(); showView("home"); }
    });
    var nextBtn = document.createElement("button");
    nextBtn.type = "button"; nextBtn.className = "btn blue";
    nextBtn.textContent = idx < LESSONS.length - 1 ? "Lesson " + LESSONS[idx + 1].num + " →" : "🏠 Home jao";
    nextBtn.addEventListener("click", function () {
      if (idx < LESSONS.length - 1) openLesson(LESSONS[idx + 1].id);
      else { renderHome(); showView("home"); }
    });
    nav.appendChild(prevBtn); nav.appendChild(nextBtn);
    body.appendChild(nav);

    showView("lesson");
  }

  /* ---------------- playground ---------------- */
  var SNIPPETS = [
    { name: "👋 Hello", code: 'print("Hello dost!")\nprint("Main Python seekh raha hu")\nprint("2 + 2 =", 2 + 2)' },
    { name: "✖ Table print", code: 'number = 7\nfor i in range(1, 11):\n    print(f"{number} x {i} = {number * i}")' },
    { name: "⭐ Star pattern", code: 'for i in range(1, 7):\n    print("*" * i)\nprint()\nfor i in range(6, 0, -1):\n    print("*" * i)' },
    { name: "🧮 Calculator", code: 'a = int(input("Pehla number: "))\nb = int(input("Dusra number: "))\nprint("Jod =", a + b)\nprint("Ghata =", a - b)\nprint("Guna =", a * b)\nif b != 0:\n    print("Bhaag =", a / b)' },
    { name: "🎲 Guessing game", code: 'import random\n\nchhupa = random.randint(1, 20)\nprint("1 se 20 mein number chhupaya hai!")\nwhile True:\n    guess = int(input("Guess karo: "))\n    if guess == chhupa:\n        print("Sahi pakde! Jeet gaye!")\n        break\n    elif guess < chhupa:\n        print("Bada number socho")\n    else:\n        print("Chhota number socho")' },
    { name: "📅 Umar wala", code: 'naam = input("Tumhara naam? ")\numar = int(input("Umar? "))\nprint(f"Namaste {naam}!")\nprint(f"10 saal baad tum {umar + 10} ke hoge")\nprint(f"Tum lagbhag {umar * 365} din jee chuke ho")' }
  ];
  var playgroundEditor = null;
  function initPlayground() {
    var row = $("snippetRow");
    SNIPPETS.forEach(function (snip, i) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "chip" + (i === 0 && !state.playground ? " is-active" : "");
      b.textContent = snip.name;
      b.addEventListener("click", function () {
        row.querySelectorAll(".chip").forEach(function (c) { c.classList.remove("is-active"); });
        b.classList.add("is-active");
        playgroundEditor.setCode(snip.code);
        toast("Program load ho gaya — ▶ dabao aur dekho!");
      });
      row.appendChild(b);
    });
    playgroundEditor = createEditor({
      code: state.playground || SNIPPETS[0].code,
      title: "playground.py",
      ariaLabel: "Playground code — jo marzi likho",
      onChange: function (code) {
        if (applyingRemoteState) return;
        state.playground = code;
        state.playgroundUpdatedAt = Date.now();
        save();
        $("autosaveNote").textContent = "💾 Save ho gaya " +
          new Date().toLocaleTimeString("hi-IN", { hour: "2-digit", minute: "2-digit" }) +
          " — page band karke aao, code yahi milega.";
      }
    });
    $("playgroundEditor").appendChild(playgroundEditor.el);
  }

  /* ---------------- quiz mode ---------------- */
  var quizState = null;
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function renderQuizStart() {
    var card = $("quizCard");
    card.innerHTML =
      '<div class="center"><p style="font-size:52px;margin:6px 0">🧠</p>' +
      "<h2>10 sawaal, saare lessons se</h2>" +
      "<p class='note' style='max-width:460px;margin:10px auto 20px'>Har sahi jawab pe ⭐ 5 XP. " +
      (state.quizBest ? "Tumhara best score: <b>" + state.quizBest + "/10</b>. Tod sakte ho?" :
        "Pehli baar hai — befikar khelo, galat jawab pe bhi samjhaya jayega.") + "</p>" +
      '<button type="button" class="btn primary big" id="quizStartBtn">▶ Quiz shuru karo</button></div>';
    $("quizStartBtn").addEventListener("click", startQuiz);
  }
  function startQuiz() {
    var pool = [];
    LESSONS.forEach(function (l) {
      l.quiz.forEach(function (q) { pool.push({ q: q, lesson: l }); });
    });
    quizState = { questions: shuffle(pool).slice(0, 10), idx: 0, score: 0 };
    renderQuizQuestion();
  }
  function renderQuizQuestion() {
    var card = $("quizCard");
    var item = quizState.questions[quizState.idx];
    card.innerHTML = "";
    var top = document.createElement("div");
    top.className = "quiz-top";
    top.innerHTML = "<span>Sawaal " + (quizState.idx + 1) + " / 10</span>" +
      "<span>Lesson " + item.lesson.num + " se</span>" +
      "<span>Score: " + quizState.score + " ⭐</span>";
    card.appendChild(top);
    var bar = document.createElement("div");
    bar.className = "progress-bar"; bar.style.marginBottom = "20px";
    bar.innerHTML = '<div class="progress-fill" style="width:' +
      (quizState.idx / 10 * 100) + '%"></div>';
    card.appendChild(bar);

    var answered = false;
    card.appendChild(quizBlock([item.q], {
      onAnswer: function (correct, q) {
        if (answered) return;
        answered = true;
        if (window.PyForgeFeatures) {
          window.PyForgeFeatures.recordQuizAnswer(correct, q || item.q, item.lesson.id);
        }
        if (correct) { quizState.score++; addXp(5, "quiz sahi jawab"); }
        touchStreak();
        var next = document.createElement("button");
        next.type = "button"; next.className = "btn primary";
        next.style.marginTop = "18px"; next.style.width = "100%";
        next.textContent = quizState.idx < 9 ? "Agla sawaal →" : "🏁 Result dekho";
        next.addEventListener("click", function () {
          quizState.idx++;
          if (quizState.idx < 10) renderQuizQuestion();
          else renderQuizResult();
        });
        card.appendChild(next);
        next.focus();
      }
    }));
  }
  function renderQuizResult() {
    var score = quizState.score;
    var isBest = score > state.quizBest;
    if (isBest) { state.quizBest = score; save(); }
    var msg = score === 10 ? "Perfect! Python tumhare khoon mein hai! 🏆"
      : score >= 8 ? "Bahut badhiya! Bas thoda sa aur. 🔥"
      : score >= 5 ? "Achha hai! Jo galat hue, woh lessons dohra lo. 💪"
      : "Koi baat nahi — har ustad kabhi zero pe tha. Lessons dohra ke phir aao. 🌱";
    $("quizCard").innerHTML =
      '<div class="center"><p class="quiz-score-big">' + score + "/10</p>" +
      "<h2>" + msg + "</h2>" +
      (isBest && score > 0 ? "<p class='note'>🎉 Naya best score!</p>" : "") +
      '<div class="editor-actions" style="justify-content:center;margin-top:22px">' +
      '<button type="button" class="btn primary" id="quizAgainBtn">🔁 Phir khelo</button>' +
      '<button type="button" class="btn ghost" id="quizHomeBtn">📚 Lessons pe jao</button></div></div>';
    if (score >= 8) confetti();
    if (window.PyForgeFeatures) window.PyForgeFeatures.checkBadges();
    $("quizAgainBtn").addEventListener("click", startQuiz);
    $("quizHomeBtn").addEventListener("click", function () { renderHome(); showView("home"); });
  }

  /* ---------------- cheat sheet ---------------- */
  var CHEAT = [
    { title: "🖨 print — screen pe dikhao", desc: "Jo bolna hai brackets mein. Words quotes mein, number bina quotes.", code: 'print("Hello")\nprint(42)\nprint("Score", 100)', keys: "print dikhao output bolna" },
    { title: "📦 Dabba — variable", desc: "Naam wala dabba. = se cheez daalo, naam bolke cheez nikalo.", code: 'naam = "Ravi"\numar = 21\nprint(naam, umar)', keys: "dabba variable naam value" },
    { title: "🧮 Hisaab — operators", desc: "+ jod, - ghata, * guna, / bhaag, // poora bhaag, % bacha hua, ** power.", code: "print(10 + 5)\nprint(10 * 5)\nprint(10 // 4)\nprint(10 % 4)\nprint(2 ** 3)", keys: "hisaab number jod guna bhaag operator math" },
    { title: "🙋 input — user se poochho", desc: "Jawab hamesha words mein aata hai. Number chahiye toh int() lagao.", code: 'naam = input("Naam? ")\numar = int(input("Umar? "))\nprint(f"{naam}, {umar} saal")', keys: "input poochho user jawab int f-string" },
    { title: "🔤 Words — string", desc: "len lambai, upper bade akshar, lower chhote, [0] pehla akshar.", code: 'shabd = "python"\nprint(len(shabd))\nprint(shabd.upper())\nprint(shabd[0])', keys: "string word akshar len upper lower" },
    { title: "🛒 List — shopping list", desc: "Cheezon ki kataar. append se jodo, number se nikalo (0 se shuru).", code: 'samaan = ["doodh", "bread"]\nsamaan.append("chai")\nprint(samaan[0])\nprint(len(samaan))', keys: "list shopping append kataar" },
    { title: "📒 Dictionary — naam-pata diary", desc: "Chaabi (key) se cheez (value) nikalo.", code: 'banda = {"naam": "Ravi", "umar": 21}\nprint(banda["naam"])\nbanda["sheher"] = "Panvel"', keys: "dictionary diary key value chaabi" },
    { title: "🚦 if/else — agar-magar", desc: "Shart sach toh ek rasta, jhooth toh dusra. Colon aur 4 space mat bhoolna.", code: 'umar = 20\nif umar >= 18:\n    print("Vote do")\nelse:\n    print("Chhote ho")', keys: "if else agar shart faisla condition" },
    { title: "🔁 for loop — gin ke ghumo", desc: "range(5) matlab 0,1,2,3,4. List pe bhi ghum sakte ho.", code: 'for i in range(5):\n    print("Chakkar", i)', keys: "for loop ghumo range chakkar baar baar" },
    { title: "♾ while loop — jab tak sach", desc: "Shart sach hai tab tak ghumo. Shart badalna ya break lagana zaroor.", code: "ginti = 1\nwhile ginti <= 3:\n    print(ginti)\n    ginti = ginti + 1", keys: "while loop jab tak break ghumo" },
    { title: "🏭 Function — apni machine", desc: "def se banao, return se jawab do, naam() se chalao.", code: "def jodo(a, b):\n    return a + b\n\nprint(jodo(3, 4))", keys: "function machine def return" },
    { title: "🏠 Class — naksha", desc: "Class naksha hai, object usse bani asal cheez.", code: 'class Kutta:\n    def __init__(self, naam):\n        self.naam = naam\n    def bhonko(self):\n        print(f"{self.naam}: Bhow!")\n\nmoti = Kutta("Moti")\nmoti.bhonko()', keys: "class object naksha blueprint self" },
    { title: "🛟 try/except — galti pakdo", desc: "Safety net: galti ho toh program gire nahi, sambhal jaye.", code: "try:\n    print(10 / 0)\nexcept:\n    print(\"Galti pakdi gayi!\")", keys: "try except error galti safety" },
    { title: "🎲 Random number", desc: "Computer se chhupa number chunwao — game banane ke kaam ka.", code: "import random\nprint(random.randint(1, 10))", keys: "random number game chhupa dice" }
  ];
  function renderCheat(filter) {
    var grid = $("cheatGrid");
    var q = (filter || "").trim().toLowerCase();
    var shown = 0;
    grid.innerHTML = "";
    CHEAT.forEach(function (card) {
      var hay = (card.title + " " + card.desc + " " + card.keys + " " + card.code).toLowerCase();
      if (q && hay.indexOf(q) === -1) return;
      shown++;
      var el = document.createElement("div");
      el.className = "cheat-card";
      el.innerHTML = "<h3>" + esc(card.title) + "</h3><p>" + esc(card.desc) + "</p>" +
        "<pre>" + esc(card.code) + "</pre>";
      var actions = document.createElement("div");
      actions.className = "editor-actions";
      actions.style.marginTop = "0";
      var copyBtn = document.createElement("button");
      copyBtn.type = "button"; copyBtn.className = "btn ghost small";
      copyBtn.textContent = "📋 Copy karo";
      copyBtn.addEventListener("click", function () { copyText(card.code); });
      var playBtn = document.createElement("button");
      playBtn.type = "button"; playBtn.className = "btn blue small";
      playBtn.textContent = "▶ Playground mein chalao";
      playBtn.addEventListener("click", function () {
        playgroundEditor.setCode(card.code);
        showView("playground");
        toast("Code playground mein hai — ▶ dabao!");
      });
      actions.appendChild(copyBtn); actions.appendChild(playBtn);
      el.appendChild(actions);
      grid.appendChild(el);
    });
    $("cheatEmpty").hidden = shown !== 0;
  }
  $("cheatSearch").addEventListener("input", function () { renderCheat(this.value); });

  /* ---------------- account sync integration ---------------- */
  function applySyncedState(merged) {
    applyingRemoteState = true;
    try {
      state = normalizeState(merged);
      save({ preserveTimestamp: true, skipSync: true });
      $("certName").value = state.certName || "";
      if (playgroundEditor && typeof state.playground === "string") {
        playgroundEditor.setCode(state.playground);
      }
      renderHome();
      if (window.PyForgeFeatures) window.PyForgeFeatures.refresh();
      if (!quizState) renderQuizStart();
      var completeBtn = document.querySelector("[data-complete-lesson]");
      if (completeBtn) {
        var lessonId = completeBtn.getAttribute("data-complete-lesson");
        var xp = completeBtn.getAttribute("data-lesson-xp");
        if (state.done.indexOf(lessonId) !== -1) {
          completeBtn.className = "btn ghost big";
          completeBtn.textContent = "✅ Yeh lesson ho gaya hai";
        } else {
          completeBtn.className = "btn primary big";
          completeBtn.textContent = "🎉 Lesson poora ho gaya! (+" + xp + " XP)";
        }
      }
    } finally {
      applyingRemoteState = false;
    }
  }
  function progressSummary() {
    var li = levelInfo();
    return state.done.length + "/13 lessons · ⭐ " + state.xp + " XP · Level " +
      li.level + " · 🔥 " + streakCount() + " din streak";
  }

  /* ---------------- features API ---------------- */
  window.PyForgeApp = {
    getState: function () { return state; },
    save: save,
    addXp: addXp,
    toast: toast,
    confetti: confetti,
    createEditor: createEditor,
    showView: showView,
    renderHome: renderHome,
    renderProgress: renderProgress,
    lessons: LESSONS,
    todayKey: todayKey,
    istDateOffset: istDateOffset,
    streakCount: streakCount,
    levelInfo: levelInfo,
    normalizeOut: normalizeOut,
    esc: esc,
    copyText: copyText,
    touchStreak: touchStreak,
    getPlaygroundEditor: function () { return playgroundEditor; }
  };

  /* ---------------- init ---------------- */
  if (state.certName) $("certName").value = state.certName;
  renderHome();
  initPlayground();
  renderQuizStart();
  renderCheat("");
  if (window.PyForgeAuth) {
    window.PyForgeAuth.init({
      getState: function () { return state; },
      applyState: applySyncedState,
      getSummary: progressSummary,
      toast: toast
    });
  }
})();
