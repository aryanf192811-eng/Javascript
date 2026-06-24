# 📕 Module 4 — DOM Manipulation & Events
**Day 4 of 7 · JavaScript Bootcamp**

---

## What You'll Learn Today

- What the DOM is — the tree JS sees
- Selecting elements — `querySelector`, `querySelectorAll`, `getElementById`
- Reading & modifying content — `textContent`, `innerHTML`
- Modifying attributes & `dataset`
- Modifying styles — `style`, `classList`
- Creating, inserting & removing elements
- Events — `addEventListener`, the event object
- Common events: click, input, submit, keydown, mouseover
- `preventDefault()` and `stopPropagation()`
- Event delegation
- **Mini Project: Interactive Todo List**

> [!IMPORTANT]
> Module 4 is **different** from Modules 1–3. You cannot test DOM code in a plain `.js` file — you need an HTML page. All practice goes in `day4/module4_practice.html`, which has both the HTML and JS together. Open that file in Chrome to see results.

---

## 4.1 — What is the DOM?

When the browser loads an HTML file, it builds a **tree of objects** in memory. That tree is the **DOM** — Document Object Model. JavaScript uses this tree to read and change your page.

```
HTML file:
  <body>
    <h1 id="title">Hello</h1>
    <ul id="list">
      <li class="item">One</li>
      <li class="item">Two</li>
    </ul>
  </body>

DOM Tree (what JS sees):
  document
  └── <html>
        ├── <head>
        └── <body>
              ├── <h1 id="title">   ← a Node object
              └── <ul id="list">    ← a Node object
                    ├── <li class="item">  ← child node
                    └── <li class="item">  ← child node
```

> [!NOTE]
> **Analogy to C/C++:** Think of the DOM as a **linked tree data structure** where each node is a `struct` with properties (tagName, id, className, textContent…) and pointers to parent/children. JS gives you methods to traverse and modify this tree at runtime.

The entry point is always `document` — the root object that represents the entire HTML page.

---

## 4.2 — Selecting Elements

### `document.querySelector()` — Select ONE element ✅

Uses CSS selector syntax. Returns the **first** matching element, or `null`.

```javascript
// Select by ID (like #id in CSS):
const title = document.querySelector("#title");

// Select by class:
const btn = document.querySelector(".btn");

// Select by tag:
const heading = document.querySelector("h1");

// Complex CSS selectors work too:
const input = document.querySelector("form input[type='email']");
const firstItem = document.querySelector("ul li:first-child");

// Returns null if not found — always check!
const missing = document.querySelector("#doesNotExist");
console.log(missing);   // null
```

### `document.querySelectorAll()` — Select MANY elements ✅

Returns a **NodeList** (like an array — you can use `forEach` and `for...of` on it).

```javascript
// All elements with class "item":
const items = document.querySelectorAll(".item");

// Iterate with forEach:
items.forEach(item => {
    console.log(item.textContent);
});

// Or with for...of:
for (const item of items) {
    item.style.color = "blue";
}

// Convert to real array if you need array methods like .map():
const itemArray = Array.from(items);
const texts = itemArray.map(el => el.textContent);
```

### Other Selectors (older, still used)

```javascript
// By ID — fastest, returns single element:
const el = document.getElementById("title");

// By class — returns HTMLCollection (live, updates automatically):
const els = document.getElementsByClassName("item");

// By tag:
const allDivs = document.getElementsByTagName("div");
```

> [!TIP]
> **Rule:** Always use `querySelector` and `querySelectorAll`. They accept CSS selectors, are more flexible, and return consistent types. The older methods (`getElementById`, `getElementsByClassName`) are verbose and return different types.

---

## 4.3 — Reading & Modifying Content

```javascript
const heading = document.querySelector("h1");

// textContent — raw text, no HTML parsing (safe ✅)
console.log(heading.textContent);         // "Hello World"
heading.textContent = "New Heading";      // changes the text

// innerHTML — parses HTML tags (use carefully ⚠️)
const list = document.querySelector("ul");
console.log(list.innerHTML);
// "<li>One</li><li>Two</li>"

list.innerHTML = "<li>Item A</li><li>Item B</li>";
// Completely replaces all children!

// innerHTML with a variable (XSS risk — never put user input directly):
const userInput = "Aryan";   // OK if it's safe data
heading.innerHTML = `<strong>Welcome, ${userInput}!</strong>`;

// innerText — like textContent but respects CSS visibility
// textContent gets ALL text including hidden; innerText only gets visible text
```

> [!WARNING]
> **Never use `innerHTML` with raw user input.** If a user types `<script>alert('hacked')</script>` and you set that as `innerHTML`, it executes. Use `textContent` for user-provided strings, `innerHTML` only for your own trusted HTML strings.

---

## 4.4 — Modifying Attributes

```javascript
const link = document.querySelector("a");
const img  = document.querySelector("img");

// Read attribute:
console.log(link.getAttribute("href"));    // "https://..."
console.log(img.getAttribute("src"));      // "photo.jpg"

// Set attribute:
link.setAttribute("href", "https://google.com");
img.setAttribute("alt", "Profile photo");

// Remove attribute:
link.removeAttribute("target");

// Direct property access (shortcut for common attributes):
link.href = "https://google.com";   // same as setAttribute
img.src = "new-photo.jpg";
img.alt = "New photo";

// id, className:
const div = document.querySelector("div");
div.id = "myDiv";
div.className = "card active";   // replaces entire class string
```

### `dataset` — Custom `data-*` attributes

```javascript
// HTML: <button data-user-id="42" data-role="admin">Click</button>
const btn = document.querySelector("button");

// Read data attributes (camelCase in JS):
console.log(btn.dataset.userId);   // "42"   ← data-user-id → dataset.userId
console.log(btn.dataset.role);     // "admin"

// Set data attribute:
btn.dataset.userId = "99";

// Very useful for storing info on elements without extra JS variables
```

---

## 4.5 — Modifying Styles

### Direct `style` property (inline styles)

```javascript
const box = document.querySelector(".box");

// Set individual CSS properties (camelCase, not kebab-case):
box.style.backgroundColor = "#ff0000";  // background-color in CSS
box.style.fontSize = "24px";            // font-size in CSS
box.style.marginTop = "20px";           // margin-top in CSS
box.style.display = "none";             // hide element
box.style.display = "block";            // show element

// Read computed style (actual applied value):
const computed = window.getComputedStyle(box);
console.log(computed.backgroundColor);
```

### `classList` — the BETTER way ✅

```javascript
const card = document.querySelector(".card");

// Add a class:
card.classList.add("active");
card.classList.add("highlight", "big");   // multiple at once

// Remove a class:
card.classList.remove("active");

// Toggle — add if absent, remove if present (perfect for on/off):
card.classList.toggle("dark-mode");

// Check if class exists:
console.log(card.classList.contains("active"));   // true or false

// Replace one class with another:
card.classList.replace("old-class", "new-class");
```

> [!TIP]
> **Use `classList` instead of `style` wherever possible.** Define styles in CSS classes and use `classList.toggle()` / `classList.add()` in JS. This keeps your styles in CSS where they belong, and your behavior in JS. Direct `style` properties are fine for dynamic values (like position from math calculations).

---

## 4.6 — Creating & Inserting Elements

```javascript
// 1. Create the element:
const newItem = document.createElement("li");

// 2. Set its content and attributes:
newItem.textContent = "New Todo Item";
newItem.classList.add("todo-item");
newItem.dataset.id = "123";

// 3. Insert it into the DOM:
const list = document.querySelector("ul");

list.append(newItem);          // add at END of list
list.prepend(newItem);         // add at START of list

// Insert relative to another element:
const secondItem = document.querySelector("li:nth-child(2)");
secondItem.before(newItem);    // insert BEFORE secondItem
secondItem.after(newItem);     // insert AFTER secondItem

// Insert HTML string (faster but less safe):
list.insertAdjacentHTML("beforeend", "<li class='item'>Quick Add</li>");
// Positions: "beforebegin", "afterbegin", "beforeend", "afterend"
```

### Removing Elements

```javascript
const item = document.querySelector(".todo-item");

// Modern way (removes itself):
item.remove();

// Old way (remove child via parent):
const parent = item.parentElement;
parent.removeChild(item);

// Clear all children:
const list = document.querySelector("ul");
list.innerHTML = "";   // fastest way to empty a container
```

### Traversing the DOM Tree

```javascript
const item = document.querySelector("li");

// Navigate the tree:
item.parentElement        // parent node
item.children             // HTMLCollection of children
item.firstElementChild    // first child element
item.lastElementChild     // last child element
item.nextElementSibling   // next sibling
item.previousElementSibling  // previous sibling
```

---

## 4.7 — Events

Events are things that happen in the browser — user clicks, key presses, mouse movements, form submissions. JS listens for these and reacts.

### `addEventListener()` — The Correct Way ✅

```javascript
const btn = document.querySelector("#myButton");

// addEventListener(eventType, callbackFunction)
btn.addEventListener("click", function() {
    console.log("Button clicked!");
});

// With arrow function (more common):
btn.addEventListener("click", () => {
    console.log("Clicked!");
});

// Named function (easier to remove later):
function handleClick() {
    console.log("Clicked!");
}
btn.addEventListener("click", handleClick);

// Remove listener:
btn.removeEventListener("click", handleClick);
// Note: must pass the SAME function reference — anonymous functions can't be removed
```

> [!WARNING]
> **Avoid inline event handlers in HTML** like `<button onclick="doSomething()">`. They mix HTML and JS (separation of concerns violation), are hard to remove, and limited to one handler per event. Always use `addEventListener`.

---

## 4.8 — The Event Object

Every event callback receives an **event object** as its first argument, containing details about the event.

```javascript
const btn = document.querySelector("button");

btn.addEventListener("click", (event) => {
    // or just (e) — short name is conventional
    console.log(event.type);          // "click"
    console.log(event.target);        // the element that was clicked
    console.log(event.target.id);     // its id
    console.log(event.target.textContent); // its text

    console.log(event.clientX);       // mouse X position
    console.log(event.clientY);       // mouse Y position
    console.log(event.timeStamp);     // when it happened
});
```

### `event.preventDefault()` — Stop Default Browser Behavior

```javascript
// Prevent form submission (page reload):
const form = document.querySelector("form");
form.addEventListener("submit", (e) => {
    e.preventDefault();   // ← stops the page from reloading
    console.log("Form submitted via JS!");
    // Now handle the form data yourself
});

// Prevent link navigation:
const link = document.querySelector("a");
link.addEventListener("click", (e) => {
    e.preventDefault();
    console.log("Link click intercepted!");
});
```

### `event.stopPropagation()` — Stop Event Bubbling

```javascript
// Events "bubble up" the DOM tree — a click on a child also fires on the parent
// parent → grandparent → document

document.querySelector(".child").addEventListener("click", (e) => {
    e.stopPropagation();   // stops the event from reaching parent
    console.log("Child clicked");
});

document.querySelector(".parent").addEventListener("click", () => {
    console.log("Parent clicked");   // won't fire if child was clicked
});
```

---

## 4.9 — Common Events

````carousel
**Mouse Events**
```javascript
const box = document.querySelector(".box");

box.addEventListener("click",      (e) => console.log("clicked"));
box.addEventListener("dblclick",   (e) => console.log("double clicked"));
box.addEventListener("mouseover",  (e) => box.classList.add("hover"));
box.addEventListener("mouseout",   (e) => box.classList.remove("hover"));
box.addEventListener("mousedown",  (e) => console.log("mouse pressed"));
box.addEventListener("mouseup",    (e) => console.log("mouse released"));
box.addEventListener("mousemove",  (e) => {
    console.log(e.clientX, e.clientY);   // live mouse position
});
```
<!-- slide -->
**Keyboard Events**
```javascript
// On the document (captures all key presses):
document.addEventListener("keydown", (e) => {
    console.log(e.key);       // "Enter", "a", "ArrowUp", " ", etc.
    console.log(e.code);      // "KeyA", "Space", "ArrowUp" (physical key)
    console.log(e.ctrlKey);   // true if Ctrl held
    console.log(e.shiftKey);  // true if Shift held

    if (e.key === "Escape") {
        closeModal();
    }
    if (e.ctrlKey && e.key === "s") {
        e.preventDefault();   // stop browser save dialog
        saveData();
    }
});

// On a specific input:
const searchBox = document.querySelector("#search");
searchBox.addEventListener("keydown", (e) => {
    if (e.key === "Enter") performSearch();
});
```
<!-- slide -->
**Form & Input Events**
```javascript
const input = document.querySelector("#username");
const form  = document.querySelector("form");

// input — fires on every keystroke (live):
input.addEventListener("input", (e) => {
    console.log("Current value:", e.target.value);
    // Great for live search, character counters
});

// change — fires when user leaves the field after changing:
input.addEventListener("change", (e) => {
    console.log("Final value:", e.target.value);
});

// focus / blur:
input.addEventListener("focus", () => input.classList.add("active"));
input.addEventListener("blur",  () => input.classList.remove("active"));

// form submit:
form.addEventListener("submit", (e) => {
    e.preventDefault();
    const username = document.querySelector("#username").value;
    const password = document.querySelector("#password").value;
    console.log({ username, password });
});
```
<!-- slide -->
**Window & Document Events**
```javascript
// DOM fully loaded and parsed (best place to run your JS):
document.addEventListener("DOMContentLoaded", () => {
    console.log("DOM ready!");
    // Safe to query elements here
});

// Window fully loaded (images, stylesheets too):
window.addEventListener("load", () => {
    console.log("Everything loaded");
});

// Window resize:
window.addEventListener("resize", () => {
    console.log(`Window: ${window.innerWidth} × ${window.innerHeight}`);
});

// Scroll:
window.addEventListener("scroll", () => {
    console.log("Scrolled to:", window.scrollY);
});
```
````

---

## 4.10 — Event Delegation ⭐

Instead of adding a listener to **every** child element, add **one listener to the parent** and check which child triggered it. This is essential for dynamic lists where items are added/removed.

```javascript
// ❌ WRONG — attaching to each item individually:
const items = document.querySelectorAll(".todo-item");
items.forEach(item => {
    item.addEventListener("click", handleClick);
    // Problem: new items added dynamically WON'T have this listener!
});

// ✅ RIGHT — event delegation on parent:
const list = document.querySelector("#todo-list");

list.addEventListener("click", (e) => {
    // Check which element inside the list was actually clicked:
    if (e.target.classList.contains("todo-item")) {
        console.log("Todo clicked:", e.target.textContent);
        e.target.classList.toggle("completed");
    }

    if (e.target.classList.contains("delete-btn")) {
        e.target.parentElement.remove();
    }
});

// Now ANY item — including dynamically added ones — will work!
```

> [!IMPORTANT]
> Event delegation is **critical** when working with dynamic lists. It uses event bubbling: a click on a child bubbles up to the parent where your single listener catches it. You then use `e.target` to check what was actually clicked.

---

## 4.11 — Mini Project: Interactive Todo List

This ties everything together. The code goes in `day4/todo.html` — **read every line and understand it**.

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Todo App — Module 4 Project</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            font-family: 'Segoe UI', sans-serif;
            background: #0d0d14;
            color: #d4d4e8;
            display: flex;
            justify-content: center;
            padding: 40px 20px;
            min-height: 100vh;
        }
        .app { width: 100%; max-width: 480px; }
        h1 { color: #f7df1e; font-size: 28px; margin-bottom: 24px; }
        .input-row {
            display: flex;
            gap: 8px;
            margin-bottom: 24px;
        }
        input[type="text"] {
            flex: 1;
            padding: 12px 16px;
            background: #1a1a2e;
            border: 1px solid #252540;
            border-radius: 8px;
            color: #d4d4e8;
            font-size: 14px;
            outline: none;
        }
        input[type="text"]:focus { border-color: #a78bfa; }
        button.add-btn {
            padding: 12px 20px;
            background: #a78bfa;
            color: #0d0d14;
            border: none;
            border-radius: 8px;
            font-weight: 700;
            cursor: pointer;
            font-size: 14px;
        }
        button.add-btn:hover { background: #c4b5fd; }
        #todo-list { list-style: none; }
        .todo-item {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 14px 16px;
            background: #13131f;
            border: 1px solid #252540;
            border-radius: 8px;
            margin-bottom: 8px;
            cursor: pointer;
            transition: all 0.15s;
        }
        .todo-item:hover { border-color: #a78bfa; }
        .todo-item.done span { text-decoration: line-through; color: #555; }
        .todo-item.done { opacity: 0.6; }
        .todo-item span { flex: 1; font-size: 14px; }
        .delete-btn {
            background: none;
            border: none;
            color: #555;
            font-size: 18px;
            cursor: pointer;
            padding: 0 4px;
            line-height: 1;
        }
        .delete-btn:hover { color: #f87171; }
        .stats {
            margin-top: 16px;
            font-size: 13px;
            color: #555;
            text-align: center;
        }
    </style>
</head>
<body>
    <div class="app">
        <h1>📝 My Todos</h1>

        <div class="input-row">
            <input type="text" id="todo-input" placeholder="Add a new task..." />
            <button class="add-btn" id="add-btn">Add</button>
        </div>

        <ul id="todo-list"></ul>
        <p class="stats" id="stats">No tasks yet.</p>
    </div>

    <script>
        // ── State ────────────────────────────────
        let todos = [];
        let nextId = 1;

        // ── Selectors ────────────────────────────
        const input   = document.querySelector("#todo-input");
        const addBtn  = document.querySelector("#add-btn");
        const list    = document.querySelector("#todo-list");
        const stats   = document.querySelector("#stats");

        // ── Render ───────────────────────────────
        function render() {
            list.innerHTML = "";  // clear list

            todos.forEach(todo => {
                const li = document.createElement("li");
                li.classList.add("todo-item");
                if (todo.done) li.classList.add("done");
                li.dataset.id = todo.id;

                li.innerHTML = `
                    <span>${todo.text}</span>
                    <button class="delete-btn" data-id="${todo.id}">✕</button>
                `;
                list.append(li);
            });

            // Update stats:
            const done  = todos.filter(t => t.done).length;
            const total = todos.length;
            stats.textContent = total === 0
                ? "No tasks yet."
                : `${done} of ${total} completed`;
        }

        // ── Add Todo ─────────────────────────────
        function addTodo() {
            const text = input.value.trim();
            if (!text) return;           // don't add empty todos

            todos.push({ id: nextId++, text, done: false });
            input.value = "";            // clear input
            input.focus();               // keep focus on input
            render();
        }

        // ── Toggle Done ──────────────────────────
        function toggleTodo(id) {
            todos = todos.map(t =>
                t.id === id ? { ...t, done: !t.done } : t
            );
            render();
        }

        // ── Delete Todo ──────────────────────────
        function deleteTodo(id) {
            todos = todos.filter(t => t.id !== id);
            render();
        }

        // ── Event Listeners ──────────────────────

        // Add on button click:
        addBtn.addEventListener("click", addTodo);

        // Add on Enter key:
        input.addEventListener("keydown", (e) => {
            if (e.key === "Enter") addTodo();
        });

        // Event Delegation on the list — handles both toggle and delete:
        list.addEventListener("click", (e) => {
            const id = parseInt(e.target.closest("[data-id]")?.dataset.id);
            if (!id) return;

            if (e.target.classList.contains("delete-btn")) {
                deleteTodo(id);
            } else {
                toggleTodo(id);
            }
        });

        // ── Initial render ───────────────────────
        render();
    </script>
</body>
</html>
```

> [!TIP]
> **Patterns used in this project:**
> - **State array** (`todos`) as single source of truth
> - **Render function** that rebuilds the list from state on every change
> - **Event delegation** on `#todo-list` instead of individual items
> - `e.target.closest("[data-id]")` — safely finds the nearest ancestor with `data-id`
> - Spread `{ ...t, done: !t.done }` — immutable state update

---

## 4.12 — DOM Cheatsheet

| Task | Code |
|------|------|
| Select one element | `document.querySelector("#id")` |
| Select many elements | `document.querySelectorAll(".class")` |
| Get text | `el.textContent` |
| Set text | `el.textContent = "new text"` |
| Set HTML | `el.innerHTML = "<b>bold</b>"` |
| Get attribute | `el.getAttribute("href")` |
| Set attribute | `el.setAttribute("href", "url")` |
| Add class | `el.classList.add("active")` |
| Remove class | `el.classList.remove("active")` |
| Toggle class | `el.classList.toggle("active")` |
| Check class | `el.classList.contains("active")` |
| Set inline style | `el.style.color = "red"` |
| Create element | `document.createElement("div")` |
| Append to parent | `parent.append(child)` |
| Remove element | `el.remove()` |
| Add event listener | `el.addEventListener("click", fn)` |
| Stop form submit | `e.preventDefault()` |
| Get form input value | `input.value` |
| Get clicked element | `e.target` |

---

## 🎯 Module 4 Quiz

**Q1.** What is the DOM?

> **A:** The **Document Object Model** — a tree of objects the browser builds from your HTML. JS uses this tree to read and modify the page dynamically.

---

**Q2.** What is the difference between `textContent` and `innerHTML`?

> **A:** `textContent` returns/sets the raw text only — HTML tags are treated as plain text (safe). `innerHTML` returns/sets the HTML markup — tags are parsed and rendered (risky with user input).

---

**Q3.** Why should you never do `el.innerHTML = userInput`?

> **A:** **XSS (Cross-Site Scripting) attack.** If `userInput` contains `<script>...</script>`, it will execute. Always use `el.textContent = userInput` for user-provided strings.

---

**Q4.** What does `classList.toggle("active")` do?

> **A:** If the element has class `"active"`, it removes it. If it doesn't, it adds it. Perfect for on/off states like dark mode, dropdowns, and modals.

---

**Q5.** What is the difference between `querySelector` and `querySelectorAll`?

> **A:** `querySelector` returns the **first** matching element (or `null`). `querySelectorAll` returns a **NodeList of all** matching elements.

---

**Q6.** What is event delegation and why use it?

> **A:** Adding **one event listener to a parent** instead of individual listeners on each child. The event bubbles up from child to parent, where you check `e.target` to see what was clicked. Use it for dynamic lists where items are added/removed at runtime — new elements automatically inherit the parent's listener.

---

**Q7.** What does `e.preventDefault()` do?

> **A:** Stops the browser's **default action** for the event. For `submit` events, it prevents the page from reloading. For `click` on an `<a>`, it prevents navigation.

---

**Q8.** What is the difference between the `input` and `change` events on a text input?

> **A:** `input` fires **on every keystroke** (live, real-time). `change` fires **when the element loses focus** after the value changed. Use `input` for live search/validation, `change` for final value processing.

---

**Q9.** What does `e.target` refer to?

> **A:** The **specific element** that triggered the event — not necessarily the element you attached the listener to. Essential for event delegation.

---

**Q10.** How do you read a `data-user-id="42"` attribute in JS?

> **A:** `element.dataset.userId` — `data-` is stripped and the rest is converted to camelCase (`user-id` → `userId`).

---

## ✅ Homework Before Module 5

1. Open `day4/todo.html` in the browser — read the JS carefully, then try to **rebuild it from scratch** without looking
2. Add a **filter buttons** feature: All / Active / Completed (filter the `todos` array and re-render)
3. Add **localStorage** persistence: `localStorage.setItem("todos", JSON.stringify(todos))` on every change, and `JSON.parse(localStorage.getItem("todos"))` on load

---

## 🚀 Coming in Module 5 — Day 5

- **ES6+ features** — template literals review, destructuring in practice
- `let/const` block scope in depth
- **Promises** — what they are, `.then()`, `.catch()`, `.finally()`
- **async / await** — cleaner syntax for Promises
- **Fetch API** — making real HTTP requests to APIs
- Handling JSON responses
- Error handling with `try/catch`
- **Project:** Fetch real data from a public API and display it

> [!NOTE]
> Say **"Module 5"** when you're ready. Module 5 introduces **asynchronous JS** — the most important concept for building real web apps with APIs.
