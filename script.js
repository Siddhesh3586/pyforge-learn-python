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
    /* India (IST) calendar date — the daily challenge and streak change together for everyone. */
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
    var startAgo = set[todayKey()] ? 0 : 1; /* yesterday's streak still counts today */
    while (set[istDateOffset(startAgo + count)]) count++;
    return count;
  }
  var LEVELS = ["New Explorer", "Learner", "Code Friend", "Python Hero", "Code Master", "Python Champion"];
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
    function done() { toast(okMsg || "📋 Copied!"); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallback(); });
    } else fallback();
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(); }
      catch (e) { toast("Copy failed — select the code and copy it yourself"); }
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
    onStatus("The Python engine is loading… the first time takes a little while (it depends on your internet). Once it loads, everything runs fast. ☕");
    pyodidePromise = new Promise(function (resolve, reject) {
      var script = document.createElement("script");
      script.src = PYODIDE_INDEX + "pyodide.js";
      script.onload = function () {
        if (typeof window.loadPyodide !== "function") {
          reject(new Error("Engine file arrived but loadPyodide was not found"));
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
        reject(new Error("Could not download the engine from the CDN"));
      };
      document.head.appendChild(script);
    });
    /* if it failed, let the next try start fresh */
    pyodidePromise.catch(function () { pyodidePromise = null; });
    return pyodidePromise;
  }

  var INPUT_SHIM = [
    "import builtins as _pf_builtins",
    "from js import prompt as _pf_prompt",
    "def _pf_input(p=''):",
    "    _r = _pf_prompt(str(p) if p else 'Python is asking you something:')",
    "    if _r is None:",
    "        raise EOFError('Input was cancelled')",
    "    print(str(p) + str(_r))",
    "    return str(_r)",
    "_pf_builtins.input = _pf_input"
  ].join("\n");

  var FRIENDLY_ERRORS = {
    NameError: "The computer could not find a name. The box name may be wrong, or the box was never made. Check the spelling — big and small letters matter too (Name and name are different).",
    SyntaxError: "The computer could not understand this line — like half a sentence. Are the quotes closed? Are the brackets closed? Does the line need a colon (:) at the end? Check the line above too.",
    IndentationError: "The space at the start of a line is wrong. Lines inside if/for/def need 4 spaces, and all the inside lines should line up.",
    TypeError: "Two different types were mixed — like adding a word and a number. Use int() when you need a number, and str() when you need a word.",
    ValueError: "The type is right but the value is wrong — like int(\"abc\") cannot become a number. Check what you typed.",
    ZeroDivisionError: "You tried to divide by 0 — that is impossible in maths. Check that the bottom number is not 0.",
    IndexError: "The list does not have that many things. Remember, counting starts at 0 — in a list of 3 things, the last number is 2.",
    KeyError: "That key is not in the dictionary. Check the spelling of the key.",
    EOFError: "The input box was cancelled, so the program stopped. No problem — run it again and type your answer.",
    AttributeError: "The name after the dot (.) does not belong to that thing. word.upper() is right, but word.wrong() will not work. Check the spelling after the dot.",
    ModuleNotFoundError: "The library you asked for was not found. Check the spelling — this website has the common Python libraries.",
    ImportError: "Something went wrong while bringing in the library. Check both names: the library and the thing.",
    RecursionError: "The function keeps calling itself without stopping. Add a stopping rule (a base case)."
  };
  function friendlyError(errText) {
    for (var name in FRIENDLY_ERRORS) {
      if (errText.indexOf(name) !== -1) return { name: name, msg: FRIENDLY_ERRORS[name] };
    }
    return null;
  }
  /* Do not show Pyodide's internal traceback lines to the user — keep only
     the last real exception line, as a small mono line. */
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
    return "The program stopped";
  }
  function errorCardHtml(title, msg, rawLine, gentle) {
    var html = '<div class="friendly' + (gentle ? " is-gentle" : "") + '">' +
      '<b class="error-title">' + esc(title) + "</b>" +
      '<span class="error-msg">' + esc(msg) + "</span>";
    if (rawLine) {
      html += '<span class="raw">In computer language: ' + esc(rawLine) + "</span>";
    }
    return html + "</div>";
  }
  function stdoutHtml(text) {
    return text ? '<span class="stdout">' + esc(text) + "</span>" : "";
  }

  /* run the code and show it in the output element. Returns Promise<{ok, stdout, error}> */
  function runPython(code, outputEl, opts) {
    opts = opts || {};
    outputEl.hidden = false;
    outputEl.classList.remove("is-error");

    if (/while\s+True\s*:/.test(code) && code.indexOf("break") === -1) {
      var go = window.confirm(
        "Wait! This code has while True but no break — " +
        "it can spin round and round forever and freeze the page.\n\n" +
        "Do you still want to run it?");
      if (!go) {
        outputEl.innerHTML = '<span class="out-label">OUTPUT</span>' +
          "Okay, not run. Add break inside to stop the loop, or change the condition. 👍";
        return Promise.resolve({ ok: false, stdout: "", error: "cancelled" });
      }
    }

    function setLoading(msg) {
      outputEl.innerHTML = '<span class="out-label">OUTPUT</span>' +
        '<div class="loading"><span class="spinner"></span><span>' + esc(msg) + "</span></div>";
    }
    if (!pyodideReady) setLoading("The Python engine is loading… the first time takes a little while. ☕");
    else setLoading("Running…");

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
          outputEl.innerHTML = '<span class="out-label">OUTPUT</span>' +
            stdoutHtml(out || "(nothing was printed — did you add print()?)");
          cleanup();
          return { ok: true, stdout: out, error: null };
        })
        .catch(function (err) {
          var raw = String((err && err.message) || err);
          var finalLine = extractFinalError(raw);
          var friendly = friendlyError(raw);
          var html = '<span class="out-label">OUTPUT</span>' + stdoutHtml(stdoutBuf);
          if (opts.testCode && raw.indexOf("AssertionError") !== -1) {
            var assertMsg = finalLine.replace(/^AssertionError:\s*/, "");
            html += errorCardHtml("Not yet, but you are close! 💪",
              assertMsg || "The answer is different from what was expected.", null, true);
          } else if (friendly) {
            html += errorCardHtml("Oops, a mistake — no problem, everyone makes them! 🙌",
              friendly.msg, finalLine, false);
          } else {
            html += errorCardHtml("Oops, a mistake — no problem, everyone makes them! 🙌",
              "The program stopped in the middle. The small line below says why, in computer language — compare it with the steps above.",
              finalLine, false);
          }
          outputEl.classList.add("is-error");
          outputEl.innerHTML = html;
          cleanup();
          return { ok: false, stdout: stdoutBuf, error: raw };
        });
    }).catch(function (err) {
      outputEl.classList.add("is-error");
      outputEl.innerHTML = '<span class="out-label">OUTPUT</span>' +
        errorCardHtml("The Python engine did not load 😕",
          "The first time, the engine comes from the internet — check your internet and press ▶ again. " +
          "Until then, read the lessons, play the quiz, and look at the cheat sheet — those work without the engine.",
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
      '<span class="editor-title">' + esc(opts.title || "my_code.py") + "</span>" +
      '<span class="editor-tools">' +
      '<button type="button" class="editor-tool" data-font-dec aria-label="Make the code letters smaller">A−</button>' +
      '<button type="button" class="editor-tool" data-font-inc aria-label="Make the code letters bigger">A+</button>' +
      '<button type="button" class="editor-tool" data-editor-full aria-label="Make the editor full screen" aria-pressed="false">⛶</button>' +
      "</span></div>" +
      '<div class="editor-body"><div class="line-nums" aria-hidden="true"><span class="line-nums-inner">1</span></div></div>';
    var body = editor.querySelector(".editor-body");
    var nums = editor.querySelector(".line-nums");
    var numsInner = editor.querySelector(".line-nums-inner");
    var ta = document.createElement("textarea");
    ta.className = "code-input";
    ta.value = opts.code || "";
    ta.spellcheck = false;
    ta.setAttribute("aria-label", opts.ariaLabel || "Write Python code here");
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
      output.innerHTML = '<span class="out-label">OUTPUT</span>' +
        errorCardHtml("Fill in the blank first ✏️",
          "Fill the ___ blank with the right word first, then run it. The answer is hidden in the steps above — you can take a hint too.",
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
      toast("Code letter size: " + state.editorPrefs.fontSize + "px");
    });
    editor.querySelector("[data-font-inc]").addEventListener("click", function () {
      state.editorPrefs = state.editorPrefs || { fontSize: 16 };
      state.editorPrefs.fontSize = Math.min(20, (state.editorPrefs.fontSize || 16) + 1);
      state.editorPrefsUpdatedAt = Date.now(); save(); applyEditorFont();
      toast("Code letter size: " + state.editorPrefs.fontSize + "px");
    });
    var fullBtn = editor.querySelector("[data-editor-full]");
    fullBtn.addEventListener("click", function () {
      var on = wrap.classList.toggle("editor-fullscreen");
      document.body.classList.toggle("editor-full-open", on);
      fullBtn.textContent = on ? "✕ Close" : "⛶";
      fullBtn.setAttribute("aria-pressed", on ? "true" : "false");
      fullBtn.setAttribute("aria-label", on ? "Close full screen" : "Make the editor full screen");
      requestAnimationFrame(syncNums);
      ta.focus();
    });
    applyEditorFont();

    var actions = document.createElement("div");
    actions.className = "editor-actions run-actions";
    var runBtn = document.createElement("button");
    runBtn.type = "button"; runBtn.className = "btn primary";
    runBtn.textContent = opts.runLabel || "▶ Run it and see";
    runBtn.addEventListener("click", function () {
      if (guardBlank()) return;
      runBtn.disabled = true;
      var old = runBtn.textContent;
      runBtn.textContent = "⏳ Running…";
      runPython(ta.value, output, opts.runOpts || {}).then(function (res) {
        runBtn.disabled = false; runBtn.textContent = old;
        if (opts.onRun) opts.onRun(res);
      });
    });
    actions.appendChild(runBtn);

    var clearBtn = document.createElement("button");
    clearBtn.type = "button"; clearBtn.className = "btn ghost small";
    clearBtn.textContent = "Clear output";
    clearBtn.addEventListener("click", function () { output.hidden = true; output.innerHTML = ""; });
    actions.appendChild(clearBtn);

    var copyBtn = document.createElement("button");
    copyBtn.type = "button"; copyBtn.className = "btn ghost small";
    copyBtn.textContent = "📋 Copy code";
    copyBtn.addEventListener("click", function () { copyText(ta.value, "📋 Code copied!"); });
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
    $("statStreak").textContent = streakCount() + " days";
    $("progressFill").style.width = pct + "%";
    $("progressBar").setAttribute("aria-valuenow", String(pct));
    $("xpPill").textContent = "⭐ " + state.xp + " XP";
    var msg;
    if (done === 0) msg = "The first step is the biggest. Lesson 0 takes only 2 minutes. 🌱";
    else if (done === total) msg = "All lessons done! You now know the basics of Python. 🏆 Make your own programs in the Playground!";
    else if (done >= total - 2) msg = "Just " + (total - done) + " more to go — you can see the finish line! 🏁";
    else msg = "Well done! " + done + " lessons done. One lesson a day = strong Python basics in a week. 🚀";
    $("progressMsg").textContent = msg;
    var nxt = nextLesson();
    $("continueBtn").textContent = !nxt ? "🏆 All done — play in the Playground"
      : done === 0 ? "▶ Start — Lesson 0"
      : "▶ Keep going — Lesson " + nxt.num + ": " + nxt.title.split("—")[0].trim();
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
        (isDone ? "✅ Done" : isNext ? "👉 Start here" : "Open") +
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
    if (window.confirm("Are you sure? All progress (lessons, XP, streak) will be erased and you will start from zero.")) {
      state = defaultState(); save(); renderHome();
      if (window.PyForgeFeatures) window.PyForgeFeatures.refresh();
      if (window.PyForgeAuth && window.PyForgeAuth.currentUser()) {
        window.PyForgeAuth.syncNow("manual");
      }
      toast("Progress reset. A fresh start! 🌱");
    }
  });
  $("certName").addEventListener("input", function () {
    if (applyingRemoteState) return;
    state.certName = this.value; save();
  });
  $("certCopyBtn").addEventListener("click", function () {
    var name = state.certName.trim() || "________";
    copyText("🏆 PyForge Certificate of Awesomeness\n" +
      "This certificate is proudly given to " + name + ",\n" +
      "who finished all 13 PyForge lessons and built strong Python basics. 🐍",
      "📋 Certificate copied — paste it anywhere!");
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
          addXp(10, "exercise correct!");
        } else toast("✅ Correct again! Your practice is getting stronger.");
        confetti();
      }
    }

    if (editor.guardBlank && editor.guardBlank()) {
      verdict(false, "Fill the ___ blank with the right word first, then check. There is no shame in taking a hint! 💡");
      return;
    }

    if (check.type === "codeContains") {
      var missing = check.values.filter(function (v) { return code.indexOf(v) === -1; });
      if (missing.length) {
        verdict(false, "Something is still missing 💪 Your code should have: <b>" +
          esc(missing.join(", ")) + "</b>. Look at a hint, then try again.");
        return;
      }
      editor.run().then(function (res) {
        if (res.ok) verdict(true, "🎉 Well done! The code is right and it ran too. You are becoming a coder!");
        else verdict(false, "The parts of the code are right, but something went wrong when it ran. The output above explains it — fix it and check again. 💪");
      });
      return;
    }

    var runOpts = {};
    if (check.type === "vars") runOpts.testCode = check.test;
    editor.run(runOpts).then(function (res) {
      if (!res.ok) {
        verdict(false, "Not yet — no problem! Read the output above, take a hint, then try again. Mistakes are the best teacher. 🙌");
        return;
      }
      var out = normalizeOut(res.stdout);
      if (check.type === "stdout") {
        if (out === normalizeOut(check.expected)) {
          verdict(true, "🎉 Exactly right! The answer came out just as it should: <b>" +
            esc(check.expected.replace(/\n/g, ", ")) + "</b>");
        } else {
          verdict(false, "The code ran, but the answer is different. It should be: <b>" +
            esc(check.expected.replace(/\n/g, ", ")) + "</b> · You got: <b>" +
            esc(out.replace(/\n/g, ", ") || "(nothing)") + "</b>. Look at a hint and fix it. 💪");
        }
      } else if (check.type === "stdoutContains" || check.type === "stdoutLines") {
        var need = check.values || check.contains || [];
        var miss = need.filter(function (v) { return out.indexOf(v) === -1; });
        var bad = (check.notContains || []).filter(function (v) { return out.indexOf(v) !== -1; });
        var linesOk = !check.minLines || out.split("\n").filter(Boolean).length >= check.minLines;
        if (!miss.length && !bad.length && linesOk) {
          verdict(true, "🎉 Well done! You did it exactly right!");
        } else if (bad.length) {
          verdict(false, "You are close! You still need to write your own thing in the ___ blank. 💪");
        } else {
          verdict(false, "The code ran but something is missing. The output should show: <b>" +
            esc(miss.join(", ")) + "</b>. Read the steps again. 💪");
        }
      } else if (check.type === "vars") {
        var missOut = (check.stdoutContains || []).filter(function (v) { return out.indexOf(v) === -1; });
        if (missOut.length) {
          verdict(false, "The boxes are right! You just need to print — the output should show <b>" +
            esc(missOut.join(", ")) + "</b>. 💪");
        } else {
          verdict(true, "🎉 Exactly right! The boxes are right and the print is right!");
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
          why.innerHTML = "<b>" + (correct ? "✅ Correct answer!" : "❌ No problem, let's learn it now:") +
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
      lesson.id + '">🔊 Listen — read the lesson aloud</button>' +
      '<button type="button" class="btn ghost small" data-suno-stop hidden>⏹ Stop</button></div>';
    body.appendChild(head);

    var analogy = document.createElement("div");
    analogy.className = "analogy reveal";
    analogy.innerHTML = '<b class="tag">💡 FIRST, UNDERSTAND IT IN SIMPLE WORDS</b>' + esc(lesson.analogy);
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
    stepsCard.innerHTML = '<h2><span class="step-num">1</span>Small steps</h2>' +
      '<ol class="steps">' + lesson.steps.map(function (s) {
        return "<li>" + esc(s) + "</li>";
      }).join("") + "</ol>";
    body.appendChild(stepsCard);

    var exCard = document.createElement("div");
    exCard.className = "card reveal";
    exCard.innerHTML = '<h2><span class="step-num">2</span>Look and run it</h2>';
    var exEditor = createEditor({ code: lesson.example.code, title: "example.py",
      ariaLabel: "Example code — you can change it and run it" });
    exCard.appendChild(exEditor.el);
    var exNote = document.createElement("p");
    exNote.className = "note";
    exNote.textContent = "👆 " + lesson.example.note + " Changing the code and running it will not break anything — try freely!";
    exCard.appendChild(exNote);
    body.appendChild(exCard);

    var pracCard = document.createElement("div");
    pracCard.className = "card reveal";
    pracCard.innerHTML = '<h2><span class="step-num">3</span>Now it is your turn</h2>' +
      "<p style='font-size:18px;margin:0 0 10px'><b>" + esc(lesson.exercise.task) + "</b></p>" +
      '<ol class="steps" style="margin-bottom:16px">' + lesson.exercise.steps.map(function (s) {
        return "<li>" + esc(s) + "</li>";
      }).join("") + "</ol>";
    var pracEditor = createEditor({ code: lesson.exercise.starter, title: "my_practice.py",
      runLabel: "▶ Run it and see", ariaLabel: "Write the exercise code here",
      blankGuard: true });
    pracCard.appendChild(pracEditor.el);

    var exActions = document.createElement("div");
    exActions.className = "editor-actions";
    var checkBtn = document.createElement("button");
    checkBtn.type = "button"; checkBtn.className = "btn blue";
    checkBtn.textContent = "✔ Check — is it right?";
    var hintBtn = document.createElement("button");
    hintBtn.type = "button"; hintBtn.className = "btn ghost small";
    hintBtn.textContent = "💡 Give me a hint";
    var solBtn = document.createElement("button");
    solBtn.type = "button"; solBtn.className = "btn ghost small";
    solBtn.textContent = "👀 Show the answer";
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
    solBox.innerHTML = "<b>Here is the answer</b> — trying it yourself first is more fun, but looking is learning too. " +
      "Understand it and write it with your own hands; copy-paste does not help you remember." +
      "<pre>" + esc(lesson.exercise.solution) + "</pre>";
    pracCard.appendChild(solBox);

    var hintIdx = 0;
    hintBtn.addEventListener("click", function () {
      var hints = lesson.exercise.hints;
      hintBox.hidden = false;
      hintBox.innerHTML = "<b>Hint " + (Math.min(hintIdx, hints.length - 1) + 1) + "/" + hints.length +
        ":</b> " + esc(hints[Math.min(hintIdx, hints.length - 1)]);
      hintIdx++;
      if (hintIdx >= hints.length) hintBtn.textContent = "💡 That was the last hint";
    });
    solBtn.addEventListener("click", function () {
      solBox.hidden = !solBox.hidden;
      solBtn.textContent = solBox.hidden ? "👀 Show the answer" : "🙈 Hide the answer";
    });
    checkBtn.addEventListener("click", function () {
      checkBtn.disabled = true;
      checkExercise(lesson, pracEditor, resultEl);
      setTimeout(function () { checkBtn.disabled = false; }, 600);
    });
    body.appendChild(pracCard);

    var quizCard = document.createElement("div");
    quizCard.className = "card reveal";
    quizCard.innerHTML = '<h2><span class="step-num">4</span>A small quiz</h2>';
    quizCard.appendChild(quizBlock(lesson.quiz, { numbered: true,
      onAnswer: function (correct, q) {
        if (window.PyForgeFeatures) window.PyForgeFeatures.recordQuizAnswer(correct, q, lesson.id);
      } }));
    body.appendChild(quizCard);

    var encourage = document.createElement("div");
    encourage.className = "encourage reveal";
    encourage.textContent = "🌟 Remember: every great coder once started from zero. Making a mistake means you are learning.";
    body.appendChild(encourage);

    var completeRow = document.createElement("div");
    completeRow.className = "complete-row";
    var isDone = state.done.indexOf(lesson.id) !== -1;
    var completeBtn = document.createElement("button");
    completeBtn.type = "button";
    completeBtn.setAttribute("data-complete-lesson", lesson.id);
    completeBtn.setAttribute("data-lesson-xp", String(lesson.xp));
    completeBtn.className = "btn " + (isDone ? "ghost" : "primary") + " big";
    completeBtn.textContent = isDone ? "✅ This lesson is done" :
      "🎉 Lesson complete! (+" + lesson.xp + " XP)";
    completeBtn.addEventListener("click", function () {
      if (state.done.indexOf(lesson.id) === -1) {
        state.done.push(lesson.id); save();
        addXp(lesson.xp, "Lesson " + lesson.num + " complete!");
        confetti();
        completeBtn.className = "btn ghost big";
        completeBtn.textContent = "✅ This lesson is done";
        if (state.done.length === LESSONS.length) {
          toast("🏆 All 13 lessons done! Your certificate is on the home page!");
        }
      } else {
        toast("This was already done — doing it again is good practice too! 👍");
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
    nextBtn.textContent = idx < LESSONS.length - 1 ? "Lesson " + LESSONS[idx + 1].num + " →" : "🏠 Go home";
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
    { name: "👋 Hello", code: 'print("Hello friend!")\nprint("I am learning Python")\nprint("2 + 2 =", 2 + 2)' },
    { name: "✖ Print a table", code: 'number = 7\nfor i in range(1, 11):\n    print(f"{number} x {i} = {number * i}")' },
    { name: "⭐ Star pattern", code: 'for i in range(1, 7):\n    print("*" * i)\nprint()\nfor i in range(6, 0, -1):\n    print("*" * i)' },
    { name: "🧮 Calculator", code: 'a = int(input("First number: "))\nb = int(input("Second number: "))\nprint("Add =", a + b)\nprint("Subtract =", a - b)\nprint("Multiply =", a * b)\nif b != 0:\n    print("Divide =", a / b)' },
    { name: "🎲 Guessing game", code: 'import random\n\nhidden = random.randint(1, 20)\nprint("I hid a number from 1 to 20!")\nwhile True:\n    guess = int(input("Your guess: "))\n    if guess == hidden:\n        print("You got it! You win!")\n        break\n    elif guess < hidden:\n        print("Think of a bigger number")\n    else:\n        print("Think of a smaller number")' },
    { name: "📅 Age checker", code: 'name = input("Your name? ")\nage = int(input("Your age? "))\nprint(f"Hello {name}!")\nprint(f"In 10 years you will be {age + 10}")\nprint(f"You have lived about {age * 365} days")' }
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
        toast("Program loaded — press ▶ and see!");
      });
      row.appendChild(b);
    });
    playgroundEditor = createEditor({
      code: state.playground || SNIPPETS[0].code,
      title: "playground.py",
      ariaLabel: "Playground code — write anything you like",
      onChange: function (code) {
        if (applyingRemoteState) return;
        state.playground = code;
        state.playgroundUpdatedAt = Date.now();
        save();
        $("autosaveNote").textContent = "💾 Saved at " +
          new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }) +
          " — close the page and come back, your code will be here.";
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
      "<h2>10 questions from all the lessons</h2>" +
      "<p class='note' style='max-width:460px;margin:10px auto 20px'>⭐ 5 XP for every correct answer. " +
      (state.quizBest ? "Your best score: <b>" + state.quizBest + "/10</b>. Can you beat it?" :
        "This is your first time — play freely. Wrong answers will be explained too.") + "</p>" +
      '<button type="button" class="btn primary big" id="quizStartBtn">▶ Start the quiz</button></div>';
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
    top.innerHTML = "<span>Question " + (quizState.idx + 1) + " / 10</span>" +
      "<span>From Lesson " + item.lesson.num + "</span>" +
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
        if (correct) { quizState.score++; addXp(5, "correct quiz answer"); }
        touchStreak();
        var next = document.createElement("button");
        next.type = "button"; next.className = "btn primary";
        next.style.marginTop = "18px"; next.style.width = "100%";
        next.textContent = quizState.idx < 9 ? "Next question →" : "🏁 See the result";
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
    var msg = score === 10 ? "Perfect! Python is in your blood! 🏆"
      : score >= 8 ? "Very good! Just a little more. 🔥"
      : score >= 5 ? "Good! Go over the lessons you got wrong once more. 💪"
      : "No problem — every master once started from zero. Go over the lessons and come back. 🌱";
    $("quizCard").innerHTML =
      '<div class="center"><p class="quiz-score-big">' + score + "/10</p>" +
      "<h2>" + msg + "</h2>" +
      (isBest && score > 0 ? "<p class='note'>🎉 New best score!</p>" : "") +
      '<div class="editor-actions" style="justify-content:center;margin-top:22px">' +
      '<button type="button" class="btn primary" id="quizAgainBtn">🔁 Play again</button>' +
      '<button type="button" class="btn ghost" id="quizHomeBtn">📚 Go to lessons</button></div></div>';
    if (score >= 8) confetti();
    if (window.PyForgeFeatures) window.PyForgeFeatures.checkBadges();
    $("quizAgainBtn").addEventListener("click", startQuiz);
    $("quizHomeBtn").addEventListener("click", function () { renderHome(); showView("home"); });
  }

  /* ---------------- cheat sheet ---------------- */
  var CHEAT = [
    { title: "🖨 print — show it on screen", desc: "Put what you want to say in brackets. Words go in quotes, numbers do not.", code: 'print("Hello")\nprint(42)\nprint("Score", 100)', keys: "print show output say display" },
    { title: "📦 Box — variable", desc: "A box with a name. Put something in with =, take it out by saying the name.", code: 'name = "Ravi"\nage = 21\nprint(name, age)', keys: "box variable name value store" },
    { title: "🧮 Maths — operators", desc: "+ add, - subtract, * multiply, / divide, // whole-number divide, % remainder, ** power.", code: "print(10 + 5)\nprint(10 * 5)\nprint(10 // 4)\nprint(10 % 4)\nprint(2 ** 3)", keys: "maths number add multiply divide operator math" },
    { title: "🙋 input — ask the user", desc: "The answer always comes back as words. Use int() when you need a number.", code: 'name = input("Name? ")\nage = int(input("Age? "))\nprint(f"{name}, {age} years old")', keys: "input ask user answer int f-string question" },
    { title: "🔤 Words — string", desc: "len is length, upper makes big letters, lower makes small letters, [0] is the first letter.", code: 'word = "python"\nprint(len(word))\nprint(word.upper())\nprint(word[0])', keys: "string word letter len upper lower text" },
    { title: "🛒 List — shopping list", desc: "A line of things. Add with append, take out by number (counting starts at 0).", code: 'items = ["milk", "bread"]\nitems.append("tea")\nprint(items[0])\nprint(len(items))', keys: "list shopping append items" },
    { title: "📒 Dictionary — name-and-detail diary", desc: "Use a key to take out a value.", code: 'person = {"name": "Ravi", "age": 21}\nprint(person["name"])\nperson["city"] = "Panvel"', keys: "dictionary diary key value" },
    { title: "🚦 if/else — making a choice", desc: "If the condition is true, take one path. If false, take the other. Do not forget the colon and 4 spaces.", code: 'age = 20\nif age >= 18:\n    print("You can vote")\nelse:\n    print("Too young")', keys: "if else choice condition decision" },
    { title: "🔁 for loop — go round and count", desc: "range(5) means 0, 1, 2, 3, 4. You can also go through a list.", code: 'for i in range(5):\n    print("Round", i)', keys: "for loop range round repeat count" },
    { title: "♾ while loop — while it is true", desc: "Keep going while the condition is true. Always change the condition or add break.", code: "count = 1\nwhile count <= 3:\n    print(count)\n    count = count + 1", keys: "while loop break repeat until" },
    { title: "🏭 Function — your own machine", desc: "Make it with def, give the answer with return, run it with name().", code: "def add(a, b):\n    return a + b\n\nprint(add(3, 4))", keys: "function machine def return" },
    { title: "🏠 Class — a blueprint", desc: "A class is the blueprint. An object is a real thing made from it.", code: 'class Dog:\n    def __init__(self, name):\n        self.name = name\n    def bark(self):\n        print(f"{self.name}: Woof!")\n\nbuddy = Dog("Buddy")\nbuddy.bark()', keys: "class object blueprint self" },
    { title: "🛟 try/except — catch mistakes", desc: "A safety net: if a mistake happens, the program does not fall. It recovers.", code: "try:\n    print(10 / 0)\nexcept:\n    print(\"Mistake caught!\")", keys: "try except error mistake safety catch" },
    { title: "🎲 Random number", desc: "Let the computer pick a hidden number — great for making games.", code: "import random\nprint(random.randint(1, 10))", keys: "random number game hidden dice" }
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
      copyBtn.textContent = "📋 Copy";
      copyBtn.addEventListener("click", function () { copyText(card.code); });
      var playBtn = document.createElement("button");
      playBtn.type = "button"; playBtn.className = "btn blue small";
      playBtn.textContent = "▶ Run in Playground";
      playBtn.addEventListener("click", function () {
        playgroundEditor.setCode(card.code);
        showView("playground");
        toast("The code is in the Playground — press ▶!");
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
          completeBtn.textContent = "✅ This lesson is done";
        } else {
          completeBtn.className = "btn primary big";
          completeBtn.textContent = "🎉 Lesson complete! (+" + xp + " XP)";
        }
      }
    } finally {
      applyingRemoteState = false;
    }
  }
  function progressSummary() {
    var li = levelInfo();
    return state.done.length + "/13 lessons · ⭐ " + state.xp + " XP · Level " +
      li.level + " · 🔥 " + streakCount() + " day streak";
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
