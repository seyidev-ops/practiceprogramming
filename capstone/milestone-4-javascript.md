# Milestone 4 · Make FoodieHub Dynamic with JavaScript

**Module 2 · Weeks 5–7** · ⏱️ 10–14 hours · Uses: [Week 5](/course/module-2/week-05-js-basics.md), [Week 6](/course/module-2/week-06-js-dom.md), [Week 7](/course/module-2/week-07-modern-async-js.md)

## 🎯 Goal

Stop hard-coding restaurants in HTML. Keep all restaurants in **one data file** and let JavaScript **build the pages**: dropdowns, quick-search cards, search suggestions, **filtering + sorting + pagination**, a details page for *any* restaurant (`details.html?id=9`), an **order cart** with subtotal, **form validation**, and log in / sign up that remembers you (localStorage).

## 👀 What it should look like

🎥 **Demo:** [Milestone 4: suggestions, live filters, pagination, cart and validation (45 s)](/media/videos/capstone-m4-javascript-demo.mp4)

| Home (generated from data) | Filter (live results + count) | Phone |
|---|---|---|
| ![](/media/screenshots/capstone-m4-javascript-home.png) | ![](/media/screenshots/capstone-m4-javascript-filter.png) | ![](/media/screenshots/capstone-m4-javascript-home-phone.png) |

## 📁 Files

```text
m4-javascript/
├── index.html  filter.html  details.html   ← mostly EMPTY containers now (id="results", id="quickSearches"…)
├── style.css
├── data.js       ← all locations, meal types, cuisines and 16 restaurants with menus
├── common.js     ← shared: navbar, login/sign-up modals, helpers (getParam, money, cookies)
├── home.js       ← home page logic
├── filter.js     ← filter/sort/paginate logic
└── details.js    ← details + ordering logic
```

Load order at the bottom of each page: Bootstrap JS → `data.js` → `common.js` → the page's own script.

## 🪜 Steps

### Step 1 — The data file

Copy [`data.js`](/capstone/solutions/m4-javascript/data.js) into your project. Look at its shape: `FOODIEHUB_DATA = { locations, mealtypes, cuisines, restaurants }`. Each restaurant has `location_id`, `mealtype_ids`, `cuisine_ids`, `min_price`, `rating` and a `menu` array.

✅ **Check:** in the Console, `FOODIEHUB_DATA.restaurants.length` prints `16`.

### Step 2 — Home: build the dropdown and quick-search cards from data

In `index.html`, empty the `<select>` (keep one "Select a city" option) and replace the six cards with `<div class="row …" id="quickSearches"></div>`. In `home.js`:

```js
const { locations, mealtypes, restaurants } = FOODIEHUB_DATA;
locations.forEach((loc) => locationSelect.insertAdjacentHTML('beforeend',
  `<option value="${loc.location_id}">${loc.name}, ${loc.country}</option>`));

quickBox.innerHTML = mealtypes.map((meal) => `
  <div class="col"><a href="filter.html?mealtype=${meal.mealtype_id}" class="card quick-card …">
    <img src="${meal.image}" class="quick-img" alt="${meal.name}"> … </a></div>`).join('');
```

✅ **Check:** the page looks exactly as before — but now it's generated. Add a 7th meal type to `data.js` and watch it appear.

### Step 3 — Remember the city (sessionStorage) and add it to the links

On `change`, save the city with `sessionStorage.setItem('fh_location', value)` and rebuild the cards so their links become `filter.html?mealtype=1&location=3`.

### Step 4 — Search suggestions (typeahead)

On the search box's `input` event, filter restaurants by name (and city, if chosen) with `.toLowerCase().includes(text)`, take the first 5, and render them as a Bootstrap `list-group` under the box, each linking to `details.html?id=…`. Show "No restaurants found 😕" when empty.

✅ **Check:** choose Mumbai, type `va` → "Vada Pav Express" appears; click it → its details page.

### Step 5 — Filter page: one `state` object

```js
const state = {
  mealtype: Number(getParam('mealtype')) || null,
  location: getParam('location') || sessionStorage.getItem('fh_location') || '',
  cuisines: [], cost: '', sort: 1, page: 1,
};
```

Build the location options and cuisine checkboxes from data. Listen for `change` on the **whole form**, read it with `new FormData(form)` (`getAll('cuisine')` for checkboxes), update `state`, reset `page` to 1 and call `render()`.

### Step 6 — `applyFilters(list, state)` → filter, sort

A **pure function** (it doesn't touch the page — easy to test):

```js
function applyFilters(list, s) {
  let result = list.filter((r) => {
    if (s.mealtype && !r.mealtype_ids.includes(s.mealtype)) return false;
    if (s.location && r.location_id !== Number(s.location)) return false;
    if (s.cuisines.length && !r.cuisine_ids.some((id) => s.cuisines.includes(id))) return false;
    if (s.cost) { const [low, high] = s.cost.split('-').map(Number); if (r.min_price < low || r.min_price > high) return false; }
    return true;
  });
  return [...result].sort((a, b) => (a.min_price - b.min_price) * s.sort);
}
```

✅ **Check (in the Console):** `applyFilters(FOODIEHUB_DATA.restaurants, {mealtype:2, location:'', cuisines:[], cost:'', sort:1}).length` → `7`.

### Step 7 — `render()`: title, count, cards, pagination

- Title: `"Lunch places in Mumbai"` (look up names from the ids).
- `2` results per page: `matches.slice((page - 1) * 2, page * 2)`.
- Pagination buttons with `data-page="…"` and **one** click listener on the `<ul>` (event delegation).
- Empty state: "😕 No results. Try removing a filter."

✅ **Check:** Lunch → 7 found, 4 pages; tick "Chinese" → fewer results, back to page 1; "Price ↓" reverses the order.

### Step 8 — Details page for any restaurant

Read `?id=` with `getParam('id')`, `find` the restaurant, and build the carousel, heading, tabs (Overview: cuisines, cost, ★ rating; Contact: phone, address) with a template string. Show "Restaurant not found" for a bad id.

✅ **Check:** `details.html?id=1` and `details.html?id=14` show different restaurants.

### Step 9 — Ordering: cart + subtotal

Open a Bootstrap modal from "Place Online Order". Render the menu; each item has **Add**, or **− qty +** once added. Keep `const cart = {}` as `{ item_id: quantity }`. Subtotal with `reduce`. Disable "Pay Now" while the subtotal is 0.

### Step 10 — Delivery form validation

"Pay Now" switches the modal to a form (name, phone `pattern="[0-9]{10,13}"`, address `minlength="8"`). Use `form.checkValidity()` and Bootstrap's `was-validated` class for red/green feedback. If valid, push the order into `localStorage` (`fh_orders`) and show "🎉 Order placed!".

### Step 11 — Log in / Sign up (practice only)

In `common.js`, inject both modals into every page with a template string, validate them, and store users in `localStorage`. The navbar shows "Hi, Ada 👋 / Log out" when logged in.

> ⚠️ Storing passwords in localStorage is **only for practice**. In Milestone 6 the server stores a *hashed* password in MongoDB.

### Step 12 — A cookie

Set a `fh_last_visit` cookie with `document.cookie`. Find it in DevTools → **Application → Cookies**.

## 🧯 Common problems

| Problem | Fix |
|---|---|
| `FOODIEHUB_DATA is not defined` | `data.js` must load **before** the page script. |
| `Cannot read properties of null` | The script runs before the element exists, or the id is misspelt. Put scripts at the end of `<body>`. |
| Filters compare wrongly | Query-string and form values are **strings**. Convert with `Number()` before `===`. |
| Sorting changes the original data | `sort()` mutates — copy first: `[...list].sort(...)`. |
| Page reloads on submit | Call `event.preventDefault()` in the submit handler. |

## ☑️ Done when…

- [ ] Restaurant content is generated from `data.js` (no hard-coded cards)
- [ ] Search suggestions work and respect the chosen city
- [ ] Filter by meal type, city, cuisine (many), cost (one); sort both ways; paginate
- [ ] `details.html?id=N` works for every restaurant
- [ ] Cart add/remove with correct subtotal; validated delivery form; order saved in localStorage
- [ ] Log in / Sign up modals on every page; navbar greets the user
- [ ] No errors in the Console

## 💾 Commit

```bash
git add . && git commit -m "Milestone 4: dynamic FoodieHub with JavaScript (filters, cart, storage)" && git push
```

## 🔑 Reference solution

[`capstone/solutions/m4-javascript/`](/capstone/solutions/m4-javascript/) — [open the live page](/capstone/solutions/m4-javascript/index.html) — start reading at [`filter.js`](/capstone/solutions/m4-javascript/filter.js).

Next: ⭐ [Weather app mini project](/practice-projects/mini-2-weather-app/README.md), then [Milestone 5 — the backend →](/capstone/milestone-5-backend.md)
