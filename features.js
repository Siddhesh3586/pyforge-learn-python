/* PyForge improvement bundle: daily challenge, badges, flashcards, galti diary,
   program library, PWA, suno, streak calendar, share/certificate cards. */
(function (global) {
  "use strict";

  var CHALLENGES = [
    { id: "dc-hello", title: "Namaste bolo", task: "Screen pe bilkul aise print karo: Namaste PyForge!",
      starter: 'print("___")', hint: "print ke andar quotes mein wahi line likho jo maangi hai.",
      solution: 'print("Namaste PyForge!")', expected: "Namaste PyForge!" },
    { id: "dc-jod", title: "Jod wala hisaab", task: "17 + 25 ka jawab print karo.",
      starter: "print(17 ___ 25)", hint: "Jod ka nishan + hai, quotes mat lagana.",
      solution: "print(17 + 25)", expected: "42" },
    { id: "dc-dabba", title: "Naam wala dabba", task: "dabba naam ka variable banao jisme \"coder\" rakho, phir use print karo.",
      starter: 'dabba = "___"\nprint(dabba)', hint: "Quotes ke andar coder likho.",
      solution: 'dabba = "coder"\nprint(dabba)', expected: "coder" },
    { id: "dc-guna", title: "Guna table ka ek step", task: "9 x 6 ka jawab print karo (guna ka nishan star hai).",
      starter: "print(9 ___ 6)", hint: "Python mein guna = * (star).",
      solution: "print(9 * 6)", expected: "54" },
    { id: "dc-lambai", title: "Shabd ki lambai", task: "\"python\" shabd mein kitne akshar hain, print karo.",
      starter: 'shabd = "python"\nprint(___(shabd))', hint: "Lambai naapne wala dost hai len().",
      solution: 'shabd = "python"\nprint(len(shabd))', expected: "6" },
    { id: "dc-bade", title: "Bade akshar", task: "\"namaste\" ko bade aksharon mein print karo.",
      starter: 'shabd = "namaste"\nprint(shabd.___())', hint: "Dot ke baad upper() lagta hai.",
      solution: 'shabd = "namaste"\nprint(shabd.upper())', expected: "NAMASTE" },
    { id: "dc-list", title: "List ka pehla dost", task: "List ka pehla item print karo. Yaad rakho, ginti 0 se shuru!",
      starter: 'dost = ["Asha", "Ravi", "Meera"]\nprint(dost[___])', hint: "Pehla item number 0 pe hota hai.",
      solution: 'dost = ["Asha", "Ravi", "Meera"]\nprint(dost[0])', expected: "Asha" },
    { id: "dc-append", title: "List mein jodo", task: "List mein \"chai\" jodo, phir poori list print karo.",
      starter: 'samaan = ["doodh"]\nsamaan.___("chai")\nprint(samaan)', hint: "Jodne wala dost hai append().",
      solution: 'samaan = ["doodh"]\nsamaan.append("chai")\nprint(samaan)', expected: "['doodh', 'chai']" },
    { id: "dc-if", title: "Agar-magar faisla", task: "umar 20 hai. Agar umar 18 ya zyada hai toh \"Vote do\" print karo.",
      starter: 'umar = 20\nif umar ___ 18:\n    print("Vote do")', hint: "\"Ya zyada\" ka nishan >= hai.",
      solution: 'umar = 20\nif umar >= 18:\n    print("Vote do")', expected: "Vote do" },
    { id: "dc-loop", title: "Teen chakkar", task: "Loop se 1, 2, 3 alag-alag line mein print karo.",
      starter: "for i in range(1, ___):\n    print(i)", hint: "range(1, 4) matlab 1, 2, 3 — aakhri number nahi aata.",
      solution: "for i in range(1, 4):\n    print(i)", expected: "1\n2\n3" },
    { id: "dc-star", title: "Taaron ki line", task: "Ek line mein 5 taare print karo: *****",
      starter: 'print("*" ___ 5)', hint: "Word ko number se guna karne se woh dohra jata hai.",
      solution: 'print("*" * 5)', expected: "*****" },
    { id: "dc-bacha", title: "Bacha hua hissa", task: "17 ko 5 se bhaag do, bacha hua hissa (remainder) print karo.",
      starter: "print(17 ___ 5)", hint: "Bacha hua hissa % deta hai.",
      solution: "print(17 % 5)", expected: "2" },
    { id: "dc-dict", title: "Diary se nikalo", task: "Dictionary se naam nikaal ke print karo.",
      starter: 'banda = {"naam": "Ravi", "umar": 21}\nprint(banda["___"])', hint: "Chaabi (key) ka naam hai naam.",
      solution: 'banda = {"naam": "Ravi", "umar": 21}\nprint(banda["naam"])', expected: "Ravi" },
    { id: "dc-func", title: "Apni machine", task: "dugna naam ki machine banao jo number ka dugna return kare. dugna(8) print karo.",
      starter: "def dugna(n):\n    return n ___ 2\n\nprint(dugna(8))", hint: "Dugna matlab 2 se guna.",
      solution: "def dugna(n):\n    return n * 2\n\nprint(dugna(8))", expected: "16" },
    { id: "dc-fstring", title: "Sundar line", task: "f-string se print karo: Mera score 95 hai",
      starter: 'score = 95\nprint(f"Mera score {___} hai")', hint: "Ghughraale brackets {} ke andar dabbe ka naam aata hai.",
      solution: 'score = 95\nprint(f"Mera score {score} hai")', expected: "Mera score 95 hai" },
    { id: "dc-sumlist", title: "List ka jod", task: "Numbers ki list ka kul jod print karo.",
      starter: "numbers = [10, 20, 30]\nprint(___(numbers))", hint: "Jod wala dost hai sum().",
      solution: "numbers = [10, 20, 30]\nprint(sum(numbers))", expected: "60" },
    { id: "dc-even", title: "Jod ya visham?", task: "number 14 hai. Agar woh 2 se poora kat jaye (bacha 0) toh \"Jod number\" print karo.",
      starter: 'number = 14\nif number % 2 == ___:\n    print("Jod number")', hint: "Poora katne pe bacha hua hissa 0 hota hai.",
      solution: 'number = 14\nif number % 2 == 0:\n    print("Jod number")', expected: "Jod number" },
    { id: "dc-reverse", title: "Ulta shabd", task: "\"abc\" ko ulta karke print karo.",
      starter: 'shabd = "abc"\nprint(shabd[___])', hint: "Ulta karne ka jaadu hai [::-1].",
      solution: 'shabd = "abc"\nprint(shabd[::-1])', expected: "cba" },
    { id: "dc-while", title: "Ginti ginno", task: "while loop se 3, 2, 1 print karo.",
      starter: "ginti = 3\nwhile ginti >= 1:\n    print(ginti)\n    ginti = ginti ___ 1", hint: "Har chakkar mein ginti ek kam karo, warna loop rukega nahi.",
      solution: "ginti = 3\nwhile ginti >= 1:\n    print(ginti)\n    ginti = ginti - 1", expected: "3\n2\n1" },
    { id: "dc-max", title: "Sabse bada", task: "List mein sabse bada number print karo.",
      starter: "numbers = [7, 42, 15]\nprint(___(numbers))", hint: "Sabse bada dhundhne wala dost hai max().",
      solution: "numbers = [7, 42, 15]\nprint(max(numbers))", expected: "42" },
    { id: "dc-try", title: "Galti pakdo", task: "try/except se 10/0 wali galti pakdo aur \"Galti pakdi\" print karo.",
      starter: "try:\n    print(10 / 0)\nexcept:\n    print(\"___\")", hint: "except ke andar wahi line likho jo maangi hai.",
      solution: 'try:\n    print(10 / 0)\nexcept:\n    print("Galti pakdi")', expected: "Galti pakdi" }
  ];

  var FLASHCARDS = [
    { id: "fc-print", front: "print() kya karta hai?", back: "Screen pe dikhata hai — computer ka munh hai.", code: 'print("Hello")' },
    { id: "fc-quotes", front: "Quotes \" \" kyun lagate hain?", back: "Words ko band karne ke liye. Bina quotes computer use dabbe ka naam samjhega.", code: 'print("5 + 3")  # 5 + 3 dikhega' },
    { id: "fc-var", front: "Variable kya hai?", back: "Naam wala dabba — andar cheez rakho, naam bolke nikalo.", code: 'umar = 21\nprint(umar)' },
    { id: "fc-equal", front: "x = 5 mein = ka matlab?", back: "Dabbe mein cheez daalna. Yeh hisaab wala barabar nahi hai.", code: "x = 5" },
    { id: "fc-types", front: "Word aur number mein farak?", back: "Word quotes mein (\"42\"), number bina quotes (42). Number pe hisaab hota hai.", code: 'print(42 + 8)   # 50\nprint("42")     # word' },
    { id: "fc-ops", front: "Guna aur bhaag ke nishan?", back: "Guna = * (star), bhaag = / (slash).", code: "print(6 * 7)\nprint(10 / 4)" },
    { id: "fc-floor", front: "// kya deta hai?", back: "Poora-poora bhaag, bina dashamlav. 7 // 2 = 3.", code: "print(7 // 2)  # 3" },
    { id: "fc-mod", front: "% kya deta hai?", back: "Bacha hua hissa. 7 % 2 = 1. Jod number check karne mein kaam aata hai.", code: "print(7 % 2)  # 1" },
    { id: "fc-power", front: "** ka matlab?", back: "Power. 2 ** 3 = 2 x 2 x 2 = 8.", code: "print(2 ** 3)  # 8" },
    { id: "fc-input", front: "input() se kya aata hai?", back: "Hamesha words (text). Number chahiye toh int() lagao.", code: 'umar = int(input("Umar? "))' },
    { id: "fc-fstring", front: "f-string kaise banti hai?", back: "Quotes se pehle f, dabba {} ke andar.", code: 'naam = "Ravi"\nprint(f"Namaste {naam}")' },
    { id: "fc-len", front: "len() kya naapta hai?", back: "Lambai — shabd ke akshar ya list ki cheezein.", code: 'print(len("python"))  # 6' },
    { id: "fc-upper", front: "upper() aur lower()?", back: "upper = bade akshar, lower = chhote akshar.", code: 'print("hi".upper())  # HI' },
    { id: "fc-index", front: "List ki ginti kahan se shuru?", back: "0 se! Pehli cheez number 0, dusri 1.", code: 'dost = ["Asha", "Ravi"]\nprint(dost[0])  # Asha' },
    { id: "fc-append", front: "List mein cheez kaise jodein?", back: "append() se — aakhir mein jud jati hai.", code: 'samaan = ["doodh"]\nsamaan.append("chai")' },
    { id: "fc-dict", front: "Dictionary kya hai?", back: "Naam-pata diary — chaabi (key) se cheez (value) nikalo.", code: 'banda = {"naam": "Ravi"}\nprint(banda["naam"])' },
    { id: "fc-if", front: "if ke baad kya zaroor hai?", back: "Colon (:) aur agli line 4 space andar.", code: "if umar >= 18:\n    print(\"Vote do\")" },
    { id: "fc-compare", front: "Barabar check karne ka nishan?", back: "Do barabar == . Ek = dabbe mein daalna hai.", code: "if score == 100:\n    print(\"Perfect\")" },
    { id: "fc-range", front: "range(5) kya deta hai?", back: "0, 1, 2, 3, 4 — aakhri number nahi aata.", code: "for i in range(5):\n    print(i)" },
    { id: "fc-for", front: "for loop kab use karein?", back: "Jab gin ke ya list ki har cheez pe ghumna ho.", code: 'for dost in ["Asha", "Ravi"]:\n    print(dost)' },
    { id: "fc-while", front: "while loop kab rukta hai?", back: "Jab shart jhooth ho jaye. Shart badalna ya break lagana zaroor.", code: "ginti = 1\nwhile ginti <= 3:\n    print(ginti)\n    ginti += 1" },
    { id: "fc-break", front: "break kya karta hai?", back: "Loop ko beech mein rok ke bahar nikaal deta hai.", code: "while True:\n    break  # turant ruk gaya" },
    { id: "fc-def", front: "Function kaise banayein?", back: "def naam(): se banao, naam() se chalao.", code: "def namaste():\n    print(\"Namaste!\")\n\nnamaste()" },
    { id: "fc-return", front: "return kya karta hai?", back: "Machine ka jawab wapas deta hai, jise dabbe mein rakh sakte ho.", code: "def jodo(a, b):\n    return a + b" },
    { id: "fc-class", front: "Class aur object mein farak?", back: "Class naksha hai, object usse bani asal cheez.", code: 'class Kutta:\n    pass\n\nmoti = Kutta()' },
    { id: "fc-self", front: "self kya hai?", back: "Object khud ko kehta hai \"main\". self.naam matlab is object ka naam.", code: "def __init__(self, naam):\n    self.naam = naam" },
    { id: "fc-try", front: "try/except kyun?", back: "Safety net — galti ho toh program gire nahi, sambhal jaye.", code: "try:\n    print(10 / 0)\nexcept:\n    print(\"Galti pakdi\")" },
    { id: "fc-error", front: "Error aaye toh pehle kya padho?", back: "Aakhri line — galti ka naam wahi batata hai. Ghabrana nahi, sabse hoti hai.", code: "# NameError = naam nahi mila\n# SyntaxError = likhne mein gadbad" }
  ];

  var BADGES = [
    { id: "pehla-kadam", icon: "🌱", name: "Pehla Kadam", desc: "Pehla lesson poora kiya",
      test: function (s) { return s.done.length >= 1; } },
    { id: "paanch-lesson", icon: "🖐️", name: "Paanch Lesson", desc: "5 lessons poore kiye",
      test: function (s) { return s.done.length >= 5; } },
    { id: "saare-lesson", icon: "🏆", name: "Python ki Neev", desc: "Saare 13 lessons poore kiye",
      test: function (s, c) { return s.done.length >= c.lessonsTotal; } },
    { id: "xp-100", icon: "⭐", name: "100 XP Club", desc: "100 XP kama liye",
      test: function (s) { return s.xp >= 100; } },
    { id: "xp-500", icon: "🌟", name: "500 XP Star", desc: "500 XP kama liye",
      test: function (s) { return s.xp >= 500; } },
    { id: "streak-3", icon: "🔥", name: "3 Din Streak", desc: "3 din lagataar seekha",
      test: function (s, c) { return c.streak >= 3; } },
    { id: "streak-7", icon: "🚀", name: "7 Din Streak", desc: "7 din lagataar seekha",
      test: function (s, c) { return c.streak >= 7; } },
    { id: "quiz-master", icon: "🧠", name: "Quiz Master", desc: "Quiz mein 8 ya zyada score",
      test: function (s) { return s.quizBest >= 8; } },
    { id: "daily-first", icon: "📅", name: "Daily Hero", desc: "Pehla daily challenge poora kiya",
      test: function (s) { return s.dailyDone.length >= 1; } },
    { id: "program-saved", icon: "💾", name: "Program Maker", desc: "Playground mein apna program save kiya",
      test: function (s) { return s.programs.some(function (p) { return !p.deleted; }); } },
    { id: "flash-master", icon: "🃏", name: "Yaad Pakka", desc: "20 flashcards yaad kar liye",
      test: function (s) { return s.flashKnown.length >= 20; } },
    { id: "exercise-hero", icon: "💪", name: "Exercise Hero", desc: "10 exercises sahi kiye",
      test: function (s) { return s.exerciseDone.length >= 10; } }
  ];

  function dailyIndexForDate(dateKey) {
    var h = 0, s = String(dateKey || "");
    for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
    return h % CHALLENGES.length;
  }
  function encodeCodeForHash(code) {
    var bytes = new TextEncoder().encode(String(code || ""));
    var bin = "";
    bytes.forEach(function (b) { bin += String.fromCharCode(b); });
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  function decodeCodeFromHash(text) {
    var b64 = String(text || "").replace(/-/g, "+").replace(/_/g, "/");
    while (b64.length % 4) b64 += "=";
    var bin = atob(b64);
    var bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }

  var api = { CHALLENGES: CHALLENGES, FLASHCARDS: FLASHCARDS, BADGES: BADGES,
    dailyIndexForDate: dailyIndexForDate,
    encodeCodeForHash: encodeCodeForHash, decodeCodeFromHash: decodeCodeFromHash };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (!global || !global.document || !global.PyForgeApp) return;

  var app = global.PyForgeApp;
  var esc = app.esc;
  function $(id) { return document.getElementById(id); }
  function state() { return app.getState(); }
  function save() { app.save(); }

  /* ---------------- badges ---------------- */
  function badgeContext() {
    return { streak: app.streakCount(), lessonsTotal: app.lessons.length };
  }
  function checkBadges() {
    var s = state(), ctx = badgeContext(), fresh = [];
    BADGES.forEach(function (b) {
      if (s.badges.indexOf(b.id) === -1 && b.test(s, ctx)) {
        s.badges.push(b.id); fresh.push(b);
      }
    });
    if (fresh.length) {
      save();
      fresh.forEach(function (b, i) {
        setTimeout(function () {
          app.toast(b.icon + " Naya badge mila: " + b.name + "!");
        }, i * 900);
      });
      app.confetti();
      renderBadges();
    }
    return fresh;
  }
  function badgesHtml(compact) {
    var s = state();
    return '<div class="badge-grid' + (compact ? " is-compact" : "") + '">' + BADGES.map(function (b) {
      var got = s.badges.indexOf(b.id) !== -1;
      return '<div class="badge-item' + (got ? " is-got" : "") + '" title="' + esc(b.desc) + '">' +
        '<span class="badge-icon" aria-hidden="true">' + (got ? b.icon : "🔒") + "</span>" +
        "<b>" + esc(b.name) + "</b><span>" + esc(got ? b.desc : "Abhi band hai") + "</span></div>";
    }).join("") + "</div>";
  }
  function renderBadges() {
    var card = $("badgesCard");
    if (card) {
      var got = state().badges.length;
      card.innerHTML = '<div class="card feature-card"><h2>🏅 Tumhare badges ' +
        '<small class="feature-sub">' + got + "/" + BADGES.length + " mile</small></h2>" +
        badgesHtml(false) + "</div>";
    }
    var profile = $("profileBadges");
    if (profile) {
      profile.innerHTML = "<h3 class='profile-badges-title'>🏅 Badges (" +
        state().badges.length + "/" + BADGES.length + ")</h3>" + badgesHtml(true);
    }
  }

  /* ---------------- daily challenge ---------------- */
  var dailyEditor = null, dailyHintShown = false;
  function todaysChallenge() {
    return CHALLENGES[dailyIndexForDate(app.todayKey())];
  }
  function renderDailyStatus() {
    var el = $("dailyStatus");
    if (!el) return;
    var done = state().dailyDone.indexOf(app.todayKey()) !== -1;
    el.innerHTML = done
      ? "✅ <b>Aaj ka challenge ho gaya!</b> Kal naya challenge aayega. Streak banaye rakho 🔥"
      : "⭐ Poora karne pe <b>+15 XP</b> milega. Ek din mein ek hi baar.";
    el.className = "daily-status" + (done ? " is-done" : "");
    var btn = $("dailyCheckBtn");
    if (btn) btn.textContent = done ? "✔ Phir se check karo (practice)" : "✔ Check karo — sahi hai kya?";
  }
  function buildDaily() {
    var host = $("dailyChallengeCard");
    if (!host) return;
    var ch = todaysChallenge();
    host.innerHTML = '<div class="card feature-card daily-card">' +
      '<p class="eyebrow">📅 AAJ KA CHALLENGE · ROZ NAYA</p>' +
      "<h2>" + esc(ch.title) + "</h2>" +
      '<p class="feature-task"><b>' + esc(ch.task) + "</b></p>" +
      '<p id="dailyStatus" role="status"></p><div id="dailyEditorHost"></div>' +
      '<div class="editor-actions">' +
      '<button type="button" class="btn blue" id="dailyCheckBtn">✔ Check karo — sahi hai kya?</button>' +
      '<button type="button" class="btn ghost small" id="dailyHintBtn">💡 Hint do</button>' +
      '<button type="button" class="btn ghost small" id="dailySolBtn">👀 Jawab dikhao</button></div>' +
      '<div class="check-result" id="dailyResult" hidden></div>' +
      '<div class="hint-box" id="dailyHint" hidden></div>' +
      '<div class="solution-box" id="dailySolution" hidden><b>Jawab yeh hai</b> — samajh ke apne haath se likho.' +
      "<pre>" + esc(ch.solution) + "</pre></div></div>";
    dailyEditor = app.createEditor({ code: ch.starter, title: "aaj_ka_challenge.py",
      runLabel: "▶ Chala ke dekho", ariaLabel: "Daily challenge ka code", blankGuard: true });
    $("dailyEditorHost").appendChild(dailyEditor.el);
    $("dailyHintBtn").addEventListener("click", function () {
      var box = $("dailyHint");
      box.hidden = false;
      box.innerHTML = "<b>Hint:</b> " + esc(ch.hint);
      dailyHintShown = true;
    });
    $("dailySolBtn").addEventListener("click", function () {
      var box = $("dailySolution");
      box.hidden = !box.hidden;
      this.textContent = box.hidden ? "👀 Jawab dikhao" : "🙈 Jawab chhupao";
    });
    $("dailyCheckBtn").addEventListener("click", function () {
      var btn = this, result = $("dailyResult");
      if (dailyEditor.guardBlank()) {
        result.hidden = false;
        result.className = "check-result fail";
        result.textContent = "Pehle ___ wali jagah sahi shabd bharo, phir check karo. 💡";
        return;
      }
      btn.disabled = true;
      dailyEditor.run().then(function (res) {
        btn.disabled = false;
        result.hidden = false;
        var out = app.normalizeOut(res.stdout);
        if (res.ok && out === app.normalizeOut(ch.expected)) {
          result.className = "check-result pass";
          var today = app.todayKey();
          if (state().dailyDone.indexOf(today) === -1) {
            state().dailyDone.push(today);
            state().dailyDone.sort();
            save();
            result.innerHTML = "🎉 <b>Daily challenge poora!</b> Jawab ekdam sahi: <b>" +
              esc(ch.expected.replace(/\n/g, ", ")) + "</b>";
            app.addXp(15, "daily challenge poora!");
            app.confetti();
          } else {
            result.innerHTML = "🎉 Phir se sahi! Aaj ka XP pehle hi mil chuka hai — practice pakki ho rahi hai.";
          }
          renderDailyStatus();
          checkBadges();
        } else if (res.ok) {
          result.className = "check-result fail";
          result.innerHTML = "Code chala, lekin jawab alag aaya. Chahiye tha: <b>" +
            esc(ch.expected.replace(/\n/g, ", ")) + "</b> · Aaya: <b>" +
            esc(out.replace(/\n/g, ", ") || "(kuch nahi)") + "</b>. Hint dekh ke theek karo. 💪";
        } else {
          result.className = "check-result fail";
          result.textContent = "Abhi nahi hua — koi baat nahi! Upar output padho, hint lo, phir try karo. 🙌";
        }
      });
    });
    renderDailyStatus();
  }

  /* ---------------- streak calendar + weekly goal ---------------- */
  function renderStreak() {
    var host = $("streakCard");
    if (!host) return;
    var set = {};
    state().streakDates.forEach(function (d) { set[d] = true; });
    var dots = "";
    for (var ago = 27; ago >= 0; ago--) {
      var key = app.istDateOffset(ago);
      var day = Number(key.slice(8, 10));
      dots += '<span class="streak-dot' + (set[key] ? " is-on" : "") +
        (ago === 0 ? " is-today" : "") + '" title="' + key + '">' + day + "</span>";
    }
    var weekActive = 0;
    for (var i = 0; i < 7; i++) if (set[app.istDateOffset(i)]) weekActive++;
    var goal = 5, pct = Math.min(100, Math.round(weekActive / goal * 100));
    host.innerHTML = '<div class="card feature-card"><h2>🔥 Streak calendar ' +
      '<small class="feature-sub">pichhle 28 din</small></h2>' +
      '<div class="streak-layout"><div class="streak-grid" aria-label="Pichhle 28 din ki activity">' +
      dots + "</div>" +
      '<div class="weekly-goal"><div class="ring-wrap small-ring">' +
      '<svg class="ring" viewBox="0 0 84 84" aria-hidden="true">' +
      '<circle class="ring-bg" cx="42" cy="42" r="36"></circle>' +
      '<circle class="ring-fg" cx="42" cy="42" r="36" style="stroke-dashoffset:' +
      (226.2 * (1 - pct / 100)) + '"></circle></svg>' +
      '<div class="ring-num"><b>' + weekActive + "/" + goal + "</b><span>din</span></div></div>" +
      "<p><b>Hafta goal:</b> 7 din mein " + goal + " din seekho.<br>" +
      (weekActive >= goal ? "🎉 Goal poora! Shabash!" :
        "Abhi " + (goal - weekActive) + " din aur chahiye is hafte.") + "</p></div></div></div>";
  }

  /* ---------------- practice hub ---------------- */
  function buildHub() {
    var host = $("practiceHub");
    if (!host) return;
    host.innerHTML = '<div class="card feature-card"><h2>🃏 Practice hub</h2>' +
      '<p class="feature-task">Seekha hua pakka karo — flashcards dohrao, galtiyon se seekho.</p>' +
      '<div class="hub-actions">' +
      '<button type="button" class="btn blue" id="hubFlashBtn">🃏 Flashcards (<span id="hubFlashCount"></span>)</button>' +
      '<button type="button" class="btn ghost" id="hubDiaryBtn">📓 Galti Diary (<span id="hubDiaryCount"></span>)</button>' +
      "</div></div>";
    $("hubFlashBtn").addEventListener("click", function () { app.showView("practice"); });
    $("hubDiaryBtn").addEventListener("click", function () {
      app.showView("practice");
      setTimeout(function () {
        var el = $("mistakeCard");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
    });
    renderHubCounts();
  }
  function renderHubCounts() {
    var f = $("hubFlashCount"), d = $("hubDiaryCount");
    if (f) f.textContent = state().flashKnown.length + "/" + FLASHCARDS.length + " yaad";
    if (d) d.textContent = state().mistakes.length + " sawaal";
  }

  /* ---------------- flashcards ---------------- */
  var flashOrder = FLASHCARDS.map(function (_, i) { return i; });
  var flashIdx = 0, flashFlipped = false;
  function shuffleArr(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function renderFlash() {
    var host = $("flashcardCard");
    if (!host) return;
    var card = FLASHCARDS[flashOrder[flashIdx]];
    var known = state().flashKnown.indexOf(card.id) !== -1;
    host.innerHTML = '<div class="card feature-card"><h2>🃏 Revision flashcards ' +
      '<small class="feature-sub">' + state().flashKnown.length + "/" + FLASHCARDS.length + " yaad</small></h2>" +
      '<button type="button" class="flashcard' + (flashFlipped ? " is-flipped" : "") +
      '" id="flashCardBtn" aria-label="Flashcard palto">' +
      '<span class="flash-side flash-front"><small>SAWAAL · tap karke palto</small><b>' +
      esc(card.front) + "</b>" + (known ? '<span class="flash-known">✅ Yaad hai</span>' : "") + "</span>" +
      '<span class="flash-side flash-back"><small>JAWAB</small><b>' + esc(card.back) + "</b>" +
      "<pre>" + esc(card.code) + "</pre></span></button>" +
      '<p class="feature-sub center">Card ' + (flashIdx + 1) + " / " + FLASHCARDS.length + "</p>" +
      '<div class="editor-actions flash-actions">' +
      '<button type="button" class="btn ghost small" id="flashPrevBtn">← Pichhla</button>' +
      '<button type="button" class="btn ghost small" id="flashShuffleBtn">🔀 Shuffle</button>' +
      '<button type="button" class="btn ghost small" id="flashAgainBtn">🔁 Phir dikhao</button>' +
      '<button type="button" class="btn primary small" id="flashKnownBtn">✅ Yaad hai</button>' +
      '<button type="button" class="btn ghost small" id="flashNextBtn">Agla →</button></div></div>';
    $("flashCardBtn").addEventListener("click", function () {
      flashFlipped = !flashFlipped;
      this.classList.toggle("is-flipped", flashFlipped);
    });
    function move(delta) {
      flashIdx = (flashIdx + delta + FLASHCARDS.length) % FLASHCARDS.length;
      flashFlipped = false;
      renderFlash();
    }
    $("flashPrevBtn").addEventListener("click", function () { move(-1); });
    $("flashNextBtn").addEventListener("click", function () { move(1); });
    $("flashShuffleBtn").addEventListener("click", function () {
      shuffleArr(flashOrder); flashIdx = 0; flashFlipped = false; renderFlash();
      app.toast("🔀 Cards shuffle ho gaye!");
    });
    $("flashAgainBtn").addEventListener("click", function () {
      var s = state();
      s.flashKnown = s.flashKnown.filter(function (id) { return id !== card.id; });
      save(); app.touchStreak();
      app.toast("Koi baat nahi — yeh card phir aayega. Dohraana hi yaad pakka karta hai. 💪");
      move(1); renderHubCounts();
    });
    $("flashKnownBtn").addEventListener("click", function () {
      var s = state();
      if (s.flashKnown.indexOf(card.id) === -1) {
        s.flashKnown.push(card.id); save();
        app.toast("✅ Yaad pakka! " + s.flashKnown.length + "/" + FLASHCARDS.length + " cards ho gaye.");
      }
      app.touchStreak();
      checkBadges();
      move(1); renderHubCounts();
    });
  }

  /* ---------------- galti diary (mistake notebook) ---------------- */
  function questionId(lessonId, q) {
    var h = 0, s = String(lessonId || "") + "|" + String(q && q.q || "");
    for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
    return "q-" + h.toString(36);
  }
  function recordQuizAnswer(correct, q, lessonId) {
    if (!q || !q.q) return;
    var s = state(), id = questionId(lessonId, q);
    if (correct) {
      var before = s.mistakes.length;
      s.mistakes = s.mistakes.filter(function (m) { return m.id !== id; });
      if (s.mistakes.length !== before) { save(); renderDiary(); renderHubCounts(); }
      return;
    }
    var entry = { id: id, q: q.q, options: q.options.slice(), answer: q.answer,
      why: q.why || "", lessonId: lessonId || "", at: Date.now() };
    s.mistakes = s.mistakes.filter(function (m) { return m.id !== id; });
    s.mistakes.unshift(entry);
    s.mistakes = s.mistakes.slice(0, 100);
    save(); renderDiary(); renderHubCounts();
  }
  function renderDiary() {
    var host = $("mistakeCard");
    if (!host) return;
    var list = state().mistakes;
    var html = '<div class="card feature-card"><h2>📓 Galti Diary ' +
      '<small class="feature-sub">galti = sabse badi teacher</small></h2>';
    if (!list.length) {
      html += '<p class="feature-task">🌟 Abhi diary khaali hai — matlab ya toh quiz mein sab sahi ho raha hai, ' +
        "ya quiz abhi khela nahi. Jo sawaal galat hoga, woh yahan apne aap aa jayega taaki dohra sako.</p>";
    } else {
      html += list.map(function (m) {
        var lesson = app.lessons.filter(function (l) { return l.id === m.lessonId; })[0];
        return '<div class="mistake-item"><p class="mistake-q">' + esc(m.q) + "</p>" +
          '<p class="mistake-a">✅ Sahi jawab: <b>' + esc(m.options[m.answer] || "") + "</b></p>" +
          (m.why ? '<p class="mistake-why">' + esc(m.why) + "</p>" : "") +
          '<div class="editor-actions">' +
          (lesson ? '<button type="button" class="btn ghost small" data-diary-lesson="' +
            esc(lesson.id) + '">📚 Lesson ' + lesson.num + " dohrao</button>" : "") +
          '<button type="button" class="btn blue small" data-diary-done="' + esc(m.id) +
          '">✅ Samajh gaya, hata do</button></div></div>';
      }).join("");
    }
    host.innerHTML = html + "</div>";
    host.querySelectorAll("[data-diary-done]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-diary-done");
        state().mistakes = state().mistakes.filter(function (m) { return m.id !== id; });
        save(); renderDiary(); renderHubCounts();
        app.toast("✅ Samajh gaya — diary se hat gaya. Shabash!");
      });
    });
    host.querySelectorAll("[data-diary-lesson]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-diary-lesson");
        var card = document.querySelector('[data-lesson="' + id + '"]');
        app.showView("home");
        if (card) setTimeout(function () { card.click(); }, 60);
      });
    });
  }

  /* ---------------- playground program library + share link ---------------- */
  function visiblePrograms() {
    return state().programs.filter(function (p) { return !p.deleted; })
      .sort(function (a, b) { return b.updatedAt - a.updatedAt; });
  }
  function buildLibrary() {
    var host = $("programLibrary");
    if (!host) return;
    host.innerHTML = '<div class="card feature-card"><h2>💾 Mere programs</h2>' +
      '<p class="feature-task">Playground wala code naam deke save karo — login hai toh dusre phone pe bhi milega. ' +
      "Share link se dost ko bhej bhi sakte ho.</p>" +
      '<div class="program-save-row">' +
      '<input id="programName" type="text" maxlength="60" placeholder="Program ka naam, jaise Mera Calculator" aria-label="Program ka naam">' +
      '<button type="button" class="btn primary" id="programSaveBtn">💾 Save karo</button></div>' +
      '<div class="editor-actions">' +
      '<button type="button" class="btn blue small" id="programShareBtn">🔗 Share link copy karo</button></div>' +
      '<div id="programList"></div></div>';
    $("programSaveBtn").addEventListener("click", saveProgram);
    $("programName").addEventListener("keydown", function (e) {
      if (e.key === "Enter") saveProgram();
    });
    $("programShareBtn").addEventListener("click", function () {
      var editor = app.getPlaygroundEditor();
      if (!editor) return;
      var code = editor.getCode();
      if (code.length > 8000) {
        app.toast("Code bahut lamba hai share link ke liye — Copy code wala button use karo.");
        return;
      }
      var url = global.location.origin + global.location.pathname +
        "#code=" + encodeCodeForHash(code);
      app.copyText(url, "🔗 Share link copy ho gaya — dost ko bhejo, code seedha khulega!");
    });
    renderPrograms();
  }
  function saveProgram() {
    var editor = app.getPlaygroundEditor();
    var nameInput = $("programName");
    if (!editor || !nameInput) return;
    var code = editor.getCode();
    if (!code.trim()) { app.toast("Pehle kuch code likho, phir save karo."); return; }
    if (code.length > 20000) { app.toast("Code bahut lamba hai (20000 akshar se zyada) — chhota karo."); return; }
    var name = nameInput.value.trim() || "Mera program";
    var s = state();
    var existing = visiblePrograms().filter(function (p) {
      return p.name.toLowerCase() === name.toLowerCase();
    })[0];
    if (!existing && visiblePrograms().length >= 30) {
      app.toast("30 programs ho gaye hain — pehle kuch purane delete karo.");
      return;
    }
    var now = Date.now();
    if (existing) {
      existing.code = code; existing.updatedAt = now; existing.deleted = false;
    } else {
      s.programs.push({ id: "p-" + now.toString(36) + "-" +
        Math.floor(Math.random() * 1e6).toString(36),
        name: name, code: code, updatedAt: now, deleted: false });
    }
    save();
    nameInput.value = "";
    app.toast("💾 \"" + name + "\" save ho gaya!");
    renderPrograms();
    checkBadges();
  }
  function renderPrograms() {
    var host = $("programList");
    if (!host) return;
    var list = visiblePrograms();
    if (!list.length) {
      host.innerHTML = '<p class="feature-sub">Abhi koi program save nahi hai. Upar code likho, naam do, Save dabao. 🌱</p>';
      return;
    }
    host.innerHTML = list.map(function (p) {
      var when = p.updatedAt ? new Date(p.updatedAt).toLocaleDateString("hi-IN",
        { day: "numeric", month: "short" }) : "";
      return '<div class="program-item"><div class="program-meta"><b>' + esc(p.name) + "</b>" +
        "<span>" + esc(when) + " · " + p.code.split("\n").length + " lines</span></div>" +
        '<div class="program-actions">' +
        '<button type="button" class="btn blue small" data-program-load="' + esc(p.id) + '">▶ Kholo</button>' +
        '<button type="button" class="btn ghost small" data-program-rename="' + esc(p.id) + '">✏️ Naam</button>' +
        '<button type="button" class="btn ghost small" data-program-delete="' + esc(p.id) + '">🗑</button>' +
        "</div></div>";
    }).join("");
    host.querySelectorAll("[data-program-load]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var p = visiblePrograms().filter(function (x) {
          return x.id === btn.getAttribute("data-program-load");
        })[0];
        var editor = app.getPlaygroundEditor();
        if (p && editor) {
          editor.setCode(p.code);
          app.toast("▶ \"" + p.name + "\" khul gaya — chalao!");
          editor.textarea.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      });
    });
    host.querySelectorAll("[data-program-rename]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var p = state().programs.filter(function (x) {
          return x.id === btn.getAttribute("data-program-rename");
        })[0];
        if (!p) return;
        var name = global.prompt("Program ka naya naam:", p.name);
        if (name && name.trim()) {
          p.name = name.trim().slice(0, 60);
          p.updatedAt = Date.now();
          save(); renderPrograms();
          app.toast("✏️ Naam badal gaya: " + p.name);
        }
      });
    });
    host.querySelectorAll("[data-program-delete]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var p = state().programs.filter(function (x) {
          return x.id === btn.getAttribute("data-program-delete");
        })[0];
        if (!p) return;
        if (!global.confirm("\"" + p.name + "\" delete kar dein?")) return;
        p.deleted = true;           /* tombstone: delete dusre device pe bhi lagega */
        p.code = "";
        p.updatedAt = Date.now();
        save(); renderPrograms();
        app.toast("🗑 Program delete ho gaya.");
      });
    });
  }
  function loadSharedCodeFromHash() {
    var hash = global.location.hash || "";
    if (hash.indexOf("#code=") !== 0) return;
    try {
      var code = decodeCodeFromHash(hash.slice(6));
      if (global.history && global.history.replaceState) {
        global.history.replaceState(null, "", global.location.pathname + global.location.search);
      }
      var editor = app.getPlaygroundEditor();
      if (editor && code) {
        editor.setCode(code);
        app.showView("playground");
        app.toast("🔗 Dost ka code aa gaya — ▶ dabao aur chalao!");
      }
    } catch (e) {
      app.toast("Share link samajh nahi aaya — link poora copy hua tha kya?");
    }
  }

  /* ---------------- suno (read aloud) ---------------- */
  function stopSpeaking() {
    if ("speechSynthesis" in global) global.speechSynthesis.cancel();
    document.querySelectorAll("[data-suno-stop]").forEach(function (b) { b.hidden = true; });
  }
  document.addEventListener("click", function (e) {
    var stopBtn = e.target.closest ? e.target.closest("[data-suno-stop]") : null;
    if (stopBtn) { stopSpeaking(); return; }
    var btn = e.target.closest ? e.target.closest("[data-suno-lesson]") : null;
    if (!btn) return;
    if (!("speechSynthesis" in global)) {
      app.toast("Is browser mein sunane wali suvidha nahi hai — padh ke seekho, woh bhi mast hai.");
      return;
    }
    var lesson = app.lessons.filter(function (l) {
      return l.id === btn.getAttribute("data-suno-lesson");
    })[0];
    if (!lesson) return;
    stopSpeaking();
    var text = lesson.title + ". " + lesson.analogy + " Ab steps suno. " +
      lesson.steps.join(". ");
    var utter = new SpeechSynthesisUtterance(text);
    var voices = global.speechSynthesis.getVoices() || [];
    var hindi = voices.filter(function (v) {
      return /^hi/i.test(v.lang || "");
    })[0];
    if (hindi) { utter.voice = hindi; utter.lang = hindi.lang; }
    else utter.lang = "hi-IN";
    utter.rate = 0.95;
    var row = btn.parentElement;
    var stop = row ? row.querySelector("[data-suno-stop]") : null;
    if (stop) stop.hidden = false;
    utter.onend = utter.onerror = function () { if (stop) stop.hidden = true; };
    global.speechSynthesis.speak(utter);
    app.toast("🔊 Lesson sunaya ja raha hai — roko button se band kar sakte ho.");
  });

  /* ---------------- share card + certificate PNG ---------------- */
  function roundedRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
  function drawBrand(ctx, w) {
    ctx.fillStyle = "#3776AB";
    roundedRect(ctx, w / 2 - 90, 70, 84, 84, 22); ctx.fill();
    ctx.fillStyle = "#FFD43B";
    roundedRect(ctx, w / 2 - 6, 112, 84, 84, 22); ctx.fill();
    ctx.fillStyle = "#f2f5fb";
    ctx.font = "900 64px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("PyForge", w / 2, 280);
    ctx.fillStyle = "#a7b4cc";
    ctx.font = "600 34px system-ui, sans-serif";
    ctx.fillText("Python seekho, bilkul zero se 🐍", w / 2, 332);
  }
  function shareCanvas(canvas, filename, title) {
    canvas.toBlob(function (blob) {
      if (!blob) { app.toast("Card nahi bana — phir try karo."); return; }
      var file = null;
      try { file = new File([blob], filename, { type: "image/png" }); } catch (e) {}
      if (file && navigator.canShare && navigator.canShare({ files: [file] }) && navigator.share) {
        navigator.share({ files: [file], title: title }).catch(function () {});
        return;
      }
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url; a.download = filename;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
      app.toast("⬇ Card download ho gaya — status pe lagao!");
    }, "image/png");
  }
  function makeProgressCard() {
    var s = state(), li = app.levelInfo();
    var canvas = document.createElement("canvas");
    canvas.width = 1080; canvas.height = 1080;
    var ctx = canvas.getContext("2d");
    ctx.fillStyle = "#0e1420"; ctx.fillRect(0, 0, 1080, 1080);
    ctx.fillStyle = "#17233a";
    roundedRect(ctx, 60, 60, 960, 960, 48); ctx.fill();
    ctx.strokeStyle = "#FFD43B"; ctx.lineWidth = 6;
    roundedRect(ctx, 60, 60, 960, 960, 48); ctx.stroke();
    drawBrand(ctx, 1080);
    var rows = [
      ["⭐ XP", String(s.xp)],
      ["📚 Lessons", s.done.length + " / " + app.lessons.length],
      ["🏅 Level", li.level + " · " + li.name],
      ["🔥 Streak", app.streakCount() + " din"],
      ["🎖 Badges", s.badges.length + " / " + BADGES.length]
    ];
    ctx.textAlign = "left";
    rows.forEach(function (row, i) {
      var y = 470 + i * 104;
      ctx.fillStyle = "#121b2c";
      roundedRect(ctx, 150, y - 58, 780, 88, 24); ctx.fill();
      ctx.fillStyle = "#a7b4cc";
      ctx.font = "700 40px system-ui, sans-serif";
      ctx.fillText(row[0], 190, y);
      ctx.fillStyle = "#FFD43B";
      ctx.font = "900 44px system-ui, sans-serif";
      ctx.textAlign = "right";
      ctx.fillText(row[1], 890, y);
      ctx.textAlign = "left";
    });
    shareCanvas(canvas, "pyforge-progress.png", "Meri PyForge progress");
  }
  function makeCertificate() {
    var s = state();
    var name = (s.certName || "").trim() || "Python Coder";
    var canvas = document.createElement("canvas");
    canvas.width = 1600; canvas.height = 1130;
    var ctx = canvas.getContext("2d");
    ctx.fillStyle = "#0e1420"; ctx.fillRect(0, 0, 1600, 1130);
    ctx.fillStyle = "#121b2c";
    roundedRect(ctx, 50, 50, 1500, 1030, 44); ctx.fill();
    ctx.strokeStyle = "#FFD43B"; ctx.lineWidth = 8;
    roundedRect(ctx, 50, 50, 1500, 1030, 44); ctx.stroke();
    ctx.strokeStyle = "#3776AB"; ctx.lineWidth = 3;
    roundedRect(ctx, 84, 84, 1432, 962, 34); ctx.stroke();
    ctx.textAlign = "center";
    ctx.font = "110px system-ui, sans-serif";
    ctx.fillText("🏆", 800, 250);
    ctx.fillStyle = "#FFD43B";
    ctx.font = "900 76px system-ui, sans-serif";
    ctx.fillText("Certificate of Awesomeness", 800, 360);
    ctx.fillStyle = "#a7b4cc";
    ctx.font = "600 40px system-ui, sans-serif";
    ctx.fillText("Yeh certificate garv se diya jata hai", 800, 450);
    ctx.fillStyle = "#f2f5fb";
    ctx.font = "900 92px system-ui, sans-serif";
    ctx.fillText(name, 800, 580);
    ctx.strokeStyle = "#FFD43B"; ctx.lineWidth = 4;
    ctx.setLineDash([14, 12]);
    ctx.beginPath(); ctx.moveTo(400, 620); ctx.lineTo(1200, 620); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = "#a7b4cc";
    ctx.font = "600 42px system-ui, sans-serif";
    ctx.fillText("jisne PyForge ke saare 13 lessons poore karke", 800, 710);
    ctx.fillText("Python ki neev pakki kar li. Ab aage badho, coder! 🐍", 800, 772);
    ctx.fillStyle = "#FFD43B";
    ctx.font = "800 40px system-ui, sans-serif";
    var dateText = new Date().toLocaleDateString("hi-IN",
      { day: "numeric", month: "long", year: "numeric" });
    ctx.fillText("⭐ " + s.xp + " XP  ·  " + dateText + "  ·  PyForge", 800, 920);
    shareCanvas(canvas, "pyforge-certificate.png", "Mera PyForge certificate");
  }

  /* ---------------- PWA install + service worker ---------------- */
  var deferredInstall = null;
  global.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    deferredInstall = e;
    var btn = $("installBtn");
    if (btn && !state().installDismissed) btn.hidden = false;
  });
  global.addEventListener("appinstalled", function () {
    deferredInstall = null;
    var btn = $("installBtn");
    if (btn) btn.hidden = true;
    app.toast("🎉 PyForge app install ho gaya — home screen se kholo!");
  });
  function bindInstall() {
    var btn = $("installBtn");
    if (!btn) return;
    btn.addEventListener("click", function () {
      if (!deferredInstall) {
        app.toast("Browser ke menu mein \"Install app\" ya \"Home screen pe jodo\" dhundho.");
        return;
      }
      deferredInstall.prompt();
      deferredInstall.userChoice.then(function (choice) {
        if (choice && choice.outcome !== "accepted") {
          state().installDismissed = true;
          save();
        }
        deferredInstall = null;
        btn.hidden = true;
      });
    });
  }
  function registerServiceWorker() {
    if (!("serviceWorker" in navigator)) return;
    var okProtocol = global.location.protocol === "https:" ||
      global.location.hostname === "localhost" ||
      global.location.hostname === "127.0.0.1";
    if (!okProtocol) return;
    navigator.serviceWorker.register("sw.js").then(function (reg) {
      reg.addEventListener("updatefound", function () {
        var worker = reg.installing;
        if (!worker) return;
        worker.addEventListener("statechange", function () {
          if (worker.state === "installed" && navigator.serviceWorker.controller) {
            showUpdateBanner();
          }
        });
      });
    }).catch(function () { /* offline support best-effort hai */ });
  }
  function showUpdateBanner() {
    if ($("updateBanner")) return;
    var bar = document.createElement("div");
    bar.id = "updateBanner";
    bar.className = "update-banner";
    bar.innerHTML = "<span>✨ Naya version aa gaya hai!</span>" +
      '<button type="button" class="btn primary small" id="updateRefreshBtn">Refresh karo</button>' +
      '<button type="button" class="btn ghost small" id="updateLaterBtn">Baad mein</button>';
    document.body.appendChild(bar);
    $("updateRefreshBtn").addEventListener("click", function () { global.location.reload(); });
    $("updateLaterBtn").addEventListener("click", function () { bar.remove(); });
  }

  /* ---------------- init / refresh ---------------- */
  function refresh() {
    renderDailyStatus();
    renderStreak();
    renderBadges();
    renderHubCounts();
    renderFlash();
    renderDiary();
    renderPrograms();
  }
  function init() {
    buildDaily();
    buildHub();
    buildLibrary();
    refresh();
    var back = $("practiceBackBtn");
    if (back) back.addEventListener("click", function () {
      app.renderHome(); app.showView("home");
    });
    var shareBtn = $("shareProgressBtn");
    if (shareBtn) shareBtn.addEventListener("click", makeProgressCard);
    var certBtn = $("certDownloadBtn");
    if (certBtn) certBtn.addEventListener("click", makeCertificate);
    bindInstall();
    registerServiceWorker();
    loadSharedCodeFromHash();
    checkBadges();
  }

  api.init = init;
  api.refresh = refresh;
  api.checkBadges = checkBadges;
  api.recordQuizAnswer = recordQuizAnswer;
  global.PyForgeFeatures = api;
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})(typeof window !== "undefined" ? window : null);
