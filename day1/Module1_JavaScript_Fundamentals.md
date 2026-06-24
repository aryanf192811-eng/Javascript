# 🟡 Module 1: JavaScript Fundamentals
### *Your 7-Day JS Certification Bootcamp — Day 1*

---

> **Your Instructor's Promise:** No rushing, no truncating. Every concept will be explained clearly, with analogies from C/C++ where it helps. By the end of Day 7 you will write JS fluently.

---

## 📋 7-Day Roadmap (Big Picture)

| Day | Module | Topics |
|-----|--------|--------|
| **Day 1** | Module 1 | JS basics, variables, data types, operators |
| **Day 2** | Module 2 | Control flow, loops, functions |
| **Day 3** | Module 3 | Arrays, Objects, JSON |
| **Day 4** | Module 4 | DOM Manipulation, Events |
| **Day 5** | Module 5 | ES6+, Promises, async/await |
| **Day 6** | Module 6 | OOP in JS, Prototypes, Classes |
| **Day 7** | Module 7 | Node.js intro, NPM, intro to React/Next |

---

## 🔷 1.1 — What IS JavaScript?

Think of a webpage like a house:
- **HTML** = the walls, rooms, structure (skeleton)
- **CSS** = the paint, furniture, decoration (looks)
- **JavaScript** = the electricity, plumbing, smart systems (behavior)

**In C/C++ terms:** You wrote programs that ran in a terminal. JS is a program that runs *inside a browser* (or in Node.js). Instead of `printf()`, you use `console.log()`. Instead of the OS being your runtime, the **browser engine (V8 in Chrome)** is your runtime.

### Where does JS run?
```
Your .js file
      ↓
Browser (V8 Engine / SpiderMonkey)   ← like a compiler+runtime in one
      ↓
Executes line by line (interpreted, not compiled like C)
```

> **Key Difference from C/C++:** C is compiled to machine code before running. JS is *interpreted* at runtime — the browser reads and executes it line by line. (Modern JS engines do JIT compilation internally, but you don't need to worry about that now.)

---

## 🔷 1.2 — How to Include JS in HTML

There are **3 ways**:

### Way 1: Inline (avoid this — bad practice)
```html
<button onclick="alert('Hello!')">Click me</button>
```

### Way 2: Internal `<script>` tag
```html
<!DOCTYPE html>
<html>
<body>
    <h1>My Page</h1>
    
    <script>
        console.log("Hello from internal script!");
    </script>
</body>
</html>
```

### Way 3: External file ✅ (Best Practice — use this)
```html
<!-- In your HTML file -->
<script src="practice.js"></script>
```
```javascript
// In your practice.js file
console.log("Hello from external script!");
```

> **Why put `<script>` at the BOTTOM of `<body>`?**
> Because HTML is read top-to-bottom. If you put JS at the top, JS runs before your HTML elements exist — and you can't manipulate what doesn't exist yet. This is like in C where you can't use a variable before declaring it.

---

## 🔷 1.3 — Your First Output: `console.log()`

In C/C++, you used:
```c
printf("Hello, World!\n");
cout << "Hello" << endl;
```

In JavaScript:
```javascript
console.log("Hello, World!");          // Most common
console.log(42);                        // Numbers work too
console.log("Value:", 42);              // Multiple args, comma separated
console.warn("This is a warning!");    // Yellow warning in console
console.error("This is an error!");    // Red error in console
console.table([1, 2, 3]);              // Prints as table (useful later)
```

**How to see output:** Open browser → Press `F12` → Click **Console** tab.

---

## 🔷 1.4 — Variables: The Big Difference from C/C++

In C/C++, variables are **statically typed**:
```c
int age = 25;           // type must be declared
float price = 9.99;     // type locked at declaration
char name[] = "Aryan";  // type must match value
```

In JavaScript, variables are **dynamically typed**:
```javascript
let age = 25;           // No type declaration needed!
let price = 9.99;       // Same keyword for all types
let name = "Aryan";     // JS figures out the type for you
```

### The 3 Ways to Declare Variables

#### `var` — the OLD way (avoid it)
```javascript
var city = "Delhi";
// Problems: 
// 1. It's function-scoped, not block-scoped (confusing bugs)
// 2. Can be re-declared without error
// 3. Gets "hoisted" (moved to top invisibly — causes subtle bugs)
```

#### `let` — the MODERN way ✅
```javascript
let score = 0;          // Declare a variable that can change
score = 100;            // Reassign it — totally fine
score = "hundred";      // Even change its type! JS allows this
```
- **Block-scoped** (like C/C++ variables inside `{}` blocks)
- Cannot be re-declared in the same scope
- Use this for variables whose value WILL change

#### `const` — for constants ✅
```javascript
const PI = 3.14159;     // Like const in C++
const MAX_SCORE = 100;
// PI = 3;              // ❌ ERROR — cannot reassign a const
```
- **Block-scoped** like `let`
- Cannot be reassigned after declaration
- **Best practice:** Use `const` by default. Only switch to `let` when you know the value needs to change.

> **Analogy to C++:** `const` in JS ≈ `const` in C++. `let` in JS ≈ a normal variable in C++. `var` in JS ≈ a global variable (avoid!).

### 🧪 Practice This:
```javascript
// Open practice.js and type this:
const userName = "Aryan";
let level = 1;
let score = 0;

console.log(userName);  // Aryan
console.log(level);     // 1

level = 5;              // Reassigning let — OK
score = score + 50;     // OK

console.log(level);     // 5
console.log(score);     // 50

// userName = "Someone"; // Uncommenting this would throw an error
```

---

## 🔷 1.5 — Data Types in JavaScript

In C/C++, you have: `int`, `float`, `double`, `char`, `bool`, `void`

In JavaScript, there are **8 data types** grouped into 2 categories:

### Primitive Types (7 types)

| JS Type | Example | C/C++ Equivalent |
|---------|---------|-----------------|
| `Number` | `42`, `3.14`, `-7` | `int` + `float` + `double` combined |
| `String` | `"hello"`, `'world'` | `char[]` or `std::string` |
| `Boolean` | `true`, `false` | `bool` |
| `undefined` | `let x;` (no value given) | No direct equivalent |
| `null` | `let x = null;` | `nullptr` / `NULL` |
| `BigInt` | `9007199254740991n` | `long long` (but even bigger) |
| `Symbol` | `Symbol("id")` | No equivalent |

### Non-Primitive Type (1 type)
| JS Type | Example | C/C++ Equivalent |
|---------|---------|-----------------|
| `Object` | `{name: "Aryan"}`, `[1,2,3]` | `struct` / `class` / arrays |

> **Important:** In JS, `Number` handles BOTH integers and decimals. There is no separate `int` and `float`. Under the hood, all numbers are 64-bit floating point (like `double` in C++).

### Understanding `undefined` vs `null`

This confuses beginners — let's clear it up:

```javascript
let a;                  // 'a' exists but has NO value → undefined
let b = null;           // 'b' exists and is EXPLICITLY set to "nothing" → null

console.log(a);         // undefined
console.log(b);         // null
```

> **Analogy:** Think of a box.
> - `undefined` = the box exists but you never put anything in it
> - `null` = the box exists and you intentionally left it empty

---

## 🔷 1.6 — The `typeof` Operator

In C/C++, you always know the type at compile time. In JS, you can check at runtime:

```javascript
console.log(typeof 42);           // "number"
console.log(typeof "hello");       // "string"
console.log(typeof true);          // "boolean"
console.log(typeof undefined);     // "undefined"
console.log(typeof null);          // "object"  ← famous JS bug! null IS a bug
console.log(typeof {});            // "object"
console.log(typeof []);            // "object"  ← arrays are objects in JS
console.log(typeof function(){}); // "function"
```

> **Note:** `typeof null === "object"` is a **long-standing bug** in JavaScript from 1995. It was never fixed to avoid breaking existing code. Just know this quirk exists.

---

## 🔷 1.7 — Strings: Much More Powerful Than in C/C++

In C, strings were painful (`char[]`, null terminators, `strcpy`...). In JS, strings are first-class and extremely easy to work with.

### Creating Strings
```javascript
let s1 = "Double quotes work";
let s2 = 'Single quotes also work';
let s3 = `Backticks are TEMPLATE LITERALS`;  // ← most powerful
```

### String Concatenation (old way)
```javascript
let firstName = "Aryan";
let lastName = "Farman";
let fullName = firstName + " " + lastName;  // "Aryan Farman"
console.log(fullName);
```

### Template Literals (modern way ✅ — USE THIS)
```javascript
let firstName = "Aryan";
let level = 5;
let score = 1500;

// Old way (like C sprintf — messy):
let msg1 = "Player: " + firstName + ", Level: " + level + ", Score: " + score;

// New way — Template Literals with ${} expressions:
let msg2 = `Player: ${firstName}, Level: ${level}, Score: ${score}`;

// You can put ANY expression inside ${}
let msg3 = `${firstName} has ${score > 1000 ? "a high" : "a low"} score!`;
// Output: "Aryan has a high score!"

console.log(msg2);
console.log(msg3);
```

> **Analogy to C:** Template literals are like `printf` format strings but **much cleaner**. Instead of `printf("Value: %d", x)`, you write `` `Value: ${x}` ``.

### Essential String Methods
```javascript
let city = "new delhi";

// Length (like strlen in C)
console.log(city.length);              // 9

// Uppercase / Lowercase
console.log(city.toUpperCase());       // "NEW DELHI"
console.log(city.toLowerCase());       // "new delhi"

// Slice — extract part of string (like substring)
let lang = "JavaScript";
console.log(lang.slice(0, 4));         // "Java"   (start, end — end not included)
console.log(lang.slice(4));            // "Script"  (from index 4 to end)
console.log(lang.slice(-6));           // "Script"  (last 6 characters)

// Replace
let greeting = "Hello World";
console.log(greeting.replace("World", "Aryan"));  // "Hello Aryan"

// Check if string includes something
console.log(greeting.includes("World"));           // true
console.log(greeting.includes("xyz"));             // false

// Split into array (like strtok in C but easier)
let csv = "apple,banana,cherry";
let fruits = csv.split(",");
console.log(fruits);  // ["apple", "banana", "cherry"]

// Trim whitespace
let messy = "   hello   ";
console.log(messy.trim());   // "hello"

// indexOf
console.log("JavaScript".indexOf("Script"));   // 4
console.log("JavaScript".indexOf("Python"));   // -1 (not found)
```

---

## 🔷 1.8 — Numbers and Math

```javascript
// Basic number operations (same as C/C++)
let a = 10;
let b = 3;

console.log(a + b);    // 13
console.log(a - b);    // 7
console.log(a * b);    // 30
console.log(a / b);    // 3.3333... (NOT integer division like C!)
console.log(a % b);    // 1 (modulo)
console.log(a ** b);   // 1000 (exponentiation — 10³)  ← no need for pow()

// IMPORTANT: JS division is always float division
console.log(10 / 3);   // 3.3333... (in C: 3)
console.log(10 / 3 | 0); // 3 (trick to get integer division — don't worry about this now)

// Math object (like <math.h> in C)
console.log(Math.round(3.7));     // 4
console.log(Math.floor(3.9));     // 3  (round DOWN)
console.log(Math.ceil(3.1));      // 4  (round UP)
console.log(Math.abs(-5));        // 5
console.log(Math.sqrt(16));       // 4
console.log(Math.pow(2, 10));     // 1024
console.log(Math.max(1, 5, 3));   // 5
console.log(Math.min(1, 5, 3));   // 1
console.log(Math.random());       // Random decimal 0 to 1

// Get random integer between 1 and 10:
let rand = Math.floor(Math.random() * 10) + 1;
console.log(rand);  // Something between 1 and 10

// Special number values
console.log(Infinity);    // ∞
console.log(-Infinity);   // -∞
console.log(NaN);         // Not a Number (result of bad math like "abc" * 5)
console.log(isNaN("abc" * 5));  // true
```

---

## 🔷 1.9 — Type Coercion: JS's Superpower (and Foot-Gun)

This is something C/C++ doesn't have. JS tries to be **helpful** by automatically converting types. This can help or cause bugs.

```javascript
// Implicit Coercion (automatic)
console.log("5" + 3);    // "53"  ← String! JS converts 3 to string for +
console.log("5" - 3);    // 2    ← Number! - only works with numbers
console.log("5" * 3);    // 15   ← Number!
console.log("5" == 5);   // true ← == does type coercion (DANGER!)

// Explicit Coercion (you control it — PREFERRED)
let numStr = "42";
let num = Number(numStr);       // String → Number
console.log(num + 8);           // 50 (real addition now)

let boolToNum = Number(true);   // 1
let falseNum = Number(false);   // 0
let nullNum = Number(null);     // 0

let numToStr = String(42);      // Number → String: "42"
let boolToStr = String(true);   // "true"

let strToBool = Boolean("hello");  // true (non-empty string)
let emptyBool = Boolean("");       // false (empty string)
let zeroBool = Boolean(0);         // false
```

### The `==` vs `===` Gotcha (VERY IMPORTANT)

In C/C++, `==` compares values of the same type. In JS:

```javascript
// == (loose equality) — converts types before comparing (AVOID)
console.log(5 == "5");    // true  ← dangerous! different types but equal
console.log(0 == false);  // true  ← 0 and false are "loosely" equal
console.log(null == undefined); // true

// === (strict equality) — NO type conversion (USE THIS ALWAYS ✅)
console.log(5 === "5");   // false ← different types → not equal
console.log(0 === false); // false ← different types → not equal
console.log(5 === 5);     // true
console.log("hi" === "hi"); // true
```

> **Rule:** Always use `===` (triple equals) for comparisons in JS. Pretend `==` doesn't exist.

---

## 🔷 1.10 — Operators Summary

Most operators work just like C/C++:

```javascript
// Assignment operators
let x = 10;
x += 5;   // x = x + 5  → 15
x -= 3;   // x = x - 3  → 12
x *= 2;   // x = x * 2  → 24
x /= 4;   // x = x / 4  → 6
x **= 2;  // x = x ** 2 → 36
x %= 10;  // x = x % 10 → 6

// Comparison operators
// ==   loose equality (avoid)
// ===  strict equality ✅
// !=   loose inequality (avoid)
// !==  strict inequality ✅
// >    greater than
// <    less than
// >=   greater than or equal
// <=   less than or equal

// Logical operators (same as C/C++)
let a = true, b = false;
console.log(a && b);   // false  (AND)
console.log(a || b);   // true   (OR)
console.log(!a);       // false  (NOT)

// Increment / Decrement (same as C/C++)
let count = 0;
count++;    // post-increment
++count;    // pre-increment
count--;    // post-decrement
--count;    // pre-decrement
```

### New Operators in JS (not in C/C++)

```javascript
// Nullish Coalescing (??) — returns right side if left is null or undefined
let username = null;
let displayName = username ?? "Guest";
console.log(displayName);   // "Guest"

let user2 = "Aryan";
let display2 = user2 ?? "Guest";
console.log(display2);      // "Aryan"

// Optional Chaining (?.) — safely access nested properties
let user = { address: { city: "Delhi" } };
let noUser = null;

console.log(user?.address?.city);    // "Delhi"
console.log(noUser?.address?.city);  // undefined (no crash!)
// Without ?. : noUser.address.city would throw: TypeError: Cannot read properties of null
```

---

## 🔷 1.11 — Comments (Same as C/C++)

```javascript
// This is a single-line comment (same as C++)

/* This is a
   multi-line comment
   (same as C/C++) */

/**
 * This is a JSDoc comment — used for documentation
 * @param {string} name - The user's name
 * @returns {string} - A greeting message
 */
function greet(name) {
    return `Hello, ${name}!`;
}
```

---

## 📝 Module 1 — Full Practice File

Create a file called `practice.js` in `c:\Users\aryan\Desktop\javascript\module1\` and type all of this yourself (don't just copy-paste — typing builds muscle memory):

```javascript
// =============================================
// MODULE 1 PRACTICE — JavaScript Fundamentals
// =============================================

// 1. Variables
const MY_NAME = "Aryan";      // Won't change
let currentLevel = 1;          // Will change
let score = 0;

console.log("--- Variables ---");
console.log(MY_NAME, currentLevel, score);

// 2. Data Types
console.log("\n--- Data Types ---");
console.log(typeof 42);           // number
console.log(typeof "hello");       // string
console.log(typeof true);          // boolean
console.log(typeof undefined);     // undefined
console.log(typeof null);          // object (remember: this is the JS bug)
console.log(typeof {});            // object
console.log(typeof []);            // object

// 3. Strings and Template Literals
console.log("\n--- Strings ---");
let city = "New Delhi";
console.log(city.length);
console.log(city.toUpperCase());
console.log(city.includes("Delhi"));
console.log(city.replace("Delhi", "Mumbai"));

let msg = `${MY_NAME} lives in ${city} and is at level ${currentLevel}`;
console.log(msg);

// 4. Numbers and Math
console.log("\n--- Numbers ---");
console.log(10 / 3);             // 3.333...
console.log(Math.floor(10 / 3)); // 3
console.log(Math.random());       // random 0-1
console.log(Math.floor(Math.random() * 6) + 1);  // Dice roll: 1-6

// 5. Type Coercion
console.log("\n--- Type Coercion ---");
console.log("10" + 5);           // "105" (string concat)
console.log("10" - 5);           // 5 (number subtraction)
console.log(Number("42") + 8);   // 50

// 6. Strict Equality
console.log("\n--- Equality ---");
console.log(5 === 5);    // true
console.log(5 === "5");  // false (different types)
console.log(5 == "5");   // true  (avoid this!)

// 7. Nullish Coalescing
console.log("\n--- Nullish Coalescing ---");
let playerName = null;
console.log(playerName ?? "Anonymous");  // "Anonymous"
playerName = "Aryan";
console.log(playerName ?? "Anonymous");  // "Aryan"
```

---

## 🎯 Module 1 — Quiz (Answer in your head or test in console)

1. What is the output of: `console.log(typeof null)`?
2. What is the difference between `let` and `const`?
3. What does `"5" + 3` evaluate to? Why?
4. What does `"5" - 3` evaluate to? Why?
5. Why should you always use `===` instead of `==`?
6. What is the output of: `console.log(undefined ?? "default")`?
7. What will `Math.floor(Math.random() * 10) + 1` produce?
8. What is the difference between `undefined` and `null`?

---

## ✅ Quiz Answers

1. `"object"` — famous JS bug, null's typeof is "object"
2. `let` can be reassigned, `const` cannot. Both are block-scoped.
3. `"53"` — because `+` with a string means string concatenation
4. `2` — because `-` forces numeric conversion
5. `==` does type coercion which causes unexpected results; `===` compares value AND type
6. `"default"` — `??` checks for `null` or `undefined`
7. A random integer between 1 and 10 (inclusive)
8. `undefined` = variable declared but never assigned; `null` = intentionally set to "nothing"

---

## 🚀 What's Coming in Module 2

- `if/else`, `switch` statements (similar to C/C++ but with JS quirks)
- `for`, `while`, `do...while` loops
- `for...of` and `for...in` loops (new — no C++ equivalent)
- **Functions** — regular functions, arrow functions, and how they differ
- Scope: global, local, block scope
- Hoisting (the weird JS thing that causes bugs)

---

> 💡 **Instructor's Note:** Before moving to Module 2, make sure you can look at the practice exercises and understand every single line **without** referring to notes. Type the code yourself, experiment with it, and break it intentionally to see what errors look like. That's how real developers learn. Ready? Let's go to Module 2 when you are!
