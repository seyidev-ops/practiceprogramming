# Week 7 · Modern JavaScript (ES6+) and Async Code

This week covers the "modern" features that every job posting means when it says *ES6*, plus **asynchronous** code — how JavaScript waits for slow things like the internet without freezing the page.

🎬 **Watch:** [ES6 Tutorial: Learn Modern JavaScript in 1 Hour](https://www.youtube.com/watch?v=NCwa_xi0Uuc)

## 1. ES5 vs ES6 — what changed?

**ES** = ECMAScript, the official name of the JavaScript standard. **ES5** (2009) is "old JavaScript". **ES6** (2015, also called ES2015) was a huge upgrade. Since then a smaller update comes every year (ES2016, ES2017…).

| Feature | ES5 (old) | ES6+ (modern) |
|---|---|---|
| Variables | `var x = 1;` | `let x = 1; const y = 2;` |
| Functions | `function (a) { return a * 2; }` | `(a) => a * 2` |
| Strings | `'Hi ' + name + '!'` | `` `Hi ${name}!` `` |
| Default values | `name = name \|\| 'friend';` | `function greet(name = 'friend')` |
| Pull values out | `var n = obj.name; var p = obj.price;` | `const { name, price } = obj;` |
| Copy/merge | `Object.assign({}, a, b)` | `{ ...a, ...b }` |
| Classes | constructor functions + prototypes | `class MenuItem { … }` |
| Modules | one big global script | `import` / `export` |
| Async | callbacks | Promises, `async`/`await` |

## 2. `let`, `var` and `const` (revisited: scope)

```js
if (true) {
  var a = 1;   // var ignores the { } block — leaks out
  let b = 2;   // let and const stay inside the { } block
}
console.log(a); // 1
console.log(b); // ❌ ReferenceError: b is not defined
```

## 3. Template strings

Covered in Week 6 — backticks with `${ }` and multi-line support.

## 4. Arrow functions and concise functions

```js
// Regular function
function add(a, b) { return a + b; }

// Arrow function
const add2 = (a, b) => { return a + b; };

// Concise arrow: one expression → the "return" is automatic
const add3 = (a, b) => a + b;
const square = n => n * n;               // one parameter: brackets optional
const makeItem = (name) => ({ name });   // returning an object: wrap it in ( )

// Concise METHOD syntax inside objects
const cart = {
  items: [],
  add(item) { this.items.push(item); },  // instead of add: function (item) { … }
};
```

## 5. Default parameters

```js
function paginate(list, page = 1, perPage = 2) {
  const start = (page - 1) * perPage;
  return list.slice(start, start + perPage);
}
paginate(restaurants);        // page 1, 2 per page
paginate(restaurants, 3);     // page 3
```

## 6. The `this` keyword

`this` means **"the object that is calling this function right now"**.

```js
const restaurant = {
  name: 'Suya Spot',
  describe() { return `I am ${this.name}`; },   // this = restaurant
};
restaurant.describe();   // "I am Suya Spot"

const fn = restaurant.describe;
fn();                    // ❌ "I am undefined" — called on its own, `this` is lost

button.addEventListener('click', function () {
  console.log(this);     // the button that was clicked
});
```

**Arrow functions don't have their own `this`** — they use the `this` of the code around them. That makes them perfect for callbacks inside methods:

```js
const timer = {
  seconds: 0,
  start() {
    setInterval(() => { this.seconds++; }, 1000);   // ✅ `this` is still `timer`
  },
};
```

## 7. IIFE (Immediately Invoked Function Expression)

A function that **runs as soon as it's defined**. Before ES6 modules it was the main way to keep variables private.

```js
(function () {
  const secret = 'only visible in here';
  console.log('I ran immediately!');
})();

(async () => {                // modern use: run async code at the top level
  const data = await fetch('/api/locations').then((r) => r.json());
})();
```

## 8. Object (and array) destructuring

"Unpack" values into variables in one line:

```js
const restaurant = { name: 'Suya Spot', city: 'Lagos', rating: 4.2 };
const { name, rating } = restaurant;                   // name = 'Suya Spot', rating = 4.2
const { city: town = 'Unknown' } = restaurant;         // rename + default value

function card({ name, rating }) {                      // destructure right in the parameters
  return `${name} ${rating}★`;
}

const [first, second] = ['Lagos', 'Mumbai'];           // arrays: by position
const [count, setCount] = useState(0);                 // you'll see this in React!
```

## 9. Spread and rest operators (`...`)

The same three dots do two opposite jobs:

```js
// SPREAD = "unpack" an array/object
const a = [1, 2], b = [3, 4];
const all = [...a, ...b];                              // [1, 2, 3, 4]
const copy = [...a];                                   // a copy, not the same array
const base = { name: 'Suya Spot', rating: 4.2 };
const updated = { ...base, rating: 4.5 };              // copy + change one field (React uses this a lot)
Math.max(...[3, 9, 1]);                                // 9

// REST = "pack up the rest" into an array/object
function total(...prices) { return prices.reduce((s, p) => s + p, 0); }
total(3, 4, 5);                                        // 12
const { password, ...safeUser } = user;                // safeUser = everything except password
```

## 10. Hoisting

Before running your code, JavaScript **moves declarations to the top** of their scope ("hoisting"):

```js
sayHi();                       // ✅ works: function declarations are hoisted completely
function sayHi() { console.log('Hi'); }

console.log(x);                // undefined (var is hoisted but its VALUE isn't)
var x = 5;

console.log(y);                // ❌ ReferenceError: let/const are in the "temporal dead zone"
let y = 5;
```

🎬 **Watch:** [Understanding JS Hoisting (EASY Explanation)](https://www.youtube.com/watch?v=QEayOiHzrFM)

## 11. Callback functions

A **callback** is a function you pass to another function, to be called later.

```js
[3, 1, 2].sort((a, b) => a - b);                  // the arrow is a callback
button.addEventListener('click', handleClick);    // handleClick is a callback
setTimeout(() => console.log('2 seconds later'), 2000);
```

**Synchronous** code runs line by line. **Asynchronous** code says "start this, and call me back when it's done" — so the page doesn't freeze while waiting. Too many nested callbacks become hard to read ("callback hell"):

```js
getUser(id, (user) => {
  getOrders(user, (orders) => {
    getMenu(orders[0], (menu) => { /* 😵 */ });
  });
});
```

Promises fix this.

## 12. Promises

> 🧠 A **Promise** is like the buzzer a restaurant gives you when you order. It's *pending* while the food is being made; then it either buzzes **fulfilled** (food ready → `.then`) or **rejected** (kitchen ran out → `.catch`).

```js
fetch('https://api.example.com/restaurants')     // returns a Promise
  .then((response) => response.json())           // another Promise
  .then((data) => console.log(data))
  .catch((error) => console.error('Failed:', error))
  .finally(() => console.log('Done either way'));

// Making your own
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Run several at once and wait for all of them
const [locations, mealtypes] = await Promise.all([getLocations(), getMealTypes()]);
```

## 13. Async / await — promises that read like normal code

```js
async function loadRestaurants() {
  try {
    const response = await fetch('/api/restaurants');   // wait here (without freezing the page)
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    render(data);
  } catch (error) {
    showMessage('Could not load restaurants 😕');
  }
}
```

- `await` can only be used inside an `async` function (or at the top level of a module).
- Always wrap in `try/catch` — networks fail.
- `fetch` only rejects on network errors, **not** on 404/500 — check `response.ok`.

🎬 **Watch:** [Callbacks, Promises, Async Await | JavaScript Fetch API Explained](https://www.youtube.com/watch?v=VmQ6dHvnKIM)

## 14. Cookies, sessionStorage and localStorage

All three let the **browser** remember small pieces of data.

| | Cookies | sessionStorage | localStorage |
|---|---|---|---|
| Size | ~4 KB | ~5 MB | ~5 MB |
| Lasts | until its expiry date | until the tab closes | forever (until cleared) |
| Sent to the server automatically? | **Yes**, with every request | No | No |
| Typical use | login sessions, tracking | one-visit data (the chosen city) | preferences, cart, saved cities |

```js
// localStorage / sessionStorage store TEXT, so convert objects with JSON
localStorage.setItem('cart', JSON.stringify({ 901: 2 }));
const cart = JSON.parse(localStorage.getItem('cart') || '{}');
localStorage.removeItem('cart');
sessionStorage.setItem('fh_location', '3');

// Cookies
document.cookie = 'theme=dark; max-age=2592000; path=/';   // 30 days
document.cookie;                                          // "theme=dark; other=1"
```

> ⚠️ **Never store passwords or secret data** in any of these — any JavaScript on the page can read them. Login tokens in real apps go in secure, `HttpOnly` cookies set by the server, or are kept short-lived.

🎬 **Watch:** [JavaScript Cookies vs Local Storage vs Session Storage](https://www.youtube.com/watch?v=GihQAC1I39Q)

## 15. Modules: `import` and `export`

```js
// math.js
export const add = (a, b) => a + b;
export default function multiply(a, b) { return a * b; }

// app.js
import multiply, { add } from './math.js';
```

In HTML: `<script type="module" src="app.js"></script>`. React and Node use modules everywhere.

## 16. Data structures & algorithms: the basics

Interviews often include a small coding problem. You don't need a computer-science degree — you need practice with arrays, strings and objects.

🎬 **Watch:** [JavaScript Algorithms and Data Structures playlist (Codevolution)](https://www.youtube.com/playlist?list=PLC3y8-rFHvwjPxNAKvZpdnsr41E0fCMMP)

**Big-O in one minute:** how the work grows as the input grows. `O(1)` = instant (look up `obj[key]`), `O(n)` = look at each item once (a loop), `O(n²)` = a loop inside a loop (slow for big lists).

| Structure | JavaScript | Good for |
|---|---|---|
| Array | `[]` | ordered lists |
| Object / Map | `{}` / `new Map()` | look-ups by key in O(1) |
| Set | `new Set()` | unique values |
| Stack (last in, first out) | array with `push` / `pop` | undo, browser back button |
| Queue (first in, first out) | array with `push` / `shift` | orders waiting to be cooked 🍳 |

**Practise these classic problems** (write them yourself, then compare with a friend or the internet):

```js
// 1. Reverse a string
const reverse = (s) => s.split('').reverse().join('');

// 2. Is it a palindrome? ("level", "racecar")
const isPalindrome = (s) => { const t = s.toLowerCase().replace(/[^a-z0-9]/g, ''); return t === reverse(t); };

// 3. Find the largest number without Math.max
function largest(nums) { let max = nums[0]; for (const n of nums) if (n > max) max = n; return max; }

// 4. Count how many times each word appears (an object as a "hash map")
function wordCount(text) {
  const counts = {};
  for (const w of text.toLowerCase().split(/\s+/)) counts[w] = (counts[w] || 0) + 1;
  return counts;
}

// 5. Remove duplicates
const unique = (arr) => [...new Set(arr)];

// 6. Two-sum: indexes of two numbers that add up to a target (O(n) with a Map)
function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    if (seen.has(target - nums[i])) return [seen.get(target - nums[i]), i];
    seen.set(nums[i], i);
  }
  return null;
}

// 7. FizzBuzz, 8. Factorial (loop and recursion), 9. Fibonacci, 10. Binary search
```

More practice: [freeCodeCamp algorithm challenges](https://www.freecodecamp.org/learn), [Exercism JavaScript track](https://exercism.org/tracks/javascript), and "easy" problems on [LeetCode](https://leetcode.com/problemset/).

## ✍️ Exercises

1. Rewrite three ES5-style functions from Week 5 as arrow functions with destructuring.
2. Write `async function getJoke()` that fetches `https://official-joke-api.appspot.com/random_joke` and shows the setup and punchline on the page, with a loading message and an error message.
3. Save a "favourite restaurants" list in localStorage and show it again after refresh.

Then: ⭐ [Mini project — Weather app](/practice-projects/mini-2-weather-app/README.md)

## 🏆 Capstone

→ **[Milestone 4: Make FoodieHub dynamic with JavaScript](/capstone/milestone-4-javascript.md)**

## ✅ Checklist

- [ ] I can explain 5 differences between ES5 and ES6
- [ ] I use arrow functions, destructuring and spread naturally
- [ ] I can explain `this`, hoisting and callbacks
- [ ] I can fetch data with async/await and handle errors
- [ ] I know when to use localStorage, sessionStorage and cookies
- [ ] I've solved at least 5 of the classic problems
