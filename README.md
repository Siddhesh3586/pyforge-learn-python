# PyForge — Learn Python from Zero 🐍

**Never coded before? Start here, from absolute zero.**

PyForge is a Python learning website explained in simple, child-friendly English —
even someone who knows nothing about coding can learn here. Every idea starts with
a real-life example (a variable is a named box, a list is a shopping list, a
function is your own machine), then you run the code yourself.

**Live:** https://siddhesh3586.github.io/pyforge-learn-python/

## What's inside

- **13 lessons, from absolute zero** — Lesson 0 "What is coding?" to the Final
  Project (a number guessing game). Nothing is locked; everything is open.
- **Real Python in the browser** — Pyodide (CPython in WebAssembly) runs real
  Python, nothing to install. The engine loads the first time you press ▶.
- **Every lesson has:** a simple real-life example, new words explained, tiny
  steps, a "Try it" example, an auto-check exercise (with hints and the answer),
  and 2 quiz questions.
- **Playground** — 6 ready-made programs (table, star pattern, calculator,
  guessing game…), and your code saves itself.
- **Quiz mode** — questions from all lessons, every answer explained.
- **Cheat Sheet** — searchable cards you can copy and run in the playground.
- **Progress** — XP, level, streak, progress ring, and a certificate at 13/13.
  As a guest, progress saves in your browser. With an account, the same
  progression syncs to the cloud and appears the moment you log in anywhere.
- **Account login** — email + password account, forgot-password, profile sheet,
  sync status and offline retry. Login is never forced; lessons, playground,
  quiz and cheat sheet all work without an account.
- **Friendly error help** — when something breaks, PyForge explains in simple
  English what went wrong and how to fix it.

## Curriculum

| # | Lesson | What you learn |
|---|--------|----------------|
| 0 | What is coding? | Code, program, run, output, error — all in simple words |
| 1 | Hello Python | print() |
| 2 | The Box (Variables) | name = value |
| 3 | Numbers and Maths | + - * / // % ** |
| 4 | Ask the User | input(), int(), f-strings |
| 5 | Words (Strings) | len, upper/lower, slicing |
| 6 | Shopping List (Lists) | append, index, len |
| 7 | Name-and-Address Diary | Dictionary key-value |
| 8 | If This, Then That | if / else |
| 9 | Round and Round | for, range, while |
| 10 | Your Own Machine | Functions, def, return |
| 11 | The Blueprint | Class and Object |
| 12 | Catch the Mistake + Final Project | try/except + guessing game |

## Tech

Plain HTML/CSS/vanilla JS, mobile-first. Real Python comes from
[Pyodide](https://pyodide.org) v0.26.4, lazy-loaded from CDN (only on first Run).
Lessons/quiz/cheat-sheet work even without the engine.

## Account login (Supabase)

The login system is built in and live. To set it up on your own project:

1. Create a free project on [Supabase](https://supabase.com).
2. In Dashboard → **SQL Editor**, run [`supabase-schema.sql`](supabase-schema.sql).
   It creates the `public.progress` table + Row Level Security, so every user
   can only see and change their own progress.
3. Dashboard → **Authentication → Providers → Email**: enable it.
   Keep **Confirm email** off for instant signup/login. If confirmation is on,
   the site asks the user to open the email link and handles the session after.
4. Dashboard → **Authentication → URL Configuration**: set Site URL to
   `https://siddhesh3586.github.io/pyforge-learn-python/` and add the same URL
   to Redirect URLs (needed for password-reset links).
5. Dashboard → **Project Settings → API**: copy the Project URL and the public
   anon/publishable key into `SUPABASE_URL` / `SUPABASE_ANON_KEY` at the top
   of [`auth.js`](auth.js).
6. **Never put the service_role/secret key in the website.** Only the public
   anon/publishable key ships to the browser; real protection comes from RLS.

On login, guest + cloud progress merge: lessons/exercises/streak dates combine,
XP and quiz best keep the bigger value, playground code keeps the newest.
Passwords are never saved by the website or in localStorage.

Made a mistake? No problem — everyone does. 🙌

## Improvement bundle (daily challenge, badges, practice, PWA)

- **📅 Daily Challenge:** a new mini challenge every day (IST date, bank of 21),
  auto-check, hint, answer, +15 XP the first time you finish it each day.
- **🏅 Badges:** 12 badges (first step, XP, streaks, quiz master, daily hero,
  program maker, memory master…) — shelf on home and in your profile.
- **🃏 Practice hub:** 28 revision flashcards (flip them, "I remember / Show
  again", shuffle) and the **📓 Mistake Diary** — quiz questions you got wrong
  are saved with the right answer, and leave when you tap "Got it".
- **💾 My Programs:** save playground code with a name, load/rename/delete
  (up to 30), and share code with a `#code=` link that opens it directly.
- **📲 PWA:** install it like an app on your home screen, offline app shell,
  refresh banner when a new version arrives. The first Python Run downloads
  the engine; after that it can run from cache too (best-effort).
- **Editor:** auto-indent, bracket/quote auto-close, A−/A+ text size,
  full-screen editor. The **🔊 Listen** button reads the lesson aloud.
- **🔥 Streak calendar:** dots for the last 28 days + a weekly goal (5 of 7 days).
- **📸 Progress card / 🏆 Certificate PNG:** download or share them.

All of this syncs with your account (badges/daily/flashcards combine, mistake
diary and programs merge latest-by-id, deletes travel to other devices too).
