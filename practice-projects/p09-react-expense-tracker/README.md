# P9 · React Expense Tracker

**React state + props + forms · 🟡 Medium · ⏱️ 3–5 hours · after Weeks 12–15**

## 🎯 The brief

> Track income and expenses. Show the balance, total income and total expense, a history list, and a form to add transactions. Data survives a refresh.

## 👀 What it should look like

![P9 · React Expense Tracker](/media/screenshots/p09-react-expense-tracker.png)

## 📋 Requirements

- [ ] Components: `App` (owns the `transactions` state), `Summary`, `TransactionList`, `AddTransaction`
- [ ] Balance, income and expense calculated with `filter` + `reduce` — not stored separately
- [ ] History list with green (income) / red (expense) border and a delete button (callback prop)
- [ ] Controlled form with validation message
- [ ] `useEffect` saves to localStorage whenever transactions change

## 🪜 Hints

<details><summary>Create the project</summary>

`npm create vite@latest expense-tracker -- --template react`

</details>

<details><summary>Add without mutating</summary>

`setTransactions([...transactions, { ...t, id: Date.now() }])`

</details>

<details><summary>Delete</summary>

`setTransactions(transactions.filter((t) => t.id !== id))`

</details>

## 🚀 Stretch goals

- Categories and a pie chart (Recharts)
- Filter by month
- Save to your own Express + MongoDB API instead of localStorage

## 🔑 Solution

[`solution/`](/practice-projects/p09-react-expense-tracker/solution/) — `cd solution && npm install && npm run dev`
