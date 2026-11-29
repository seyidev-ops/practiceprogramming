# Week 1 · HTML

> 🧠 **HTML is the skeleton of a web page.** It says *what* is on the page — a heading here, a picture there, a button below — but not how it looks. A page with only HTML looks plain, like a Word document. That's fine! Looks come next week.

🎥 **Code-along:** [Watch us build a first web page, step by step (with live preview)](/media/videos/codealong-01-first-web-page.mp4)

🎬 **Watch:** [Learn HTML – Full Tutorial for Beginners (freeCodeCamp) — use the chapters as you go](https://www.youtube.com/watch?v=kUMe1FH4CHE)

## 1. HTML basics: tags and elements

HTML is made of **tags** in angle brackets. Most come in pairs: an **opening** tag and a **closing** tag with a slash.

```html
<p>This is a paragraph.</p>
```

```text
<p>  This is a paragraph.  </p>
 │            │             │
opening    content       closing tag
 tag
└──────────── one ELEMENT ──────────┘
```

Some tags are **empty** (no content, no closing tag): `<img>`, `<input>`, `<br>`, `<meta>`.

Tags can have **attributes** — extra information inside the opening tag, written `name="value"`:

```html
<a href="https://example.com" target="_blank">Visit</a>
```

## 2. The page skeleton (and title & meta tags)

Every HTML page starts the same way. In VS Code, type `!` and press <kbd>Tab</kbd> to get it automatically.

```html
<!DOCTYPE html>                       <!-- "This is a modern HTML5 page" -->
<html lang="en">                      <!-- the whole page; lang helps screen readers & Google -->
<head>                                <!-- information ABOUT the page (not shown) -->
  <meta charset="UTF-8">              <!-- supports all letters and emojis 😀 -->
  <meta name="viewport" content="width=device-width, initial-scale=1.0">  <!-- needed for phones -->
  <meta name="description" content="Find the best food near you">         <!-- shown by Google -->
  <title>FoodieHub</title>            <!-- the text on the browser tab -->
</head>
<body>                                <!-- everything you SEE goes here -->
  <h1>Hello, world!</h1>
</body>
</html>
```

**Try it:** create a folder `week1`, a file `index.html`, paste the skeleton, right-click → **Open with Live Server**.

## 3. Headings and paragraphs

```html
<h1>FoodieHub</h1>          <!-- the main title: use ONE h1 per page -->
<h2>Quick Searches</h2>     <!-- section titles -->
<h3>Breakfast</h3>          <!-- sub-sections... down to h6 -->
<p>Find the <strong>best</strong> food near you. <em>Fast.</em></p>
<br>  <!-- line break -->   <hr>  <!-- horizontal line -->
```

> 💡 Headings are about **structure**, not size. Don't use `<h1>` just because you want big text — CSS will handle size.

## 4. Images: the `img` tag

```html
<img src="images/pizza.jpg" alt="A pepperoni pizza" width="300">
```

- `src` — where the image file is. `images/pizza.jpg` means "the `images` folder next to this HTML file".
- `alt` — a description for blind users and for when the image fails to load. **Always** add it.

> ⚠️ **Image not showing?** Check the path and capital letters (`Pizza.JPG` ≠ `pizza.jpg`), and that the file is really in that folder.

## 5. `div` and `span` — the invisible boxes

- `<div>` is a **block** box for grouping big things (a card, a section).
- `<span>` is an **inline** box for wrapping a few words.

```html
<div class="card">
  <h3>Suya Spot</h3>
  <p>Rating: <span class="rating">4.2 ★</span></p>
</div>
```

On their own they do nothing visible. They're hooks for CSS and JavaScript (with `class` or `id`).

## 6. Block, inline and inline-block elements

| Type | Behaviour | Examples |
|---|---|---|
| **Block** | Starts on a new line and takes the **full width** | `div`, `p`, `h1`–`h6`, `ul`, `form`, `table` |
| **Inline** | Sits inside a line of text, only as wide as its content; **ignores width/height** | `span`, `a`, `strong`, `em`, `img`* |
| **Inline-block** | Sits in a line **but** accepts width, height and padding | `button`, `input`, `select` (and anything with `display: inline-block`) |

\* Images are technically inline but behave like inline-block (they have a size).

> 🧠 **Analogy:** block elements are like paragraphs in a book (each starts on a new line). Inline elements are like **bold words** inside a sentence.

## 7. Lists

```html
<ul>                <!-- Unordered list (bullets) -->
  <li>Breakfast</li>
  <li>Lunch</li>
</ul>

<ol>                <!-- Ordered list (1, 2, 3) -->
  <li>Choose a restaurant</li>
  <li>Add food to cart</li>
  <li>Pay</li>
</ol>
```

## 8. Anchor tags (links)

```html
<a href="filter.html">See restaurants</a>                      <!-- another page in your site -->
<a href="https://www.google.com" target="_blank" rel="noopener">Google</a>  <!-- new tab -->
<a href="#contact">Jump to contact</a>                          <!-- a part of this page with id="contact" -->
<a href="mailto:hello@foodiehub.com">Email us</a>
<a href="tel:+15550100">Call us</a>
```

## 9. Tables

```html
<table border="1">
  <thead>
    <tr><th>Restaurant</th><th>Cuisine</th><th>Cost for two</th></tr>
  </thead>
  <tbody>
    <tr><td>Mama Put Kitchen</td><td>African</td><td>$12</td></tr>
    <tr><td>Hakka House</td><td>Chinese</td><td>$15</td></tr>
  </tbody>
</table>
```

`tr` = table row, `th` = header cell (bold), `td` = data cell. Use tables for **data**, not for page layout.

## 10. Forms: inputs, dropdowns and buttons

Forms collect information from users.

```html
<form action="/signup" method="post">
  <label for="name">Name</label>
  <input id="name" name="name" type="text" placeholder="Ada" required>

  <label for="email">Email</label>
  <input id="email" name="email" type="email" required>

  <label for="city">City</label>
  <select id="city" name="city">            <!-- a dropdown -->
    <option value="">Choose…</option>
    <option value="1">Lagos</option>
    <option value="3">Mumbai</option>
  </select>

  <p>Cuisine:</p>
  <label><input type="checkbox" name="cuisine" value="indian"> Indian</label>     <!-- many choices -->
  <label><input type="checkbox" name="cuisine" value="chinese"> Chinese</label>

  <p>Sort:</p>
  <label><input type="radio" name="sort" value="asc" checked> Price low → high</label>  <!-- ONE choice -->
  <label><input type="radio" name="sort" value="desc"> Price high → low</label>

  <textarea name="notes" rows="3"></textarea>
  <button type="submit">Sign up</button>
</form>
```

| Input type | Shows |
|---|---|
| `text`, `email`, `password`, `number`, `tel`, `date` | Text boxes (email checks for @, password hides letters, number shows arrows…) |
| `checkbox` | Tick boxes — choose **many** |
| `radio` | Round buttons — choose **one** (same `name` = same group) |
| `submit` / `<button>` | Sends the form |

> 💡 The `for` of a `<label>` must match the `id` of its input. Then clicking the label focuses the input — great for users and accessibility.
> `required`, `minlength`, `type="email"` give you **free validation** — the browser blocks bad input.

🎬 **Watch:** [Learn HTML forms in 8 minutes](https://www.youtube.com/watch?v=2O8pkybH6po)

## 11. Semantic tags (bonus, but interviewers love them)

Use meaningful tags instead of `div` everywhere: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`. They help Google (SEO) and screen readers.

```html
<header>logo + menu</header>
<main>
  <section>Quick searches</section>
</main>
<footer>© 2026 FoodieHub</footer>
```

## ✍️ Exercises

1. Make a page `about-me.html` with an `h1`, a photo, a paragraph about you and a list of 3 hobbies.
2. Add a table of your weekly study timetable.
3. Add a contact form: name, email, a dropdown "How did you hear about us?", and a submit button.
4. Link `about-me.html` and `index.html` to each other.

Then do the practice projects: [P1 · Profile card](/practice-projects/p01-profile-card/README.md) (HTML part) and [P2 · Recipe page](/practice-projects/p02-recipe-page/README.md).

## 🏆 Capstone: build the static FoodieHub in HTML

Now build the three FoodieHub pages with HTML only → **[Milestone 1: Static pages in HTML](/capstone/milestone-1-html.md)**.

## ✅ Checklist

- [ ] I can write the HTML skeleton from memory
- [ ] I know the difference between block, inline and inline-block
- [ ] I can make images, links, lists, tables and forms
- [ ] I finished Capstone Milestone 1 and pushed it to GitHub
