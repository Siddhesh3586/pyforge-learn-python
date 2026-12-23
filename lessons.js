/* PyForge curriculum — bilkul zero se, baccho jaisi asaan Hinglish.
   Har lesson: analogy (roz ki zindagi ki misaal), tiny steps, example,
   exercise (starter + escalating hints + solution + auto-check), 2 quiz. */
window.PYFORGE_LESSONS = [
{
  id: "coding-kya-hai", num: 0, icon: "🌱", xp: 20,
  title: "Coding kya hai?",
  sub: "Bilkul zero se shuru — pehle din, pehli jeet",
  analogy: "Computer ek bahut tez, lekin bilkul seedha naukar hai. Woh khud kuch nahi sochta — jo order doge, wahi karega. Coding matlab us naukar ko step-by-step order dena, bilkul chai ki recipe ki tarah: pehle paani, phir patti, phir doodh.",
  words: [
    ["Code", "computer ko diye gaye orders, likhe hue"],
    ["Program", "orders ki poori list, ek saath"],
    ["Run / Chalao", "orders ko sach mein chalana, jaise recipe bana ke khana"],
    ["Output / Jawab", "computer jo jawab screen pe dikhata hai"],
    ["Error / Galti", "order samajh na aaye toh computer ruk ke batata hai — ghabrana nahi, sabse hoti hai"],
    ["Python", "ek asaan bhasha jisme hum orders likhte hain — saanp wala Python nahi, computer wala!"]
  ],
  steps: [
    "Neeche ek chhota sa code diya hai. Usme sirf ek order hai.",
    "print matlab: screen pe dikhao. Jaise zor se bolna.",
    "Quotes (\" \") ke andar jo likha hai, computer waisa ka waisa dikhayega.",
    "▶ Chala ke dekho button dabao. Bas, tumne pehla program chala liya!"
  ],
  example: { code: `print("Namaste! Main Python seekh raha hu")`, note: "print = screen pe dikhao. Quotes ke andar wali baat hi dikhegi." },
  exercise: {
    task: "Ab tumhari baari! Apna naam screen pe dikhao.",
    steps: ["Neeche wale code mein ___ hatao.", "Uski jagah apna naam likho, quotes ke andar hi.", "▶ Check karo dabao."],
    starter: `print("Mera naam ___ hai")`,
    hints: ["Sirf ___ ki jagah apna naam likhna hai, baaki kuch mat chhedo.", "Jaise: print(\"Mera naam Ravi hai\") — naam quotes ke andar.", "Poora jawab aisa dikhega: print(\"Mera naam TumharaNaam hai\")"],
    solution: `print("Mera naam Ravi hai")`,
    check: { type: "stdoutContains", values: ["Mera naam", "hai"], notContains: ["___"] }
  },
  quiz: [
    { q: "Coding matlab kya hai?", options: ["Computer ko step-by-step order dena", "Computer todna", "Game khelna", "Photo khinchna"], answer: 0, why: "Coding = computer ko recipe jaise orders dena. Computer wahi karta hai jo bola jaye." },
    { q: "print(\"Hello\") chalane se kya hoga?", options: ["Printer se kagaz niklega", "Screen pe Hello dikhega", "Computer band ho jayega", "Kuch nahi hoga"], answer: 1, why: "print matlab screen pe dikhao. Yahan kagaz wala printer nahi hai!" }
  ]
},
{
  id: "hello-python", num: 1, icon: "👋", xp: 30,
  title: "Hello Python — print()",
  sub: "Computer se baat karna seekho",
  analogy: "print() computer ka munh hai. Jo bolna hai, brackets ( ) ke andar likh do, computer bol dega. Ek se zyada baatein comma (,) se alag karo, jaise list mein naam.",
  words: [["print()", "screen pe dikhane wala order"], ["Quotes \" \"", "words ko band karne wale nishan — bina quotes computer confuse ho jata hai"], ["Comma ,", "do cheezon ko alag karne wala nishan"]],
  steps: [
    "Words hamesha quotes mein likho: print(\"Hello\")",
    "Numbers bina quotes ke: print(42) — yeh number hai, word nahi.",
    "Comma se kai cheezein ek saath: print(\"Score\", 100)",
    "Har print nayi line pe dikhata hai, jaise copy mein nayi line."
  ],
  example: { code: `print("Hello dost!")\nprint("Mera score hai", 100)\nprint(5 + 3)`, note: "Teesri line mein computer ne hisaab karke 8 dikhaya. Quotes nahi hain, isliye hisaab hua." },
  exercise: {
    task: "Teen line print karo: pehli mein apna sheher, dusri mein number 2026, teesri mein \"Python mast hai\".",
    steps: ["Pehli line: print ke andar quotes mein sheher ka naam.", "Dusri line: print(2026) — number bina quotes.", "Teesri line: print(\"Python mast hai\")"],
    starter: `# Sheher ka naam yahan likho\nprint("___")\nprint(___)\nprint("___")`,
    hints: ["Har line ek alag print hai. Kul 3 print hone chahiye.", "Number 2026 pe quotes mat lagao, warna woh word ban jayega.", "Jawab: print(\"Panvel\") phir print(2026) phir print(\"Python mast hai\") — sheher apna wala likho."],
    solution: `print("Panvel")\nprint(2026)\nprint("Python mast hai")`,
    check: { type: "stdoutLines", minLines: 3, contains: ["2026", "Python mast hai"], notContains: ["___"] }
  },
  quiz: [
    { q: "print(5 + 3) kya dikhayega?", options: ["5 + 3", "8", "53", "Error"], answer: 1, why: "Quotes nahi hain, toh computer hisaab karke 8 dikhayega." },
    { q: "print(\"5 + 3\") kya dikhayega?", options: ["8", "5 + 3", "53", "Error"], answer: 1, why: "Quotes ke andar sab word ban jata hai — computer hisaab nahi karta, waisa ka waisa dikhata hai." }
  ]
},
{
  id: "dabba-variables", num: 2, icon: "📦", xp: 40,
  title: "Dabba — Variables",
  sub: "Naam wala dabba, andar jo marzi rakho",
  analogy: "Variable ek naam wala dabba hai. Dabbe pe naam likha hai (jaise \"umar\"), andar cheez rakhi hai (jaise 21). Jab dabbe ka naam bolo, andar wali cheez mil jati hai. Dabbe ki cheez kabhi bhi badal sakte ho.",
  words: [["Variable", "naam wala dabba jisme cheez rakhi hai"], ["= (barabar)", "dabbe mein cheez daalna — hisaab wala barabar nahi hai yeh!"], ["Value", "dabbe ke andar rakhi cheez"]],
  steps: [
    "Dabba banana: naam = \"Ravi\" — dabbe ka naam \"naam\", andar \"Ravi\".",
    "Number wala dabba: umar = 21",
    "Dabba dikhana: print(naam) — quotes nahi! Quotes lagaye toh word \"naam\" dikhega, andar wali cheez nahi.",
    "Cheez badalna: umar = 22 — purani cheez gayi, nayi aa gayi."
  ],
  example: { code: `naam = "Ravi"\numar = 21\nprint(naam)\nprint("Umar hai", umar)\numar = 22\nprint("Ab umar hai", umar)`, note: "print(naam) ne dabbe ke andar wala Ravi dikhaya. umar badalte hi naya number dikha." },
  exercise: {
    task: "Do dabbe banao: sheher mein apna sheher, aur pin mein 410206. Phir dono print karo.",
    steps: ["Pehli line: sheher = \"...\" apna sheher quotes mein.", "Dusri line: pin = 410206 bina quotes.", "Phir print(sheher) aur print(pin)."],
    starter: `sheher = "___"\npin = ___\nprint(sheher)\nprint(pin)`,
    hints: ["Sheher word hai isliye quotes, pin number hai isliye bina quotes.", "pin = 410206 aise likho.", "Jawab: sheher = \"Panvel\", pin = 410206, phir dono print."],
    solution: `sheher = "Panvel"\npin = 410206\nprint(sheher)\nprint(pin)`,
    check: { type: "vars", test: "assert pin == 410206, 'pin dabbe mein 410206 hona chahiye'\nassert isinstance(sheher, str) and len(sheher) > 1 and '___' not in sheher, 'sheher dabbe mein sheher ka naam likho'", stdoutContains: ["410206"] }
  },
  quiz: [
    { q: "x = 5 ke baad print(x) kya dikhayega?", options: ["x", "5", "\"x\"", "Error"], answer: 1, why: "Bina quotes ke x dabbe ka naam hai, toh andar wali cheez 5 dikhegi." },
    { q: "umar = 21 ke baad umar = 22 kar diya. print(umar) ?", options: ["21", "22", "43", "Error"], answer: 1, why: "Dabbe mein nayi cheez daalte hi purani hat jati hai. Ab 22 hai." }
  ]
},
{
  id: "numbers-hisaab", num: 3, icon: "🧮", xp: 40,
  title: "Numbers aur Hisaab",
  sub: "Computer calculator se bhi tez hai",
  analogy: "Python ek super calculator hai. + jod, - ghata, * guna (star wala), / bhaag. Do khaas wale: // matlab poora-poora bhaag (bina dashamlav), % matlab bacha hua hissa (remainder), ** matlab power (5**2 = 25).",
  words: [["Operator", "hisaab ka nishan, jaise + - * /"], ["//", "poora bhaag — 7 // 2 = 3"], ["%", "bacha hua hissa — 7 % 2 = 1"], ["**", "power — 2 ** 3 = 8"]],
  steps: [
    "print(10 + 5) → 15, print(10 - 5) → 5",
    "Guna ke liye x nahi, star *: print(10 * 5) → 50",
    "Bhaag: print(10 / 4) → 2.5 (dashamlav wala jawab)",
    "Poora bhaag: print(10 // 4) → 2, bacha hua: print(10 % 4) → 2"
  ],
  example: { code: `print(10 + 5)\nprint(10 * 5)\nprint(10 / 4)\nprint(10 // 4)\nprint(10 % 4)\nprint(2 ** 3)`, note: "Ek-ek karke chalao aur dekho. % wala bacha-hua hissa aage bahut kaam aayega." },
  exercise: {
    task: "Ek dabba banao keemat = 250, dusra tadaad = 4. Kul paisa (keemat × tadaad) print karo. Jawab 1000 aana chahiye.",
    steps: ["keemat = 250 likho.", "tadaad = 4 likho.", "print(keemat * tadaad) — guna ke liye star."],
    starter: `keemat = ___\ntadaad = ___\nprint(keemat * tadaad)`,
    hints: ["Dono numbers bina quotes ke likho.", "Guna ka nishan * hai, x nahi.", "Jawab: keemat = 250, tadaad = 4, print(keemat * tadaad) → 1000"],
    solution: `keemat = 250\ntadaad = 4\nprint(keemat * tadaad)`,
    check: { type: "stdout", expected: "1000" }
  },
  quiz: [
    { q: "7 % 2 ka jawab kya hai?", options: ["3", "1", "3.5", "14"], answer: 1, why: "7 mein 2 teen baar jata hai (6), bacha 1. % bacha hua hissa deta hai." },
    { q: "Guna karne ka nishan Python mein kaunsa hai?", options: ["x", "*", "×", "gun"], answer: 1, why: "Star * guna hai. x likhoge toh computer use dabbe ka naam samjhega." }
  ]
},
{
  id: "input-poochho", num: 4, icon: "🙋", xp: 50,
  title: "User se Poochho — input()",
  sub: "Computer sawaal poochhe, tum jawab do",
  analogy: "input() matlab computer haath utha ke poochhta hai: \"Batao?\" Tum jo type karoge, woh ek dabbe mein aa jayega. Ek khaas baat: input se hamesha words (text) aate hain — number chahiye toh int() se number banana padta hai, jaise kagaz pe likha number asli number mein badalna.",
  words: [["input()", "user se jawab maangna"], ["int()", "words ko poora number banana — int(\"21\") = 21"], ["f-string", "f\"...{dabba}...\" — baat ke beech mein dabbe ki cheez ghusana"]],
  steps: [
    "naam = input(\"Tumhara naam? \") — computer poochhega, jawab dabbe mein.",
    "print(f\"Namaste {naam}!\") — f-string se naam baat ke beech mein.",
    "umar = int(input(\"Umar? \")) — jawab ko number banaya.",
    "Ab hisaab ho sakta hai: print(umar + 1)"
  ],
  example: { code: `naam = input("Tumhara naam kya hai? ")\nprint(f"Namaste {naam}! Python mein swagat hai")`, note: "Chalao — ek chhota box khulega, naam type karke OK dabao. Computer tumse baat kar raha hai!" },
  exercise: {
    task: "User se umar poochho, number banao, aur print karo ki agle saal umar kitni hogi. Jaise umar 20 di toh: Agle saal tum 21 ke hoge",
    steps: ["umar = int(input(\"Tumhari umar? \")) likho.", "print mein f-string use karo: f\"Agle saal tum {umar + 1} ke hoge\""],
    starter: `umar = int(input("Tumhari umar? "))\nprint(f"Agle saal tum {___} ke hoge")`,
    hints: ["Dabbe mein umar hai. Agle saal matlab umar + 1.", "Curly bracket { } ke andar umar + 1 likho.", "Jawab: print(f\"Agle saal tum {umar + 1} ke hoge\")"],
    solution: `umar = int(input("Tumhari umar? "))\nprint(f"Agle saal tum {umar + 1} ke hoge")`,
    check: { type: "codeContains", values: ["input(", "int(", "umar + 1"] }
  },
  quiz: [
    { q: "input() se jo jawab aata hai woh hamesha kya hota hai?", options: ["Number", "Words (text)", "Photo", "Dabba"], answer: 1, why: "input hamesha words deta hai. Number chahiye toh int() lagana padta hai." },
    { q: "int(\"21\") + 1 ka jawab?", options: ["211", "22", "Error", "\"21+1\""], answer: 1, why: "int ne \"21\" ko asli number 21 banaya, phir +1 = 22." }
  ]
},
{
  id: "strings-words", num: 5, icon: "🔤", xp: 40,
  title: "Words — Strings",
  sub: "Naam, sheher, gaana — sab words ka khel",
  analogy: "String matlab aksharon ki mala — jaise motiyon ki mala mein har moti ek akshar. Mala ki lambai gin sakte ho (len), sab akshar bade kar sakte ho (upper), chhote kar sakte ho (lower), aur mala ka ek tukda kaat sakte ho (slicing).",
  words: [["String", "aksharon ki mala, quotes mein band words"], ["len()", "lambai ginna — len(\"Ravi\") = 4"], [".upper()", "sab akshar BADE karna"], [".lower()", "sab akshar chhote karna"], ["Slicing [0:3]", "mala ka tukda kaatna — pehle 3 akshar"]],
  steps: [
    "naam = \"Ravi\" — yeh ek string hai.",
    "print(len(naam)) → 4 akshar.",
    "print(naam.upper()) → RAVI, print(naam.lower()) → ravi",
    "print(naam[0]) → R (pehla akshar, ginti 0 se shuru!), print(naam[0:2]) → Ra"
  ],
  example: { code: `naam = "Ravi"\nprint(len(naam))\nprint(naam.upper())\nprint(naam.lower())\nprint(naam[0])\nprint(naam[0:2])`, note: "Dhyaan do: pehla akshar number 0 pe hai, 1 pe nahi. Computer 0 se ginna shuru karta hai." },
  exercise: {
    task: "shabd = \"python\" diya hai. Usko bade aksharon mein print karo, aur uski lambai bhi print karo. Jawab: PYTHON phir 6",
    steps: ["print(shabd.upper()) likho.", "print(len(shabd)) likho."],
    starter: `shabd = "python"\nprint(shabd.___())\nprint(___(shabd))`,
    hints: ["Bade akshar ke liye .upper() lagta hai.", "Lambai ke liye len() hai.", "Jawab: print(shabd.upper()) aur print(len(shabd))"],
    solution: `shabd = "python"\nprint(shabd.upper())\nprint(len(shabd))`,
    check: { type: "stdout", expected: "PYTHON\n6" }
  },
  quiz: [
    { q: "len(\"Python\") kya dega?", options: ["5", "6", "7", "Error"], answer: 1, why: "P-y-t-h-o-n = 6 akshar." },
    { q: "\"Ravi\"[0] kya hai?", options: ["R", "a", "i", "Error"], answer: 0, why: "Computer 0 se ginta hai, toh pehla akshar R number 0 pe hai." }
  ]
},
{
  id: "lists-shopping", num: 6, icon: "🛒", xp: 50,
  title: "Shopping List — Lists",
  sub: "Ek dabbe mein bahut saari cheezein",
  analogy: "List ek shopping list jaisi hai — ek hi kagaz pe bahut saari cheezein, ek ke baad ek. Har cheez ka number hai (0 se shuru). Nayi cheez jodna hai toh append (list ke aakhir mein likh do), ginna hai toh len.",
  words: [["List [ ]", "cheezon ki kataar, bade brackets mein"], ["append()", "list ke aakhir mein nayi cheez jodna"], ["Index", "cheez ka number — pehli cheez 0 number pe"]],
  steps: [
    "samaan = [\"doodh\", \"bread\", \"ande\"] — 3 cheezon ki list.",
    "print(samaan[0]) → doodh (pehli cheez).",
    "samaan.append(\"chai\") — chai list mein jud gayi.",
    "print(len(samaan)) → 4, print(samaan) → poori list."
  ],
  example: { code: `samaan = ["doodh", "bread", "ande"]\nprint(samaan[0])\nsamaan.append("chai")\nprint(samaan)\nprint(len(samaan))`, note: "append ke baad list badi ho gayi. len ne nayi ginti 4 batayi." },
  exercise: {
    task: "dost list mein \"Aman\" aur \"Priya\" hain. Usme \"Rahul\" jodo, phir poori list aur kul dost print karo.",
    steps: ["dost.append(\"Rahul\") likho.", "print(dost) likho.", "print(len(dost)) likho — jawab 3 aana chahiye."],
    starter: `dost = ["Aman", "Priya"]\ndost.___("Rahul")\nprint(dost)\nprint(len(dost))`,
    hints: ["List mein jodne wala shabd append hai.", "dost.append(\"Rahul\") — dot lagana mat bhoolna.", "Jawab wahi hai: append, phir print(dost), print(len(dost))"],
    solution: `dost = ["Aman", "Priya"]\ndost.append("Rahul")\nprint(dost)\nprint(len(dost))`,
    check: { type: "vars", test: "assert dost == ['Aman', 'Priya', 'Rahul'], 'dost list mein Aman, Priya, Rahul hone chahiye'", stdoutContains: ["Rahul", "3"] }
  },
  quiz: [
    { q: "rang = [\"laal\", \"hara\", \"neela\"] mein rang[1] kya hai?", options: ["laal", "hara", "neela", "Error"], answer: 1, why: "Ginti 0 se: laal=0, hara=1, neela=2." },
    { q: "List mein nayi cheez jodne ke liye kya use hota hai?", options: ["add()", "append()", "jodo()", "plus()"], answer: 1, why: "append() list ke aakhir mein nayi cheez jod deta hai." }
  ]
}
,
{
  id: "dictionary-diary", num: 7, icon: "📒", xp: 50,
  title: "Naam-Pata Diary — Dictionary",
  sub: "Naam bolo, pata mil jayega",
  analogy: "Dictionary phone ki contact diary jaisi hai — naam ke saamne number likha hota hai. Naam ko key (chaabi) kehte hain, number ko value (cheez). Chaabi ghumao, cheez mil gayi. List mein number se dhundhte the, yahan naam se dhundhte hain.",
  words: [["Dictionary { }", "naam-cheez ki jodiyon wali diary"], ["Key", "chaabi wala naam, jaise \"naam\""], ["Value", "chaabi se milne wali cheez"]],
  steps: [
    "banda = {\"naam\": \"Ravi\", \"umar\": 21} — diary ban gayi.",
    "print(banda[\"naam\"]) → Ravi",
    "Nayi jodi: banda[\"sheher\"] = \"Panvel\"",
    "print(banda) → poori diary."
  ],
  example: { code: `banda = {"naam": "Ravi", "umar": 21}\nprint(banda["naam"])\nbanda["sheher"] = "Panvel"\nprint(banda)`, note: "Chaabi hamesha quotes mein. banda[\"umar\"] doge toh 21 milega." },
  exercise: {
    task: "phone diary mein \"Mummy\" ka number hai. Usme \"Papa\": 98765 jodo, phir Papa ka number print karo.",
    steps: ["phone[\"Papa\"] = 98765 likho.", "print(phone[\"Papa\"]) likho."],
    starter: `phone = {"Mummy": 12345}\nphone["___"] = ___\nprint(phone["Papa"])`,
    hints: ["Pehle ___ mein Papa, dusre mein 98765.", "Number pe quotes nahi lagenge.", "Jawab: phone[\"Papa\"] = 98765, phir print(phone[\"Papa\"])"],
    solution: `phone = {"Mummy": 12345}\nphone["Papa"] = 98765\nprint(phone["Papa"])`,
    check: { type: "vars", test: "assert phone.get('Papa') == 98765, 'Papa ka number 98765 hona chahiye'", stdoutContains: ["98765"] }
  },
  quiz: [
    { q: "banda = {\"umar\": 21} mein banda[\"umar\"] kya dega?", options: ["\"umar\"", "21", "Error", "banda"], answer: 1, why: "Chaabi \"umar\" ghumayi, andar wali cheez 21 mili." },
    { q: "Dictionary mein jodi kaise likhte hain?", options: ["naam = Ravi", "\"naam\": \"Ravi\"", "naam -> Ravi", "[naam, Ravi]"], answer: 1, why: "Chaabi, phir colon (:), phir cheez — \"naam\": \"Ravi\"." }
  ]
},
{
  id: "if-else-agar", num: 8, icon: "🚦", xp: 60,
  title: "Agar-Magar — if / else",
  sub: "Computer ko faisla lena sikhao",
  analogy: "if matlab AGAR. Jaise: AGAR baarish hai TOH chhata lo, WARNA (else) dhoop ka maza lo. Computer pehle shart (condition) check karta hai — sach hai toh ek rasta, jhooth hai toh dusra rasta. Dhyaan: shart ke andar wali line thodi si andar (space deke) likhte hain — use indent kehte hain, jaise paragraph mein jagah chhodna.",
  words: [["if", "AGAR — shart sach ho toh andar wala kaam"], ["else", "WARNA — shart jhooth ho toh yeh kaam"], ["Indent", "line ko thoda andar likhna (4 space) — batata hai yeh line if ke andar hai"], ["== ", "barabar hai kya? check karna (ek = dabbe mein daalna tha, do == check karna hai)"]],
  steps: [
    "umar = 20",
    "if umar >= 18: — AGAR umar 18 ya zyada hai (aakhir mein colon : zaroor).",
    "    print(\"Vote de sakte ho\") — 4 space andar.",
    "else: ke neeche dusra jawab, woh bhi 4 space andar."
  ],
  example: { code: `umar = 20\nif umar >= 18:\n    print("Vote de sakte ho")\nelse:\n    print("Abhi chhote ho")`, note: "umar 20 hai, shart sach hai, toh pehla wala print chala. umar 15 karke chalao, dusra chalega." },
  exercise: {
    task: "number = 7 diya hai. Agar number 10 se bada hai toh \"Bada number\" print karo, warna \"Chhota number\". (7 hai, toh Chhota number aana chahiye.)",
    steps: ["if number > 10: likho.", "Andar 4 space deke print(\"Bada number\")", "else: ke andar print(\"Chhota number\")"],
    starter: `number = 7\nif number ___ 10:\n    print("Bada number")\nelse:\n    print("Chhota number")`,
    hints: ["Bada check karne ka nishan > hai (munh bade ki taraf khulta hai).", "if number > 10: — aakhir mein colon mat bhoolna.", "Jawab mein sirf > lagana hai, baaki taiyaar hai."],
    solution: `number = 7\nif number > 10:\n    print("Bada number")\nelse:\n    print("Chhota number")`,
    check: { type: "stdout", expected: "Chhota number" }
  },
  quiz: [
    { q: "if ke baad line ke aakhir mein kya lagta hai?", options: ["Semicolon ;", "Colon :", "Full stop .", "Kuch nahi"], answer: 1, why: "if shart: — colon batata hai ki ab andar wala kaam shuru hoga." },
    { q: "x == 5 aur x = 5 mein kya farak hai?", options: ["Koi farak nahi", "== check karta hai, = dabbe mein daalta hai", "= check karta hai, == daalta hai", "Dono galat hain"], answer: 1, why: "Ek = dabbe mein cheez daalna, do == barabar hai kya check karna." }
  ]
},
{
  id: "loops-gol-gol", num: 9, icon: "🔁", xp: 60,
  title: "Gol Gol Ghumo — Loops",
  sub: "Ek kaam baar-baar, bina thake",
  analogy: "Loop matlab gol-gol ghumna — ek hi kaam baar-baar karna, jaise 10 baar uthak-baithak. for loop tab jab pata hai kitni baar ghumna hai (range(5) matlab 0,1,2,3,4 — kul 5 baar). while loop tab jab shart sach hai tab tak ghumo, jaise jab tak bhookh hai khate raho.",
  words: [["for loop", "gin ke ghumna — itni baar karo"], ["range(5)", "0 se 4 tak ke number, kul 5"], ["while loop", "jab tak shart sach, tab tak ghumo"]],
  steps: [
    "for i in range(5): — i dabbe mein ek-ek karke 0,1,2,3,4 aayega.",
    "    print(i) — har chakkar mein i print hoga.",
    "List pe bhi ghum sakte ho: for dost in dost_list:",
    "while mein shart badalna mat bhoolna, warna gol-gol ghumta rahega hamesha!"
  ],
  example: { code: `for i in range(5):\n    print("Chakkar", i)\n\ndost = ["Aman", "Priya", "Rahul"]\nfor naam in dost:\n    print("Namaste", naam)`, note: "Pehla loop 5 chakkar, dusra list ke har dost ke liye ek chakkar." },
  exercise: {
    task: "5 ka table print karo: 5, 10, 15, 20, 25 — har number nayi line pe. Loop use karo!",
    steps: ["for i in range(1, 6): likho — i 1 se 5 tak jayega.", "Andar print(5 * i) likho."],
    starter: `for i in range(1, ___):\n    print(5 * i)`,
    hints: ["range(1, 6) matlab 1,2,3,4,5 — aakhri number 6 nahi aata.", "___ ki jagah 6 likho.", "Jawab: for i in range(1, 6): aur andar print(5 * i)"],
    solution: `for i in range(1, 6):\n    print(5 * i)`,
    check: { type: "stdout", expected: "5\n10\n15\n20\n25" }
  },
  quiz: [
    { q: "range(3) mein kaun se number aate hain?", options: ["1, 2, 3", "0, 1, 2", "0, 1, 2, 3", "3, 3, 3"], answer: 1, why: "range 0 se shuru hota hai aur aakhri number se ek pehle rukta hai." },
    { q: "while loop kab rukta hai?", options: ["10 chakkar baad", "Jab shart jhooth ho jaye", "Kabhi nahi", "Jab computer thak jaye"], answer: 1, why: "Shart sach = ghumo, shart jhooth = ruko. Isliye shart badalna zaroori hai." }
  ]
},
{
  id: "functions-machine", num: 10, icon: "🏭", xp: 70,
  title: "Apni Machine — Functions",
  sub: "Ek baar banao, baar-baar chalao",
  analogy: "Function ek machine hai — jaise juicer: andar aam daalo, bahar juice. Machine ek baar banti hai (def se), phir jitni baar chaho chalao. Andar daali cheez ko parameter kehte hain, bahar aayi cheez ko return. Chai banane wala har baar recipe nahi likhta — machine taiyaar hai, bas button dabao.",
  words: [["def", "machine banana shuru karo"], ["Parameter", "machine mein daali jaane wali cheez"], ["return", "machine se bahar aane wala jawab"], ["Call karna", "machine ka button dabana — naam ke aage () lagana"]],
  steps: [
    "def namaste(naam): — machine ka naam namaste, andar naam aayega.",
    "    print(f\"Namaste {naam}!\") — machine ke andar ka kaam, 4 space andar.",
    "namaste(\"Ravi\") — button dabaya, machine chali.",
    "return wali machine jawab wapas deti hai: jawab = jodo(3, 4)"
  ],
  example: { code: `def namaste(naam):\n    print(f"Namaste {naam}!")\n\ndef jodo(a, b):\n    return a + b\n\nnamaste("Ravi")\nnamaste("Priya")\nprint(jodo(3, 4))`, note: "namaste machine do baar chali, alag naam ke saath. jodo ne jawab return kiya jo print hua." },
  exercise: {
    task: "Ek machine banao guna(a, b) jo a × b return kare. Phir guna(6, 7) print karo. Jawab 42 aana chahiye.",
    steps: ["def guna(a, b): likho.", "Andar return a * b likho.", "print(guna(6, 7)) likho."],
    starter: `def guna(a, b):\n    return a ___ b\n\nprint(guna(6, 7))`,
    hints: ["Guna ka nishan * hai.", "return a * b — bas star lagana hai.", "Jawab mein sirf * lagana hai, baaki taiyaar hai."],
    solution: `def guna(a, b):\n    return a * b\n\nprint(guna(6, 7))`,
    check: { type: "stdout", expected: "42" }
  },
  quiz: [
    { q: "Machine (function) banane ke liye kaunsa shabd hai?", options: ["make", "def", "machine", "banao"], answer: 1, why: "def se function banta hai — def naam(): aise." },
    { q: "return kya karta hai?", options: ["Machine band karta hai", "Jawab wapas deta hai", "Print karta hai", "Galti batata hai"], answer: 1, why: "return machine ka jawab bahar deta hai, jise dabbe mein rakh sakte ho." }
  ]
},
{
  id: "class-naksha", num: 11, icon: "🏠", xp: 70,
  title: "Naksha — Class aur Object",
  sub: "Ek naksha, bahut saare ghar",
  analogy: "Class ek ghar ka naksha (blueprint) hai — kagaz pe bana design. Object us nakshay se bana asal ghar hai. Ek nakshay se 100 ghar ban sakte hain, har ghar ka rang alag. Jaise \"Kutta\" ek naksha hai — har kutte ka naam aur umar alag, lekin bhonkna sabko aata hai.",
  words: [["Class", "naksha / design"], ["Object", "nakshay se bani asal cheez"], ["__init__", "ghar bante hi pehle wala kaam — naam, umar set karna"], ["self", "yeh wala ghar khud — apni cheezein"]],
  steps: [
    "class Kutta: — naksha banana shuru.",
    "    def __init__(self, naam): — kutta bante hi naam set hoga.",
    "        self.naam = naam — is kutte ka naam dabbe mein.",
    "    def bhonko(self): print(f\"{self.naam}: Bhow bhow!\")",
    "moti = Kutta(\"Moti\") — nakshay se asal kutta bana. moti.bhonko() chalao."
  ],
  example: { code: `class Kutta:\n    def __init__(self, naam):\n        self.naam = naam\n\n    def bhonko(self):\n        print(f"{self.naam}: Bhow bhow!")\n\nmoti = Kutta("Moti")\nraja = Kutta("Raja")\nmoti.bhonko()\nraja.bhonko()`, note: "Ek naksha, do kutte. Dono ko bhonkna aata hai, naam apna-apna." },
  exercise: {
    task: "Billi class taiyaar hai. Ek billi banao jiska naam \"Munni\" ho, aur usse miyao karwao. Jawab: Munni: Miyao!",
    steps: ["munni = Billi(\"Munni\") likho.", "munni.miyao() likho."],
    starter: `class Billi:\n    def __init__(self, naam):\n        self.naam = naam\n\n    def miyao(self):\n        print(f"{self.naam}: Miyao!")\n\nmunni = Billi("___")\nmunni.___()`,
    hints: ["Pehle ___ mein Munni, dusre mein miyao.", "munni.miyao() — dot aur brackets dono chahiye.", "Jawab: munni = Billi(\"Munni\") phir munni.miyao()"],
    solution: `class Billi:\n    def __init__(self, naam):\n        self.naam = naam\n\n    def miyao(self):\n        print(f"{self.naam}: Miyao!")\n\nmunni = Billi("Munni")\nmunni.miyao()`,
    check: { type: "stdout", expected: "Munni: Miyao!" }
  },
  quiz: [
    { q: "Class kya hai?", options: ["Asal ghar", "Ghar ka naksha (design)", "Ghar ka rang", "Ghar ki chaabi"], answer: 1, why: "Class naksha hai, object usse bani asal cheez." },
    { q: "moti = Kutta(\"Moti\") mein moti kya hai?", options: ["Class", "Object", "Function", "Error"], answer: 1, why: "Nakshay (Kutta class) se bana asal kutta — yahi object hai." }
  ]
},
{
  id: "try-final-project", num: 12, icon: "🏆", xp: 100,
  title: "Galti Pakdo + Final Project",
  sub: "Number guess wala game — sab kuch ek saath",
  analogy: "try/except ek safety net hai — jaise circus mein neeche jaali. try mein khatarnak kaam karo, galti ho jaye toh except wala hissa sambhal lega, program girega nahi. Final project mein sab milega: dabba, input, if-else, loop, try — poora number guessing game!",
  words: [["try", "koshish karo — galti ho sakti hai wala kaam"], ["except", "galti ho gayi toh yeh karo, program roko mat"], ["import random", "computer se chhupa number chunwana"]],
  steps: [
    "try: ke andar woh kaam jisme galti ho sakti hai.",
    "except: ke andar galti pe kya kehna hai.",
    "Jaise number ki jagah word type kar diya — int() galti dega, except sambhal lega.",
    "Neeche poora guessing game hai — chalao aur khelo! Computer 1-10 mein number chhupayega."
  ],
  example: { code: `import random\n\nchhupa = random.randint(1, 10)\nprint("Maine 1 se 10 mein ek number chhupaya hai!")\n\nwhile True:\n    try:\n        guess = int(input("Guess karo: "))\n    except:\n        print("Number likho bhai, word nahi!")\n        continue\n    if guess == chhupa:\n        print("Sahi pakde! Jeet gaye!")\n        break\n    elif guess < chhupa:\n        print("Thoda bada number socho")\n    else:\n        print("Thoda chhota number socho")`, note: "Yeh asal game hai — chalao, number guess karo. Galti se word type karke dekho, except sambhal lega." },
  exercise: {
    task: "Safety net banao: try mein 10 / 0 karo (yeh galti deta hai!), except mein print karo \"Galti pakdi gayi!\". Program rukna nahi chahiye.",
    steps: ["try: likho, andar print(10 / 0)", "except: likho, andar print(\"Galti pakdi gayi!\")"],
    starter: `try:\n    print(10 / ___)\nexcept:\n    print("___")`,
    hints: ["0 se bhaag dena galti hai — pehle ___ mein 0.", "Dusre ___ mein: Galti pakdi gayi!", "Jawab: try mein 10 / 0, except mein print(\"Galti pakdi gayi!\")"],
    solution: `try:\n    print(10 / 0)\nexcept:\n    print("Galti pakdi gayi!")`,
    check: { type: "stdout", expected: "Galti pakdi gayi!" }
  },
  quiz: [
    { q: "try/except ka kaam kya hai?", options: ["Program tez karna", "Galti ho toh sambhalna, program girne na dena", "Galti chhupana", "Number banana"], answer: 1, why: "Safety net hai — galti pakdo, pyaar se batao, aage badho." },
    { q: "print(10 / 0) bina try ke chalaya toh?", options: ["0 aayega", "10 aayega", "Error aayega, program rukega", "Infinity print hoga"], answer: 2, why: "0 se bhaag impossible hai — ZeroDivisionError aata hai." }
  ]
}
];
