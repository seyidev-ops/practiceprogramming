# P5 · Tip Calculator

**JavaScript basics + DOM · 🟢 Easy · ⏱️ 2–3 hours · after Week 5**

## 🎯 The brief

> At a restaurant, friends want to split the bill and the tip. Enter the bill, choose a tip percentage and the number of people; see the tip and total **per person**, updating as you type.

## 👀 What it should look like

![P5 · Tip Calculator](/media/screenshots/p05-tip-calculator.png)

## 📋 Requirements

- [ ] Bill input (number), four tip buttons (5/10/15/20%), number of people input
- [ ] Results update on every keystroke (`input` event) — no submit button
- [ ] The active tip button is highlighted (`classList`)
- [ ] Error message when people is 0 or empty
- [ ] Money shown with 2 decimals (`toFixed(2)`)
- [ ] A Reset button

## 🪜 Hints

<details><summary>The maths</summary>

`tipTotal = bill * percent / 100`; `tipEach = tipTotal / people`; `totalEach = (bill + tipTotal) / people`.

</details>

<details><summary>Read numbers from inputs</summary>

Inputs give strings: `parseFloat(billInput.value) || 0` and `parseInt(peopleInput.value, 10)`.

</details>

<details><summary>Which button was clicked?</summary>

Put the percent in a data attribute: `<button data-tip="15">` → `Number(button.dataset.tip)`.

</details>

## 🚀 Stretch goals

- A "Custom %" input
- Round each person's total up to the nearest dollar
- Remember the last tip % in localStorage

## 🔑 Solution

[`solution/`](/practice-projects/p05-tip-calculator/solution/) — Open `solution/index.html` with Live Server. · [open it](/practice-projects/p05-tip-calculator/solution/index.html)
