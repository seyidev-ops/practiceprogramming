# Milestone 2 · Style FoodieHub with CSS

**Module 1 · Week 2** · ⏱️ 5–8 hours · Uses: [Week 2: CSS](/course/module-1/week-02-css.md)

## 🎯 Goal

The **same HTML** from Milestone 1, now with one external `style.css` that gives FoodieHub its look: a big hero banner, card layouts with flexbox, a sticky filter panel and a button placed on top of an image.

## 👀 What it should look like

🎥 **Demo:** [Milestone 2 walkthrough (20 s)](/media/videos/capstone-m2-css-demo.mp4)

| Home | Filter | Details |
|---|---|---|
| ![](/media/screenshots/capstone-m2-css-home.png) | ![](/media/screenshots/capstone-m2-css-filter.png) | ![](/media/screenshots/capstone-m2-css-details.png) |

🎥 **Code-along:** [How CSS transforms plain HTML, rule by rule](/media/videos/codealong-02-styling-with-css.mp4)

## 🪜 Steps

### Step 1 — Link the stylesheet

Create `style.css` and add `<link rel="stylesheet" href="style.css">` in the `<head>` of **all three** pages. Add classes to your HTML where you need hooks (`hero`, `top-nav`, `quick-grid`, `quick-card`, `filter-panel`, `result-card`…).

✅ **Check:** put `body { background: yellow; }` in `style.css` — all three pages turn yellow. Then remove it.

### Step 2 — General rules

```css
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: "Segoe UI", Arial, sans-serif; color: #192f60; background: #f8f8fb; line-height: 1.5; }
a { color: inherit; text-decoration: none; }
.container { max-width: 1100px; margin: 0 auto; padding: 32px 20px; }
```

✅ **Check:** the text is navy, links are no longer blue and underlined, content is centred in a column.

### Step 3 — The round logo

A white circle with a red `e!` centred inside: `width`/`height`, `border-radius: 50%`, and flexbox to centre (`display:flex; align-items:center; justify-content:center`).

### Step 4 — The hero banner

`.hero` gets `background-image: url("images/hero.svg"); background-size: cover; min-height: 460px; color: white;`. Lay out the nav with `display:flex; justify-content:space-between`. Centre the heading and put the dropdown and search box side by side with flexbox + `gap`.

✅ **Check:** a dark banner with the logo, white title and two white input boxes in a row.

### Step 5 — Quick Search cards (flexbox)

```css
.quick-grid { display: flex; flex-wrap: wrap; gap: 24px; }
.quick-card { display: flex; width: calc(33.33% - 16px); background: #fff; border-radius: 8px;
              overflow: hidden; box-shadow: 0 3px 8px rgba(0,0,0,.08); transition: transform .2s; }
.quick-card:hover { transform: translateY(-4px); }
.quick-card img { width: 45%; object-fit: cover; }
```

✅ **Check:** 3 cards per row, image on the left, lifting slightly on hover.

### Step 6 — Inner page header and filter layout

Red header bar (`background: #eb2929`) with the small logo. `.filter-layout { display:flex; gap:28px; align-items:flex-start; }`. The `.filter-panel` is `280px` wide, white, rounded, and `position: sticky; top: 16px;` so it stays visible while you scroll.

### Step 7 — Result cards, table and pagination

White rounded cards, image `130×110` with `object-fit: cover` and `border-radius: 12px`, name in large bold text that turns red on hover. Pagination: square boxes in a row; the active one filled grey.

### Step 8 — Details page: button on top of the image

```css
.details-banner { position: relative; }
.details-banner img { width: 100%; height: 340px; object-fit: cover; border-radius: 8px; }
.gallery-button { position: absolute; right: 16px; bottom: 16px; z-index: 2; }
```

Make the "Overview / Contact" links look like tabs (the active one red with a bottom border).

✅ **Check:** the "Click to see Image Gallery" button sits **on** the picture, bottom-right.

### Step 9 — A first media query

```css
@media (max-width: 800px) {
  .quick-card { width: 100%; }
  .filter-layout { flex-direction: column; }
  .filter-panel { width: 100%; position: static; }
}
```

✅ **Check:** in DevTools' device toolbar at phone width, cards stack and the filter panel moves above the results.

## 🧯 Common problems

| Problem | Fix |
|---|---|
| CSS has no effect at all | Wrong path in `<link href>`, or the file is called `style.css.txt`. Check DevTools → Network for a red 404. |
| A rule doesn't apply | Typo in the class name (HTML `quick-card` vs CSS `.quickcard`), or another rule wins — check the Styles panel for crossed-out lines. |
| Cards wrap one per row too early | Width + margins exceed 100%. Use `gap` and `calc()`, and `box-sizing: border-box`. |
| Absolute button flies to the page corner | The parent needs `position: relative`. |

## ☑️ Done when…

- [ ] One external stylesheet styles all three pages
- [ ] Hero banner with background image; quick cards in a flex grid with hover effect
- [ ] Filter page: sticky side panel + result cards + pagination
- [ ] Details page: button positioned on the image with z-index; tab-like links
- [ ] Looks acceptable at phone width (one media query)

## 💾 Commit

```bash
git add . && git commit -m "Milestone 2: style FoodieHub with CSS" && git push
```

## 🔑 Reference solution

[`capstone/solutions/m2-css/`](/capstone/solutions/m2-css/) — [open the live page](/capstone/solutions/m2-css/index.html) — the CSS is commented section by section: [`style.css`](/capstone/solutions/m2-css/style.css)

Next: [Milestone 3 — Responsive with Bootstrap →](/capstone/milestone-3-bootstrap.md)
