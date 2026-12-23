# PyForge — Python Seekho, Bilkul Zero Se 🐍

**Coding ka kuch bhi nahi aata? Yahi se shuru karo.**

PyForge ek Python learning website hai jo baccho jaisi asaan Hinglish mein samjhati hai —
jisko coding ka kuch bhi na aata ho, woh bhi yahan se seekh sakta hai. Har concept pehle
roz ki zindagi ki misaal se (variable = naam wala dabba, list = shopping list,
function = machine), phir khud code chala ke.

**Live:** https://siddhesh3586.github.io/pyforge-learn-python/

## Kya-kya hai

- **13 lessons, bilkul zero se** — Lesson 0 "Coding kya hai?" se lekar Final Project
  (number guessing game) tak. Koi taala nahi, sab khule hain.
- **Asli Python browser mein** — Pyodide (CPython WebAssembly) se real Python chalta hai,
  kuch install nahi karna. Pehli baar ▶ dabane pe engine load hota hai.
- **Har lesson mein:** asaan misaal, naye shabdon ke matlab, chhote steps,
  "Chala ke dekho" example, auto-check exercise (hint + jawab ke saath), 2 quiz sawaal.
- **Playground** — 6 ready-made program (table, star pattern, calculator, guessing game…),
  code apne aap save hota hai.
- **Quiz mode** — saare lessons se 10 sawaal, har jawab samjhaya jata hai.
- **Cheat Sheet** — searchable, har card copy karke playground mein chala sakte ho.
- **Progress** — XP, level, streak, progress ring, aur 13/13 pe certificate.
  Guest mode mein progress browser mein save hoti hai. Account login karne pe
  wahi progression cloud se jud jati hai aur dusre device pe login karte hi aa jati hai.
- **Account login** — email + password account, forgot-password, profile sheet,
  sync status aur offline retry. Login kabhi majboori nahi hai; bina account bhi
  saare lessons, playground, quiz aur cheat sheet chalte hain.
- **Dostana galti-samjhaya** — error aaye toh Hinglish mein "kya galti hui + kaise theek karein".

## Curriculum

| # | Lesson | Kya seekhoge |
|---|--------|--------------|
| 0 | Coding kya hai? | Code, program, run, output, error — sab asaan bhasha mein |
| 1 | Hello Python | print() |
| 2 | Dabba (Variables) | naam = value |
| 3 | Numbers aur Hisaab | + - * / // % ** |
| 4 | User se Poochho | input(), int(), f-string |
| 5 | Words (Strings) | len, upper/lower, slicing |
| 6 | Shopping List (Lists) | append, index, len |
| 7 | Naam-Pata Diary | Dictionary key-value |
| 8 | Agar-Magar | if / else |
| 9 | Gol Gol Ghumo | for, range, while |
| 10 | Apni Machine | Functions, def, return |
| 11 | Naksha | Class aur Object |
| 12 | Galti Pakdo + Final Project | try/except + guessing game |

## Tech

Plain HTML/CSS/vanilla JS, mobile-first. Real Python ke liye
[Pyodide](https://pyodide.org) v0.26.4 CDN se lazy-load hota hai (sirf pehle Run pe).
Lessons/quiz/cheat-sheet bina engine ke bhi chalte hain.

## Account login activate karna (Supabase)

Login system code mein ready hai. Cloud activate karne ke liye:

1. [Supabase](https://supabase.com) pe free project banao.
2. Dashboard → **SQL Editor** mein [`supabase-schema.sql`](supabase-schema.sql) chalao.
   Yeh `public.progress` table + Row Level Security banata hai, taaki har user
   sirf apni progress dekh/badhal sake.
3. Dashboard → **Authentication → Providers → Email** enable karo.
   Instant signup/login ke liye **Confirm email** band rakho. Agar confirmation
   on rakha, website user ko email link kholne ko kahegi aur link ke baad login
   session khud sambhal legi.
4. Dashboard → **Authentication → URL Configuration** mein Site URL
   `https://siddhesh3586.github.io/pyforge-learn-python/` rakho aur yahi URL
   Redirect URLs mein bhi add karo (password-reset link ke liye zaroori).
5. Dashboard → **Project Settings → API** se Project URL aur public
   anon/publishable key copy karke [`auth.js`](auth.js) ke upar
   `SUPABASE_URL` / `SUPABASE_ANON_KEY` mein bharo.
6. **Kabhi bhi service_role/secret key website mein mat daalo.** Browser mein
   sirf public anon/publishable key jati hai; asal suraksha RLS policies deti hain.

Login pe guest + cloud progress merge hoti hai: lessons/exercises/streak jud jate
hain, XP aur quiz best mein bada wala rehta hai, playground code naya wala rehta hai.
Password website/localStorage mein kabhi save nahi hota.

Galti hui toh koi baat nahi — sabse hoti hai. 🙌

## Improvement bundle (daily challenge, badges, practice, PWA)

- **📅 Aaj ka Challenge:** roz IST date se naya mini challenge (21 ka bank),
  auto-check, hint, jawab, pehli baar poora karne pe +15 XP (din mein ek baar).
- **🏅 Badges:** 12 badges (pehla kadam, XP, streak, quiz master, daily hero,
  program maker, yaad pakka…) — home aur profile dono pe shelf.
- **🃏 Practice hub:** 28 revision flashcards (palto, "Yaad hai / Phir dikhao",
  shuffle) aur **📓 Galti Diary** — quiz mein galat hue sawaal sahi jawab ke
  saath apne aap save, "samajh gaya" pe hat jate hain.
- **💾 Mere Programs:** playground code naam deke save/load/rename/delete
  (30 tak), share link se code dost ko bhejo (`#code=` link seedha khulta hai).
- **📲 PWA:** home screen pe app jaisa install, offline app shell, naya version
  aane pe refresh banner. Pehla Python Run internet se engine lata hai; uske
  baad engine bhi cache se chal sakta hai (best-effort).
- **Editor:** auto-indent, bracket/quote auto-close, A−/A+ akshar size,
  poori-screen editor. **🔊 Suno** button lesson padh ke sunata hai.
- **🔥 Streak calendar:** pichhle 28 din ke dots + hafta goal (7 mein 5 din).
- **📸 Progress card / 🏆 Certificate PNG:** download ya share karo.

Yeh sab progress account ke saath sync hoti hai (badges/daily/flashcards jud
jate hain, galti diary aur programs latest-by-id merge hote hain, delete
tombstone se dusre device pe bhi lagta hai).
