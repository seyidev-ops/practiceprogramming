# 🎓 Full Stack Web Development — A Self-Paced, Practical Class

Welcome! This repository is a **complete, free, self-paced class** that takes you from *"I have never written code"* to *"I built and deployed a full food-ordering web app"*.

It follows the **Full Stack Web Development Internship Program curriculum** (4 modules, 18 weeks) and adds everything a beginner needs to actually learn it on their own:

| You get | What it means for you |
|---|---|
| 📖 **Plain-English lessons** for every topic in the curriculum | No jargon without an explanation. Every new word is explained the first time it appears, and again in the [Glossary](/course/00-start-here/glossary.md). |
| 🎬 **Videos for the practical steps** | Hand-picked free YouTube tutorials *plus* our own short screen recordings that show the code being typed and the result appearing. |
| 🏆 **A real capstone project — "FoodieHub"** (a Zomato-style food app) | Built in 8 milestones. Every milestone shows **what it should look like** (screenshots + video), step-by-step instructions, a checklist and a full reference solution. |
| 🛠️ **A separate Practice Projects side** | 13 extra projects (including the 4 official mini projects: Netflix-style homepage, Weather app, Video streaming backend, COVID tracker), each with a brief, hints, a picture of the finished result and a solution. |
| 🎤 **Interview preparation** for every module | The questions interviewers really ask, with simple answers. |
| 🎯 **Evaluation, certificates and career help** | A final project rubric, a mock interview script, a printable certificate, plus portfolio, résumé and LinkedIn guides. |

---

## 🗺️ The journey at a glance

```text
Class 0          Module 1                   Module 2          Module 3                       Module 4
Basic Intro  →   HTML · CSS · Bootstrap  →  JavaScript    →   Node · Express · MongoDB   →   React · Payments · Deployment
(week 0)         (weeks 1–4)                (weeks 5–7)       (weeks 8–11)                    (weeks 12–18)
                 Mini: Netflix-style page   Mini: Weather     Mini: Video streaming API       Mini: COVID tracker
                 ─────────────────────── Capstone: FoodieHub grows a little every module ───────────────────────►
```

| Module | You learn | Capstone milestone | Mini project |
|---|---|---|---|
| [Class 0](/course/class-0/git-and-github.md) | Git & GitHub, how websites are built, job tips | Plan FoodieHub | — |
| [Module 1](/course/module-1/README.md) | HTML, CSS, Bootstrap, responsive design | [M1](/capstone/milestone-1-html.md), [M2](/capstone/milestone-2-css.md), [M3](/capstone/milestone-3-bootstrap.md) | [StreamFlix landing page](/practice-projects/mini-1-streamflix-landing/README.md) |
| [Module 2](/course/module-2/README.md) | JavaScript, the DOM, forms, storage, async code | [M4](/capstone/milestone-4-javascript.md) | [Weather app](/practice-projects/mini-2-weather-app/README.md) |
| [Module 3](/course/module-3/README.md) | Node.js, Express REST APIs, MongoDB | [M5](/capstone/milestone-5-backend.md), [M6](/capstone/milestone-6-mongodb.md) | [Video streaming backend](/practice-projects/mini-3-video-streaming/README.md) |
| [Module 4](/course/module-4/README.md) | React, routing, payments, deployment | [M7](/capstone/milestone-7-react.md), [M8](/capstone/milestone-8-payment-deploy.md) | [COVID-19 tracker](/practice-projects/mini-4-covid-tracker/README.md) |

## 🏁 This is what you will have built by the end

![The finished FoodieHub home page](/media/screenshots/capstone-react-home.png)

🎥 **Demo:** [Watch the finished capstone in action (48 seconds)](/media/videos/capstone-final-demo.mp4)

---

## ▶️ How to start (5 minutes)

1. **Read** [How this class works & your study plan](/course/00-start-here/study-plan.md).
2. **Set up** your computer with [Setup](/course/00-start-here/setup.md) (VS Code, Chrome, Node.js and Git — all free).
3. **Start** with [Class 0: Git and GitHub](/course/class-0/git-and-github.md), then follow the sidebar from top to bottom.

> 💡 **Two ways to read this class.**
> **1. On GitHub:** just click through the files. Everything works as normal pages.
> **2. As a website (recommended):** you get a sidebar, search, embedded videos and a progress tracker.
> To run it on your computer: open a terminal in this folder and run `npx serve .` (or `python -m http.server`), then open the address it prints.
> To put it online for free: on GitHub go to **Settings → Pages → Deploy from branch → main / root**.

## 📈 Your progress

<div id="progress-summary" data-total="58"><em>(Your progress bar appears here when you view the class as a website.)</em></div>

## 🧰 Technology versions used (updated for today)

The original curriculum lists HTML5, CSS3, Bootstrap 5, JavaScript ES5/ES6, Node.js 16, Express 5, MongoDB Atlas and React 17. A few of these have moved on, so this class uses the current versions and explains the differences where they matter:

| Technology | Curriculum | This class | Why the change |
|---|---|---|---|
| HTML / CSS | 5 / 3 | HTML5 / modern CSS | Same thing — these are "living standards". |
| Bootstrap | 5 | **5.3** | Latest 5.x; adds colour modes and new utilities. |
| JavaScript | ES5 and ES6 | ES5 → **ES2023+** | ES6 was the big leap; newer additions are small and taught where useful. |
| Node.js | 16 | **22 LTS or newer** | Node 16 reached end-of-life in 2023 and no longer gets security fixes. |
| Express | 5 | **5** | Express 5 is now the stable default. |
| MongoDB | Atlas (cloud) | **Atlas** (+ optional local install) | Atlas has a free tier; local install is optional. |
| React | 17 | **19** (with **Vite**) | Create-React-App is deprecated; Vite is the official recommendation. Class components are still taught (they appear in interviews and older code). |
| Hosting | Heroku | **Render / Vercel / Netlify** (Heroku explained too) | Heroku removed its free plan in 2022. |

## 🤝 About this repository

- `course/` – all the lessons, module by module
- `capstone/` – the FoodieHub capstone milestones and full solutions (`capstone/solutions/`)
- `practice-projects/` – the Practice side: briefs and solutions
- `evaluation/` and `career/` – final evaluation, certificates, portfolio and job search
- `media/` – screenshots and demo videos used in the lessons

*This is an independent learning resource. Brand names such as Zomato and Netflix are mentioned only to describe the style of practice projects; the projects use original names (FoodieHub, StreamFlix) and original artwork.*
