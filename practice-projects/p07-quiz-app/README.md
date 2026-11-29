# P7 · Quiz App

**Arrays of objects + timers · 🟡 Medium · ⏱️ 3–4 hours · after Week 6**

## 🎯 The brief

> A 5-question web-development quiz with a 15-second timer per question. Show right/wrong answers in colour, a final score, and remember the best score.

## 👀 What it should look like

![P7 · Quiz App](/media/screenshots/p07-quiz-app.png)

## 📋 Requirements

- [ ] Questions stored as an array of objects `{ q, options: [...], answer: index }` in a separate file
- [ ] "Question 2 of 5" progress and a countdown timer (`setInterval`)
- [ ] Clicking an answer: disable all buttons, green for correct, red for the wrong choice
- [ ] Time running out counts as wrong
- [ ] Next button; final screen with score and best score (localStorage); Play again

## 🪜 Hints

<details><summary>The timer</summary>

Start with `timerId = setInterval(tick, 1000)` and always `clearInterval(timerId)` before starting a new one or when an answer is chosen.

</details>

<details><summary>Build answer buttons</summary>

`options.forEach((text, i) => { const b = document.createElement('button'); b.textContent = text; b.onclick = () => choose(i); answers.append(b); })`

</details>

## 🚀 Stretch goals

- Shuffle questions and answers
- Load questions from the free Open Trivia DB API with `fetch` (Week 7)
- Difficulty levels

## 🔑 Solution

[`solution/`](/practice-projects/p07-quiz-app/solution/) — Open `solution/index.html` with Live Server. · [open it](/practice-projects/p07-quiz-app/solution/index.html)
