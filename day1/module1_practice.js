// ============================================================
// MODULE 1 PRACTICE — JavaScript Fundamentals
// Day 1 | JavaScript Bootcamp
//
// HOW TO USE:
//   1. Open day1/index.html in Chrome
//   2. Press F12 → Console tab
//   3. Type each section yourself — don't copy-paste!
//   4. Experiment: change values, break things, observe errors
// ============================================================


// ─────────────────────────────────────────
// SECTION 1: Variables
// ─────────────────────────────────────────
console.log("═══ SECTION 1: Variables ═══");

const MY_NAME = "Aryan";     // const — value will NOT change
let currentLevel = 1;         // let   — value WILL change
let score = 0;

console.log(MY_NAME);         // Aryan
console.log(currentLevel);    // 1
console.log(score);           // 0

currentLevel = 5;             // reassigning let — OK ✅
score = score + 100;          // OK ✅
// MY_NAME = "Bob";           // ← Uncomment this to see the error!

console.log(currentLevel);    // 5
console.log(score);           // 100


// ─────────────────────────────────────────
// SECTION 2: Data Types & typeof
// ─────────────────────────────────────────
console.log("\n═══ SECTION 2: Data Types ═══");

console.log(typeof 42);             // "number"
console.log(typeof 3.14);           // "number"  ← floats are also "number"
console.log(typeof "hello");         // "string"
console.log(typeof true);            // "boolean"
console.log(typeof undefined);       // "undefined"
console.log(typeof null);            // "object"  ← FAMOUS BUG: memorize this!
console.log(typeof {});              // "object"
console.log(typeof []);              // "object"  ← arrays are objects
console.log(typeof function(){});    // "function"

// undefined vs null
let declared;              // declared but no value → undefined
let empty = null;          // intentionally empty → null
console.log(declared);     // undefined
console.log(empty);        // null


// ─────────────────────────────────────────
// SECTION 3: Strings & Template Literals
// ─────────────────────────────────────────
console.log("\n═══ SECTION 3: Strings ═══");

let city = "New Delhi";

// Properties & Methods
console.log(city.length);                     // 9
console.log(city.toUpperCase());              // "NEW DELHI"
console.log(city.toLowerCase());              // "new delhi"
console.log(city.includes("Delhi"));          // true
console.log(city.replace("Delhi", "Mumbai")); // "New Mumbai"
console.log(city.indexOf("Delhi"));           // 4

let csv = "apple,banana,cherry";
console.log(csv.split(","));                  // ["apple", "banana", "cherry"]

let messy = "   hello world   ";
console.log(messy.trim());                    // "hello world"

// Slice — like substring
let lang = "JavaScript";
console.log(lang.slice(0, 4));    // "Java"
console.log(lang.slice(4));       // "Script"
console.log(lang.slice(-6));      // "Script"

// Template Literals — ALWAYS use these ✅
let name = "Aryan";
let level = 5;
let modern = `Player: ${name}, Level: ${level}`;
console.log(modern);  // "Player: Aryan, Level: 5"

// Any expression inside ${}
let msg = `${name} has ${level > 3 ? "high" : "low"} level`;
console.log(msg);  // "Aryan has high level"


// ─────────────────────────────────────────
// SECTION 4: Numbers & Math
// ─────────────────────────────────────────
console.log("\n═══ SECTION 4: Numbers ═══");

console.log(10 / 3);              // 3.333...  (NOT integer division like C!)
console.log(10 % 3);              // 1
console.log(2 ** 10);             // 1024

console.log(Math.floor(10 / 3)); // 3  — integer division equivalent
console.log(Math.ceil(3.1));      // 4
console.log(Math.round(3.5));     // 4
console.log(Math.abs(-42));       // 42
console.log(Math.sqrt(144));      // 12
console.log(Math.pow(2, 8));      // 256
console.log(Math.max(5, 2, 9));   // 9
console.log(Math.min(5, 2, 9));   // 2
console.log(Math.PI);             // 3.141592653589793

// Random number
console.log(Math.random());                           // 0.0 to 0.999...
console.log(Math.floor(Math.random() * 6) + 1);      // Dice: 1 to 6
console.log(Math.floor(Math.random() * 100) + 1);    // 1 to 100

// NaN — Not a Number
console.log(isNaN("abc" * 5));   // true
console.log(isNaN(42));           // false


// ─────────────────────────────────────────
// SECTION 5: Type Coercion
// ─────────────────────────────────────────
console.log("\n═══ SECTION 5: Type Coercion ═══");

// Implicit (automatic — can cause bugs)
console.log("5" + 3);     // "53"  ← + with string = concat
console.log("5" - 3);     // 2     ← - forces numeric
console.log("5" * 3);     // 15    ← * forces numeric
console.log(true + 1);    // 2     ← true = 1

// Explicit (manual — preferred ✅)
console.log(Number("42"));      // 42
console.log(Number("abc"));     // NaN
console.log(Number(true));      // 1
console.log(Number(false));     // 0
console.log(Number(null));      // 0

console.log(String(42));        // "42"
console.log(String(true));      // "true"

console.log(Boolean("hello"));  // true
console.log(Boolean(""));       // false   ← empty string is falsy
console.log(Boolean(0));        // false   ← 0 is falsy
console.log(Boolean(null));     // false
console.log(Boolean(1));        // true


// ─────────────────────────────────────────
// SECTION 6: Equality — === vs ==
// ─────────────────────────────────────────
console.log("\n═══ SECTION 6: Equality ═══");

// == loose (AVOID — never use) ❌
console.log(5 == "5");       // true  ← dangerous
console.log(0 == false);     // true  ← dangerous
console.log(null == undefined); // true

// === strict (ALWAYS USE ✅)
console.log(5 === 5);        // true
console.log(5 === "5");      // false — different types
console.log(0 === false);    // false — different types
console.log(null === undefined); // false


// ─────────────────────────────────────────
// SECTION 7: New JS Operators
// ─────────────────────────────────────────
console.log("\n═══ SECTION 7: New Operators ═══");

// ?? — Nullish Coalescing
let playerName = null;
console.log(playerName ?? "Anonymous");   // "Anonymous"
playerName = "Aryan";
console.log(playerName ?? "Anonymous");   // "Aryan"

let count = 0;
console.log(count ?? 99);   // 0  ← ?? only triggers on null/undefined, NOT 0!

// ?. — Optional Chaining
let user = { profile: { city: "Delhi", age: 22 } };
let ghostUser = null;

console.log(user?.profile?.city);       // "Delhi"
console.log(user?.profile?.country);    // undefined  ← property missing, no crash
console.log(ghostUser?.profile?.city);  // undefined  ← no crash!
// console.log(ghostUser.profile.city); // ← Uncomment: TypeError crash!


// ─────────────────────────────────────────
// SECTION 8: Mini Challenge
// ─────────────────────────────────────────
console.log("\n═══ SECTION 8: Mini Challenge ═══");

// Calculate the area of a circle with radius 7
const radius = 7;
const area = Math.PI * Math.pow(radius, 2);
console.log(`Area of circle with radius ${radius}: ${area.toFixed(2)}`);
// .toFixed(2) rounds to 2 decimal places

// Simulate a dice game
const dice1 = Math.floor(Math.random() * 6) + 1;
const dice2 = Math.floor(Math.random() * 6) + 1;
const total = dice1 + dice2;
console.log(`Dice: ${dice1} + ${dice2} = ${total}`);
console.log(total === 7 ? "Lucky 7!" : `Sum is ${total}`);
