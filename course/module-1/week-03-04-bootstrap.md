# Weeks 3–4 · Responsive Design and Bootstrap

> 🧠 **Responsive design** means one website that looks good on a phone, a tablet and a big monitor — like water taking the shape of any glass you pour it into.
> **Bootstrap** is a free toolbox of ready-made CSS classes and components (navbars, buttons, pop-ups, carousels…). Instead of writing 50 lines of CSS, you add a class like `btn btn-danger`.

🎥 **Demo:** [What Bootstrap adds to FoodieHub: modals, collapsing navbar, carousel, tabs](/media/videos/capstone-m3-bootstrap-demo.mp4)

🎬 **Watch:** [Bootstrap 5 Crash Course | Website Build & Deploy](https://www.youtube.com/watch?v=4sosXZsdy-s)

---

## Part A — Responsive design with plain CSS

### 1. Breakpoints

A **breakpoint** is a screen width where the layout changes. Common ones (the same as Bootstrap's):

| Name | Width | Typical device |
|---|---|---|
| xs | < 576px | phones |
| sm | ≥ 576px | large phones |
| md | ≥ 768px | tablets |
| lg | ≥ 992px | laptops |
| xl | ≥ 1200px | desktops |
| xxl | ≥ 1400px | big screens |

### 2. The `@media` rule (media queries)

```css
/* Default (mobile-first): one column */
.cards { display: flex; flex-direction: column; gap: 16px; }

/* From 768px and wider: a row */
@media (min-width: 768px) {
  .cards { flex-direction: row; }
}
```

**Mobile-first** = write styles for phones first, then add `min-width` media queries for bigger screens. It's simpler and it's how Bootstrap works.

> ⚠️ Don't forget `<meta name="viewport" content="width=device-width, initial-scale=1.0">` in your `<head>`. Without it, phones pretend to be a big desktop screen and your media queries won't kick in.

🎬 **Watch:** [CSS Media Queries & Responsive Web Design tutorial for Beginners](https://www.youtube.com/watch?v=69IbzTWg5PM)

### 3. Debug CSS (and test phones) in the browser

In Chrome DevTools click the **phone/tablet icon** (Toggle device toolbar, <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>M</kbd>). Choose "iPhone" or drag the width to watch your breakpoints switch.

---

## Part B — Bootstrap

### 4. Bootstrap vs writing your own media queries

| | Your own CSS + media queries | Bootstrap |
|---|---|---|
| Speed | Slower — write everything | Fast — add classes |
| Look | Unique | Recognisably "Bootstrap" unless you customise |
| Learning | You understand every line | You learn the class names |
| Best for | Unique designs, small sites | Dashboards, prototypes, most business sites |

Real projects often use **both**: Bootstrap for the structure + your own `style.css` for the brand look. That's exactly what FoodieHub does.

### 5. Include Bootstrap in HTML (using a CDN)

A **CDN** is a fast public server that hosts popular files. Add two lines and you have Bootstrap:

```html
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">
  <!-- optional icons -->
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">
  <link rel="stylesheet" href="style.css">   <!-- YOUR css comes AFTER, so it can override -->
</head>
<body>
  ...
  <!-- Bootstrap's JavaScript (needed for navbar toggle, modals, dropdowns, carousel, tabs) -->
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
</body>
```

The official starter template is at <https://getbootstrap.com/docs/5.3/getting-started/introduction/>. **The Bootstrap docs are your best friend** — every component has copy-paste examples.

### 6. Containers

```html
<div class="container">…</div>        <!-- centred, with a max width that grows at each breakpoint -->
<div class="container-fluid">…</div>  <!-- always 100% wide -->
```

### 7. The grid system (12 columns)

Bootstrap splits each row into **12 equal columns**. You say how many columns each box takes — and you can say it **per breakpoint**.

```html
<div class="container">
  <div class="row g-4">                       <!-- g-4 = gap between columns -->
    <div class="col-12 col-md-6 col-lg-4">A</div>
    <div class="col-12 col-md-6 col-lg-4">B</div>
    <div class="col-12 col-md-6 col-lg-4">C</div>
  </div>
</div>
```

```text
phone (col-12):     [AAAAAAAAAAAA]      tablet (col-md-6):  [AAAAAA][BBBBBB]     laptop (col-lg-4): [AAAA][BBBB][CCCC]
                    [BBBBBBBBBBBB]                          [CCCCCC]
                    [CCCCCCCCCCCC]
```

Shortcut: `<div class="row row-cols-1 row-cols-md-2 row-cols-lg-3">` = 1, 2 or 3 per row.

### 8. Breakpoints in Bootstrap

Most classes take a breakpoint in the middle: `col-md-6`, `d-lg-none`, `text-md-start`, `flex-lg-row`. Read it as **"from md and up"**.

```html
<button class="d-lg-none">Filters</button>     <!-- visible on phones/tablets, hidden from lg up -->
<aside class="d-none d-lg-block">…</aside>     <!-- hidden on small, visible from lg up -->
```

### 9. Bootstrap flex utilities

```html
<div class="d-flex justify-content-between align-items-center gap-3 flex-wrap">
  <h1 class="mb-0">FoodieHub</h1>
  <button class="btn btn-danger">Order</button>
</div>
```

These are the flexbox properties from Week 2, as classes.

### 10. Navbar + collapse

```html
<nav class="navbar navbar-expand-md navbar-dark bg-danger">
  <div class="container">
    <a class="navbar-brand" href="#">FoodieHub</a>
    <button class="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#menu" aria-label="Menu">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="menu">
      <ul class="navbar-nav ms-auto">
        <li class="nav-item"><a class="nav-link" href="#">Log in</a></li>
        <li class="nav-item"><a class="nav-link" href="#">Sign up</a></li>
      </ul>
    </div>
  </div>
</nav>
```

`navbar-expand-md` = "show the full menu from md up; below that, show the ☰ button". **Collapse** is the show/hide behaviour — you can use it on anything (`data-bs-toggle="collapse" data-bs-target="#something"`).

### 11. Typography, images, buttons, button groups and icons

```html
<h1 class="display-5 fw-bold">Big title</h1>
<p class="lead text-secondary">Intro text</p>

<img src="food.jpg" class="img-fluid rounded" alt="">   <!-- img-fluid = never wider than its parent -->

<button class="btn btn-primary">Primary</button>
<button class="btn btn-outline-danger btn-lg">Large outline</button>

<div class="btn-group" role="group">
  <button class="btn btn-outline-secondary">Price ↑</button>
  <button class="btn btn-outline-secondary">Price ↓</button>
</div>

<i class="bi bi-search"></i> <i class="bi bi-cart"></i>   <!-- Bootstrap Icons: https://icons.getbootstrap.com -->
```

### 12. Dropdowns

```html
<div class="dropdown">
  <button class="btn btn-light dropdown-toggle" data-bs-toggle="dropdown">Select city</button>
  <ul class="dropdown-menu">
    <li><a class="dropdown-item" href="#">Lagos</a></li>
    <li><a class="dropdown-item" href="#">Mumbai</a></li>
  </ul>
</div>
```

### 13. Form controls and input groups

```html
<input class="form-control" placeholder="Email">
<select class="form-select"><option>Lagos</option></select>
<div class="form-check">
  <input class="form-check-input" type="checkbox" id="c1">
  <label class="form-check-label" for="c1">Indian</label>
</div>

<div class="input-group">                                    <!-- input + attached icon/button -->
  <span class="input-group-text"><i class="bi bi-search"></i></span>
  <input class="form-control" placeholder="Search restaurants">
  <button class="btn btn-danger">Go</button>
</div>
```

### 14. Carousel (image slideshow)

```html
<div id="gallery" class="carousel slide" data-bs-ride="carousel">
  <div class="carousel-inner">
    <div class="carousel-item active"><img src="a.jpg" class="d-block w-100" alt=""></div>
    <div class="carousel-item"><img src="b.jpg" class="d-block w-100" alt=""></div>
  </div>
  <button class="carousel-control-prev" data-bs-target="#gallery" data-bs-slide="prev"><span class="carousel-control-prev-icon"></span></button>
  <button class="carousel-control-next" data-bs-target="#gallery" data-bs-slide="next"><span class="carousel-control-next-icon"></span></button>
</div>
```

### 15. Tables

```html
<table class="table table-striped table-hover">…</table>
<div class="table-responsive">…</div>   <!-- wrap wide tables so they scroll on phones -->
```

### 16. Utilities (the classes you'll use most)

| Need | Classes |
|---|---|
| Spacing | `m-3` margin, `p-4` padding, `mt-2` top, `mb-0` bottom, `ms-auto` push right, `px-3`, `py-5` (scale 0–5) |
| Text | `text-center`, `fw-bold`, `text-secondary`, `text-danger`, `small`, `text-uppercase` |
| Colour/background | `bg-light`, `bg-dark`, `text-bg-success`, `border`, `rounded-3`, `shadow-sm` |
| Display | `d-none`, `d-flex`, `d-md-block` |
| Size | `w-100`, `h-100`, `mw-100` |
| Position | `position-relative`, `position-absolute`, `top-0`, `end-0`, `z-3`, `sticky-top` |

### 17. Modals (pop-ups) — used for Log in / Sign up

```html
<button class="btn btn-outline-light" data-bs-toggle="modal" data-bs-target="#loginModal">Log in</button>

<div class="modal fade" id="loginModal" tabindex="-1">
  <div class="modal-dialog modal-dialog-centered">
    <div class="modal-content">
      <div class="modal-header"><h5 class="modal-title">Log in</h5><button class="btn-close" data-bs-dismiss="modal"></button></div>
      <div class="modal-body">…form…</div>
    </div>
  </div>
</div>
```

## ✍️ Exercises

1. Build a 3-column card grid that becomes 2 columns on tablets and 1 on phones (use the grid).
2. Add a collapsing navbar to your `about-me.html`.
3. Recreate one section of a site you like using only Bootstrap classes.

Practice: [P4 · Bootstrap pricing page](/practice-projects/p04-bootstrap-pricing/README.md) and the ⭐ mini project [StreamFlix (Netflix-style) landing page](/practice-projects/mini-1-streamflix-landing/README.md).

## 🏆 Capstone

→ **[Milestone 3: Make FoodieHub responsive with Bootstrap](/capstone/milestone-3-bootstrap.md)**

## ✅ Checklist

- [ ] I can write a media query and explain "mobile-first"
- [ ] I can include Bootstrap from a CDN
- [ ] I can build a responsive layout with `container`, `row` and `col-*`
- [ ] I've used a navbar, modal, carousel and form controls
- [ ] I tested my pages in the DevTools device toolbar
