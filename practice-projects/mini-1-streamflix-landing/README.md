# ⭐ Mini Project 1 · StreamFlix — a Netflix-Style Homepage

**Module 1 mini project** · HTML + CSS + Bootstrap · 🟡 Medium · ⏱️ 6–10 hours

## 🎯 The brief

> "We're launching **StreamFlix**, a streaming service. We need a landing page in the style of the big streaming sites: a dramatic hero with an email sign-up, four feature sections that alternate text and image, an FAQ, and a footer full of links. It must look great on phones."

## 👀 What it should look like

🎥 **Demo:** [StreamFlix walkthrough — scroll, FAQ accordion, phone view (20 s)](/media/videos/mini-1-streamflix-demo.mp4)

| Desktop (top) | Phone |
|---|---|
| ![](/media/screenshots/mini-1-streamflix.png) | ![](/media/screenshots/mini-1-streamflix-phone.png) |

[See the full page (long screenshot)](/media/screenshots/mini-1-streamflix-full.png)

🎬 **Watch:** [Build a Netflix Landing Page Clone with HTML, CSS & JS (Traversy Media)](https://www.youtube.com/watch?v=P7t13SGytRk)

## 📋 Requirements

- [ ] Top bar: **STREAMFLIX** logo text (red), a language `<select>`, a red **Sign In** button
- [ ] Hero: full-height background image with a dark gradient overlay; big headline, two lines of text, an **email input + "Get Started"** button side by side (stacked on phones)
- [ ] Four **feature rows** separated by a thick dark border, text on one side and an image/emoji on the other, **alternating sides** on desktop and centred on phones
- [ ] **FAQ** using the Bootstrap **accordion** (only one answer open at a time)
- [ ] **Footer** with a phone number and a grid of 8 links (4 columns desktop, 2 on phones)
- [ ] No horizontal scrolling at 375px wide

## 🪜 Hints

<details><summary>Hint 1 — the dark overlay on the hero</summary>

Put the image on `.hero` and a gradient on an inner `.hero-shade`:

```css
.hero { background: url("images/hero-posters.svg") center / cover; }
.hero-shade { min-height: 90vh; background: linear-gradient(to top, rgba(0,0,0,.85), rgba(0,0,0,.4) 60%, rgba(0,0,0,.85)); }
```
</details>

<details><summary>Hint 2 — email box and button</summary>

`<form class="row g-2 justify-content-center">` with `col-12 col-md-6` for the input and `col-12 col-md-auto` for the button.
</details>

<details><summary>Hint 3 — alternating feature rows</summary>

Each row is `row align-items-center`. On every second row add `flex-lg-row-reverse` to swap the columns on large screens only.
</details>

<details><summary>Hint 4 — dark accordion</summary>

Override Bootstrap's CSS variables: `.accordion { --bs-accordion-bg: #2d2d2d; --bs-accordion-color: #fff; --bs-accordion-btn-color: #fff; }` and `filter: invert(1)` on `.accordion-button::after` to make the arrow white.
</details>

## 🚀 Stretch goals

- Validate the email and show "Thanks! Check your inbox" without reloading (a sneak peek of Module 2).
- Add a row of "Trending now" poster cards that scroll sideways (`overflow-x: auto`).
- Deploy it on GitHub Pages and add the link to your README.

## 🔑 Solution

[`solution/`](/practice-projects/mini-1-streamflix-landing/solution/) — [open it](/practice-projects/mini-1-streamflix-landing/solution/index.html)

*StreamFlix is an original practice name and artwork; it is not affiliated with any real streaming service.*
