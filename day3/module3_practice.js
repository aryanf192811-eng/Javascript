// ============================================================
// MODULE 3 PRACTICE — Arrays, Objects & JSON
// Day 3 | JavaScript Bootcamp
//
// HOW TO USE:
//   1. Open day3/index.html in Chrome → F12 → Console
//   2. Type each section yourself — predicting output first!
// ============================================================


// ─────────────────────────────────────────
// SECTION 1: Array Basics
// ─────────────────────────────────────────
console.log("═══ SECTION 1: Array Basics ═══");

const fruits = ["apple", "banana", "cherry", "mango"];

console.log(fruits[0]);              // apple
console.log(fruits[fruits.length - 1]); // mango (last element)
console.log(fruits.length);          // 4

// Mutation methods
const stack = [1, 2, 3];
stack.push(4, 5);        console.log("push:", stack);      // [1,2,3,4,5]
stack.pop();             console.log("pop:", stack);       // [1,2,3,4]
stack.unshift(0);        console.log("unshift:", stack);   // [0,1,2,3,4]
stack.shift();           console.log("shift:", stack);     // [1,2,3,4]

// splice
const arr = ["a", "b", "c", "d", "e"];
arr.splice(1, 2);        console.log("splice remove:", arr);  // ["a","d","e"]
arr.splice(1, 0, "b", "c"); console.log("splice insert:", arr);  // ["a","b","c","d","e"]

// Non-mutation
const nums = [10, 20, 30, 40, 50];
console.log(nums.slice(1, 3));     // [20, 30]
console.log(nums.slice(-2));       // [40, 50]
console.log(nums.includes(30));    // true
console.log(nums.indexOf(99));     // -1
console.log(nums.join(" | "));     // "10 | 20 | 30 | 40 | 50"


// ─────────────────────────────────────────
// SECTION 2: forEach
// ─────────────────────────────────────────
console.log("\n═══ SECTION 2: forEach ═══");

const languages = ["JavaScript", "Python", "C++", "Rust"];

languages.forEach((lang, i) => {
    console.log(`${i + 1}. ${lang}`);
});


// ─────────────────────────────────────────
// SECTION 3: map
// ─────────────────────────────────────────
console.log("\n═══ SECTION 3: map ═══");

const numbers = [1, 2, 3, 4, 5];

const doubled  = numbers.map(n => n * 2);
const squared  = numbers.map(n => n ** 2);
const asString = numbers.map(n => `#${n}`);

console.log("doubled:", doubled);   // [2, 4, 6, 8, 10]
console.log("squared:", squared);   // [1, 4, 9, 16, 25]
console.log("strings:", asString);  // ["#1", "#2", "#3", "#4", "#5"]

// Map on objects:
const users = [
    { name: "Aryan", score: 88 },
    { name: "Bob",   score: 45 },
    { name: "Alice", score: 92 }
];

const nameList = users.map(u => u.name);
console.log("names:", nameList);  // ["Aryan", "Bob", "Alice"]


// ─────────────────────────────────────────
// SECTION 4: filter
// ─────────────────────────────────────────
console.log("\n═══ SECTION 4: filter ═══");

const scores = [88, 45, 92, 67, 30, 78, 55];

const passing   = scores.filter(s => s >= 60);
const failing   = scores.filter(s => s < 60);
const highScore = scores.filter(s => s >= 80);

console.log("passing:", passing);    // [88, 92, 67, 78]
console.log("failing:", failing);    // [45, 30, 55]
console.log("high scores:", highScore); // [88, 92]


// ─────────────────────────────────────────
// SECTION 5: reduce
// ─────────────────────────────────────────
console.log("\n═══ SECTION 5: reduce ═══");

const values = [5, 10, 15, 20, 25];

const sum     = values.reduce((acc, n) => acc + n, 0);
const product = values.reduce((acc, n) => acc * n, 1);
const max     = values.reduce((acc, n) => n > acc ? n : acc, -Infinity);

console.log("sum:", sum);         // 75
console.log("product:", product); // 375000
console.log("max:", max);         // 25

// Count votes:
const votes = ["yes", "no", "yes", "yes", "no", "yes"];
const tally = votes.reduce((acc, v) => {
    acc[v] = (acc[v] || 0) + 1;
    return acc;
}, {});
console.log("tally:", tally);   // { yes: 4, no: 2 }


// ─────────────────────────────────────────
// SECTION 6: find, findIndex, some, every, sort
// ─────────────────────────────────────────
console.log("\n═══ SECTION 6: Other Methods ═══");

const people = [
    { id: 1, name: "Aryan", age: 22 },
    { id: 2, name: "Bob",   age: 17 },
    { id: 3, name: "Alice", age: 25 }
];

console.log(people.find(p => p.id === 2));            // Bob's object
console.log(people.findIndex(p => p.age > 20));       // 0 (Aryan at index 0)
console.log(people.some(p => p.age < 18));            // true (Bob)
console.log(people.every(p => p.age >= 18));          // false (Bob is 17)

const n = [3, 1, 4, 1, 5, 9, 2, 6];
const sorted = [...n].sort((a, b) => a - b);   // copy then sort
console.log("sorted asc:", sorted);  // [1, 1, 2, 3, 4, 5, 6, 9]


// ─────────────────────────────────────────
// SECTION 7: Method Chaining
// ─────────────────────────────────────────
console.log("\n═══ SECTION 7: Chaining ═══");

const students = [
    { name: "Aryan", score: 88, active: true  },
    { name: "Bob",   score: 45, active: false },
    { name: "Alice", score: 92, active: true  },
    { name: "Eve",   score: 67, active: true  },
    { name: "Carol", score: 30, active: false }
];

const leaderboard = students
    .filter(s => s.active)
    .sort((a, b) => b.score - a.score)
    .map((s, i) => `${i + 1}. ${s.name} — ${s.score}`);

console.log(leaderboard);
// ["1. Alice — 92", "2. Aryan — 88", "3. Eve — 67"]


// ─────────────────────────────────────────
// SECTION 8: Destructuring & Spread (Arrays)
// ─────────────────────────────────────────
console.log("\n═══ SECTION 8: Array Destructuring & Spread ═══");

// Destructuring:
const [first, second, ...rest] = [10, 20, 30, 40, 50];
console.log(first, second, rest);   // 10 20 [30, 40, 50]

const [lat, lng] = [19.07, 72.87];
console.log(`Lat: ${lat}, Lng: ${lng}`);

// Swap:
let x = 1, y = 2;
[x, y] = [y, x];
console.log(x, y);   // 2 1

// Spread:
const a = [1, 2, 3], b = [4, 5, 6];
const merged = [...a, ...b];
console.log(merged);   // [1, 2, 3, 4, 5, 6]
console.log(Math.max(...merged));   // 6


// ─────────────────────────────────────────
// SECTION 9: Objects
// ─────────────────────────────────────────
console.log("\n═══ SECTION 9: Objects ═══");

const name = "Aryan", age = 22, city = "Delhi";

// Shorthand property:
const user = { name, age, city };
console.log(user);

// Dot vs bracket access:
console.log(user.name);         // "Aryan"
const key = "age";
console.log(user[key]);         // 22

// Computed keys:
const prefix = "user";
const profile = {
    [`${prefix}_name`]: "Aryan",
    [`${prefix}_id`]: 42
};
console.log(profile);   // { user_name: "Aryan", user_id: 42 }

// Method in object:
const counter = {
    count: 0,
    increment() { this.count++; return this; },
    decrement() { this.count--; return this; },
    reset()     { this.count = 0; return this; },
    value()     { return this.count; }
};

console.log(counter.increment().increment().increment().decrement().value()); // 2


// ─────────────────────────────────────────
// SECTION 10: Object Destructuring & Spread
// ─────────────────────────────────────────
console.log("\n═══ SECTION 10: Object Destructuring & Spread ═══");

const person = { firstName: "Aryan", lastName: "Farman", role: "dev", score: 92 };

// Basic destructuring:
const { firstName, role } = person;
console.log(firstName, role);   // "Aryan" "dev"

// Rename:
const { firstName: fName, lastName: lName } = person;
console.log(`${fName} ${lName}`);   // "Aryan Farman"

// Default + rest:
const { score: s = 0, ...others } = person;
console.log(s, others);   // 92  { firstName: "Aryan", lastName: "Farman", role: "dev" }

// In function params:
const greet = ({ firstName, role = "visitor" }) =>
    `Hello ${firstName}, you are a ${role}!`;

console.log(greet(person));                          // Hello Aryan, you are a dev!
console.log(greet({ firstName: "Bob" }));            // Hello Bob, you are a visitor!

// Object spread:
const defaults = { theme: "dark", lang: "en", size: 14 };
const overrides = { lang: "hi", size: 18 };
const config = { ...defaults, ...overrides };
console.log(config);   // { theme: "dark", lang: "hi", size: 18 }


// ─────────────────────────────────────────
// SECTION 11: Object.keys / values / entries
// ─────────────────────────────────────────
console.log("\n═══ SECTION 11: Object Utilities ═══");

const scores2 = { Aryan: 92, Bob: 78, Alice: 88 };

console.log(Object.keys(scores2));     // ["Aryan", "Bob", "Alice"]
console.log(Object.values(scores2));   // [92, 78, 88]
console.log(Object.entries(scores2));  // [["Aryan",92],["Bob",78],["Alice",88]]

for (const [name2, score2] of Object.entries(scores2)) {
    console.log(`${name2}: ${score2} → ${score2 >= 90 ? "A" : "B"}`);
}


// ─────────────────────────────────────────
// SECTION 12: JSON
// ─────────────────────────────────────────
console.log("\n═══ SECTION 12: JSON ═══");

const data = {
    name: "Aryan",
    skills: ["JS", "React", "Node"],
    address: { city: "Delhi", pin: "110001" }
};

// Serialize:
const json = JSON.stringify(data);
console.log("JSON string:", json);

// Pretty print:
console.log(JSON.stringify(data, null, 2));

// Parse back:
const parsed = JSON.parse(json);
console.log("Parsed name:", parsed.name);
console.log("Parsed city:", parsed.address.city);
console.log("Parsed skill:", parsed.skills[1]);

// Deep copy trick:
const deep = JSON.parse(JSON.stringify(data));
deep.skills.push("Python");
console.log("original skills:", data.skills);   // unchanged
console.log("copy skills:", deep.skills);


// ─────────────────────────────────────────
// SECTION 13: Exercises
// ─────────────────────────────────────────
console.log("\n═══ SECTION 13: Exercises ═══");

const products = [
    { name: "Laptop",  price: 75000, inStock: true,  category: "Electronics" },
    { name: "Phone",   price: 25000, inStock: true,  category: "Electronics" },
    { name: "Desk",    price: 15000, inStock: false, category: "Furniture"   },
    { name: "Monitor", price: 20000, inStock: true,  category: "Electronics" },
    { name: "Chair",   price: 8000,  inStock: true,  category: "Furniture"   }
];

// Ex 1: Get names of in-stock electronics, sorted by price descending
const ex1 = products
    .filter(p => p.inStock && p.category === "Electronics")
    .sort((a, b) => b.price - a.price)
    .map(p => p.name);
console.log("Ex1:", ex1);  // ["Laptop", "Monitor", "Phone"]

// Ex 2: Total value of in-stock items
const ex2 = products
    .filter(p => p.inStock)
    .reduce((sum, p) => sum + p.price, 0);
console.log("Ex2 total:", ex2);  // 128000

// Ex 3: Group products by category (using reduce)
const ex3 = products.reduce((acc, p) => {
    if (!acc[p.category]) acc[p.category] = [];
    acc[p.category].push(p.name);
    return acc;
}, {});
console.log("Ex3:", ex3);
// { Electronics: ["Laptop","Phone","Monitor"], Furniture: ["Desk","Chair"] }
