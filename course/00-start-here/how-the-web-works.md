# How the Web Works (in Plain English)

Before writing code, let's see the big picture. You will understand every part of this picture by the end of the class.

🎬 **Watch:** [How The Web Works - The Big Picture](https://www.youtube.com/watch?v=hJHvdBlSxug)

## The restaurant analogy 🍽️

> 🧠 **Imagine a restaurant.**
> - **You (the customer)** = the **browser** (Chrome). You ask for things.
> - **The menu and the dining room** = the **front end** — everything you can see and touch: HTML, CSS, JavaScript.
> - **The waiter** = the **API** — takes your order to the kitchen and brings back the food. You never go into the kitchen yourself.
> - **The kitchen** = the **back end / server** (Node.js + Express) — where the real work happens.
> - **The store room / fridge** = the **database** (MongoDB) — where ingredients (data) are kept.

A **full stack developer** can work in *all* of these places: dining room, waiter and kitchen.

## What happens when you visit a website?

```text
 You type foodiehub.com
        │
        ▼
 1. DNS: "foodiehub.com" → 76.76.21.21      (like looking up a phone number)
        │
        ▼
 2. Browser sends a REQUEST  ──────────────►  Server
    "GET / please"                               │
                                                 │ 3. Server runs code, maybe asks
                                                 │    the database for data
        ◄──────────────────────────────────  4. Server sends a RESPONSE
    HTML + CSS + JavaScript (+ JSON data)         "200 OK, here you go"
        │
        ▼
 5. Browser draws (renders) the page
```

## The three languages of the browser

| Language | Job | House analogy 🏠 |
|---|---|---|
| **HTML** | The content and structure (headings, text, images, buttons) | The walls and rooms |
| **CSS** | The look (colours, fonts, layout, sizes) | Paint, furniture, decoration |
| **JavaScript** | The behaviour (what happens when you click, type, scroll) | Electricity and plumbing — things that *do* stuff |

## Front end vs back end

| | Front end | Back end |
|---|---|---|
| Runs on | The user's browser | A server (a computer in a data centre) |
| Languages in this class | HTML, CSS, Bootstrap, JavaScript, React | JavaScript with Node.js + Express |
| Stores data in | The browser (localStorage, cookies) — small and personal | A database (MongoDB) — shared by all users |
| Example in FoodieHub | The search box, the filter checkboxes, the order pop-up | "Give me all breakfast places in Mumbai, cheapest first" |

## Key words you will hear a lot

- **Client** — the thing asking (usually the browser).
- **Server** — the thing answering.
- **HTTP / HTTPS** — the language browsers and servers use to talk. The *S* means the conversation is encrypted (secure).
- **URL** — a web address, e.g. `https://foodiehub.com/filter?mealtype=1`.
- **JSON** — a simple text format for data: `{ "name": "Suya Spot", "rating": 4.2 }`.
- **API** — a list of things a server lets you ask for, e.g. `GET /api/restaurants`.

More words: [Glossary](/course/00-start-here/glossary.md).

## ✍️ Try it

1. Open any website in Chrome, right-click and choose **Inspect**. That panel is **DevTools**. Click the **Elements** tab — that's the HTML!
2. Click the **Network** tab and refresh the page. Every line is one request the browser made. Click one and look at its **Status** (200 = OK).

## ✅ Checklist

- [ ] I can explain front end, back end and database using the restaurant analogy
- [ ] I know what HTML, CSS and JavaScript each do
- [ ] I opened DevTools and saw the Elements and Network tabs

Next: [How to learn (and get unstuck) →](/course/00-start-here/how-to-learn.md)
