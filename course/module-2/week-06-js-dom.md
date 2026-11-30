# Week 6 · Arrays, Strings, the DOM and Forms

🎥 **Code-along:** [Fill a dropdown from data and react to the user's choice (DOM manipulation)](/media/videos/codealong-03-javascript-dom.mp4)

## 1. Arrays and array operations

An array is an **ordered list**. Positions ("indexes") start at **0**.

```js
const cities = ['Lagos', 'Nairobi', 'Mumbai'];
cities[0];            // 'Lagos'
cities.length;        // 3
cities.push('London');      // add to the end
cities.pop();               // take the last one off
cities.unshift('Accra');    // add to the start
cities.shift();             // take the first one off
cities.includes('Mumbai');  // true
cities.indexOf('Mumbai');   // 2
cities.slice(0, 2);         // ['Lagos', 'Nairobi']  (copy of a part)
cities.join(', ');          // 'Lagos, Nairobi, Mumbai'
```

### The "big five" array methods (you will use these every day)

```js
const restaurants = [
  { name: 'Mama Put Kitchen', city: 'Lagos', cost: 12, rating: 4.5 },
  { name: 'Vada Pav Express', city: 'Mumbai', cost: 4, rating: 4.0 },
  { name: 'Brick Lane Curry', city: 'London', cost: 32, rating: 4.5 },
];

restaurants.forEach((r) => console.log(r.name));                 // do something for each
const names = restaurants.map((r) => r.name);                    // transform each → new array
const cheap = restaurants.filter((r) => r.cost < 20);            // keep only some → new array
const first = restaurants.find((r) => r.city === 'Mumbai');      // the first match (or undefined)
const total = restaurants.reduce((sum, r) => sum + r.cost, 0);   // boil down to one value → 48

restaurants.some((r) => r.rating > 4.4);   // true if ANY match
restaurants.every((r) => r.cost > 1);      // true if ALL match
[...restaurants].sort((a, b) => a.cost - b.cost);   // sort by cost (copy first: sort changes the array)
```

> 🧠 **map** = "turn every apple into apple juice". **filter** = "keep only the red apples". **reduce** = "put all the apples on a scale and get one number".

## 2. Strings and string operations

```js
const s = '  Brick Lane Curry  ';
s.trim();                  // 'Brick Lane Curry'  (no spaces at either end)
s.toLowerCase();           // '  brick lane curry  '
s.toUpperCase();
s.trim().length;           // 16
s.includes('Lane');        // true
s.trim().startsWith('Brick');
s.replace('Curry', 'Grill');
'a,b,c'.split(',');        // ['a', 'b', 'c']
'Suya'.charAt(0);          // 'S'
'Suya'.slice(1, 3);        // 'uy'
```

### Template strings (backticks)

```js
const name = 'Suya Spot', cost = 9;
const msg = `${name} costs about $${cost} for two`;   // ✅ easier than 'a' + b + 'c'
const card = `
  <div class="card">
    <h3>${name}</h3>
  </div>`;                                            // multi-line text is fine
```

## 3. DOM manipulation

> 🧠 When the browser loads your HTML, it builds a **family tree** of all the elements, called the **DOM** (Document Object Model). JavaScript can **find**, **change**, **add** and **take away** branches of this tree — and the page updates instantly.

```text
document
 └── html
      ├── head ── title
      └── body
           ├── h1#title
           ├── select#city
           └── ul#list
                ├── li
                └── li
```

🎬 **Watch:** [JavaScript DOM Crash Course - Part 1](https://www.youtube.com/watch?v=0ik6X4DJKCc)

### Find elements

```js
const title = document.getElementById('title');           // by id
const firstCard = document.querySelector('.card');        // first match of ANY CSS selector
const allCards = document.querySelectorAll('.card');      // ALL matches (a list you can forEach)
```

### Change them

```js
title.textContent = 'Breakfast places';                   // change text (safe)
title.innerHTML = 'Breakfast <em>places</em>';            // change HTML (careful with user input!)
title.style.color = 'red';                                // inline style
title.classList.add('active');                            // add / take off / toggle a CSS class ✅
title.classList.toggle('hidden');
document.querySelector('img').src = 'images/pizza.jpg';   // change an attribute
input.value;                                              // read what the user typed
```

### Create and add (and take away)

```js
const li = document.createElement('li');
li.textContent = 'Suya Spot';
document.getElementById('list').appendChild(li);

list.insertAdjacentHTML('beforeend', `<li>${name}</li>`); // quick way to add HTML
li.remove();                                              // takes the element off the page
```

## 4. Events: reacting to the user

```js
const button = document.querySelector('#orderBtn');
button.addEventListener('click', () => {
  console.log('Clicked!');
});

input.addEventListener('input', () => console.log(input.value));    // every key press
select.addEventListener('change', () => console.log(select.value)); // a new option chosen
form.addEventListener('submit', (event) => {
  event.preventDefault();      // ⚠️ stop the browser from reloading the page
  // ...handle the form...
});
document.addEventListener('DOMContentLoaded', start);   // run when the HTML is ready
```

### Event delegation (one listener for many buttons)

```js
// Instead of adding a listener to every "+" button, add ONE to their parent:
menu.addEventListener('click', (event) => {
  const id = event.target.dataset.add;     // reads data-add="..." from the clicked button
  if (id) addToCart(id);
});
```

## 5. Form validation

**Step 1 — free HTML validation:** `required`, `type="email"`, `minlength="6"`, `pattern="[0-9]{10}"`, `min`, `max`.

**Step 2 — JavaScript validation** for custom rules and nice messages:

```js
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const phone = form.phone.value.trim();
  const error = document.getElementById('error');

  if (!/^[0-9]{10,13}$/.test(phone)) {          // a "regular expression": 10 to 13 digits
    error.textContent = 'Phone number must be 10 to 13 digits';
    form.phone.classList.add('is-invalid');      // Bootstrap's red border
    return;
  }
  error.textContent = '';
  // ✅ valid: save or send the data
});

// Or let the browser check, and Bootstrap style it:
if (!form.checkValidity()) { form.classList.add('was-validated'); return; }
```

> ⚠️ Browser validation is for **user experience** only. A determined user can bypass it, so the **server must validate again** (Module 3).

## 6. Query strings

The part of a URL after `?` carries small bits of data between pages:

```text
filter.html?mealtype=1&location=3
            └────────┬──────────┘
          key=value pairs joined with &
```

```js
const params = new URLSearchParams(window.location.search);
params.get('mealtype');   // '1'  (always text — use Number() for numbers)
params.get('location');   // '3'

// building one:
const qs = new URLSearchParams({ mealtype: 1, location: 3 }).toString();  // "mealtype=1&location=3"
window.location.href = `filter.html?${qs}`;
```

FoodieHub's Quick Search cards link to `filter.html?mealtype=…` and the filter page reads it.

## 7. Debug JavaScript using the browser

1. **Console** tab: errors in red with a file and line number — click it to jump to the code.
2. `console.log(value)`, `console.table(arrayOfObjects)` (prints a neat table!).
3. **Sources** tab → open your file → click a line number to set a **breakpoint**. Reload: the code **pauses** there and you can hover variables to see their values, then step forward line by line with <kbd>F10</kbd>.
4. Write `debugger;` in your code to pause there automatically when DevTools is open.

🎬 **Watch:** [Chrome DevTools Complete Course - Learn to debug your frontend code](https://www.youtube.com/watch?v=Y3u2groOG-A)

## ✍️ Exercises

1. Given the `restaurants` array above, show the names of restaurants under $20 in a `<ul>`.
2. Add a text box that filters that list as you type (use the `input` event and `.toLowerCase().includes()`).
3. Make a "dark mode" button that toggles a class on `<body>`.
4. Build a form that refuses to submit unless the email contains `@` and the password is 8+ characters, showing a red message.

Practice: [P6 · To-do list](/practice-projects/p06-todo-list/README.md) and [P7 · Quiz app](/practice-projects/p07-quiz-app/README.md).

## ✅ Checklist

- [ ] I can use map, filter, find and reduce
- [ ] I can find elements, change them and create new ones
- [ ] I can listen for click, input, change and submit
- [ ] I can read a query string
- [ ] I've set a breakpoint in the Sources tab
