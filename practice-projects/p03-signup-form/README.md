# P3 · Sign-up Form

**HTML forms + CSS · 🟢 Easy · ⏱️ 2–3 hours · after Week 2**

## 🎯 The brief

> Build a good-looking, accessible sign-up form for a coding club, using every common form control — and let the browser validate it.

## 👀 What it should look like

![P3 · Sign-up Form](/media/screenshots/p03-signup-form.png)

## 📋 Requirements

- [ ] Text, email and password inputs with `<label for>` and placeholders
- [ ] `required`, `minlength` and `type="email"` validation
- [ ] A `select` dropdown, a `fieldset` of radio buttons with a `legend`, a `textarea`, a required checkbox
- [ ] Inputs full-width with padding, rounded corners and a visible focus style
- [ ] Invalid fields get a red border once the user has typed something
- [ ] A full-width submit button with a hover colour

## 🪜 Hints

<details><summary>Red border only after typing</summary>

`input:not(:placeholder-shown):invalid { border-color: #ef4444; }`

</details>

<details><summary>Focus style</summary>

`input:focus { outline: 3px solid #c7d2fe; border-color: #6366f1; }`

</details>

## 🚀 Stretch goals

- Show/hide password button (Module 2)
- Live password-strength meter (Module 2)
- Make it two columns on wide screens with CSS Grid

## 🔑 Solution

[`solution/`](/practice-projects/p03-signup-form/solution/) — Open `solution/index.html` with Live Server. · [open it](/practice-projects/p03-signup-form/solution/index.html)
