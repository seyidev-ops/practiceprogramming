# Week 5 · JavaScript Basics

> 🧠 **JavaScript is the brain of the page.** HTML = the body, CSS = the clothes, JavaScript = the brain and muscles that make it move and react.

🎬 **Watch:** [JavaScript Course for Beginners – Your First Step to Web Development](https://www.youtube.com/watch?v=W6NZfCO5SIk)

## 1. Intro to JS — and why JS?

- It's the **only** programming language browsers understand natively.
- With **Node.js** it also runs on servers — so one language for the whole stack (that's why this class is "full stack JavaScript").
- It's the most used programming language in the world, with a huge job market.

## 2. Integration: adding JavaScript to a page

```html
<body>
  <h1 id="title">Hello</h1>

  <!-- ✅ external file, placed at the END of body (so the HTML exists before the script runs) -->
  <script src="app.js"></script>
</body>
```

Other options: inline `<script> … </script>`, or `<script src="app.js" defer></script>` in the `<head>` (`defer` = "wait until the HTML is loaded").

**Your playground:** open any page → DevTools → **Console**. Type `2 + 2` and press Enter. You can test any line of JavaScript there.

## 3. I/O statements (input and output)

```js
console.log('Hello from JavaScript!');   // write to the Console (developers use this ALL the time)
alert('Welcome to FoodieHub');            // a pop-up message
const name = prompt('What is your name?');// a pop-up that asks for text
const ok = confirm('Place this order?');  // OK / Cancel → true / false
document.getElementById('title').textContent = 'Hi ' + name;   // change the page
```

## 4. Variables: `let`, `const` and `var`

A variable is a **labelled box** that holds a value.

```js
const restaurantName = 'Suya Spot'; // const = can NOT be reassigned. ✅ Use by default.
let rating = 4.2;                   // let = CAN be reassigned. Use when the value changes.
rating = 4.5;
var old = 'avoid';                  // var = the old way (pre-2015). Function-scoped and "hoisted". Avoid.
```

| | `var` | `let` | `const` |
|---|---|---|---|
| Reassign? | yes | yes | **no** |
| Scope | function | block `{ }` | block `{ }` |
| Use today? | no | yes, when value changes | **yes, by default** |

Naming rules: start with a letter, `_` or `$`; no spaces; case-sensitive. Use **camelCase**: `costForTwo`.

## 5. Data types

```js
const name = 'Mama Put';        // String  (text)
const price = 12.5;             // Number  (whole or decimal)
const isOpen = true;            // Boolean (true / false)
let discount;                   // undefined (no value yet)
const owner = null;             // null (intentionally empty)
const cuisines = ['African', 'Fast Food'];         // Array  (a list)
const restaurant = { name: 'Mama Put', price: 12 };// Object (named values)

typeof price;   // "number"
```

## 6. Operators

```js
// Arithmetic
5 + 2   // 7      5 - 2  // 3     5 * 2 // 10    5 / 2 // 2.5    5 % 2 // 1 (remainder)   2 ** 3 // 8
let count = 0; count++; count += 5;

// Comparison — always use === and !== (strict: checks value AND type)
5 === 5      // true
5 === '5'    // false  (number vs string)
5 == '5'     // true   ← loose ==, converts types. Avoid it.
price > 10   price <= 20   price !== 0

// Logical
isOpen && price < 20   // AND: both must be true
isVeg || isVegan       // OR: at least one true
!isOpen                // NOT: flips true/false

// String joining
'Cost: $' + price
```

## 7. Conditional statements

```js
const price = 18;

if (price < 10) {
  console.log('Cheap eats');
} else if (price <= 30) {
  console.log('Mid-range');
} else {
  console.log('Fine dining');
}

switch (mealtype) {
  case 1: label = 'Breakfast'; break;
  case 2: label = 'Lunch'; break;
  default: label = 'Other';
}
```

### Ternary operator — a one-line if/else

```js
const label = isOpen ? 'Open now' : 'Closed';
//            condition ? value if true : value if false
```

**Truthy and falsy:** in an `if`, these count as false: `false`, `0`, `''` (empty text), `null`, `undefined`, `NaN`. Everything else is true.

## 8. Loops

```js
for (let i = 1; i <= 5; i++) {        // start; keep going while; step
  console.log('Page', i);
}

let tries = 0;
while (tries < 3) { tries++; }        // repeat while a condition is true

const cities = ['Lagos', 'Mumbai'];
for (const city of cities) {          // ✅ easiest way to loop over an array
  console.log(city);
}

const r = { name: 'Suya Spot', rating: 4.2 };
for (const key in r) {                // loop over an object's keys
  console.log(key, r[key]);
}
```

`break` stops a loop early; `continue` skips to the next round.

## 9. Functions

A function is a **reusable recipe**: give it ingredients (parameters), get a result (return value).

```js
function costPerPerson(total, people) {
  return total / people;
}
costPerPerson(30, 3);  // 10

// Default parameters
function greet(name = 'friend') { return `Hello, ${name}!`; }
greet();           // "Hello, friend!"

// Arrow function (shorter, modern) — more in Week 7
const double = (n) => n * 2;
```

## 10. The Math object

```js
Math.round(4.6)     // 5        Math.floor(4.9)  // 4      Math.ceil(4.1) // 5
Math.max(3, 9, 1)   // 9        Math.min(3, 9, 1)// 1      Math.abs(-7)   // 7
Math.random()       // a random number from 0 to just under 1
Math.floor(Math.random() * 6) + 1   // a dice roll: 1–6
(12.345).toFixed(2) // "12.35" — great for money
```

## 11. The Date object

```js
const now = new Date();
now.getFullYear();         // 2026
now.getMonth();            // 0–11  (January is 0!)
now.getDate();             // day of the month
now.toLocaleDateString();  // "29/11/2026" (depends on your country)
now.toISOString();         // "2026-11-29T21:00:00.000Z" — good for saving
const orderedAt = new Date('2026-01-15');
```

## 12. Objects and classes

```js
// An object literal
const restaurant = {
  name: 'Suya Spot',
  rating: 4.2,
  cuisines: ['African'],
  describe() {                       // a function inside an object = a "method"
    return `${this.name} (${this.rating}★)`;
  },
};
restaurant.name;          // dot notation
restaurant['rating'];     // bracket notation
restaurant.isOpen = true; // add a property
restaurant.describe();

// A class = a blueprint for making many similar objects
class MenuItem {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }
  priceWithTax(rate = 0.1) {
    return +(this.price * (1 + rate)).toFixed(2);
  }
}
const dosa = new MenuItem('Masala Dosa', 3);
dosa.priceWithTax();   // 3.3
```

## ✍️ Exercises (do them in the Console or a file)

1. Write `isAdult(age)` that returns `true` for 18+.
2. Print the numbers 1–20, but print "Fizz" for multiples of 3, "Buzz" for multiples of 5, "FizzBuzz" for both.
3. Create an object for your favourite restaurant with a `describe()` method.
4. Write a `class Order` with `items` and a `total()` method.

Practice project: [P5 · Tip calculator](/practice-projects/p05-tip-calculator/README.md)

## ✅ Checklist

- [ ] I add JS with `<script src>` and use the Console
- [ ] I know when to use `const` vs `let`, and why to avoid `var`
- [ ] I can write if/else, ternaries, loops and functions
- [ ] I can create objects and a class
