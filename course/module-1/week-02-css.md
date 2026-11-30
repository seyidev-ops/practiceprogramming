# Week 2 · CSS

> 🧠 **If HTML is the skeleton, CSS is the clothes, makeup and furniture.** CSS (Cascading Style Sheets) decides colours, fonts, sizes, spacing and where things sit on the screen.

🎥 **Code-along:** [Watch the same HTML get a whole new look, one CSS rule at a time](/media/videos/codealong-02-styling-with-css.mp4)

🎬 **Watch:** [CSS Crash Course For Absolute Beginners](https://www.youtube.com/watch?v=yfoY53QXEnI)

## 1. CSS basics: the anatomy of a rule

```css
h1 {
  color: red;
  font-size: 40px;
}
```

```text
selector   property   value
   │          │         │
   h1    {  color :    red ;  }
          └─── one declaration ───┘
```

The **selector** picks *which* elements; each **declaration** says *how* they look. End every declaration with `;`.

## 2. Three ways to add CSS: inline, internal and external

```html
<!-- 1. INLINE: directly on one element (avoid, hard to maintain) -->
<p style="color: blue;">Hello</p>

<!-- 2. INTERNAL: in a <style> tag inside <head> (OK for tiny demos) -->
<style>
  p { color: blue; }
</style>

<!-- 3. EXTERNAL: a separate file (✅ use this) -->
<link rel="stylesheet" href="style.css">
```

> ✅ **Use external CSS.** One `style.css` can style every page of your site — change it once, everything updates.

**"Cascading"** means when rules clash, the more specific or later one wins: inline beats `#id` beats `.class` beats `tag`. If two rules are equally specific, the one written *last* wins.

## 3. Selectors

```css
p { }                 /* every <p>                          (element selector) */
.card { }             /* every element with class="card"    (class selector)   */
#logo { }             /* the ONE element with id="logo"     (id selector)      */
.card h3 { }          /* h3 that is INSIDE a .card          (descendant)       */
.card > h3 { }        /* h3 that is a DIRECT child of .card                    */
h1, h2 { }            /* h1 AND h2                          (group)            */
a:hover { }           /* a link while the mouse is over it  (pseudo-class)     */
input:focus { }       /* an input you are typing in                            */
li:first-child { }    /* the first li in a list                                */
input[type="email"] { } /* inputs whose type is email      (attribute selector) */
* { }                 /* everything                         (universal)        */
```

> 💡 Rule of thumb: style with **classes**. Use `id` for one-of-a-kind things and for JavaScript.

## 4. Colours and backgrounds

```css
.hero {
  color: white;                                   /* text colour */
  background-color: #eb2929;                      /* a "hex" colour */
  background-image: url("images/hero.svg");
  background-size: cover;                         /* fill the box, crop if needed */
  background-position: center;
  /* other colour formats: rgb(235, 41, 41)  rgba(0, 0, 0, 0.5) ← 0.5 = 50% see-through */
}
```

## 5. Dimensions (width and height) and units

```css
.card {
  width: 300px;        /* px = fixed pixels */
  max-width: 100%;     /* but never wider than its parent */
  height: auto;        /* as tall as the content needs */
}
```

| Unit | Means | Use for |
|---|---|---|
| `px` | pixels | borders, small fixed sizes |
| `%` | percent of the parent | widths |
| `rem` | × the root font size (usually 16px) | font sizes, spacing |
| `vw` / `vh` | 1% of the screen width / height | full-screen sections |

## 6. The box model: content, padding, border, margin

**Every element is a box.** This is the most important idea in CSS layout.

```text
┌────────────────── margin (space OUTSIDE, between boxes) ──────────────────┐
│  ┌─────────────── border (the line around the box) ──────────────────┐    │
│  │  ┌──────────── padding (space INSIDE, around the content) ─────┐  │    │
│  │  │                                                              │  │    │
│  │  │                     content (text, image)                    │  │    │
│  │  │                                                              │  │    │
│  │  └──────────────────────────────────────────────────────────────┘  │    │
│  └────────────────────────────────────────────────────────────────────┘    │
└───────────────────────────────────────────────────────────────────────────┘
```

🎬 **Watch:** [CSS Box Model Tutorial for Beginners](https://www.youtube.com/watch?v=L9khsrjMwKw)

```css
.card {
  padding: 16px;                    /* all 4 sides */
  padding: 10px 20px;               /* top/bottom 10, left/right 20 */
  border: 1px solid #ddd;           /* width, style, colour */
  border-radius: 12px;              /* rounded corners */
  margin: 0 auto;                   /* 0 top/bottom, auto left/right = CENTERED */
  margin-bottom: 24px;
}
* { box-sizing: border-box; }       /* ✅ makes width INCLUDE padding + border. Always add this. */
```

> 🧠 **Analogy:** a framed photo on a wall. The photo = content, the white card around it = padding, the frame = border, the gap to the next frame = margin.

## 7. Display: block, inline, inline-block, none, flex

```css
.hidden   { display: none; }          /* gone completely */
.badge    { display: inline-block; }  /* in the line, but can have width/padding */
.cards    { display: flex; }          /* children sit in a row ✨ */
```

### Flexbox — the layout superpower

```css
.cards {
  display: flex;
  gap: 20px;                     /* space between children */
  justify-content: space-between;/* along the row: flex-start | center | space-between | space-around */
  align-items: center;           /* across the row: stretch | flex-start | center | flex-end */
  flex-wrap: wrap;               /* go to a new line when there's no room */
}
.cards .card { flex: 1; }         /* every card grows to share the space equally */
```

🎬 **Watch:** [Learn Flexbox in 15 Minutes](https://www.youtube.com/watch?v=fYq5PXgSsbE)

> 💡 Practise flexbox with the free game [Flexbox Froggy](https://flexboxfroggy.com/) 🐸. Then try [Grid Garden](https://cssgridgarden.com/) for CSS Grid.

## 8. Position and z-index

```css
.banner { position: relative; }      /* "I am the reference point for my children" */
.banner .gallery-button {
  position: absolute;                /* taken out of normal flow, placed relative to .banner */
  right: 16px;
  bottom: 16px;
  z-index: 2;                        /* higher number = drawn ON TOP */
}
.navbar  { position: sticky; top: 0; }   /* scrolls normally, then sticks to the top */
.chat    { position: fixed; bottom: 20px; right: 20px; } /* stays put even when you scroll */
```

| Value | Plain English |
|---|---|
| `static` | Default. Normal flow. |
| `relative` | Normal flow, but can be nudged with top/left; becomes the anchor for `absolute` children. |
| `absolute` | Removed from flow; placed relative to the nearest `relative` parent. |
| `fixed` | Placed relative to the browser window; stays when scrolling. |
| `sticky` | Normal until you scroll past it, then sticks. |

**z-index** only works on positioned elements (anything except `static`). Think of it as floors in a building — higher floors are on top.

🎬 **Watch:** [CSS position property explained (static, relative, absolute, fixed, sticky)](https://www.youtube.com/watch?v=xLHgJxGG0Pk)

## 9. Fonts and text style

```css
body {
  font-family: "Segoe UI", Arial, sans-serif;  /* try the first; fall back to the next */
  font-size: 16px;
  line-height: 1.5;          /* space between lines */
}
h1 { font-weight: 800; letter-spacing: 1px; text-transform: uppercase; }
em { font-style: italic; }
a  { text-decoration: none; }
.center { text-align: center; }
```

Want a nicer font? Pick one on [Google Fonts](https://fonts.google.com/), copy its `<link>` into your `<head>`, then use it in `font-family`.

## 10. Hover effects and transitions

```css
.card { transition: transform 0.2s, box-shadow 0.2s; }
.card:hover {
  transform: translateY(-4px);                 /* move up 4px */
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);  /* soft shadow */
}
```

## 11. Debugging CSS in the browser

Right-click any element → **Inspect**. In the **Styles** panel you can:

- see every rule applied (crossed-out rules lost the "cascade" fight),
- untick a property to switch it off, or click a value to edit it live,
- hover the **box model diagram** to see margin (orange) and padding (green).

Changes in DevTools are temporary — copy what works back into your `style.css`.

🎬 **Watch:** [Chrome Dev Tools: Debugging CSS](https://www.youtube.com/watch?v=sYcj2IVD70A)

## ✍️ Exercises

1. Style your `about-me.html` from Week 1 with an external `style.css`: a font, a background colour, and centre everything in a 600px-wide column.
2. Turn your hobbies list into 3 cards side by side using flexbox, with padding, border-radius and a hover effect.
3. Put a "NEW" badge in the top-right corner of a card using `position: absolute`.

Practice project: [P3 · Sign-up form](/practice-projects/p03-signup-form/README.md), then finish the CSS for [P1 · Profile card](/practice-projects/p01-profile-card/README.md).

## 🏆 Capstone

→ **[Milestone 2: Style FoodieHub with CSS](/capstone/milestone-2-css.md)**

## ✅ Checklist

- [ ] I use an external stylesheet
- [ ] I can explain the box model with a drawing
- [ ] I can lay out cards in a row with flexbox
- [ ] I can place one element on top of another with position + z-index
- [ ] I can find and fix a CSS problem with DevTools
