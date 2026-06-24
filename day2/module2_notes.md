# 📗 Module 2 — Control Flow, Loops & Functions
**Day 2 of 7 · JavaScript Bootcamp**

---

## What You'll Learn Today

- `if / else if / else` — with JS-specific truthy/falsy quirks
- Ternary operator `? :`
- `switch` statement
- `for`, `while`, `do...while` loops (same as C — almost)
- `for...of` and `for...in` — new loops with no C++ equivalent
- `break` and `continue`
- Functions — declaration, expression, arrow functions
- Default parameters & rest parameters
- Scope: global, local, block
- Hoisting — JS's hidden behavior
- Closures — first look

---

## 2.1 — `if / else` Statements

### Basic syntax — identical to C/C++

```javascript
let score = 75;

if (score >= 90) {
    console.log("Grade: A");
} else if (score >= 75) {
    console.log("Grade: B");   // ← this runs
} else if (score >= 60) {
    console.log("Grade: C");
} else {
    console.log("Grade: F");
}
```

### The JS Difference — Truthy & Falsy

In C/C++, `if` checks for non-zero numbers. In JS, it checks for **truthy** values.

```javascript
// These all behave as FALSE in an if condition (FALSY values):
if (false)     { }   // false
if (0)         { }   // zero
if ("")        { }   // empty string
if (null)      { }   // null
if (undefined) { }   // undefined
if (NaN)       { }   // NaN

// These all behave as TRUE (TRUTHY — everything else):
if (true)      { }   // true
if (1)         { }   // any non-zero number
if (-1)        { }   // even negative numbers!
if ("hello")   { }   // any non-empty string
if ("0")       { }   // "0" as STRING is truthy! (unlike C where 0 is false)
if ([])        { }   // empty array is truthy!
if ({})        { }   // empty object is truthy!
```

> [!WARNING]
> **The `"0"` trap:** In C, `0` is false. In JS, `"0"` (the *string*) is **truthy** because it's a non-empty string. Only the *number* `0` is falsy. This surprises C/C++ developers constantly.

### Practical truthy/falsy usage

```javascript
let username = "";       // empty string — falsy

if (username) {
    console.log(`Welcome, ${username}!`);
} else {
    console.log("Please enter a username.");  // ← this runs
}

// Same pattern — checking if a value exists:
let user = null;
if (user) {
    console.log(user.name);  // safe
} else {
    console.log("No user found.");  // ← runs, no crash
}
```

---

## 2.2 — Ternary Operator

Same as C/C++ — `condition ? valueIfTrue : valueIfFalse`

```javascript
// In C/C++:
// int max = (a > b) ? a : b;

// In JavaScript — identical syntax:
let age = 20;
let status = age >= 18 ? "adult" : "minor";
console.log(status);   // "adult"

// Nested ternary (use sparingly — hard to read):
let score = 85;
let grade = score >= 90 ? "A"
          : score >= 75 ? "B"
          : score >= 60 ? "C"
          : "F";
console.log(grade);   // "B"

// Common use — inside template literals:
let items = 3;
console.log(`You have ${items} item${items !== 1 ? "s" : ""} in cart.`);
// → "You have 3 items in cart."
```

> [!TIP]
> Use ternary for **simple, single-value choices**. For complex logic with multiple statements, use `if/else`. Nested ternaries beyond 2 levels become unreadable.

---

## 2.3 — `switch` Statement

Same concept as C/C++ — but with an important difference: **JS uses strict equality `===` internally**.

```javascript
let day = "Monday";

switch (day) {
    case "Monday":
    case "Tuesday":
    case "Wednesday":
    case "Thursday":
    case "Friday":
        console.log("Weekday");
        break;
    case "Saturday":
    case "Sunday":
        console.log("Weekend");
        break;
    default:
        console.log("Invalid day");
}
```

> [!IMPORTANT]
> **Don't forget `break`!** Just like C/C++, if you omit `break`, execution **falls through** to the next case. This is usually a bug, not intentional.

```javascript
// switch vs if/else — when to use which:
// Use switch when comparing ONE variable against MANY fixed values
// Use if/else when conditions involve ranges or complex expressions

let httpCode = 404;

switch (httpCode) {
    case 200: console.log("OK"); break;
    case 404: console.log("Not Found"); break;   // ← this runs
    case 500: console.log("Server Error"); break;
    default:  console.log("Unknown code");
}
```

---

## 2.4 — `for` Loop

Identical to C/C++ syntax:

```javascript
// C/C++:  for (int i = 0; i < 5; i++) { printf("%d\n", i); }
// JS:
for (let i = 0; i < 5; i++) {
    console.log(i);   // 0, 1, 2, 3, 4
}

// Count down (same as C):
for (let i = 10; i >= 1; i--) {
    console.log(i);   // 10, 9, 8, ... 1
}

// Step by 2:
for (let i = 0; i <= 20; i += 2) {
    console.log(i);   // 0, 2, 4, 6, ... 20
}

// Loop over an array (old way):
let fruits = ["apple", "banana", "cherry"];
for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}
```

> [!NOTE]
> Use `let` in the for loop initializer, never `var`. Using `var` creates function-scoped loop variables which cause bugs — especially in async code you'll see in Module 5.

---

## 2.5 — `while` Loop

```javascript
// C/C++:  int i = 0; while (i < 5) { printf("%d\n", i); i++; }
// JS — identical:
let i = 0;
while (i < 5) {
    console.log(i);
    i++;
}

// Practical use — wait for condition:
let password = "";
let attempts = 0;

while (password !== "secret123" && attempts < 3) {
    password = "wrong";   // simulate input
    attempts++;
    console.log(`Attempt ${attempts}: wrong password`);
}
```

---

## 2.6 — `do...while` Loop

Runs **at least once** before checking the condition — same as C/C++:

```javascript
// C/C++:  do { ... } while (condition);
// JS — identical syntax:
let num = 10;

do {
    console.log(num);   // runs at least once even if condition is false
    num--;
} while (num > 0);

// Classic use case — menu that shows at least once:
let choice;
do {
    choice = "q";   // simulate user input
    console.log(`Menu shown. Choice: ${choice}`);
} while (choice !== "q");
// Output: "Menu shown. Choice: q"  (ran once, then exited)
```

---

## 2.7 — `for...of` Loop ⭐ NEW in JS

`for...of` iterates over the **values** of any iterable (arrays, strings, etc.). There is no equivalent in C/C++, but it's like Java's enhanced for loop.

```javascript
// Iterating array VALUES (most common use):
let fruits = ["apple", "banana", "cherry"];

for (let fruit of fruits) {
    console.log(fruit);
    // apple
    // banana
    // cherry
}

// vs the old way (index-based):
for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);   // same result but more verbose
}

// Works on strings too — iterates characters:
for (let char of "Hello") {
    console.log(char);   // H, e, l, l, o
}
```

> [!TIP]
> **Rule:** Use `for...of` when you only need the **values** of an array. Use the classic `for` loop when you need the **index**. `for...of` is cleaner and less error-prone.

---

## 2.8 — `for...in` Loop ⭐ NEW in JS

`for...in` iterates over the **keys** (property names) of an object.

```javascript
let person = {
    name: "Aryan",
    age: 22,
    city: "Delhi"
};

for (let key in person) {
    console.log(key);           // "name", "age", "city"
    console.log(person[key]);   // "Aryan", 22, "Delhi"
    console.log(`${key}: ${person[key]}`);
    // name: Aryan
    // age: 22
    // city: Delhi
}
```

> [!WARNING]
> **Don't use `for...in` on arrays.** It iterates over keys, which for arrays are the index numbers as strings — and can include inherited properties. Use `for...of` or classic `for` for arrays.

### `for...of` vs `for...in` — Summary

| Loop | Iterates Over | Use With | What you get |
|------|--------------|----------|--------------|
| `for...of` | Values | Arrays, Strings, Sets, Maps | `"apple"`, `"banana"` |
| `for...in` | Keys/Properties | Objects | `"name"`, `"age"` |
| Classic `for` | Index counter | Arrays (when index needed) | `0`, `1`, `2` |

---

## 2.9 — `break` and `continue`

Same as C/C++:

```javascript
// break — exit the loop entirely
for (let i = 0; i < 10; i++) {
    if (i === 5) break;
    console.log(i);   // 0, 1, 2, 3, 4
}

// continue — skip current iteration, go to next
for (let i = 0; i < 10; i++) {
    if (i % 2 === 0) continue;   // skip even numbers
    console.log(i);              // 1, 3, 5, 7, 9
}

// Practical: find first matching item
let users = ["Alice", "Bob", "Aryan", "Charlie"];
let target = "Aryan";

for (let user of users) {
    if (user === target) {
        console.log(`Found: ${user}`);
        break;   // stop searching once found
    }
}
```

---

## 2.10 — Functions

This is where JS **diverges significantly** from C/C++. There are multiple ways to create functions.

### Way 1: Function Declaration (classic, same feel as C)

```javascript
// C/C++:  int add(int a, int b) { return a + b; }
// JS — no type declarations:

function add(a, b) {
    return a + b;
}

console.log(add(3, 5));    // 8
console.log(add(10, 20));  // 30
```

### Way 2: Function Expression (assign function to variable)

```javascript
// Function stored in a variable — like a function pointer in C
const multiply = function(a, b) {
    return a * b;
};

console.log(multiply(4, 5));   // 20
// multiply is just a variable — you can pass it around like data
```

### Way 3: Arrow Function ⭐ (modern, concise — use this most)

```javascript
// Full arrow function:
const divide = (a, b) => {
    return a / b;
};

// Shorthand — single expression, no return keyword needed:
const divide2 = (a, b) => a / b;

// Single parameter — no parentheses needed:
const double = x => x * 2;

// No parameters — empty parentheses required:
const greet = () => "Hello!";

console.log(divide(10, 2));   // 5
console.log(double(7));       // 14
console.log(greet());         // "Hello!"
```

````carousel
**Function Declaration**
```javascript
function greet(name) {
    return `Hello, ${name}!`;
}
// ✅ Hoisted — can call BEFORE the declaration in code
// ✅ Good for main, reusable functions
greet("Aryan");  // works even if written before function above
```
<!-- slide -->
**Function Expression**
```javascript
const greet = function(name) {
    return `Hello, ${name}!`;
};
// ❌ NOT hoisted — must declare before calling
// ✅ Useful when assigning functions conditionally
greet("Aryan");
```
<!-- slide -->
**Arrow Function (Preferred ✅)**
```javascript
const greet = (name) => `Hello, ${name}!`;

// Or with a body if multiple statements needed:
const greet2 = (name) => {
    const msg = `Hello, ${name}!`;
    return msg;
};
// ❌ NOT hoisted
// ✅ Concise, modern, use for callbacks and short functions
greet("Aryan");
```
````

---

## 2.11 — Default Parameters

In C/C++, default parameters exist (C++11+). Same concept in JS:

```javascript
// C++:  void greet(string name = "Guest") { ... }
// JS:
function greet(name = "Guest") {
    console.log(`Hello, ${name}!`);
}

greet("Aryan");    // "Hello, Aryan!"
greet();           // "Hello, Guest!"   ← default kicks in
greet(undefined);  // "Hello, Guest!"   ← undefined also triggers default

// Multiple defaults:
function createUser(name = "Anonymous", role = "viewer", active = true) {
    return { name, role, active };
}

console.log(createUser("Aryan", "admin"));
// { name: "Aryan", role: "admin", active: true }
```

---

## 2.12 — Rest Parameters `...`

Collect unlimited arguments into an array. Like C's `va_args` but much cleaner.

```javascript
// C/C++: use va_list, va_arg — complex and verbose
// JS:
function sum(...numbers) {
    let total = 0;
    for (let num of numbers) {
        total += num;
    }
    return total;
}

console.log(sum(1, 2, 3));           // 6
console.log(sum(1, 2, 3, 4, 5));     // 15
console.log(sum(10, 20));            // 30

// Mix rest with normal parameters:
function logOrder(first, second, ...rest) {
    console.log(`1st: ${first}`);
    console.log(`2nd: ${second}`);
    console.log(`Others: ${rest}`);
}

logOrder("gold", "silver", "bronze", "wood", "stone");
// 1st: gold
// 2nd: silver
// Others: bronze,wood,stone
```

> [!IMPORTANT]
> The rest parameter `...name` must always be the **last** parameter. You can only have one rest parameter per function.

---

## 2.13 — Scope

Scope defines where a variable is accessible. JS has 3 scopes:

### Global Scope

```javascript
let globalVar = "I am global";

function showGlobal() {
    console.log(globalVar);   // ✅ accessible inside function
}

showGlobal();               // "I am global"
console.log(globalVar);    // "I am global"
```

### Function (Local) Scope

```javascript
function myFunction() {
    let localVar = "I am local";
    console.log(localVar);    // ✅ accessible here
}

myFunction();
// console.log(localVar);   // ❌ ReferenceError — not accessible outside
```

### Block Scope (`let` and `const` only)

```javascript
{
    let blockVar = "I am block scoped";
    const blockConst = "me too";
    var notBlock = "I leak out!";  // ← var ignores block scope!
}

// console.log(blockVar);    // ❌ ReferenceError
// console.log(blockConst);  // ❌ ReferenceError
console.log(notBlock);       // ✅ "I leak out!" ← WHY var IS DANGEROUS

// Practical block scope — if/for bodies:
for (let i = 0; i < 3; i++) {
    let msg = `Step ${i}`;    // msg only exists inside this loop iteration
}
// console.log(msg);   // ❌ ReferenceError — msg gone after loop
// console.log(i);     // ❌ ReferenceError — i gone after loop
```

> [!IMPORTANT]
> **This is the #1 reason to use `let` and `const` instead of `var`.** `var` ignores block scope — it leaks out of `if` blocks and `for` loops into the parent function scope, causing hard-to-find bugs. `let` and `const` respect block boundaries just like C/C++ variables.

---

## 2.14 — Hoisting

Hoisting is JS's behavior of **moving declarations to the top** of their scope before code runs. This happens invisibly.

```javascript
// Function declarations are fully hoisted — you can call them BEFORE definition:
sayHello();   // ✅ Works! Output: "Hello!"

function sayHello() {
    console.log("Hello!");
}

// ─────────────────────────────
// var declarations are hoisted but NOT initialized:
console.log(x);   // undefined  ← no error, but also not the value
var x = 5;
console.log(x);   // 5

// What JS actually does internally:
// var x;           ← hoisted to top (declaration only)
// console.log(x);  → undefined
// x = 5;           ← assignment stays in place
// console.log(x);  → 5

// ─────────────────────────────
// let and const are NOT hoisted (effectively):
// console.log(y);  // ❌ ReferenceError: Cannot access 'y' before initialization
let y = 10;
```

> [!WARNING]
> **Hoisting is a source of bugs.** To avoid hoisting surprises entirely: always use `const`/`let` (never `var`), and always declare functions before calling them (or use arrow functions stored in `const`). Then hoisting becomes irrelevant.

---

## 2.15 — Closures (First Look)

A closure is a function that **remembers the variables from its outer scope** even after the outer function has finished executing. This has no direct C/C++ equivalent.

```javascript
function makeCounter() {
    let count = 0;   // ← this variable is "closed over"

    return function() {   // ← inner function
        count++;
        console.log(count);
    };
}

const counter = makeCounter();  // outer function runs, returns inner function
counter();   // 1
counter();   // 2
counter();   // 3  ← count is preserved between calls!

// makeCounter() is done, but count still lives on inside counter

// Each call to makeCounter creates a NEW independent count:
const counter2 = makeCounter();
counter2();  // 1  ← fresh count, independent of counter
```

> [!NOTE]
> Closures are used constantly in JS for:
> - Creating **private variables** (like private members in C++ classes)
> - **Factory functions** (functions that create other functions)
> - **Callbacks** and **event handlers** (you'll see this in Module 4)
>
> You don't need to master closures today — just understand the concept. They'll appear naturally in later modules.

---

## 🎯 Module 2 Quiz

**Q1.** What are the 6 falsy values in JavaScript?

> **A:** `false`, `0`, `""`, `null`, `undefined`, `NaN`

---

**Q2.** What is the output of this code?
```javascript
console.log("0" ? "truthy" : "falsy");
```

> **A:** `"truthy"` — `"0"` is a non-empty string, so it is truthy. Only the number `0` is falsy.

---

**Q3.** What is the difference between `for...of` and `for...in`?

> **A:** `for...of` iterates over **values** (use with arrays, strings). `for...in` iterates over **keys/property names** (use with objects).

---

**Q4.** What is the output?
```javascript
sayHi();
function sayHi() { console.log("Hi!"); }
```

> **A:** `"Hi!"` — function declarations are **hoisted**, so they can be called before they appear in code.

---

**Q5.** What is the output?
```javascript
let result = sayHi();
const sayHi = () => "Hi!";
```

> **A:** `ReferenceError` — arrow functions stored in `const` are **not hoisted**. You cannot call them before their declaration.

---

**Q6.** Convert this to an arrow function:
```javascript
function square(n) { return n * n; }
```

> **A:** `const square = n => n * n;`

---

**Q7.** What will `var` do inside a `for` loop that `let` won't?

> **A:** `var` **leaks out** of the loop block into the enclosing function scope (or global scope). `let` is block-scoped and stays inside the loop.

---

**Q8.** What does this function return when called as `sum(1, 2, 3, 4, 5)`?
```javascript
function sum(...nums) {
    return nums.reduce((acc, n) => acc + n, 0);
}
```

> **A:** `15` — all arguments are collected into the `nums` array, then `.reduce()` sums them (you'll learn `reduce` in Module 3).

---

**Q9.** What is a closure in simple terms?

> **A:** A function that remembers and can access variables from its outer scope even after the outer function has finished running.

---

**Q10.** What is the output?
```javascript
function greet(name = "World") {
    return `Hello, ${name}!`;
}
console.log(greet());
console.log(greet("Aryan"));
```

> **A:**
> `"Hello, World!"` — default parameter used
> `"Hello, Aryan!"` — provided argument overrides default

---

## ✅ Homework Before Module 3

Open `day2/module2_practice.js` and complete these exercises:

1. Write a function `getGrade(score)` that returns `"A"`, `"B"`, `"C"`, `"D"`, or `"F"` using `if/else if`
2. Write an arrow function `isEven(n)` that returns `true` or `false`
3. Write a loop that prints only odd numbers from 1 to 20 (use `continue`)
4. Use `for...of` to loop over `["JS", "React", "Node"]` and print each
5. Create a `makeMultiplier(factor)` function that returns a new function — practice closures

---

## 🚀 Coming in Module 3 — Day 3

- **Arrays** — creating, indexing, destructuring
- Array methods: `.map()`, `.filter()`, `.reduce()`, `.find()`, `.forEach()` — these replace most C-style loops
- **Objects** — properties, methods, shorthand syntax
- Object destructuring
- **Spread** `...` and **Rest** `...` with arrays and objects
- **JSON** — `JSON.stringify()` and `JSON.parse()`

> [!NOTE]
> Say **"Module 3"** when you're ready. Module 3 is where JS starts feeling truly powerful — array methods alone will change how you write loops forever.
