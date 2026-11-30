# 🏆 Capstone Project: FoodieHub (a Zomato-style food app)

Throughout the program you build **one real product, step by step**: a restaurant discovery and online-ordering web app. Each module adds a layer, exactly like real software grows.

🎥 **Demo:** [This is what the finished capstone looks and feels like (48 s)](/media/videos/capstone-final-demo.mp4)

## The finished product

| Home | Filter / search results | Restaurant details |
|---|---|---|
| ![](/media/screenshots/capstone-react-home.png) | ![](/media/screenshots/capstone-react-filter.png) | ![](/media/screenshots/capstone-react-details.png) |

| Online order | Payment result | On a phone |
|---|---|---|
| ![](/media/screenshots/capstone-react-order-modal.png) | ![](/media/screenshots/capstone-react-payment-success.png) | ![](/media/screenshots/capstone-react-filter-phone.png) |

## Features (the "requirements")

1. **Home page:** choose a city; search restaurants with live suggestions; "Quick Search" cards for Breakfast, Lunch, Dinner, Snacks, Drinks, Nightlife.
2. **Filter page:** results for a meal type, filtered by **city**, **cuisine** (checkboxes), **cost for two** (radio buttons), **sorted** by price, with **pagination**.
3. **Details page:** photo **carousel**, **tabs** (Overview / Contact), **Place Online Order**.
4. **Ordering:** a **menu modal** to add/remove items with a live **subtotal**, then a validated **delivery form**.
5. **Payments:** pay with Stripe (test mode) — or demo mode without a Stripe account.
6. **Accounts:** sign up and log in (passwords hashed, JWT tokens).
7. **Responsive:** works on phones, tablets and desktops.
8. **Deployed:** live on the internet with a real URL.

## The 8 milestones

| # | Milestone | Module | You add | Time |
|---|---|---|---|---|
| 1 | [Static pages in HTML](/capstone/milestone-1-html.md) | 1 · Week 1 | 3 pages of plain HTML | 4–6 h |
| 2 | [Style with CSS](/capstone/milestone-2-css.md) | 1 · Week 2 | Colours, layout, flexbox, positioning | 5–8 h |
| 3 | [Responsive with Bootstrap](/capstone/milestone-3-bootstrap.md) | 1 · Weeks 3–4 | Grid, navbar, modals, carousel, tabs | 6–8 h |
| 4 | [Dynamic with JavaScript](/capstone/milestone-4-javascript.md) | 2 · Weeks 5–7 | Data-driven pages, filters, pagination, cart, storage | 10–14 h |
| 5 | [Backend with Express](/capstone/milestone-5-backend.md) | 3 · Weeks 8–9 | A REST API with MVC structure | 8–10 h |
| 6 | [Database with MongoDB](/capstone/milestone-6-mongodb.md) | 3 · Weeks 10–11 | Mongoose models, seed data, search API, users, orders | 8–12 h |
| 7 | [Frontend with React](/capstone/milestone-7-react.md) | 4 · Weeks 12–17 | Components, routing, API calls, ordering | 20–30 h |
| 8 | [Payments & deployment](/capstone/milestone-8-payment-deploy.md) | 4 · Week 18 | Stripe checkout, MUI, going live | 6–10 h |

## How every milestone page works

1. **🎯 Goal** — what you'll have at the end.
2. **👀 What it should look like** — screenshots and a short demo video of the expected result. *Your version doesn't have to be identical — but it should do the same things.*
3. **🪜 Steps** — small numbered steps, each with a **"✅ Check"** telling you what you should see after it.
4. **🧯 Common problems** — the mistakes almost everyone makes, and the fix.
5. **☑️ Done when…** — the acceptance checklist.
6. **💾 Commit** — the git commands and a suggested commit message.
7. **🔑 Reference solution** — the complete working code (look only after trying!).

## The reference solutions

All the code is in [`capstone/solutions/`](/capstone/solutions/README.md):

```text
capstone/solutions/
├── m1-html/          ← Milestone 1
├── m2-css/           ← Milestone 2
├── m3-bootstrap/     ← Milestone 3
├── m4-javascript/    ← Milestone 4 (+ data.js)
├── backend/          ← Milestones 5, 6 and 8 (Express + MongoDB + Stripe)
└── frontend-react/   ← Milestones 7 and 8 (React + Vite)
```

## Grading rubric (used in the [final evaluation](/evaluation/README.md))

| Area | Points | What "excellent" looks like |
|---|---|---|
| Features work | 30 | Every requirement above works on the live URL |
| Code quality | 20 | Clear names, small functions/components, MVC folders, no dead code, comments where helpful |
| UI & responsiveness | 15 | Clean, consistent, usable on a phone |
| Backend & data | 15 | Sensible schemas, validation, correct status codes, prices computed on the server |
| Security basics | 5 | Hashed passwords, secrets in env vars, no keys on GitHub |
| Git & README | 10 | Regular meaningful commits; README with screenshots, live link, how to run |
| Deployment | 5 | Live and working |
| **Total** | **100** | 60+ pass · 75+ merit · 90+ distinction |

## Make it yours ✨

Once the requirements work, add one or two features of your own — they make great interview stories:
reviews and ratings · favourites · order history page · admin page to add restaurants · dark mode · map of the restaurant · email receipts.
