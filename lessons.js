/* PyForge curriculum — from absolute zero, in simple child-friendly English.
   Every lesson: analogy (a real-life example), tiny steps, example,
   exercise (starter + escalating hints + solution + auto-check), 2 quiz questions. */
window.PYFORGE_LESSONS = [
{
  id: "coding-kya-hai", num: 0, icon: "🌱", xp: 20,
  title: "What is Coding?",
  sub: "Start from zero — first day, first win",
  analogy: "A computer is a very fast but very simple helper. It does not think on its own — it does exactly what you tell it. Coding means giving the helper orders, step by step, just like a recipe for tea: first the water, then the tea leaves, then the milk.",
  words: [
    ["Code", "orders given to the computer, written down"],
    ["Program", "the full list of orders, all together"],
    ["Run", "to really follow the orders, like cooking the recipe and eating it"],
    ["Output", "the answer the computer shows on the screen"],
    ["Error", "the computer stops and tells you when it cannot follow an order — do not worry, it happens to everyone"],
    ["Python", "a simple language for writing orders — not the snake Python, the computer one!"]
  ],
  steps: [
    "Below there is a tiny piece of code. It has just one order.",
    "print means: show it on the screen. Like saying it out loud.",
    "Whatever is inside the quotes (\" \"), the computer shows exactly as it is.",
    "Press the ▶ Run button. Done — you just ran your first program!"
  ],
  example: { code: `print("Hello! I am learning Python")`, note: "print = show on the screen. Only the words inside the quotes will show." },
  exercise: {
    task: "Now it is your turn! Show your name on the screen.",
    steps: ["Remove the ___ in the code below.", "Write your name in its place, inside the quotes.", "Press ▶ Check."],
    starter: `print("My name is ___")`,
    hints: ["Only write your name in place of ___. Do not change anything else.", "Like this: print(\"My name is Ravi\") — the name goes inside the quotes.", "The full answer will look like: print(\"My name is YourName\")"],
    solution: `print("My name is Ravi")`,
    check: { type: "stdoutContains", values: ["My name is"], notContains: ["___"] }
  },
  quiz: [
    { q: "What does coding mean?", options: ["Giving the computer orders, step by step", "Breaking the computer", "Playing a game", "Taking a photo"], answer: 0, why: "Coding = giving the computer orders like a recipe. The computer does exactly what it is told." },
    { q: "What will happen when you run print(\"Hello\")?", options: ["Paper will come out of a printer", "Hello will show on the screen", "The computer will switch off", "Nothing will happen"], answer: 1, why: "print means show on the screen. There is no paper printer here!" }
  ]
},
{
  id: "hello-python", num: 1, icon: "👋", xp: 30,
  title: "Hello Python — print()",
  sub: "Learn to talk to the computer",
  analogy: "print() is the computer's mouth. Write what you want it to say inside the brackets ( ), and the computer will say it. Separate many things with a comma (,), like names in a list.",
  words: [["print()", "the order that shows things on the screen"], ["Quotes \" \"", "marks that hold words — without quotes, the computer gets confused"], ["Comma ,", "a mark that separates two things"]],
  steps: [
    "Always write words in quotes: print(\"Hello\")",
    "Numbers go without quotes: print(42) — this is a number, not a word.",
    "Use a comma for many things together: print(\"Score\", 100)",
    "Every print shows on a new line, like a new line in a notebook."
  ],
  example: { code: `print("Hello friend!")\nprint("My score is", 100)\nprint(5 + 3)`, note: "In the third line, the computer did the math and showed 8. There are no quotes, so it did the math." },
  exercise: {
    task: "Print three lines: your city in the first, the number 2026 in the second, and \"Python is fun\" in the third.",
    steps: ["First line: your city name in quotes inside print.", "Second line: print(2026) — a number with no quotes.", "Third line: print(\"Python is fun\")"],
    starter: `# Write your city name here\nprint("___")\nprint(___)\nprint("___")`,
    hints: ["Each line is a separate print. There should be 3 prints in total.", "Do not put quotes on the number 2026, or it will become a word.", "Answer: print(\"Panvel\"), then print(2026), then print(\"Python is fun\") — write your own city."],
    solution: `print("Panvel")\nprint(2026)\nprint("Python is fun")`,
    check: { type: "stdoutLines", minLines: 3, contains: ["2026", "Python is fun"], notContains: ["___"] }
  },
  quiz: [
    { q: "What will print(5 + 3) show?", options: ["5 + 3", "8", "53", "Error"], answer: 1, why: "There are no quotes, so the computer does the math and shows 8." },
    { q: "What will print(\"5 + 3\") show?", options: ["8", "5 + 3", "53", "Error"], answer: 1, why: "Inside quotes, everything becomes a word — the computer does no math, it shows it exactly as written." }
  ]
},
{
  id: "dabba-variables", num: 2, icon: "📦", xp: 40,
  title: "The Box — Variables",
  sub: "A box with a name — keep anything inside",
  analogy: "A variable is a box with a name on it. The name is written on the box (like \"age\"), and a thing is kept inside (like 21). When you say the box's name, you get the thing inside. You can change the thing in the box at any time.",
  words: [["Variable", "a box with a name, with a thing kept inside"], ["= (equals)", "putting a thing into the box — this is not the equals sign from math!"], ["Value", "the thing kept inside the box"]],
  steps: [
    "Making a box: name = \"Ravi\" — the box is called \"name\", and \"Ravi\" is inside.",
    "A number box: age = 21",
    "Showing a box: print(name) — no quotes! With quotes, the word \"name\" will show, not the thing inside.",
    "Changing the thing: age = 22 — the old thing is gone, the new thing is in."
  ],
  example: { code: `name = "Ravi"\nage = 21\nprint(name)\nprint("Age is", age)\nage = 22\nprint("Now the age is", age)`, note: "print(name) showed Ravi, the thing inside the box. When age changed, the new number showed." },
  exercise: {
    task: "Make two boxes: your city in city, and 410206 in pin. Then print both.",
    steps: ["First line: city = \"...\" with your city in quotes.", "Second line: pin = 410206 with no quotes.", "Then print(city) and print(pin)."],
    starter: `city = "___"\npin = ___\nprint(city)\nprint(pin)`,
    hints: ["A city is a word, so it needs quotes. A pin is a number, so no quotes.", "Write pin = 410206 like this.", "Answer: city = \"Panvel\", pin = 410206, then print both."],
    solution: `city = "Panvel"\npin = 410206\nprint(city)\nprint(pin)`,
    check: { type: "vars", test: "assert pin == 410206, 'the pin box must hold 410206'\nassert isinstance(city, str) and len(city) > 1 and '___' not in city, 'write your city name in the city box'", stdoutContains: ["410206"] }
  },
  quiz: [
    { q: "After x = 5, what will print(x) show?", options: ["x", "5", "\"x\"", "Error"], answer: 1, why: "Without quotes, x is the box's name, so the thing inside, 5, will show." },
    { q: "After age = 21, you do age = 22. What is print(age)?", options: ["21", "22", "43", "Error"], answer: 1, why: "When you put a new thing in the box, the old thing goes away. Now it is 22." }
  ]
},
{
  id: "numbers-hisaab", num: 3, icon: "🧮", xp: 40,
  title: "Numbers and Math",
  sub: "The computer is faster than a calculator",
  analogy: "Python is a super calculator. + is add, - is subtract, * is multiply (the star one), / is divide. Two special ones: // means whole division (no decimal part), % means the part left over (the remainder), and ** means power (5**2 = 25).",
  words: [["Operator", "a math sign, like + - * /"], ["//", "whole division — 7 // 2 = 3"], ["%", "the part left over — 7 % 2 = 1"], ["**", "power — 2 ** 3 = 8"]],
  steps: [
    "print(10 + 5) → 15, print(10 - 5) → 5",
    "For multiply, use a star *, not x: print(10 * 5) → 50",
    "Divide: print(10 / 4) → 2.5 (an answer with a decimal point)",
    "Whole division: print(10 // 4) → 2, left over: print(10 % 4) → 2"
  ],
  example: { code: `print(10 + 5)\nprint(10 * 5)\nprint(10 / 4)\nprint(10 // 4)\nprint(10 % 4)\nprint(2 ** 3)`, note: "Run them one by one and watch. The % left-over part will be very useful later." },
  exercise: {
    task: "Make a box price = 250 and another count = 4. Print the total money (price × count). The answer should be 1000.",
    steps: ["Write price = 250.", "Write count = 4.", "print(price * count) — a star for multiply."],
    starter: `price = ___\ncount = ___\nprint(price * count)`,
    hints: ["Write both numbers without quotes.", "The multiply sign is *, not x.", "Answer: price = 250, count = 4, print(price * count) → 1000"],
    solution: `price = 250\ncount = 4\nprint(price * count)`,
    check: { type: "stdout", expected: "1000" }
  },
  quiz: [
    { q: "What is the answer to 7 % 2?", options: ["3", "1", "3.5", "14"], answer: 1, why: "2 goes into 7 three times (that makes 6), and 1 is left over. % gives the part left over." },
    { q: "Which sign means multiply in Python?", options: ["x", "*", "×", "times"], answer: 1, why: "The star * is multiply. If you write x, the computer will think it is a box's name." }
  ]
},
{
  id: "input-poochho", num: 4, icon: "🙋", xp: 50,
  title: "Ask the User — input()",
  sub: "The computer asks, you answer",
  analogy: "input() means the computer raises its hand and asks: \"Tell me?\" Whatever you type goes into a box. One special thing: input always gives words (text) — if you need a number, you must turn it into a number with int(), like turning a number written on paper into a real number.",
  words: [["input()", "asking the user for an answer"], ["int()", "turning words into a whole number — int(\"21\") = 21"], ["f-string", "f\"...{box}...\" — putting the thing from a box inside a sentence"]],
  steps: [
    "name = input(\"Your name? \") — the computer will ask, and the answer goes into the box.",
    "print(f\"Hello {name}!\") — with an f-string, the name goes inside the sentence.",
    "age = int(input(\"Age? \")) — the answer is turned into a number.",
    "Now math can happen: print(age + 1)"
  ],
  example: { code: `name = input("What is your name? ")\nprint(f"Hello {name}! Welcome to Python")`, note: "Run it — a small box will open. Type your name and press OK. The computer is talking to you!" },
  exercise: {
    task: "Ask the user for their age, turn it into a number, and print how old they will be next year. For example, if the age given is 20: Next year you will be 21",
    steps: ["Write age = int(input(\"Your age? \")).", "Use an f-string in print: f\"Next year you will be {age + 1}\""],
    starter: `age = int(input("Your age? "))\nprint(f"Next year you will be {___}")`,
    hints: ["The box holds age. Next year means age + 1.", "Write age + 1 inside the curly brackets { }.", "Answer: print(f\"Next year you will be {age + 1}\")"],
    solution: `age = int(input("Your age? "))\nprint(f"Next year you will be {age + 1}")`,
    check: { type: "codeContains", values: ["input(", "int(", "age + 1"] }
  },
  quiz: [
    { q: "What does the answer from input() always come as?", options: ["A number", "Words (text)", "A photo", "A box"], answer: 1, why: "input always gives words. If you need a number, you must use int()." },
    { q: "What is the answer to int(\"21\") + 1?", options: ["211", "22", "Error", "\"21+1\""], answer: 1, why: "int turned \"21\" into the real number 21, then +1 = 22." }
  ]
},
{
  id: "strings-words", num: 5, icon: "🔤", xp: 40,
  title: "Words — Strings",
  sub: "Names, cities, songs — all made of letters",
  analogy: "A string is a necklace of letters — like a necklace of beads, where every bead is one letter. You can count the length of the necklace (len), make all the letters big (upper), make them small (lower), and cut off a piece of the necklace (slicing).",
  words: [["String", "a necklace of letters, words held in quotes"], ["len()", "counting the length — len(\"Ravi\") = 4"], [".upper()", "making all letters BIG"], [".lower()", "making all letters small"], ["Slicing [0:3]", "cutting a piece of the necklace — the first 3 letters"]],
  steps: [
    "name = \"Ravi\" — this is a string.",
    "print(len(name)) → 4 letters.",
    "print(name.upper()) → RAVI, print(name.lower()) → ravi",
    "print(name[0]) → R (the first letter — counting starts at 0!), print(name[0:2]) → Ra"
  ],
  example: { code: `name = "Ravi"\nprint(len(name))\nprint(name.upper())\nprint(name.lower())\nprint(name[0])\nprint(name[0:2])`, note: "Look carefully: the first letter is at number 0, not 1. The computer starts counting from 0." },
  exercise: {
    task: "word = \"python\" is given. Print it in big letters, and also print its length. Answer: PYTHON, then 6",
    steps: ["Write print(word.upper()).", "Write print(len(word))."],
    starter: `word = "python"\nprint(word.___())\nprint(___(word))`,
    hints: ["For big letters, use .upper().", "For length, use len().", "Answer: print(word.upper()) and print(len(word))"],
    solution: `word = "python"\nprint(word.upper())\nprint(len(word))`,
    check: { type: "stdout", expected: "PYTHON\n6" }
  },
  quiz: [
    { q: "What will len(\"Python\") give?", options: ["5", "6", "7", "Error"], answer: 1, why: "P-y-t-h-o-n = 6 letters." },
    { q: "What is \"Ravi\"[0]?", options: ["R", "a", "i", "Error"], answer: 0, why: "The computer counts from 0, so the first letter R is at number 0." }
  ]
},
{
  id: "lists-shopping", num: 6, icon: "🛒", xp: 50,
  title: "Shopping List — Lists",
  sub: "Many things in one box",
  analogy: "A list is like a shopping list — many things on one piece of paper, one after another. Every thing has a number (starting from 0). To add a new thing, use append (write it at the end of the list). To count, use len.",
  words: [["List [ ]", "a line of things, inside square brackets"], ["append()", "adding a new thing at the end of the list"], ["Index", "a thing's number — the first thing is at number 0"]],
  steps: [
    "items = [\"milk\", \"bread\", \"eggs\"] — a list of 3 things.",
    "print(items[0]) → milk (the first thing).",
    "items.append(\"tea\") — tea is now added to the list.",
    "print(len(items)) → 4, print(items) → the whole list."
  ],
  example: { code: `items = ["milk", "bread", "eggs"]\nprint(items[0])\nitems.append("tea")\nprint(items)\nprint(len(items))`, note: "After append, the list grew. len told us the new count: 4." },
  exercise: {
    task: "The friends list has \"Aman\" and \"Priya\". Add \"Rahul\" to it, then print the whole list and the total number of friends.",
    steps: ["Write friends.append(\"Rahul\").", "Write print(friends).", "Write print(len(friends)) — the answer should be 3."],
    starter: `friends = ["Aman", "Priya"]\nfriends.___("Rahul")\nprint(friends)\nprint(len(friends))`,
    hints: ["The word for adding to a list is append.", "friends.append(\"Rahul\") — do not forget the dot.", "The answer is just that: append, then print(friends), print(len(friends))"],
    solution: `friends = ["Aman", "Priya"]\nfriends.append("Rahul")\nprint(friends)\nprint(len(friends))`,
    check: { type: "vars", test: "assert friends == ['Aman', 'Priya', 'Rahul'], 'the friends list must have Aman, Priya and Rahul'", stdoutContains: ["Rahul", "3"] }
  },
  quiz: [
    { q: "In colors = [\"red\", \"green\", \"blue\"], what is colors[1]?", options: ["red", "green", "blue", "Error"], answer: 1, why: "Counting from 0: red=0, green=1, blue=2." },
    { q: "What is used to add a new thing to a list?", options: ["add()", "append()", "join()", "plus()"], answer: 1, why: "append() adds a new thing at the end of the list." }
  ]
}
,
{
  id: "dictionary-diary", num: 7, icon: "📒", xp: 50,
  title: "Name-and-Number Diary — Dictionary",
  sub: "Say the name, get the number",
  analogy: "A dictionary is like the contact diary in a phone — a number is written next to every name. The name is called the key, and the number is called the value. Turn the key, and you get the thing. In a list you searched by number; here you search by name.",
  words: [["Dictionary { }", "a diary of name-and-thing pairs"], ["Key", "the name that works like a key, like \"name\""], ["Value", "the thing you get with the key"]],
  steps: [
    "person = {\"name\": \"Ravi\", \"age\": 21} — the diary is ready.",
    "print(person[\"name\"]) → Ravi",
    "A new pair: person[\"city\"] = \"Panvel\"",
    "print(person) → the whole diary."
  ],
  example: { code: `person = {"name": "Ravi", "age": 21}\nprint(person["name"])\nperson["city"] = "Panvel"\nprint(person)`, note: "The key always goes in quotes. If you give person[\"age\"], you will get 21." },
  exercise: {
    task: "The phone diary has Mom's number. Add \"Dad\": 98765 to it, then print Dad's number.",
    steps: ["Write phone[\"Dad\"] = 98765.", "Write print(phone[\"Dad\"])."],
    starter: `phone = {"Mom": 12345}\nphone["___"] = ___\nprint(phone["Dad"])`,
    hints: ["Dad goes in the first ___, and 98765 in the second.", "The number does not need quotes.", "Answer: phone[\"Dad\"] = 98765, then print(phone[\"Dad\"])"],
    solution: `phone = {"Mom": 12345}\nphone["Dad"] = 98765\nprint(phone["Dad"])`,
    check: { type: "vars", test: "assert phone.get('Dad') == 98765, 'Dad number must be 98765'", stdoutContains: ["98765"] }
  },
  quiz: [
    { q: "In person = {\"age\": 21}, what will person[\"age\"] give?", options: ["\"age\"", "21", "Error", "person"], answer: 1, why: "You turned the \"age\" key, and got the thing inside: 21." },
    { q: "How do you write a pair in a dictionary?", options: ["name = Ravi", "\"name\": \"Ravi\"", "name -> Ravi", "[name, Ravi]"], answer: 1, why: "The key, then a colon (:), then the thing — \"name\": \"Ravi\"." }
  ]
},
{
  id: "if-else-agar", num: 8, icon: "🚦", xp: 60,
  title: "If This, Then That (if/else)",
  sub: "Teach the computer to choose",
  analogy: "if means IF. Like this: IF it is raining, THEN take an umbrella, ELSE enjoy the sunshine. The computer first checks the condition — if it is true, one path; if it is false, the other path. Look carefully: the line inside the condition is written a little further in (with spaces) — that is called indent, like leaving space at the start of a paragraph.",
  words: [["if", "IF — if the condition is true, do the work inside"], ["else", "ELSE — if the condition is false, do this work"], ["Indent", "writing a line a little further in (4 spaces) — it shows the line is inside the if"], ["== ", "is it equal? checking (one = put a thing in a box, two == check)"]],
  steps: [
    "age = 20",
    "if age >= 18: — IF the age is 18 or more (the colon : at the end is a must).",
    "    print(\"You can vote\") — 4 spaces in.",
    "Under else: comes the other answer, also 4 spaces in."
  ],
  example: { code: `age = 20\nif age >= 18:\n    print("You can vote")\nelse:\n    print("You are too young yet")`, note: "The age is 20, the condition is true, so the first print ran. Make the age 15 and run it — the second one will run." },
  exercise: {
    task: "number = 7 is given. If the number is bigger than 10, print \"Big number\", else print \"Small number\". (It is 7, so Small number should come.)",
    steps: ["Write if number > 10:", "Inside, with 4 spaces, print(\"Big number\")", "Inside else:, print(\"Small number\")"],
    starter: `number = 7\nif number ___ 10:\n    print("Big number")\nelse:\n    print("Small number")`,
    hints: ["The bigger-than sign is > (its mouth opens toward the bigger side).", "if number > 10: — do not forget the colon at the end.", "In the answer you only add >, the rest is ready."],
    solution: `number = 7\nif number > 10:\n    print("Big number")\nelse:\n    print("Small number")`,
    check: { type: "stdout", expected: "Small number" }
  },
  quiz: [
    { q: "What goes at the end of the line after if?", options: ["Semicolon ;", "Colon :", "Full stop .", "Nothing"], answer: 1, why: "if condition: — the colon shows that the work inside is about to start." },
    { q: "What is the difference between x == 5 and x = 5?", options: ["No difference", "== checks, = puts a thing in a box", "= checks, == puts a thing in a box", "Both are wrong"], answer: 1, why: "One = puts a thing in a box. Two == check: is it equal?" }
  ]
},
{
  id: "loops-gol-gol", num: 9, icon: "🔁", xp: 60,
  title: "Round and Round (Loops)",
  sub: "One job, again and again, without getting tired",
  analogy: "A loop means going round and round — doing the same job again and again, like 10 sit-ups. Use a for loop when you know how many rounds to go (range(5) means 0, 1, 2, 3, 4 — 5 rounds in total). Use a while loop to keep going while a condition is true, like eating while you are hungry.",
  words: [["for loop", "going round a counted number of times — do it this many times"], ["range(5)", "the numbers from 0 to 4, 5 in total"], ["while loop", "keep going while the condition is true"]],
  steps: [
    "for i in range(5): — 0, 1, 2, 3, 4 will come into the i box, one by one.",
    "    print(i) — in every round, i will print.",
    "You can also go round a list: for friend in friends:",
    "In a while loop, do not forget to change the condition, or it will go round and round forever!"
  ],
  example: { code: `for i in range(5):\n    print("Round", i)\n\nfriends = ["Aman", "Priya", "Rahul"]\nfor name in friends:\n    print("Hello", name)`, note: "The first loop goes 5 rounds. The second goes one round for every friend in the list." },
  exercise: {
    task: "Print the table of 5: 5, 10, 15, 20, 25 — every number on a new line. Use a loop!",
    steps: ["Write for i in range(1, 6): — i will go from 1 to 5.", "Inside, write print(5 * i)."],
    starter: `for i in range(1, ___):\n    print(5 * i)`,
    hints: ["range(1, 6) means 1, 2, 3, 4, 5 — the last number, 6, does not come.", "Write 6 in place of ___.", "Answer: for i in range(1, 6): and inside, print(5 * i)"],
    solution: `for i in range(1, 6):\n    print(5 * i)`,
    check: { type: "stdout", expected: "5\n10\n15\n20\n25" }
  },
  quiz: [
    { q: "Which numbers come in range(3)?", options: ["1, 2, 3", "0, 1, 2", "0, 1, 2, 3", "3, 3, 3"], answer: 1, why: "range starts from 0 and stops one before the last number." },
    { q: "When does a while loop stop?", options: ["After 10 rounds", "When the condition becomes false", "Never", "When the computer gets tired"], answer: 1, why: "Condition true = keep going, condition false = stop. That is why changing the condition is a must." }
  ]
},
{
  id: "functions-machine", num: 10, icon: "🏭", xp: 70,
  title: "Your Own Machine (Functions)",
  sub: "Make it once, run it again and again",
  analogy: "A function is a machine — like a juicer: put a mango in, and juice comes out. The machine is made once (with def), then you can run it as many times as you like. The thing you put in is called a parameter, and the thing that comes out is called the return. A tea maker does not write the recipe every time — the machine is ready, just press the button.",
  words: [["def", "start making the machine"], ["Parameter", "the thing put into the machine"], ["return", "the answer that comes out of the machine"], ["Call", "pressing the machine's button — putting () after its name"]],
  steps: [
    "def greet(name): — the machine is called greet, and a name will come in.",
    "    print(f\"Hello {name}!\") — the work inside the machine, 4 spaces in.",
    "greet(\"Ravi\") — the button is pressed, the machine runs.",
    "A machine with return gives the answer back: answer = add(3, 4)"
  ],
  example: { code: `def greet(name):\n    print(f"Hello {name}!")\n\ndef add(a, b):\n    return a + b\n\ngreet("Ravi")\ngreet("Priya")\nprint(add(3, 4))`, note: "The greet machine ran twice, with a different name each time. add returned an answer, and it printed." },
  exercise: {
    task: "Make a machine multiply(a, b) that returns a × b. Then print multiply(6, 7). The answer should be 42.",
    steps: ["Write def multiply(a, b):", "Inside, write return a * b.", "Write print(multiply(6, 7))."],
    starter: `def multiply(a, b):\n    return a ___ b\n\nprint(multiply(6, 7))`,
    hints: ["The multiply sign is *.", "return a * b — you only add the star.", "In the answer you only add *, the rest is ready."],
    solution: `def multiply(a, b):\n    return a * b\n\nprint(multiply(6, 7))`,
    check: { type: "stdout", expected: "42" }
  },
  quiz: [
    { q: "Which word is used to make a machine (function)?", options: ["make", "def", "machine", "build"], answer: 1, why: "A function is made with def — like this: def name():" },
    { q: "What does return do?", options: ["It switches the machine off", "It gives the answer back", "It prints", "It tells you about a mistake"], answer: 1, why: "return gives the machine's answer out, and you can keep it in a box." }
  ]
},
{
  id: "class-naksha", num: 11, icon: "🏠", xp: 70,
  title: "The Blueprint — Class and Object",
  sub: "One blueprint, many houses",
  analogy: "A class is the blueprint of a house — a design drawn on paper. An object is a real house made from that blueprint. One blueprint can make 100 houses, and every house can be a different color. Like this: \"Dog\" is a blueprint — every dog has a different name and age, but they all know how to bark.",
  words: [["Class", "the blueprint / design"], ["Object", "a real thing made from the blueprint"], ["__init__", "the first job when the house is made — setting the name and age"], ["self", "this very house itself — its own things"]],
  steps: [
    "class Dog: — start making the blueprint.",
    "    def __init__(self, name): — when a dog is made, its name will be set.",
    "        self.name = name — this dog's name goes into its box.",
    "    def bark(self): print(f\"{self.name}: Woof woof!\")",
    "moti = Dog(\"Moti\") — a real dog is made from the blueprint. Run moti.bark()."
  ],
  example: { code: `class Dog:\n    def __init__(self, name):\n        self.name = name\n\n    def bark(self):\n        print(f"{self.name}: Woof woof!")\n\nmoti = Dog("Moti")\nraja = Dog("Raja")\nmoti.bark()\nraja.bark()`, note: "One blueprint, two dogs. Both know how to bark, and each has its own name." },
  exercise: {
    task: "The Cat class is ready. Make a cat named \"Munni\", and make her meow. Answer: Munni: Meow!",
    steps: ["Write munni = Cat(\"Munni\").", "Write munni.meow()."],
    starter: `class Cat:\n    def __init__(self, name):\n        self.name = name\n\n    def meow(self):\n        print(f"{self.name}: Meow!")\n\nmunni = Cat("___")\nmunni.___()`,
    hints: ["Munni goes in the first ___, and meow in the second.", "munni.meow() — you need both the dot and the brackets.", "Answer: munni = Cat(\"Munni\"), then munni.meow()"],
    solution: `class Cat:\n    def __init__(self, name):\n        self.name = name\n\n    def meow(self):\n        print(f"{self.name}: Meow!")\n\nmunni = Cat("Munni")\nmunni.meow()`,
    check: { type: "stdout", expected: "Munni: Meow!" }
  },
  quiz: [
    { q: "What is a class?", options: ["A real house", "The blueprint (design) of a house", "The color of a house", "The key of a house"], answer: 1, why: "A class is the blueprint. An object is the real thing made from it." },
    { q: "In moti = Dog(\"Moti\"), what is moti?", options: ["A class", "An object", "A function", "An error"], answer: 1, why: "A real dog made from the blueprint (the Dog class) — that is an object." }
  ]
},
{
  id: "try-final-project", num: 12, icon: "🏆", xp: 100,
  title: "Catch the Mistake + Final Project",
  sub: "A number guessing game — everything together",
  analogy: "try/except is a safety net — like the net under a circus act. Do the risky work in try, and if a mistake happens, the except part will handle it, so the program will not fall. In the final project, everything comes together: a box, input, if-else, a loop, and try — a full number guessing game!",
  words: [["try", "try it — work where a mistake can happen"], ["except", "if a mistake happens, do this — do not stop the program"], ["import random", "letting the computer pick a hidden number"]],
  steps: [
    "Inside try: goes the work where a mistake can happen.",
    "Inside except: goes what to say when a mistake happens.",
    "Like typing a word in place of a number — int() will give an error, and except will handle it.",
    "Below is the full guessing game — run it and play! The computer will hide a number from 1 to 10."
  ],
  example: { code: `import random\n\nhidden = random.randint(1, 10)\nprint("I have hidden a number from 1 to 10!")\n\nwhile True:\n    try:\n        guess = int(input("Guess: "))\n    except:\n        print("Write a number, not a word!")\n        continue\n    if guess == hidden:\n        print("You got it! You win!")\n        break\n    elif guess < hidden:\n        print("Think of a bigger number")\n    else:\n        print("Think of a smaller number")`, note: "This is a real game — run it and guess the number. Type a word by mistake and watch: except will handle it." },
  exercise: {
    task: "Make a safety net: in try, do 10 / 0 (this gives an error!), and in except, print \"Mistake caught!\". The program must not stop.",
    steps: ["Write try:, and inside it print(10 / 0)", "Write except:, and inside it print(\"Mistake caught!\")"],
    starter: `try:\n    print(10 / ___)\nexcept:\n    print("___")`,
    hints: ["Dividing by 0 is a mistake — 0 goes in the first ___.", "In the second ___: Mistake caught!", "Answer: 10 / 0 in try, print(\"Mistake caught!\") in except"],
    solution: `try:\n    print(10 / 0)\nexcept:\n    print("Mistake caught!")`,
    check: { type: "stdout", expected: "Mistake caught!" }
  },
  quiz: [
    { q: "What is the job of try/except?", options: ["Making the program faster", "Handling a mistake so the program does not fall", "Hiding a mistake", "Making a number"], answer: 1, why: "It is a safety net — catch the mistake, say it kindly, and move ahead." },
    { q: "What if you run print(10 / 0) without try?", options: ["0 will come", "10 will come", "An error will come and the program will stop", "Infinity will print"], answer: 2, why: "Dividing by 0 is impossible — a ZeroDivisionError comes." }
  ]
}
];
