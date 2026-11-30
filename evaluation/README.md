# 🎯 Final Evaluation

The curriculum ends with three evaluations. In a self-paced class you run them yourself — ideally with a friend, mentor or study group acting as the reviewer.

| # | Evaluation | Required for |
|---|---|---|
| 1 | **Final project submission** — your deployed FoodieHub capstone | Internship & Super Intern certificates |
| 2 | **Second, additional project** (optional) — one project you design yourself | Super Intern certificate (recommended) |
| 3 | **Mock interview** with a full stack developer (or a peer using the script below) | Internship & Super Intern certificates |

---

## 1. Final project submission

### Submission checklist

- [ ] Public GitHub repo with regular, meaningful commits
- [ ] **Live URL** that works (front end + API + database)
- [ ] README: description, screenshots/GIF, live link, features, tech stack, how to run locally, environment variables, what you learned
- [ ] `.env.example` present; **no secrets** committed (search your repo history for `sk_`, `mongodb+srv`)
- [ ] All capstone requirements work (see [capstone features](/capstone/README.md#features-the-requirements))
- [ ] A 2–3 minute **demo video** of you walking through the app and explaining one piece of code (record with OBS, Loom or your phone)

### Scoring (100 points)

Use the [capstone rubric](/capstone/README.md#grading-rubric-used-in-the-final-evaluation): features 30 · code quality 20 · UI & responsive 15 · backend & data 15 · security 5 · Git & README 10 · deployment 5.

**Reviewer questions to ask** (the student should answer clearly):

1. Walk me through what happens, from click to database and back, when I filter by cuisine.
2. Why is the order total calculated on the server?
3. Show me one component you're proud of. Why is it designed that way?
4. How are passwords stored? What's in the JWT?
5. What would you improve with one more week?

## 2. Second (additional) project — optional

Design and build something **without step-by-step instructions** — see [More project ideas](/practice-projects/more-ideas.md). It must have at least: a React (or vanilla JS) front end, an Express API with 4+ routes, MongoDB with 2+ collections, deployment, and a README. Scored with the same rubric.

## 3. Mock interview (45 minutes)

Find a reviewer (a developer friend, a mentor, a study partner — or practise with an AI assistant playing the interviewer, then do it again with a human). Record it if you can and watch it back.

### Script

| Time | Section | Example prompts |
|---|---|---|
| 0–5 min | Introduction | "Tell me about yourself." (use the [60-second formula](/course/class-0/jobs-and-interview-tips.md#the-tell-me-about-yourself-formula-60-seconds)) |
| 5–15 min | Project deep-dive | Share your screen, demo FoodieHub, answer 3 follow-up questions |
| 15–30 min | Technical questions | 2–3 questions from each interview-prep page: [M1](/course/module-1/interview-prep.md) · [M2](/course/module-2/interview-prep.md) · [M3](/course/module-3/interview-prep.md) · [M4](/course/module-4/interview-prep.md) |
| 30–40 min | Live coding | One task: reverse words in a sentence · build a counter in React · write `GET /api/items/:id` with a 404 |
| 40–45 min | Your questions | Always ask 1–2: "What does a typical day look like for a junior here?" |

### Mock interview scorecard (1–5 each)

| Skill | 1 | 3 | 5 |
|---|---|---|---|
| Communication | Hard to follow | Clear with prompting | Clear, structured, concise |
| Fundamentals (HTML/CSS/JS) | Many gaps | Mostly correct | Correct with examples |
| Backend & databases | Can't explain | Explains the basics | Explains trade-offs |
| React | Can't explain | Explains the basics | Explains why, not only how |
| Problem solving (live coding) | Stuck | Solves with hints | Solves, explains, tests edge cases |
| Project ownership | Can't explain own code | Explains most parts | Explains decisions and improvements |

**Total /30** — 18+ pass · 24+ strong.

## Self-assessment before you start

Tick honestly. Anything unticked → revisit that lesson first.

- [ ] I can build a responsive page from a screenshot with HTML, CSS and Bootstrap
- [ ] I can manipulate the DOM, handle events and fetch data with async/await
- [ ] I can build a REST API with Express, with proper status codes and error handling
- [ ] I can design MongoDB schemas and write queries with filters, sort and pagination
- [ ] I can build a multi-page React app with routing, state, effects and forms
- [ ] I can deploy a full stack app and configure environment variables
- [ ] I can explain my capstone end-to-end

Next: [Certificates →](/evaluation/certificates.md)
