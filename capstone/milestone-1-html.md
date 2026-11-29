# Milestone 1 · Build the Static FoodieHub Pages with HTML

**Module 1 · Week 1** · ⏱️ 4–6 hours · Uses: [Week 1: HTML](/course/module-1/week-01-html.md)

## 🎯 Goal

Three linked HTML pages — **Home**, **Filter** and **Details** — with all the content in place. **No CSS yet**: it will look plain, and that's correct!

## 👀 What it should look like

🎥 **Demo:** [Milestone 1 walkthrough (20 s)](/media/videos/capstone-m1-html-demo.mp4)

| `index.html` | `filter.html` | `details.html` |
|---|---|---|
| ![](/media/screenshots/capstone-m1-html-home.png) | ![](/media/screenshots/capstone-m1-html-filter.png) | ![](/media/screenshots/capstone-m1-html-details.png) |

Plain black text, blue links and default form controls — exactly like the screenshots.

## 🪜 Steps

### Step 1 — Create the project

```bash
mkdir foodiehub && cd foodiehub
mkdir images
git init
code .
```

Download the images from [`capstone/solutions/m1-html/images`](/capstone/solutions/m1-html/images/) (or use your own food photos from a free site like [Unsplash](https://unsplash.com/) — save them in `images/`).

✅ **Check:** your folder has an `images` folder with pictures in it.

### Step 2 — Home page skeleton

Create `index.html`, type `!` + <kbd>Tab</kbd> in VS Code, set the `<title>` to `FoodieHub | Find the best food near you` and add a `<meta name="description">`.

✅ **Check:** open with Live Server — the browser tab shows your title.

### Step 3 — The hero (header) section

Inside `<body>`, add a `<header>` with:

1. a `<nav>` with a "Get the App" link and "Log in" / "Sign up" links,
2. the logo (just the text `e!` in a `<div>` for now),
3. an `<h1>`: *Find the best restaurants, cafés and bars*,
4. a `<form action="filter.html">` with a `<select>` of cities (Lagos, Nairobi, Mumbai, London) and an `<input type="text" placeholder="Search for restaurants">`.

✅ **Check:** you can open the dropdown and type in the search box.

### Step 4 — Quick Searches

Below the header, in a `<main>`:

```html
<h2>Quick Searches</h2>
<p>Discover restaurants by type of meal</p>
<a href="filter.html?mealtype=1">
  <img src="images/meal-breakfast.svg" alt="Breakfast">
  <h3>Breakfast</h3>
  <p>Start your day with a hearty breakfast</p>
</a>
<!-- …repeat for Lunch (2), Dinner (3), Snacks (4), Drinks (5), Nightlife (6) -->
```

Wrap each card in a `<div class="quick-card">` / `<a class="quick-card">` — the classes don't do anything yet, but next week's CSS will use them.

✅ **Check:** 6 images with titles; clicking one opens `filter.html` (a blank page for now, or "file not found" — that's fine until Step 6).

### Step 5 — Footer

Add `<footer><p>&copy; 2026 FoodieHub</p></footer>`.

### Step 6 — The Filter page

Create `filter.html` with:

1. a small header with the logo linking back to `index.html`,
2. `<h1>Breakfast places in Mumbai</h1>`,
3. an `<aside>` **filter panel**: a location `<select>`, **checkboxes** for 5 cuisines (African, Indian, Chinese, Italian, Fast Food), **radio buttons** for cost (Less than $10, $10–$20, $20–$30, $30–$50, $50+) and for sort (Price low→high, high→low). Use `<label>` around each input.
4. a `<section>` with **two result cards**. Each card: an image, the restaurant name as a link to `details.html`, the area, the address, an `<hr>`, and a small `<table>` with *CUISINES* and *COST FOR TWO*.
5. a pagination `<nav>` with links `<  1  2  3  >`.

✅ **Check:** ticking checkboxes allows many; within one radio group you can pick only one. (If you can pick two radios, their `name` attributes don't match.)

### Step 7 — The Details page

Create `details.html` with: the header, a big image, a "Click to see Image Gallery" `<button>`, the restaurant name in an `<h1>`, a **Place Online Order** `<button>`, two links "Overview" and "Contact" (pointing at `#overview` and `#contact`), then two `<section>`s with those ids: *About this place / Cuisine / Average Cost* and *Phone Number / Address* (use the `<address>` tag).

✅ **Check:** clicking "Contact" jumps down to the contact section.

## 🧯 Common problems

| Problem | Fix |
|---|---|
| Image shows a broken icon | Path or file-name typo. `images/meal-lunch.svg` must match the real file name exactly (case too). |
| Can select two radio buttons | Give radios in the same group the **same** `name`. |
| Clicking a label does nothing | The label's `for` must equal the input's `id` (or wrap the input inside the label). |
| Page shows raw code | The file must end in `.html`, not `.html.txt`. Turn on "show file extensions" in Windows. |

## ☑️ Done when…

- [ ] Three pages, linked to each other (home → filter → details → home)
- [ ] Home: nav, logo, heading, city dropdown, search box, 6 quick-search cards, footer
- [ ] Filter: location select, 5 cuisine checkboxes, cost radios, sort radios, 2 result cards with a table each, pagination
- [ ] Details: image, name, order button, Overview/Contact sections
- [ ] Every image has an `alt`; the HTML is indented neatly
- [ ] Validated with <https://validator.w3.org/#validate_by_input> (paste your code — fix red errors)

## 💾 Commit

```bash
git add .
git commit -m "Milestone 1: static FoodieHub pages in HTML"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/foodiehub.git
git push -u origin main
```

## 🔑 Reference solution

[`capstone/solutions/m1-html/`](/capstone/solutions/m1-html/) — [open the live page](/capstone/solutions/m1-html/index.html)

Next: [Milestone 2 — Style with CSS →](/capstone/milestone-2-css.md)
