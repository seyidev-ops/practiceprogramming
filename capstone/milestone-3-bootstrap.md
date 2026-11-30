# Milestone 3 · Make FoodieHub Responsive with Bootstrap

**Module 1 · Weeks 3–4** · ⏱️ 6–8 hours · Uses: [Weeks 3–4: Bootstrap](/course/module-1/week-03-04-bootstrap.md)

## 🎯 Goal

Rebuild the three pages with **Bootstrap 5** so they work beautifully on phones, tablets and desktops, and add interactive components: a collapsing navbar, **Log in / Sign up modals**, a **carousel** and **tabs**. Your own `style.css` shrinks to ~40 lines of brand styling.

## 👀 What it should look like

🎥 **Demo:** [Milestone 3: modals, collapsing navbar, phone layout, carousel and tabs (25 s)](/media/videos/capstone-m3-bootstrap-demo.mp4)

| Desktop home | Phone home | Filter | Details |
|---|---|---|---|
| ![](/media/screenshots/capstone-m3-bootstrap-home.png) | ![](/media/screenshots/capstone-m3-bootstrap-home-phone.png) | ![](/media/screenshots/capstone-m3-bootstrap-filter.png) | ![](/media/screenshots/capstone-m3-bootstrap-details.png) |

## 🪜 Steps

### Step 1 — Add Bootstrap to all three pages

In `<head>`: Bootstrap CSS, Bootstrap Icons, then **your** `style.css` (so you can override). Before `</body>`: `bootstrap.bundle.min.js`. (Exact lines in the [lesson](/course/module-1/week-03-04-bootstrap.md#5-include-bootstrap-in-html-using-a-cdn).)

✅ **Check:** the font changes to Bootstrap's system font — it's loaded.

### Step 2 — Navbar that collapses on phones

Use `navbar navbar-expand-md navbar-dark`, a `navbar-toggler` button and a `collapse navbar-collapse` div holding **Log in** and **Sign up** buttons. On the home page make the navbar `position-absolute w-100` so it floats over the hero.

✅ **Check:** narrow the window below 768px — the buttons hide behind a ☰ icon that opens them.

### Step 3 — Hero with the grid

Put the dropdown and search box in a `row g-2 justify-content-center` with columns `col-12 col-md-4 col-lg-3` and `col-12 col-md-6 col-lg-5`. Use `form-select form-select-lg` and an `input-group input-group-lg` with a search icon (`bi bi-search`).

✅ **Check:** side by side on a laptop, stacked on a phone.

### Step 4 — Quick search cards with `row-cols`

`<div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">`, each card `card h-100 flex-row overflow-hidden`.

✅ **Check:** 3 per row on a laptop, 2 on a tablet, 1 on a phone.

### Step 5 — Log in and Sign up modals

Two `modal fade` blocks with forms (`form-label`, `form-control`), opened by `data-bs-toggle="modal" data-bs-target="#loginModal"`.

✅ **Check:** clicking "Sign up" opens a centred pop-up; the ✕ or <kbd>Esc</kbd> closes it.

### Step 6 — Filter page layout

`row g-4` with the filter panel in `col-12 col-lg-3` and results in `col-12 col-lg-9`. On phones hide the panel behind a **"Filters / Sort"** button using `collapse d-lg-block`. Use `form-check` for checkboxes/radios, a **button group** (`btn-group` + `btn-check`) for sort, `card shadow-sm` for results, `table table-sm table-borderless` for the facts, `badge text-bg-success` for the rating, and Bootstrap's `pagination` component.

### Step 7 — Details page: carousel and tabs

A `carousel slide` with 3 images and prev/next controls; a `nav nav-tabs` with `data-bs-toggle="tab"` buttons and a `tab-content` with two `tab-pane`s.

✅ **Check:** arrows change the picture; clicking "Contact" swaps the panel without jumping.

### Step 8 — Brand CSS only

Keep only what Bootstrap doesn't do: the round logo, hero background, red header colour, card hover, image sizes, and an `@media (max-width: 576px)` tweak for the banner height.

### Step 9 — Test on devices

DevTools → device toolbar → iPhone, iPad, laptop. Fix anything that overflows sideways.

## 🧯 Common problems

| Problem | Fix |
|---|---|
| Navbar toggle / modal / carousel does nothing | Bootstrap **JS** is missing or loaded before the HTML — put `bootstrap.bundle.min.js` right before `</body>`. |
| Columns don't sit side by side | `col-*` must be **direct children** of a `row`. |
| My styles are ignored | Your `<link>` must come **after** Bootstrap's. |
| Phone shows a tiny desktop page | Missing `<meta name="viewport" …>`. |

## ☑️ Done when…

- [ ] All 3 pages use Bootstrap's grid and components
- [ ] Navbar collapses on small screens; Log in / Sign up modals open
- [ ] Filter panel hides behind a button on phones
- [ ] Carousel and tabs work on the details page
- [ ] No horizontal scrolling at 375px width

## 💾 Commit

```bash
git add . && git commit -m "Milestone 3: responsive FoodieHub with Bootstrap 5" && git push
```

Turn on **GitHub Pages** (Settings → Pages) and share your first live link! 🎉

## 🔑 Reference solution

[`capstone/solutions/m3-bootstrap/`](/capstone/solutions/m3-bootstrap/) — [open the live page](/capstone/solutions/m3-bootstrap/index.html)

Next: ⭐ do the [StreamFlix mini project](/practice-projects/mini-1-streamflix-landing/README.md), then [Milestone 4 — JavaScript →](/capstone/milestone-4-javascript.md)
