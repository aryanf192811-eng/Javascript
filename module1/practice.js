// =============================================
// MODULE 1 PRACTICE — JavaScript Fundamentals
// Open this file in index.html and check console (F12)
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
console.log(typeof null);          // object (remember: this is the JS bug!)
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
console.log(10 / 3);              // 3.333...
console.log(Math.floor(10 / 3));  // 3
console.log(Math.random());        // random 0-1
console.log(Math.floor(Math.random() * 6) + 1); // Dice roll: 1-6

// 5. Type Coercion
console.log("\n--- Type Coercion ---");
console.log("10" + 5);            // "105" (string concat!)
console.log("10" - 5);            // 5 (numeric subtraction)
console.log(Number("42") + 8);    // 50

// 6. Strict vs Loose Equality
console.log("\n--- Equality ---");
console.log(5 === 5);    // true
console.log(5 === "5");  // false (different types)
console.log(5 == "5");   // true  (avoid this == !)

// 7. Nullish Coalescing
console.log("\n--- Nullish Coalescing ---");
let playerName = null;
console.log(playerName ?? "Anonymous");  // "Anonymous"
playerName = "Aryan";
console.log(playerName ?? "Anonymous");  // "Aryan"
