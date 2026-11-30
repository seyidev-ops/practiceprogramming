# P6 · To-do List

**Arrays + DOM + localStorage · 🟡 Medium · ⏱️ 3–4 hours · after Week 6**

## 🎯 The brief

> The classic: add tasks, tick them off, delete them, filter All / Active / Done, and keep everything after a refresh.

## 👀 What it should look like

![P6 · To-do List](/media/screenshots/p06-todo-list.png)

## 📋 Requirements

- [ ] Add a task with the form (Enter or the Add button); ignore empty text
- [ ] Each task: a checkbox, the text, a delete button
- [ ] Done tasks are crossed out
- [ ] Filters: All / Active / Done (highlight the active filter)
- [ ] "N items left" counter and a "Clear done" button
- [ ] Saved in localStorage as an array of `{ id, text, done }` objects
- [ ] Uses `textContent` (not `innerHTML`) for the task text — safe from HTML injection

## 🪜 Hints

<details><summary>Render from data</summary>

Keep `let todos = []` as the single source of truth. Every change → update the array → `save()` → `render()` which rebuilds the list.

</details>

<details><summary>Save / load</summary>

`localStorage.setItem('todos', JSON.stringify(todos))` and `JSON.parse(localStorage.getItem('todos') || '[]')`.

</details>

<details><summary>Unique ids</summary>

`Date.now()` is good enough here.

</details>

## 🚀 Stretch goals

- Double-click a task to edit it
- Drag to reorder
- Due dates and sorting

## 🔑 Solution

[`solution/`](/practice-projects/p06-todo-list/solution/) — Open `solution/index.html` with Live Server. · [open it](/practice-projects/p06-todo-list/solution/index.html)
