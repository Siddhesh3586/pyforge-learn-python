/* PyForge improvement bundle: daily challenge, badges, flashcards, mistake diary,
   program library, PWA, read aloud, streak calendar, share/certificate cards. */
(function (global) {
  "use strict";

  var CHALLENGES = [
    { id: "dc-hello", title: "Say hello", task: "Print exactly this on the screen: Hello PyForge!",
      starter: 'print("___")', hint: "Write the same line inside the quotes in print.",
      solution: 'print("Hello PyForge!")', expected: "Hello PyForge!" },
    { id: "dc-jod", title: "Adding numbers", task: "Print the answer to 17 + 25.",
      starter: "print(17 ___ 25)", hint: "The plus sign is +. Do not use quotes.",
      solution: "print(17 + 25)", expected: "42" },
    { id: "dc-dabba", title: "A box with a name", task: "Make a variable called box and put \"coder\" in it. Then print it.",
      starter: 'box = "___"\nprint(box)', hint: "Write coder inside the quotes.",
      solution: 'box = "coder"\nprint(box)', expected: "coder" },
    { id: "dc-guna", title: "One step of the times table", task: "Print the answer to 9 x 6 (the multiply sign is a star).",
      starter: "print(9 ___ 6)", hint: "In Python, multiply is * (a star).",
      solution: "print(9 * 6)", expected: "54" },
    { id: "dc-lambai", title: "Length of a word", task: "How many letters are in the word \"python\"? Print it.",
      starter: 'word = "python"\nprint(___(word))', hint: "len() measures length for you.",
      solution: 'word = "python"\nprint(len(word))', expected: "6" },
    { id: "dc-bade", title: "Big letters", task: "Print \"hello\" in big letters.",
      starter: 'word = "hello"\nprint(word.___())', hint: "Put upper() after the dot.",
      solution: 'word = "hello"\nprint(word.upper())', expected: "HELLO" },
    { id: "dc-list", title: "First friend in the list", task: "Print the first item in the list. Remember, counting starts at 0!",
      starter: 'friends = ["Asha", "Ravi", "Meera"]\nprint(friends[___])', hint: "The first item is number 0.",
      solution: 'friends = ["Asha", "Ravi", "Meera"]\nprint(friends[0])', expected: "Asha" },
    { id: "dc-append", title: "Add to the list", task: "Add \"tea\" to the list. Then print the whole list.",
      starter: 'items = ["milk"]\nitems.___("tea")\nprint(items)', hint: "append() adds it for you.",
      solution: 'items = ["milk"]\nitems.append("tea")\nprint(items)', expected: "['milk', 'tea']" },
    { id: "dc-if", title: "Making a choice", task: "age is 20. If age is 18 or more, print \"You can vote\".",
      starter: 'age = 20\nif age ___ 18:\n    print("You can vote")', hint: "The sign for \"or more\" is >=.",
      solution: 'age = 20\nif age >= 18:\n    print("You can vote")', expected: "You can vote" },
    { id: "dc-loop", title: "Three rounds", task: "Use a loop to print 1, 2, 3 on different lines.",
      starter: "for i in range(1, ___):\n    print(i)", hint: "range(1, 4) means 1, 2, 3 — the last number does not come.",
      solution: "for i in range(1, 4):\n    print(i)", expected: "1\n2\n3" },
    { id: "dc-star", title: "A line of stars", task: "Print 5 stars in one line: *****",
      starter: 'print("*" ___ 5)', hint: "Multiplying a word by a number repeats it.",
      solution: 'print("*" * 5)', expected: "*****" },
    { id: "dc-bacha", title: "The part left over", task: "Divide 17 by 5. Print the part left over (the remainder).",
      starter: "print(17 ___ 5)", hint: "% gives you the part left over.",
      solution: "print(17 % 5)", expected: "2" },
    { id: "dc-dict", title: "Take it from the diary", task: "Take the name out of the dictionary and print it.",
      starter: 'person = {"name": "Ravi", "age": 21}\nprint(person["___"])', hint: "The key is called name.",
      solution: 'person = {"name": "Ravi", "age": 21}\nprint(person["name"])', expected: "Ravi" },
    { id: "dc-func", title: "Your own machine", task: "Make a machine called double. It returns double of a number. Print double(8).",
      starter: "def double(n):\n    return n ___ 2\n\nprint(double(8))", hint: "Double means multiply by 2.",
      solution: "def double(n):\n    return n * 2\n\nprint(double(8))", expected: "16" },
    { id: "dc-fstring", title: "A pretty line", task: "Use an f-string to print: My score is 95",
      starter: 'score = 95\nprint(f"My score is {___}")', hint: "The name of the box goes inside the curly brackets {}.",
      solution: 'score = 95\nprint(f"My score is {score}")', expected: "My score is 95" },
    { id: "dc-sumlist", title: "Adding a list", task: "Print the total of the numbers in the list.",
      starter: "numbers = [10, 20, 30]\nprint(___(numbers))", hint: "sum() adds them up for you.",
      solution: "numbers = [10, 20, 30]\nprint(sum(numbers))", expected: "60" },
    { id: "dc-even", title: "Even or odd?", task: "number is 14. If it divides exactly by 2 (0 left over), print \"Even number\".",
      starter: 'number = 14\nif number % 2 == ___:\n    print("Even number")', hint: "When it divides exactly, the part left over is 0.",
      solution: 'number = 14\nif number % 2 == 0:\n    print("Even number")', expected: "Even number" },
    { id: "dc-reverse", title: "A word backwards", task: "Print \"abc\" backwards.",
      starter: 'word = "abc"\nprint(word[___])', hint: "The magic trick to flip it is [::-1].",
      solution: 'word = "abc"\nprint(word[::-1])', expected: "cba" },
    { id: "dc-while", title: "Count down", task: "Use a while loop to print 3, 2, 1.",
      starter: "count = 3\nwhile count >= 1:\n    print(count)\n    count = count ___ 1", hint: "Make count one smaller each round, or the loop will not stop.",
      solution: "count = 3\nwhile count >= 1:\n    print(count)\n    count = count - 1", expected: "3\n2\n1" },
    { id: "dc-max", title: "The biggest one", task: "Print the biggest number in the list.",
      starter: "numbers = [7, 42, 15]\nprint(___(numbers))", hint: "max() finds the biggest one for you.",
      solution: "numbers = [7, 42, 15]\nprint(max(numbers))", expected: "42" },
    { id: "dc-try", title: "Catch the mistake", task: "Use try/except to catch the 10/0 mistake and print \"Mistake caught\".",
      starter: "try:\n    print(10 / 0)\nexcept:\n    print(\"___\")", hint: "Write the same line inside except.",
      solution: 'try:\n    print(10 / 0)\nexcept:\n    print("Mistake caught")', expected: "Mistake caught" }
  ];

  var FLASHCARDS = [
    { id: "fc-print", front: "What does print() do?", back: "It shows things on the screen — it is the mouth of the computer.", code: 'print("Hello")' },
    { id: "fc-quotes", front: "Why do we use quotes \" \"?", back: "To wrap words. Without quotes, the computer thinks it is the name of a box.", code: 'print("5 + 3")  # shows 5 + 3' },
    { id: "fc-var", front: "What is a variable?", back: "A box with a name — put something in, say the name to take it out.", code: 'age = 21\nprint(age)' },
    { id: "fc-equal", front: "In x = 5, what does = mean?", back: "It puts something in the box. It is not the equals sign from maths.", code: "x = 5" },
    { id: "fc-types", front: "What is the difference between a word and a number?", back: "A word goes in quotes (\"42\"). A number has no quotes (42). You can do maths with a number.", code: 'print(42 + 8)   # 50\nprint("42")     # a word' },
    { id: "fc-ops", front: "What are the signs for multiply and divide?", back: "Multiply = * (a star). Divide = / (a slash).", code: "print(6 * 7)\nprint(10 / 4)" },
    { id: "fc-floor", front: "What does // give you?", back: "Whole-number division, with no decimal part. 7 // 2 = 3.", code: "print(7 // 2)  # 3" },
    { id: "fc-mod", front: "What does % give you?", back: "The part left over. 7 % 2 = 1. It helps you check for even numbers.", code: "print(7 % 2)  # 1" },
    { id: "fc-power", front: "What does ** mean?", back: "Power. 2 ** 3 = 2 x 2 x 2 = 8.", code: "print(2 ** 3)  # 8" },
    { id: "fc-input", front: "What does input() give you?", back: "Always words (text). If you want a number, use int().", code: 'age = int(input("Your age? "))' },
    { id: "fc-fstring", front: "How do you make an f-string?", back: "Put f before the quotes. Put the box inside {}.", code: 'name = "Ravi"\nprint(f"Hello {name}")' },
    { id: "fc-len", front: "What does len() measure?", back: "Length — the letters in a word, or the items in a list.", code: 'print(len("python"))  # 6' },
    { id: "fc-upper", front: "What do upper() and lower() do?", back: "upper = big letters. lower = small letters.", code: 'print("hi".upper())  # HI' },
    { id: "fc-index", front: "Where does counting in a list start?", back: "At 0! The first item is number 0. The second is 1.", code: 'friends = ["Asha", "Ravi"]\nprint(friends[0])  # Asha' },
    { id: "fc-append", front: "How do you add something to a list?", back: "Use append() — it joins at the end.", code: 'items = ["milk"]\nitems.append("tea")' },
    { id: "fc-dict", front: "What is a dictionary?", back: "A name-and-detail diary — use a key to take out a value.", code: 'person = {"name": "Ravi"}\nprint(person["name"])' },
    { id: "fc-if", front: "What must come after if?", back: "A colon (:), and the next line pushed in by 4 spaces.", code: "if age >= 18:\n    print(\"You can vote\")" },
    { id: "fc-compare", front: "What is the sign to check if two things are equal?", back: "Two equals signs: == . One = puts something in a box.", code: "if score == 100:\n    print(\"Perfect\")" },
    { id: "fc-range", front: "What does range(5) give you?", back: "0, 1, 2, 3, 4 — the last number does not come.", code: "for i in range(5):\n    print(i)" },
    { id: "fc-for", front: "When do you use a for loop?", back: "When you count, or go through every item in a list.", code: 'for friend in ["Asha", "Ravi"]:\n    print(friend)' },
    { id: "fc-while", front: "When does a while loop stop?", back: "When the condition becomes false. Change the condition, or use break.", code: "count = 1\nwhile count <= 3:\n    print(count)\n    count += 1" },
    { id: "fc-break", front: "What does break do?", back: "It stops the loop in the middle and takes you out.", code: "while True:\n    break  # stops right away" },
    { id: "fc-def", front: "How do you make a function?", back: "Make it with def name():. Run it with name().", code: "def say_hello():\n    print(\"Hello!\")\n\nsay_hello()" },
    { id: "fc-return", front: "What does return do?", back: "It gives back the answer from the machine. You can keep it in a box.", code: "def add(a, b):\n    return a + b" },
    { id: "fc-class", front: "What is the difference between a class and an object?", back: "A class is the plan. An object is the real thing made from the plan.", code: 'class Dog:\n    pass\n\nbuddy = Dog()' },
    { id: "fc-self", front: "What is self?", back: "The object calls itself \"me\". self.name means the name of this object.", code: "def __init__(self, name):\n    self.name = name" },
    { id: "fc-try", front: "Why use try/except?", back: "It is a safety net — if a mistake happens, the program does not fall. It stays safe.", code: "try:\n    print(10 / 0)\nexcept:\n    print(\"Mistake caught\")" },
    { id: "fc-error", front: "When an error comes, what do you read first?", back: "The last line — it tells you the name of the mistake. Do not worry, it happens to everyone.", code: "# NameError = the name was not found\n# SyntaxError = a mistake in how it is written" }
  ];

  var BADGES = [
    { id: "pehla-kadam", icon: "🌱", name: "First Step", desc: "Finished your first lesson",
      test: function (s) { return s.done.length >= 1; } },
    { id: "paanch-lesson", icon: "🖐️", name: "Five Lessons", desc: "Finished 5 lessons",
      test: function (s) { return s.done.length >= 5; } },
    { id: "saare-lesson", icon: "🏆", name: "Python Foundations", desc: "Finished all 13 lessons",
      test: function (s, c) { return s.done.length >= c.lessonsTotal; } },
    { id: "xp-100", icon: "⭐", name: "100 XP Club", desc: "Earned 100 XP",
      test: function (s) { return s.xp >= 100; } },
    { id: "xp-500", icon: "🌟", name: "500 XP Star", desc: "Earned 500 XP",
      test: function (s) { return s.xp >= 500; } },
    { id: "streak-3", icon: "🔥", name: "3-Day Streak", desc: "Learned 3 days in a row",
      test: function (s, c) { return c.streak >= 3; } },
    { id: "streak-7", icon: "🚀", name: "7-Day Streak", desc: "Learned 7 days in a row",
      test: function (s, c) { return c.streak >= 7; } },
    { id: "quiz-master", icon: "🧠", name: "Quiz Master", desc: "Scored 8 or more in the quiz",
      test: function (s) { return s.quizBest >= 8; } },
    { id: "daily-first", icon: "📅", name: "Daily Hero", desc: "Finished your first daily challenge",
      test: function (s) { return s.dailyDone.length >= 1; } },
    { id: "program-saved", icon: "💾", name: "Program Maker", desc: "Saved your own program in the Playground",
      test: function (s) { return s.programs.some(function (p) { return !p.deleted; }); } },
    { id: "flash-master", icon: "🃏", name: "Memory Master", desc: "Remembered 20 flashcards",
      test: function (s) { return s.flashKnown.length >= 20; } },
    { id: "exercise-hero", icon: "💪", name: "Exercise Hero", desc: "Got 10 exercises right",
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
          app.toast(b.icon + " New badge earned: " + b.name + "!");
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
        "<b>" + esc(b.name) + "</b><span>" + esc(got ? b.desc : "Locked for now") + "</span></div>";
    }).join("") + "</div>";
  }
  function renderBadges() {
    var card = $("badgesCard");
    if (card) {
      var got = state().badges.length;
      card.innerHTML = '<div class="card feature-card"><h2>🏅 Your badges ' +
        '<small class="feature-sub">' + got + "/" + BADGES.length + " earned</small></h2>" +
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
      ? "✅ <b>Today's challenge is done!</b> A new challenge will come tomorrow. Keep your streak going 🔥"
      : "⭐ Finish it to earn <b>+15 XP</b>. Only once a day.";
    el.className = "daily-status" + (done ? " is-done" : "");
    var btn = $("dailyCheckBtn");
    if (btn) btn.textContent = done ? "✔ Check again (practice)" : "✔ Check — is it right?";
  }
  function buildDaily() {
    var host = $("dailyChallengeCard");
    if (!host) return;
    var ch = todaysChallenge();
    host.innerHTML = '<div class="card feature-card daily-card">' +
      '<p class="eyebrow">📅 TODAY\'S CHALLENGE · NEW EVERY DAY</p>' +
      "<h2>" + esc(ch.title) + "</h2>" +
      '<p class="feature-task"><b>' + esc(ch.task) + "</b></p>" +
      '<p id="dailyStatus" role="status"></p><div id="dailyEditorHost"></div>' +
      '<div class="editor-actions">' +
      '<button type="button" class="btn blue" id="dailyCheckBtn">✔ Check — is it right?</button>' +
      '<button type="button" class="btn ghost small" id="dailyHintBtn">💡 Give me a hint</button>' +
      '<button type="button" class="btn ghost small" id="dailySolBtn">👀 Show the answer</button></div>' +
      '<div class="check-result" id="dailyResult" hidden></div>' +
      '<div class="hint-box" id="dailyHint" hidden></div>' +
      '<div class="solution-box" id="dailySolution" hidden><b>Here is the answer</b> — understand it, then write it yourself.' +
      "<pre>" + esc(ch.solution) + "</pre></div></div>";
    dailyEditor = app.createEditor({ code: ch.starter, title: "daily_challenge.py",
      runLabel: "▶ Run and see", ariaLabel: "Daily challenge code", blankGuard: true });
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
      this.textContent = box.hidden ? "👀 Show the answer" : "🙈 Hide the answer";
    });
    $("dailyCheckBtn").addEventListener("click", function () {
      var btn = this, result = $("dailyResult");
      if (dailyEditor.guardBlank()) {
        result.hidden = false;
        result.className = "check-result fail";
        result.textContent = "First fill in the ___ blank with the right word. Then check. 💡";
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
            result.innerHTML = "🎉 <b>Daily challenge complete!</b> Your answer is exactly right: <b>" +
              esc(ch.expected.replace(/\n/g, ", ")) + "</b>";
            app.addXp(15, "daily challenge complete!");
            app.confetti();
          } else {
            result.innerHTML = "🎉 Right again! You already earned today's XP — your practice is getting strong.";
          }
          renderDailyStatus();
          checkBadges();
        } else if (res.ok) {
          result.className = "check-result fail";
          result.innerHTML = "Your code ran, but the answer was different. We needed: <b>" +
            esc(ch.expected.replace(/\n/g, ", ")) + "</b> · We got: <b>" +
            esc(out.replace(/\n/g, ", ") || "(nothing)") + "</b>. Look at the hint and fix it. 💪";
        } else {
          result.className = "check-result fail";
          result.textContent = "Not yet — that is okay! Read the output above, take a hint, then try again. 🙌";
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
      '<small class="feature-sub">the last 28 days</small></h2>' +
      '<div class="streak-layout"><div class="streak-grid" aria-label="Your activity in the last 28 days">' +
      dots + "</div>" +
      '<div class="weekly-goal"><div class="ring-wrap small-ring">' +
      '<svg class="ring" viewBox="0 0 84 84" aria-hidden="true">' +
      '<circle class="ring-bg" cx="42" cy="42" r="36"></circle>' +
      '<circle class="ring-fg" cx="42" cy="42" r="36" style="stroke-dashoffset:' +
      (226.2 * (1 - pct / 100)) + '"></circle></svg>' +
      '<div class="ring-num"><b>' + weekActive + "/" + goal + "</b><span>days</span></div></div>" +
      "<p><b>Weekly goal:</b> learn on " + goal + " days out of 7.<br>" +
      (weekActive >= goal ? "🎉 Goal complete! Well done!" :
        "You need " + (goal - weekActive) + " more days this week.") + "</p></div></div></div>";
  }

  /* ---------------- practice hub ---------------- */
  function buildHub() {
    var host = $("practiceHub");
    if (!host) return;
    host.innerHTML = '<div class="card feature-card"><h2>🃏 Practice hub</h2>' +
      '<p class="feature-task">Make what you learned strong — repeat the flashcards and learn from your mistakes.</p>' +
      '<div class="hub-actions">' +
      '<button type="button" class="btn blue" id="hubFlashBtn">🃏 Flashcards (<span id="hubFlashCount"></span>)</button>' +
      '<button type="button" class="btn ghost" id="hubDiaryBtn">📓 Mistake Diary (<span id="hubDiaryCount"></span>)</button>' +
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
    if (f) f.textContent = state().flashKnown.length + "/" + FLASHCARDS.length + " remembered";
    if (d) d.textContent = state().mistakes.length + " to review";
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
      '<small class="feature-sub">' + state().flashKnown.length + "/" + FLASHCARDS.length + " remembered</small></h2>" +
      '<button type="button" class="flashcard' + (flashFlipped ? " is-flipped" : "") +
      '" id="flashCardBtn" aria-label="Flip the flashcard">' +
      '<span class="flash-side flash-front"><small>QUESTION · tap to flip</small><b>' +
      esc(card.front) + "</b>" + (known ? '<span class="flash-known">✅ I remember</span>' : "") + "</span>" +
      '<span class="flash-side flash-back"><small>ANSWER</small><b>' + esc(card.back) + "</b>" +
      "<pre>" + esc(card.code) + "</pre></span></button>" +
      '<p class="feature-sub center">Card ' + (flashIdx + 1) + " / " + FLASHCARDS.length + "</p>" +
      '<div class="editor-actions flash-actions">' +
      '<button type="button" class="btn ghost small" id="flashPrevBtn">← Previous</button>' +
      '<button type="button" class="btn ghost small" id="flashShuffleBtn">🔀 Shuffle</button>' +
      '<button type="button" class="btn ghost small" id="flashAgainBtn">🔁 Show again</button>' +
      '<button type="button" class="btn primary small" id="flashKnownBtn">✅ I remember it</button>' +
      '<button type="button" class="btn ghost small" id="flashNextBtn">Next →</button></div></div>';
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
      app.toast("🔀 The cards are shuffled!");
    });
    $("flashAgainBtn").addEventListener("click", function () {
      var s = state();
      s.flashKnown = s.flashKnown.filter(function (id) { return id !== card.id; });
      save(); app.touchStreak();
      app.toast("That is okay — this card will come again. Repeating makes memory strong. 💪");
      move(1); renderHubCounts();
    });
    $("flashKnownBtn").addEventListener("click", function () {
      var s = state();
      if (s.flashKnown.indexOf(card.id) === -1) {
        s.flashKnown.push(card.id); save();
        app.toast("✅ You remember it! " + s.flashKnown.length + "/" + FLASHCARDS.length + " cards done.");
      }
      app.touchStreak();
      checkBadges();
      move(1); renderHubCounts();
    });
  }

  /* ---------------- mistake diary (mistake notebook) ---------------- */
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
    var html = '<div class="card feature-card"><h2>📓 Mistake Diary ' +
      '<small class="feature-sub">a mistake is the best teacher</small></h2>';
    if (!list.length) {
      html += '<p class="feature-task">🌟 Your diary is empty right now — that means your quiz answers are right, ' +
        "or you have not played the quiz yet. A wrong question will come here by itself, so you can repeat it.</p>";
    } else {
      html += list.map(function (m) {
        var lesson = app.lessons.filter(function (l) { return l.id === m.lessonId; })[0];
        return '<div class="mistake-item"><p class="mistake-q">' + esc(m.q) + "</p>" +
          '<p class="mistake-a">✅ Correct answer: <b>' + esc(m.options[m.answer] || "") + "</b></p>" +
          (m.why ? '<p class="mistake-why">' + esc(m.why) + "</p>" : "") +
          '<div class="editor-actions">' +
          (lesson ? '<button type="button" class="btn ghost small" data-diary-lesson="' +
            esc(lesson.id) + '">📚 Repeat Lesson ' + lesson.num + "</button>" : "") +
          '<button type="button" class="btn blue small" data-diary-done="' + esc(m.id) +
          '">✅ I understand — remove it</button></div></div>';
      }).join("");
    }
    host.innerHTML = html + "</div>";
    host.querySelectorAll("[data-diary-done]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-diary-done");
        state().mistakes = state().mistakes.filter(function (m) { return m.id !== id; });
        save(); renderDiary(); renderHubCounts();
        app.toast("✅ You understand it — removed from your diary. Well done!");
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
    host.innerHTML = '<div class="card feature-card"><h2>💾 My programs</h2>' +
      '<p class="feature-task">Save your Playground code with a name — if you are logged in, you will get it on another phone too. ' +
      "You can also send it to a friend with a share link.</p>" +
      '<div class="program-save-row">' +
      '<input id="programName" type="text" maxlength="60" placeholder="Program name, like My Calculator" aria-label="Program name">' +
      '<button type="button" class="btn primary" id="programSaveBtn">💾 Save</button></div>' +
      '<div class="editor-actions">' +
      '<button type="button" class="btn blue small" id="programShareBtn">🔗 Copy share link</button></div>' +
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
        app.toast("This code is too long for a share link — use the Copy code button.");
        return;
      }
      var url = global.location.origin + global.location.pathname +
        "#code=" + encodeCodeForHash(code);
      app.copyText(url, "🔗 Share link copied — send it to a friend and the code will open right away!");
    });
    renderPrograms();
  }
  function saveProgram() {
    var editor = app.getPlaygroundEditor();
    var nameInput = $("programName");
    if (!editor || !nameInput) return;
    var code = editor.getCode();
    if (!code.trim()) { app.toast("Write some code first. Then save it."); return; }
    if (code.length > 20000) { app.toast("This code is too long (more than 20000 letters) — make it shorter."); return; }
    var name = nameInput.value.trim() || "My program";
    var s = state();
    var existing = visiblePrograms().filter(function (p) {
      return p.name.toLowerCase() === name.toLowerCase();
    })[0];
    if (!existing && visiblePrograms().length >= 30) {
      app.toast("You have 30 programs — delete some old ones first.");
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
    app.toast("💾 \"" + name + "\" is saved!");
    renderPrograms();
    checkBadges();
  }
  function renderPrograms() {
    var host = $("programList");
    if (!host) return;
    var list = visiblePrograms();
    if (!list.length) {
      host.innerHTML = '<p class="feature-sub">No program is saved yet. Write code above, give it a name, and press Save. 🌱</p>';
      return;
    }
    host.innerHTML = list.map(function (p) {
      var when = p.updatedAt ? new Date(p.updatedAt).toLocaleDateString("en-IN",
        { day: "numeric", month: "short" }) : "";
      return '<div class="program-item"><div class="program-meta"><b>' + esc(p.name) + "</b>" +
        "<span>" + esc(when) + " · " + p.code.split("\n").length + " lines</span></div>" +
        '<div class="program-actions">' +
        '<button type="button" class="btn blue small" data-program-load="' + esc(p.id) + '">▶ Open</button>' +
        '<button type="button" class="btn ghost small" data-program-rename="' + esc(p.id) + '">✏️ Name</button>' +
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
          app.toast("▶ \"" + p.name + "\" is open — run it!");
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
        var name = global.prompt("New name for the program:", p.name);
        if (name && name.trim()) {
          p.name = name.trim().slice(0, 60);
          p.updatedAt = Date.now();
          save(); renderPrograms();
          app.toast("✏️ Name changed: " + p.name);
        }
      });
    });
    host.querySelectorAll("[data-program-delete]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var p = state().programs.filter(function (x) {
          return x.id === btn.getAttribute("data-program-delete");
        })[0];
        if (!p) return;
        if (!global.confirm("Delete \"" + p.name + "\"?")) return;
        p.deleted = true;           /* tombstone: the delete applies on other devices too */
        p.code = "";
        p.updatedAt = Date.now();
        save(); renderPrograms();
        app.toast("🗑 Program deleted.");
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
        app.toast("🔗 Your friend's code is here — press ▶ and run it!");
      }
    } catch (e) {
      app.toast("We could not read that share link — was the whole link copied?");
    }
  }

  /* ---------------- read aloud ---------------- */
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
      app.toast("This browser cannot read aloud — reading it yourself is great too.");
      return;
    }
    var lesson = app.lessons.filter(function (l) {
      return l.id === btn.getAttribute("data-suno-lesson");
    })[0];
    if (!lesson) return;
    stopSpeaking();
    var text = lesson.title + ". " + lesson.analogy + " Now listen to the steps. " +
      lesson.steps.join(". ");
    var utter = new SpeechSynthesisUtterance(text);
    var voices = global.speechSynthesis.getVoices() || [];
    var english = voices.filter(function (v) {
      return /^en/i.test(v.lang || "");
    })[0];
    if (english) { utter.voice = english; utter.lang = english.lang; }
    else utter.lang = "en-IN";
    utter.rate = 0.95;
    var row = btn.parentElement;
    var stop = row ? row.querySelector("[data-suno-stop]") : null;
    if (stop) stop.hidden = false;
    utter.onend = utter.onerror = function () { if (stop) stop.hidden = true; };
    global.speechSynthesis.speak(utter);
    app.toast("🔊 Reading the lesson aloud — you can stop it with the stop button.");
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
    ctx.fillText("Learn Python, right from zero 🐍", w / 2, 332);
  }
  function shareCanvas(canvas, filename, title) {
    canvas.toBlob(function (blob) {
      if (!blob) { app.toast("The card could not be made — please try again."); return; }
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
      app.toast("⬇ Card downloaded — put it on your status!");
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
      ["🔥 Streak", app.streakCount() + " days"],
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
    shareCanvas(canvas, "pyforge-progress.png", "My PyForge progress");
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
    ctx.fillText("This certificate is proudly given to", 800, 450);
    ctx.fillStyle = "#f2f5fb";
    ctx.font = "900 92px system-ui, sans-serif";
    ctx.fillText(name, 800, 580);
    ctx.strokeStyle = "#FFD43B"; ctx.lineWidth = 4;
    ctx.setLineDash([14, 12]);
    ctx.beginPath(); ctx.moveTo(400, 620); ctx.lineTo(1200, 620); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = "#a7b4cc";
    ctx.font = "600 42px system-ui, sans-serif";
    ctx.fillText("who finished all 13 PyForge lessons and", 800, 710);
    ctx.fillText("built strong Python foundations. Keep going, coder! 🐍", 800, 772);
    ctx.fillStyle = "#FFD43B";
    ctx.font = "800 40px system-ui, sans-serif";
    var dateText = new Date().toLocaleDateString("en-IN",
      { day: "numeric", month: "long", year: "numeric" });
    ctx.fillText("⭐ " + s.xp + " XP  ·  " + dateText + "  ·  PyForge", 800, 920);
    shareCanvas(canvas, "pyforge-certificate.png", "My PyForge certificate");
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
    app.toast("🎉 The PyForge app is installed — open it from your home screen!");
  });
  function bindInstall() {
    var btn = $("installBtn");
    if (!btn) return;
    btn.addEventListener("click", function () {
      if (!deferredInstall) {
        app.toast("Look for \"Install app\" or \"Add to Home screen\" in your browser menu.");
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
    }).catch(function () { /* offline support is best-effort */ });
  }
  function showUpdateBanner() {
    if ($("updateBanner")) return;
    var bar = document.createElement("div");
    bar.id = "updateBanner";
    bar.className = "update-banner";
    bar.innerHTML = "<span>✨ A new version is here!</span>" +
      '<button type="button" class="btn primary small" id="updateRefreshBtn">Refresh</button>' +
      '<button type="button" class="btn ghost small" id="updateLaterBtn">Later</button>';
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
