# 📙 Module 3 — Arrays, Objects & JSON
**Day 3 of 7 · JavaScript Bootcamp**

---

## What You'll Learn Today

- Arrays — creation, indexing, mutation methods
- Array methods — `.map()`, `.filter()`, `.reduce()`, `.find()`, `.forEach()` and more
- Array destructuring & spread `...`
- Objects — creation, shorthand, computed keys, methods
- Object destructuring & spread `...`
- `Object.keys()`, `Object.values()`, `Object.entries()`
- JSON — `JSON.stringify()` and `JSON.parse()`

> [!NOTE]
> This is the most **practically important** module. In real JS code, you will use array methods and objects in almost every file you write. After today, you'll never write a manual `for` loop for data transformation again.

---

## 3.1 — Arrays

### Creating Arrays

In C/C++, arrays have a fixed size and a single type. In JS, arrays are **dynamic** and can hold **mixed types**.

```javascript
// C/C++:  int scores[5] = {90, 85, 78, 92, 88};
// JS:
const scores = [90, 85, 78, 92, 88];  // same idea, no size declaration

// Mixed types (not possible in C/C++):
const mixed = [1, "hello", true, null, { name: "Aryan" }];

// Empty array:
const empty = [];

// Array constructor (rare, avoid):
const arr = new Array(5);   // creates array with 5 empty slots
```

### Accessing & Modifying

```javascript
const fruits = ["apple", "banana", "cherry"];

// Indexing — same as C/C++ (0-based):
console.log(fruits[0]);    // "apple"
console.log(fruits[2]);    // "cherry"
console.log(fruits[-1]);   // undefined  ← NOT last element like Python!

// Length (like .length in C++ vector):
console.log(fruits.length);   // 3

// Modify element:
fruits[1] = "mango";
console.log(fruits);   // ["apple", "mango", "cherry"]

// Last element:
console.log(fruits[fruits.length - 1]);   // "cherry"
```

### Mutation Methods (change the original array)

```javascript
const arr = [1, 2, 3];

// push — add to END (like push_back in C++ vector)
arr.push(4);
arr.push(5, 6);       // can push multiple
console.log(arr);     // [1, 2, 3, 4, 5, 6]

// pop — remove from END, returns removed element
const last = arr.pop();
console.log(last);    // 6
console.log(arr);     // [1, 2, 3, 4, 5]

// unshift — add to BEGINNING (slow — shifts everything)
arr.unshift(0);
console.log(arr);     // [0, 1, 2, 3, 4, 5]

// shift — remove from BEGINNING, returns removed element
const first = arr.shift();
console.log(first);   // 0
console.log(arr);     // [1, 2, 3, 4, 5]

// splice — remove/replace/insert at any position
// splice(startIndex, deleteCount, ...itemsToInsert)
arr.splice(2, 1);           // remove 1 element at index 2
console.log(arr);           // [1, 2, 4, 5]

arr.splice(2, 0, 3);        // insert 3 at index 2, delete 0
console.log(arr);           // [1, 2, 3, 4, 5]

// reverse — reverses in place
arr.reverse();
console.log(arr);           // [5, 4, 3, 2, 1]
arr.reverse();              // back to [1, 2, 3, 4, 5]
```

### Non-Mutation Methods (return new array, original unchanged)

```javascript
const nums = [1, 2, 3, 4, 5];

// slice — extract portion (does NOT modify original)
// slice(start, end)  — end is excluded, like Python
console.log(nums.slice(1, 3));    // [2, 3]
console.log(nums.slice(2));       // [3, 4, 5]
console.log(nums.slice(-2));      // [4, 5]
console.log(nums);                // [1, 2, 3, 4, 5]  ← unchanged!

// concat — join arrays
const a = [1, 2, 3];
const b = [4, 5, 6];
const c = a.concat(b);
console.log(c);   // [1, 2, 3, 4, 5, 6]

// indexOf / includes
console.log(nums.indexOf(3));     // 2
console.log(nums.indexOf(99));    // -1 (not found)
console.log(nums.includes(3));    // true
console.log(nums.includes(99));   // false

// join — array to string
console.log(nums.join(", "));    // "1, 2, 3, 4, 5"
console.log(nums.join("-"));     // "1-2-3-4-5"
```

---

## 3.2 — Array Methods (The Powerful Ones) ⭐

These are the methods that replace most `for` loops in modern JS. Think of them as **higher-order functions** — they take another function as an argument (called a **callback**).

> [!IMPORTANT]
> In C/C++, to process an array you write a `for` loop manually. In modern JS, you almost never do that. These methods are cleaner, safer, and more expressive. **Learn these — you'll use them every day.**

### `.forEach()` — Loop over every element

```javascript
// C/C++ equivalent:
// for (int i = 0; i < arr.size(); i++) { process(arr[i]); }

const fruits = ["apple", "banana", "cherry"];

fruits.forEach(fruit => {
    console.log(fruit);
});
// apple
// banana
// cherry

// With index:
fruits.forEach((fruit, index) => {
    console.log(`${index}: ${fruit}`);
});
// 0: apple
// 1: banana
// 2: cherry
```

> [!NOTE]
> `.forEach()` does NOT return anything. Use it only for **side effects** (logging, updating DOM, etc.). When you need a new array, use `.map()`.

### `.map()` — Transform every element → new array ⭐

```javascript
// Takes every element, transforms it, returns a NEW array of same length

const numbers = [1, 2, 3, 4, 5];

// Double every number:
const doubled = numbers.map(n => n * 2);
console.log(doubled);    // [2, 4, 6, 8, 10]
console.log(numbers);   // [1, 2, 3, 4, 5]  ← original unchanged!

// Convert to strings:
const strings = numbers.map(n => `Item ${n}`);
console.log(strings);   // ["Item 1", "Item 2", "Item 3", "Item 4", "Item 5"]

// Transform array of objects:
const users = [
    { name: "Aryan", age: 22 },
    { name: "Bob",   age: 19 },
    { name: "Alice", age: 25 }
];

const names = users.map(user => user.name);
console.log(names);   // ["Aryan", "Bob", "Alice"]

const withGreeting = users.map(user => ({
    ...user,
    greeting: `Hi, I'm ${user.name}!`
}));
```

### `.filter()` — Keep elements that pass a test → new array ⭐

```javascript
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// Keep only even numbers:
const evens = numbers.filter(n => n % 2 === 0);
console.log(evens);   // [2, 4, 6, 8, 10]

// Keep only odds:
const odds = numbers.filter(n => n % 2 !== 0);
console.log(odds);    // [1, 3, 5, 7, 9]

// Filter objects:
const users = [
    { name: "Aryan", age: 22, active: true  },
    { name: "Bob",   age: 16, active: false },
    { name: "Alice", age: 25, active: true  },
    { name: "Eve",   age: 15, active: true  }
];

const activeAdults = users
    .filter(user => user.active)
    .filter(user => user.age >= 18);

console.log(activeAdults);
// [{ name: "Aryan", ... }, { name: "Alice", ... }]
```

### `.reduce()` — Collapse array into a single value ⭐

This is the most powerful and most misunderstood array method.

```javascript
// reduce(callback, initialValue)
// callback receives: (accumulator, currentValue) => newAccumulator

const numbers = [1, 2, 3, 4, 5];

// Sum all numbers:
const sum = numbers.reduce((acc, n) => acc + n, 0);
console.log(sum);   // 15

// Step by step:
// acc=0,  n=1  → acc becomes 1
// acc=1,  n=2  → acc becomes 3
// acc=3,  n=3  → acc becomes 6
// acc=6,  n=4  → acc becomes 10
// acc=10, n=5  → acc becomes 15  ← final result

// Product of all numbers:
const product = numbers.reduce((acc, n) => acc * n, 1);
console.log(product);   // 120

// Find maximum:
const max = numbers.reduce((acc, n) => n > acc ? n : acc, -Infinity);
console.log(max);   // 5

// Count occurrences (more complex):
const votes = ["yes", "no", "yes", "yes", "no", "yes"];
const tally = votes.reduce((acc, vote) => {
    acc[vote] = (acc[vote] || 0) + 1;
    return acc;
}, {});
console.log(tally);   // { yes: 4, no: 2 }
```

### `.find()` — Get first matching element

```javascript
const users = [
    { id: 1, name: "Aryan" },
    { id: 2, name: "Bob"   },
    { id: 3, name: "Alice" }
];

// Returns the ELEMENT itself (or undefined if not found)
const user = users.find(u => u.id === 2);
console.log(user);   // { id: 2, name: "Bob" }

const notFound = users.find(u => u.id === 99);
console.log(notFound);   // undefined
```

### `.findIndex()` — Get index of first match

```javascript
const numbers = [10, 20, 30, 40, 50];

const idx = numbers.findIndex(n => n > 25);
console.log(idx);   // 2  (index of 30, first value > 25)
```

### `.some()` and `.every()`

```javascript
const numbers = [1, 2, 3, 4, 5];

// .some() — true if AT LEAST ONE element passes (like OR)
console.log(numbers.some(n => n > 4));    // true  (5 passes)
console.log(numbers.some(n => n > 10));   // false (none pass)

// .every() — true if ALL elements pass (like AND)
console.log(numbers.every(n => n > 0));   // true  (all positive)
console.log(numbers.every(n => n > 3));   // false (1,2,3 fail)
```

### `.sort()` — Sort in place

```javascript
// String sort (default — sorts alphabetically as strings):
const fruits = ["banana", "apple", "cherry"];
fruits.sort();
console.log(fruits);   // ["apple", "banana", "cherry"]

// Number sort — MUST provide comparator (common trap!):
const nums = [10, 1, 5, 2, 8];
nums.sort();
console.log(nums);   // [1, 10, 2, 5, 8]  ← WRONG! sorted as strings

// Correct number sort:
nums.sort((a, b) => a - b);   // ascending
console.log(nums);   // [1, 2, 5, 8, 10]  ← correct

nums.sort((a, b) => b - a);   // descending
console.log(nums);   // [10, 8, 5, 2, 1]
```

> [!WARNING]
> **`.sort()` without a comparator sorts everything as strings.** This means `[10, 1, 2]` becomes `[1, 10, 2]` because `"10" < "2"` alphabetically. Always pass `(a, b) => a - b` for number arrays.

### Method Chaining — The Real Power

```javascript
// These methods can be chained to build powerful data pipelines:
const students = [
    { name: "Aryan", score: 88, passed: true  },
    { name: "Bob",   score: 45, passed: false },
    { name: "Alice", score: 92, passed: true  },
    { name: "Eve",   score: 67, passed: true  },
    { name: "Carol", score: 30, passed: false }
];

// Get names of passing students, sorted alphabetically:
const result = students
    .filter(s => s.passed)           // keep passed only
    .sort((a, b) => b.score - a.score)  // sort by score desc
    .map(s => `${s.name}: ${s.score}`)  // format as string
    ;

console.log(result);
// ["Alice: 92", "Aryan: 88", "Eve: 67"]
```

---

## 3.3 — Array Destructuring

Extract values from arrays into variables cleanly.

```javascript
const coords = [19.07, 72.87];

// Old way:
const lat = coords[0];
const lng = coords[1];

// Destructuring — modern way ✅
const [latitude, longitude] = coords;
console.log(latitude);    // 19.07
console.log(longitude);   // 72.87

// Skip elements with commas:
const [first, , third] = [10, 20, 30];
console.log(first);   // 10
console.log(third);   // 30

// Default values:
const [a = 0, b = 0, c = 0] = [1, 2];
console.log(c);   // 0  ← default used

// Rest in destructuring:
const [head, ...tail] = [1, 2, 3, 4, 5];
console.log(head);   // 1
console.log(tail);   // [2, 3, 4, 5]

// Swap variables (classic trick):
let x = 1, y = 2;
[x, y] = [y, x];
console.log(x, y);   // 2 1
```

---

## 3.4 — Spread Operator `...` with Arrays

Spread expands an array into individual elements.

```javascript
const a = [1, 2, 3];
const b = [4, 5, 6];

// Merge arrays (replaces concat):
const merged = [...a, ...b];
console.log(merged);   // [1, 2, 3, 4, 5, 6]

// Insert in the middle:
const withMiddle = [...a, 99, ...b];
console.log(withMiddle);   // [1, 2, 3, 99, 4, 5, 6]

// Copy an array (shallow copy):
const copy = [...a];
copy.push(4);
console.log(a);      // [1, 2, 3]  ← original untouched
console.log(copy);   // [1, 2, 3, 4]

// Spread into function arguments:
const nums = [3, 1, 4, 1, 5, 9];
console.log(Math.max(...nums));   // 9  ← spread unpacks as arguments
```

---

## 3.5 — Objects

### Creating Objects

```javascript
// C/C++ struct equivalent:
// struct Person { string name; int age; string city; };
// In JS — object literal:

const person = {
    name: "Aryan",
    age: 22,
    city: "Delhi"
};
```

### Accessing Properties

```javascript
const user = { name: "Aryan", age: 22, role: "admin" };

// Dot notation (use this — like struct access in C):
console.log(user.name);    // "Aryan"
console.log(user.age);     // 22

// Bracket notation (use when key is dynamic or has spaces):
console.log(user["name"]);         // "Aryan"

const key = "role";
console.log(user[key]);            // "admin"  ← dynamic key

// Accessing non-existent property returns undefined (no crash):
console.log(user.email);   // undefined

// Add new property:
user.email = "aryan@example.com";
console.log(user.email);   // "aryan@example.com"

// Delete property:
delete user.role;
console.log(user.role);    // undefined
```

### Shorthand Property Names

```javascript
const name = "Aryan";
const age = 22;
const city = "Delhi";

// Old way:
const user1 = { name: name, age: age, city: city };

// Shorthand — when key name matches variable name ✅
const user2 = { name, age, city };
// Same result: { name: "Aryan", age: 22, city: "Delhi" }
```

### Computed Property Keys

```javascript
const field = "score";
const prefix = "user";

const obj = {
    [field]: 100,              // key is value of field variable → "score"
    [`${prefix}_id`]: 42       // template literal as key → "user_id"
};

console.log(obj);   // { score: 100, user_id: 42 }
```

### Methods in Objects

```javascript
const calculator = {
    value: 0,

    add(n) {               // shorthand method syntax
        this.value += n;
        return this;       // return this for chaining
    },

    subtract(n) {
        this.value -= n;
        return this;
    },

    result() {
        return this.value;
    }
};

// Method chaining:
const answer = calculator.add(10).add(5).subtract(3).result();
console.log(answer);   // 12
```

> [!IMPORTANT]
> **`this` in object methods** refers to the object itself — like `this->` pointer in C++. However, `this` behaves differently in arrow functions (it won't refer to the object). For object methods, always use regular function syntax or shorthand, not arrow functions.

---

## 3.6 — Object Destructuring

```javascript
const user = { name: "Aryan", age: 22, city: "Delhi", role: "admin" };

// Basic destructuring:
const { name, age } = user;
console.log(name);   // "Aryan"
console.log(age);    // 22

// Rename while destructuring:
const { name: userName, role: userRole } = user;
console.log(userName);   // "Aryan"
console.log(userRole);   // "admin"

// Default values:
const { email = "no-email@example.com" } = user;
console.log(email);   // "no-email@example.com"  ← default used

// Rest in object destructuring:
const { name: n, ...rest } = user;
console.log(n);       // "Aryan"
console.log(rest);    // { age: 22, city: "Delhi", role: "admin" }

// In function parameters (very common pattern):
function displayUser({ name, age, city = "Unknown" }) {
    console.log(`${name}, ${age}, from ${city}`);
}

displayUser(user);   // "Aryan, 22, from Delhi"
displayUser({ name: "Bob", age: 19 });   // "Bob, 19, from Unknown"
```

---

## 3.7 — Spread Operator `...` with Objects

```javascript
const defaults = { theme: "dark", lang: "en", fontSize: 14 };
const userPrefs = { lang: "hi", fontSize: 16 };

// Merge objects — later properties override earlier ones:
const config = { ...defaults, ...userPrefs };
console.log(config);
// { theme: "dark", lang: "hi", fontSize: 16 }
//   ↑ from defaults  ↑ overridden  ↑ overridden

// Shallow copy of object:
const original = { a: 1, b: 2 };
const copy = { ...original };
copy.a = 99;
console.log(original.a);   // 1  ← untouched
console.log(copy.a);       // 99

// Add/override a property when copying:
const updated = { ...original, b: 99, c: 3 };
console.log(updated);   // { a: 1, b: 99, c: 3 }
```

---

## 3.8 — Object Utility Methods

```javascript
const scores = { Aryan: 92, Bob: 78, Alice: 88 };

// Object.keys() — array of keys
console.log(Object.keys(scores));
// ["Aryan", "Bob", "Alice"]

// Object.values() — array of values
console.log(Object.values(scores));
// [92, 78, 88]

// Object.entries() — array of [key, value] pairs
console.log(Object.entries(scores));
// [["Aryan", 92], ["Bob", 78], ["Alice", 88]]

// Powerful combo — iterate object like an array:
for (const [name, score] of Object.entries(scores)) {
    console.log(`${name}: ${score}`);
}
// Aryan: 92
// Bob: 78
// Alice: 88

// Object.fromEntries() — convert array of pairs back to object:
const doubled = Object.fromEntries(
    Object.entries(scores).map(([name, score]) => [name, score * 2])
);
console.log(doubled);   // { Aryan: 184, Bob: 156, Alice: 176 }
```

---

## 3.9 — JSON

JSON (JavaScript Object Notation) is a text format for storing and transmitting data. You'll use it constantly when working with APIs.

```javascript
// JSON looks like a JS object but:
// - Keys must be in DOUBLE QUOTES
// - No functions, no undefined, no comments
// - Valid JSON:  {"name": "Aryan", "age": 22}

const user = {
    name: "Aryan",
    age: 22,
    skills: ["JS", "React"],
    address: { city: "Delhi" }
};

// JS Object → JSON string (serialize):
const jsonString = JSON.stringify(user);
console.log(jsonString);
// '{"name":"Aryan","age":22,"skills":["JS","React"],"address":{"city":"Delhi"}}'

// Pretty-printed JSON:
const pretty = JSON.stringify(user, null, 2);
console.log(pretty);
// {
//   "name": "Aryan",
//   "age": 22,
//   "skills": ["JS", "React"],
//   "address": { "city": "Delhi" }
// }

// JSON string → JS Object (deserialize / parse):
const parsed = JSON.parse(jsonString);
console.log(parsed.name);           // "Aryan"
console.log(parsed.skills[0]);      // "JS"
console.log(parsed.address.city);   // "Delhi"
```

> [!TIP]
> **When you receive data from an API**, it arrives as a JSON string. You call `JSON.parse()` to convert it into a usable JS object. When you **send data to an API**, you call `JSON.stringify()` to convert your object into a JSON string. You'll use both in every real project.

### Deep Copy with JSON

```javascript
// JSON trick for deep copying objects (works for simple data):
const original = { a: 1, nested: { b: 2 } };

// Shallow copy — nested object is still shared:
const shallow = { ...original };
shallow.nested.b = 99;
console.log(original.nested.b);   // 99  ← affected!

// Deep copy via JSON:
const deep = JSON.parse(JSON.stringify(original));
deep.nested.b = 42;
console.log(original.nested.b);   // 2  ← untouched ✅

// Limitation: doesn't work with functions, undefined, Date objects, etc.
```

---

## 3.10 — Putting It All Together

```javascript
// Real-world example: process API response data

const apiResponse = `{
    "users": [
        {"id": 1, "name": "Aryan", "score": 88, "active": true},
        {"id": 2, "name": "Bob",   "score": 45, "active": false},
        {"id": 3, "name": "Alice", "score": 92, "active": true},
        {"id": 4, "name": "Eve",   "score": 67, "active": true}
    ]
}`;

// 1. Parse JSON string to object:
const data = JSON.parse(apiResponse);

// 2. Process with array methods:
const leaderboard = data.users
    .filter(u => u.active)                   // only active users
    .sort((a, b) => b.score - a.score)       // sort by score desc
    .map(({ name, score }, index) => ({      // destructure + format
        rank: index + 1,
        name,
        score,
        grade: score >= 90 ? "A" : score >= 75 ? "B" : "C"
    }));

console.log(leaderboard);
// [
//   { rank: 1, name: "Alice", score: 92, grade: "A" },
//   { rank: 2, name: "Aryan", score: 88, grade: "B" },
//   { rank: 3, name: "Eve",   score: 67, grade: "C" }
// ]

// 3. Summarize:
const { length: total } = leaderboard;
const avgScore = leaderboard.reduce((sum, u) => sum + u.score, 0) / total;
console.log(`${total} active users. Average score: ${avgScore.toFixed(1)}`);
```

---

## 🎯 Module 3 Quiz

**Q1.** What is the difference between `.map()` and `.forEach()`?

> **A:** `.map()` returns a **new array** with transformed elements. `.forEach()` returns nothing — it's only for side effects like logging. Use `.map()` when you need a new array, `.forEach()` when you just need to do something with each element.

---

**Q2.** What does this code output?
```javascript
const nums = [1, 2, 3, 4, 5];
const result = nums.filter(n => n % 2 === 0).map(n => n * 10);
console.log(result);
```

> **A:** `[20, 40]` — first filter keeps `[2, 4]`, then map multiplies each by 10.

---

**Q3.** What does `.reduce()` return for this call?
```javascript
[1, 2, 3, 4].reduce((acc, n) => acc + n, 10)
```

> **A:** `20` — starts with accumulator `10`, adds `1+2+3+4 = 10`, total = `20`.

---

**Q4.** What is the difference between `.find()` and `.filter()`?

> **A:** `.find()` returns the **first matching element** (or `undefined`). `.filter()` returns a **new array of ALL matching elements**.

---

**Q5.** What is wrong with this sort?
```javascript
[10, 1, 2, 20].sort()
```

> **A:** Without a comparator, `.sort()` converts numbers to strings. `"10" < "2"` alphabetically, so the result is `[1, 10, 2, 20]` — wrong. Use `.sort((a, b) => a - b)`.

---

**Q6.** What does this destructuring do?
```javascript
const { name, ...rest } = { name: "Aryan", age: 22, city: "Delhi" };
```

> **A:** `name` gets `"Aryan"`. `rest` gets `{ age: 22, city: "Delhi" }` — all remaining properties.

---

**Q7.** How do you convert a JS object to a JSON string and back?

> **A:** `JSON.stringify(obj)` converts object → string. `JSON.parse(str)` converts string → object.

---

**Q8.** What does `Object.entries(obj)` return?

> **A:** An array of `[key, value]` pairs. E.g. `{ a: 1, b: 2 }` → `[["a", 1], ["b", 2]]`.

---

**Q9.** What is the output?
```javascript
const a = [1, 2, 3];
const b = [...a];
b.push(4);
console.log(a.length);
```

> **A:** `3` — spread creates a shallow copy of `a`. Pushing to `b` does not affect `a`.

---

**Q10.** What does `[head, ...tail] = [10, 20, 30, 40]` give you?

> **A:** `head = 10`, `tail = [20, 30, 40]` — rest collects all remaining elements.

---

## ✅ Homework Before Module 4

Open `day3/module3_practice.js` and complete these:

1. Given `[3, 7, 1, 9, 2, 8]`, use `.filter()` to get numbers > 5, then `.map()` to square them
2. Use `.reduce()` to find the sum and the max of `[12, 45, 7, 23, 89, 3]`
3. Destructure `{ name, age, address: { city } }` from a nested object
4. Merge two objects with spread and override one property
5. Parse the string `'{"items":[1,2,3],"total":6}'` and access `total`

---

## 🚀 Coming in Module 4 — Day 4

- **The DOM** — what it is, how JS sees your HTML as a tree
- `document.querySelector()` and `document.querySelectorAll()`
- Reading and changing HTML content, attributes, styles
- Creating and removing elements dynamically
- **Events** — `addEventListener`, click, input, submit
- Event object, `preventDefault()`
- Building a real interactive mini-project

> [!NOTE]
> Say **"Module 4"** when ready. Module 4 is where JS becomes **visual** — you'll make things actually happen on screen for the first time.
