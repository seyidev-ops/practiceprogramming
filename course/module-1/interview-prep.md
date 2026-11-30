# Interview Prep · Module 1 (HTML + CSS + Bootstrap)

How to use this page: cover the answer, say your answer **out loud**, then compare. Interviewers care about clear explanations more than perfect definitions.

## HTML

**1. What is HTML?**
HyperText Markup Language. It describes the *structure and content* of a web page using elements (tags) — headings, paragraphs, images, links, forms. It is not a programming language; it has no logic.

**2. What does `<!DOCTYPE html>` do?**
It tells the browser to use modern (HTML5) "standards mode" rendering instead of old "quirks mode".

**3. Difference between block, inline and inline-block?**
Block elements start on a new line and take full width (`div`, `p`). Inline elements flow within text and ignore width/height (`span`, `a`). Inline-block flows inline but accepts width, height and padding (`button`).

**4. `div` vs `span`?**
Both are generic containers with no meaning. `div` is block-level (for sections), `span` is inline (for a few words).

**5. What are semantic elements and why use them?**
Tags that describe their meaning: `header`, `nav`, `main`, `article`, `footer`. They improve accessibility (screen readers), SEO and code readability.

**6. Why is the `alt` attribute important?**
It describes images for screen-reader users, shows if the image fails to load, and helps search engines.

**7. What are `meta` tags? Name two.**
Information about the page in `<head>`. `charset="UTF-8"` (character encoding) and `name="viewport"` (makes the page scale correctly on phones). Also `description` for search results.

**8. Difference between `id` and `class`?**
An `id` must be unique on the page; a `class` can be shared by many elements. CSS: `#id` vs `.class`.

**9. Checkbox vs radio button?**
Checkboxes allow many choices; radio buttons in the same `name` group allow only one.

**10. GET vs POST in a form's `method`?**
GET puts form data in the URL (good for searches, bookmarkable). POST sends it in the request body (for creating data, passwords, large data).

**11. What does `target="_blank"` do, and why add `rel="noopener"`?**
Opens the link in a new tab; `noopener` stops the new page from controlling the original page (security).

## CSS

**12. Three ways to add CSS? Which is best?**
Inline (`style=""`), internal (`<style>`), external (`<link>` to a `.css` file). External is best: reusable, cacheable, separates content from style.

**13. Explain the box model.**
Every element is a box: content, then padding, then border, then margin. `box-sizing: border-box` makes `width` include padding and border.

**14. Margin vs padding?**
Padding is space *inside* the border (gets the background colour). Margin is space *outside* the border, between elements.

**15. What is specificity?**
The rule that decides which CSS wins when rules conflict: inline > id > class/attribute/pseudo-class > element. If equal, the later rule wins. `!important` overrides everything (avoid it).

**16. Explain `position: relative / absolute / fixed / sticky`.**
Relative: normal flow, can be offset; anchor for absolute children. Absolute: removed from flow, placed relative to the nearest positioned ancestor. Fixed: relative to the viewport, stays while scrolling. Sticky: normal until a scroll threshold, then sticks.

**17. What is `z-index`?**
Stacking order of positioned elements; higher values appear on top.

**18. `display: none` vs `visibility: hidden`?**
`none` removes the element from the layout entirely; `hidden` hides it but it still takes up space.

**19. What is flexbox? Name the main properties.**
A one-dimensional layout system. Container: `display:flex`, `justify-content` (main axis), `align-items` (cross axis), `flex-direction`, `flex-wrap`, `gap`. Items: `flex`, `order`, `align-self`.

**20. Flexbox vs Grid?**
Flexbox lays things out in one direction (a row *or* a column). Grid handles two dimensions (rows *and* columns) at once.

**21. What is a pseudo-class? Example?**
A keyword for a special state: `:hover`, `:focus`, `:first-child`, `:nth-child(2)`.

**22. `em` vs `rem` vs `px`?**
`px` is fixed. `em` is relative to the parent's font size. `rem` is relative to the root (`html`) font size — predictable, good for accessibility.

## Responsive design & Bootstrap

**23. What is responsive design?**
Designing pages that adapt to any screen size using flexible layouts, flexible images and media queries.

**24. What is a media query?**
A CSS rule that applies only when a condition is true, e.g. `@media (min-width: 768px) { … }`.

**25. What does "mobile-first" mean?**
Write base styles for small screens, then add `min-width` media queries for larger screens.

**26. Why is the viewport meta tag needed?**
Without it, mobile browsers render at a fake desktop width and scale down, so media queries don't work as expected.

**27. What is Bootstrap and why use it?**
A CSS framework with a responsive grid, utility classes and components. It speeds up development and gives consistent, tested, accessible components.

**28. Explain the Bootstrap grid.**
Rows split into 12 columns. `col-md-6` takes 6/12 (half) from the md breakpoint upward. Columns must be inside a `row`, rows inside a `container`.

**29. `container` vs `container-fluid`?**
`container` has a max width at each breakpoint and is centred; `container-fluid` is always full width.

**30. What are Bootstrap breakpoints?**
xs (<576), sm (≥576), md (≥768), lg (≥992), xl (≥1200), xxl (≥1400).

**31. How do you customise Bootstrap?**
Load your own CSS after it and override classes, use CSS variables (`--bs-primary`), or (advanced) compile Bootstrap's Sass with your own variables.

**32. Which Bootstrap components need its JavaScript?**
Navbar collapse, dropdowns, modals, carousels, tabs, tooltips, accordions, offcanvas.

## Mini coding tasks you might get

1. Centre a div horizontally and vertically. *(Answer: parent `display:flex; justify-content:center; align-items:center; min-height:100vh;`)*
2. Make a 3-card row that stacks on phones.
3. Build a simple login form with labels and validation attributes.
4. Put a badge in the top-right corner of a card.

Next: [Module 2 — JavaScript →](/course/module-2/README.md)
