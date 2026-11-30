# 🛠️ Practice Projects

Welcome to the **Practice side** of the class. The lessons teach you a skill; these projects make it stick. Each project page has:

- 🎯 **The brief** — what you're building, like a real client would describe it
- 👀 **What it should look like** — a screenshot (and for the ⭐ mini projects, a demo video)
- 📋 **Requirements** — a checklist of what must work
- 🪜 **Hints** — step-by-step nudges, revealed only if you need them
- 🚀 **Stretch goals** — for when you want more
- 🔑 **A solution** — compare *after* you've built yours

⭐ = the four **official mini projects** from the curriculum (one per module).

## Pick your project

| # | Project | After lesson | Skills | Level | Preview |
|---|---|---|---|---|---|
| P1 | [Profile card](/practice-projects/p01-profile-card/README.md) | Weeks 1–2 | HTML, CSS, flexbox | 🟢 Easy | ![](/media/screenshots/p01-profile-card.png) |
| P2 | [Recipe page](/practice-projects/p02-recipe-page/README.md) | Week 1 | Lists, tables, links, forms | 🟢 Easy | ![](/media/screenshots/p02-recipe-page.png) |
| P3 | [Sign-up form](/practice-projects/p03-signup-form/README.md) | Week 2 | Forms, validation, CSS | 🟢 Easy | ![](/media/screenshots/p03-signup-form.png) |
| P4 | [Bootstrap pricing page](/practice-projects/p04-bootstrap-pricing/README.md) | Weeks 3–4 | Grid, cards, navbar, tables | 🟡 Medium | ![](/media/screenshots/p04-bootstrap-pricing.png) |
| ⭐ 1 | [StreamFlix — Netflix-style homepage](/practice-projects/mini-1-streamflix-landing/README.md) | Module 1 | HTML, CSS, Bootstrap, responsive | 🟡 Medium | ![](/media/screenshots/mini-1-streamflix.png) |
| P5 | [Tip calculator](/practice-projects/p05-tip-calculator/README.md) | Week 5 | Variables, functions, DOM, events | 🟢 Easy | ![](/media/screenshots/p05-tip-calculator.png) |
| P6 | [To-do list](/practice-projects/p06-todo-list/README.md) | Week 6 | Arrays, DOM, localStorage | 🟡 Medium | ![](/media/screenshots/p06-todo-list.png) |
| P7 | [Quiz app](/practice-projects/p07-quiz-app/README.md) | Week 6 | Arrays of objects, timers, state | 🟡 Medium | ![](/media/screenshots/p07-quiz-app.png) |
| ⭐ 2 | [Weather app](/practice-projects/mini-2-weather-app/README.md) | Module 2 | fetch, async/await, APIs, errors | 🟡 Medium | ![](/media/screenshots/mini-2-weather.png) |
| P8 | [Notes REST API](/practice-projects/p08-notes-api/README.md) | Weeks 9–11 | Express, Mongoose, CRUD | 🟡 Medium | *(API — no UI)* |
| ⭐ 3 | [Video streaming backend](/practice-projects/mini-3-video-streaming/README.md) | Module 3 | Express, MongoDB, streams, 206 | 🔴 Harder | ![](/media/screenshots/mini-3-streamtube-home.png) |
| P9 | [Expense tracker](/practice-projects/p09-react-expense-tracker/README.md) | Weeks 12–15 | React state, props, forms | 🟡 Medium | ![](/media/screenshots/p09-react-expense-tracker.png) |
| ⭐ 4 | [COVID-19 tracker](/practice-projects/mini-4-covid-tracker/README.md) | Module 4 | React, APIs, charts, effects | 🔴 Harder | ![](/media/screenshots/mini-4-covid.png) |

Then: [more project ideas](/practice-projects/more-ideas.md) for your portfolio.

## How to work on a project

1. Create a new folder (or a new GitHub repo) for it, e.g. `practice/p05-tip-calculator`.
2. Read the brief and requirements. **Don't open the solution yet.**
3. Sketch it on paper: boxes for the layout, a list of what happens on each click.
4. Build the smallest working piece first, then add one requirement at a time.
5. Stuck for 20+ minutes? Open **one** hint. Still stuck? Look at that part of the solution, close it, write it yourself.
6. Push to GitHub with a README containing a screenshot. Deploy static projects to GitHub Pages.
7. Compare with the solution and note one thing you'd do differently.

## Running the solutions

- **HTML/CSS/JS projects** (P1–P7, ⭐1, ⭐2): open the `solution/index.html` with VS Code's **Live Server**.
- **Node projects** (P8, ⭐3): `cd solution`, `npm install`, copy `.env.example` to `.env`, set `MONGO_URI`, then `npm run dev` (⭐3: run `npm run seed` first).
- **React projects** (P9, ⭐4): `cd solution`, `npm install`, `npm run dev`.
