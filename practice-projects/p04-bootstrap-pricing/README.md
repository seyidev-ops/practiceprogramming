# P4 · Bootstrap Pricing Page

**Bootstrap 5 · 🟡 Medium · ⏱️ 2–4 hours · after Weeks 3–4**

## 🎯 The brief

> A software company called CloudBox needs a pricing page: a navbar, a heading, three pricing cards (the middle one highlighted as **Popular**) and a feature-comparison table. Use Bootstrap classes for almost everything.

## 👀 What it should look like

![P4 · Bootstrap Pricing Page](/media/screenshots/p04-bootstrap-pricing.png)

## 📋 Requirements

- [ ] Responsive navbar with a dropdown that collapses on phones
- [ ] Three equal-height cards using `row row-cols-1 row-cols-md-3` and `h-100`
- [ ] Buttons stay at the bottom of each card (`d-flex flex-column` + `mt-auto`)
- [ ] The middle card has a coloured header, a border and a badge
- [ ] A striped comparison table with Bootstrap Icons ✓ / ✗, wrapped in `table-responsive`
- [ ] Zero or almost zero custom CSS

## 🪜 Hints

<details><summary>Equal-height cards</summary>

Put `h-100` on every `.card` inside the `.col`s.

</details>

<details><summary>Push the button down</summary>

`<div class="card-body d-flex flex-column">` … `<button class="btn mt-auto">`

</details>

## 🚀 Stretch goals

- A monthly/yearly toggle (Module 2: change the prices with JavaScript)
- An FAQ accordion under the table
- A footer with 4 columns of links

## 🔑 Solution

[`solution/`](/practice-projects/p04-bootstrap-pricing/solution/) — Open `solution/index.html` with Live Server (needs internet for the Bootstrap CDN). · [open it](/practice-projects/p04-bootstrap-pricing/solution/index.html)
