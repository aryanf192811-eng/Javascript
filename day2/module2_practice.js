// ============================================================
// MODULE 2 PRACTICE — Control Flow, Loops & Functions
// Day 2 | JavaScript Bootcamp
//
// HOW TO USE:
//   1. Open day2/index.html in Chrome → F12 → Console
//   2. Type each section yourself — don't copy-paste!
//   3. After each section, try to predict output BEFORE running
// ============================================================


// ─────────────────────────────────────────
// SECTION 1: if / else + Truthy & Falsy
// ─────────────────────────────────────────
console.log("═══ SECTION 1: if / else ═══");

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

// Truthy / Falsy
console.log("\n-- Truthy & Falsy --");
let values = [0, "", null, undefined, NaN, false, 1, "hello", "0", [], {}];

for (let val of values) {
    console.log(`${String(val).padEnd(12)} → ${val ? "TRUTHY" : "falsy"}`);
}


// ─────────────────────────────────────────
// SECTION 2: Ternary Operator
// ─────────────────────────────────────────
console.log("\n═══ SECTION 2: Ternary ═══");

let age = 20;
let status = age >= 18 ? "adult" : "minor";
console.log(status);   // "adult"

let items = 3;
console.log(`You have ${items} item${items !== 1 ? "s" : ""} in cart.`);

let hour = new Date().getHours();
let greeting = hour < 12 ? "Good Morning"
             : hour < 17 ? "Good Afternoon"
             : "Good Evening";
console.log(greeting);


// ─────────────────────────────────────────
// SECTION 3: switch Statement
// ─────────────────────────────────────────
console.log("\n═══ SECTION 3: switch ═══");

let day = new Date().toLocaleDateString("en-US", { weekday: "long" });
console.log(`Today is: ${day}`);

switch (day) {
    case "Monday":
    case "Tuesday":
    case "Wednesday":
    case "Thursday":
    case "Friday":
        console.log("It's a weekday. Time to study!");
        break;
    case "Saturday":
    case "Sunday":
        console.log("Weekend! Keep studying anyway 😄");
        break;
    default:
        console.log("Unknown day");
}


// ─────────────────────────────────────────
// SECTION 4: for Loop
// ─────────────────────────────────────────
console.log("\n═══ SECTION 4: for Loop ═══");

// Basic
for (let i = 1; i <= 5; i++) {
    console.log(`i = ${i}`);
}

// Multiplication table of 7
console.log("\n-- Table of 7 --");
for (let i = 1; i <= 10; i++) {
    console.log(`7 × ${i} = ${7 * i}`);
}


// ─────────────────────────────────────────
// SECTION 5: while & do...while
// ─────────────────────────────────────────
console.log("\n═══ SECTION 5: while ═══");

// while — print powers of 2
let power = 1;
while (power <= 1024) {
    console.log(power);
    power *= 2;
}

// do...while — runs at least once
console.log("\n-- do...while --");
let n = 0;
do {
    console.log(`n = ${n}`);
    n++;
} while (n < 3);


// ─────────────────────────────────────────
// SECTION 6: for...of and for...in
// ─────────────────────────────────────────
console.log("\n═══ SECTION 6: for...of & for...in ═══");

// for...of — array VALUES
let langs = ["JavaScript", "Python", "C++", "Rust"];
for (let lang of langs) {
    console.log(lang);
}

// for...of — string CHARACTERS
for (let char of "Hello") {
    process.stdout?.write?.(char + " ") || console.log(char);
}

// for...in — object KEYS
let student = { name: "Aryan", level: 2, city: "Delhi" };
for (let key in student) {
    console.log(`${key}: ${student[key]}`);
}


// ─────────────────────────────────────────
// SECTION 7: break & continue
// ─────────────────────────────────────────
console.log("\n═══ SECTION 7: break & continue ═══");

// break — stop at first prime number > 10
for (let i = 11; i < 50; i++) {
    let isPrime = true;
    for (let j = 2; j <= Math.sqrt(i); j++) {
        if (i % j === 0) { isPrime = false; break; }
    }
    if (isPrime) {
        console.log(`First prime > 10: ${i}`);
        break;
    }
}

// continue — skip multiples of 3
console.log("Numbers 1-15, skipping multiples of 3:");
for (let i = 1; i <= 15; i++) {
    if (i % 3 === 0) continue;
    console.log(i);
}


// ─────────────────────────────────────────
// SECTION 8: Functions
// ─────────────────────────────────────────
console.log("\n═══ SECTION 8: Functions ═══");

// Function Declaration
function add(a, b) {
    return a + b;
}
console.log("add(3, 5):", add(3, 5));

// Function Expression
const multiply = function(a, b) {
    return a * b;
};
console.log("multiply(4, 7):", multiply(4, 7));

// Arrow Functions
const square  = n => n * n;
const divide  = (a, b) => a / b;
const greetFn = (name = "Guest") => `Hello, ${name}!`;

console.log("square(9):", square(9));
console.log("divide(20, 4):", divide(20, 4));
console.log("greetFn():", greetFn());
console.log("greetFn('Aryan'):", greetFn("Aryan"));


// ─────────────────────────────────────────
// SECTION 9: Rest Parameters
// ─────────────────────────────────────────
console.log("\n═══ SECTION 9: Rest Parameters ═══");

const sum = (...nums) => {
    let total = 0;
    for (let n of nums) total += n;
    return total;
};

console.log(sum(1, 2, 3));           // 6
console.log(sum(10, 20, 30, 40));    // 100

function logInfo(name, age, ...hobbies) {
    console.log(`Name: ${name}, Age: ${age}`);
    console.log(`Hobbies: ${hobbies.join(", ")}`);
}
logInfo("Aryan", 22, "Coding", "Gaming", "Reading");


// ─────────────────────────────────────────
// SECTION 10: Scope
// ─────────────────────────────────────────
console.log("\n═══ SECTION 10: Scope ═══");

let globalMessage = "I am global";

function scopeDemo() {
    let localMessage = "I am local";
    console.log(globalMessage);   // ✅ can access global
    console.log(localMessage);    // ✅ can access local

    {
        let blockMessage = "I am block";
        console.log(blockMessage);  // ✅ inside block
    }
    // console.log(blockMessage);  // ❌ would throw ReferenceError
}

scopeDemo();
console.log(globalMessage);   // ✅
// console.log(localMessage); // ❌ would throw ReferenceError


// ─────────────────────────────────────────
// SECTION 11: Closures
// ─────────────────────────────────────────
console.log("\n═══ SECTION 11: Closures ═══");

function makeCounter(start = 0) {
    let count = start;
    return () => {
        count++;
        return count;
    };
}

const counter1 = makeCounter();
const counter2 = makeCounter(10);  // starts at 10

console.log(counter1());  // 1
console.log(counter1());  // 2
console.log(counter1());  // 3
console.log(counter2());  // 11
console.log(counter2());  // 12  ← independent of counter1


// ─────────────────────────────────────────
// SECTION 12: Exercises (complete these yourself)
// ─────────────────────────────────────────
console.log("\n═══ SECTION 12: Your Exercises ═══");

// Exercise 1: getGrade function
function getGrade(score) {
    // YOUR CODE HERE
    // Return "A" (>=90), "B" (>=75), "C" (>=60), "D" (>=50), "F" (below 50)
}
// console.log(getGrade(95));  // A
// console.log(getGrade(72));  // C
// console.log(getGrade(45));  // F

// Exercise 2: isEven arrow function
const isEven = n => n % 2 === 0;
console.log("isEven(4):", isEven(4));   // true
console.log("isEven(7):", isEven(7));   // false

// Exercise 3: Print odd numbers 1-20
console.log("Odd numbers 1-20:");
for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) continue;
    console.log(i);
}

// Exercise 4: for...of with array
const techs = ["JS", "React", "Node", "Next.js"];
for (let tech of techs) {
    console.log(`📦 ${tech}`);
}

// Exercise 5: Closure — makeMultiplier
function makeMultiplier(factor) {
    // YOUR CODE: return a function that multiplies its argument by factor
}
// const triple = makeMultiplier(3);
// console.log(triple(5));   // 15
// console.log(triple(10));  // 30
