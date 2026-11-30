# P1 · Profile Card

**HTML + CSS · 🟢 Easy · ⏱️ 1–2 hours · after Weeks 1–2**

## 🎯 The brief

> Make a personal profile card you could put on your portfolio: avatar, name, role, a short bio, skill tags and two buttons (GitHub, Email). The card sits in the middle of a colourful page.

## 👀 What it should look like

![P1 · Profile Card](/media/screenshots/p01-profile-card.png)

## 📋 Requirements

- [ ] Card centred horizontally **and** vertically on the page (flexbox on `body`)
- [ ] Round avatar (an emoji or your photo with `border-radius: 50%`)
- [ ] `h1` name, a coloured role line, a short bio paragraph
- [ ] Skills as a `<ul>` displayed as small rounded "pills" in a row
- [ ] Two link buttons; the GitHub one opens in a new tab
- [ ] A gradient background and a soft shadow on the card

## 🪜 Hints

<details><summary>Centre anything</summary>

`body { min-height: 100vh; display: flex; align-items: center; justify-content: center; margin: 0; }`

</details>

<details><summary>Pills in a row</summary>

`.skills { list-style: none; padding: 0; display: flex; gap: 8px; justify-content: center; }`

</details>

<details><summary>Gradient</summary>

`background: linear-gradient(135deg, #667eea, #764ba2);`

</details>

## 🚀 Stretch goals

- Flip the card on hover to show contact details on the back (`transform: rotateY(180deg)`)
- Add a dark-mode version with a media query `prefers-color-scheme: dark`
- Make 3 cards for your friends side by side

## 🔑 Solution

[`solution/`](/practice-projects/p01-profile-card/solution/) — Open `solution/index.html` with Live Server. · [open it](/practice-projects/p01-profile-card/solution/index.html)
