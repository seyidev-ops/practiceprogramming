# How to Learn Coding (and Get Unstuck)

Everyone gets stuck. Professional developers get stuck **every single day**. The skill is not "never getting stuck" — it is **knowing how to get unstuck**.

## The 20-minute rule

1. Try on your own for **20 minutes**.
2. Still stuck? Use the **debugging checklist** below.
3. Still stuck after another 20 minutes? **Ask for help** (see the template below) — or peek at the solution, then close it and re-type it from memory.

## Debugging checklist 🔍

1. **Read the error message slowly.** It usually tells you the file name and the line number.
2. **Did you save the file?** (Turn on Auto Save.)
3. **Spelling and capital letters.** `getElementById` ≠ `getElementByID`. `Style.css` ≠ `style.css`.
4. **Brackets and quotes** — every `(`, `{`, `[`, `"` and `<div>` needs a partner. VS Code highlights pairs.
5. **Open DevTools → Console** in the browser. Red text = an error.
6. **Add `console.log()`** to see what a value really is: `console.log('price is', price);`
7. **Undo your last change.** If it worked before, the problem is in what you changed.
8. **Rubber duck debugging** 🦆 — explain your code line by line out loud (to a duck, a plant, a friend). You will often hear the mistake yourself.

## Asking for help the smart way

Good questions get fast answers. Use this template on forums, Discord, Stack Overflow or with a mentor:

```text
What I'm trying to do: Show the list of restaurants on the filter page.
What I expected: 2 restaurant cards.
What actually happens: Nothing shows. Console says:
  "Uncaught TypeError: Cannot read properties of null (reading 'innerHTML') at filter.js:42"
What I tried: Checked the id in the HTML, added console.log(results) -> it prints null.
My code: (link to GitHub or a short snippet)
```

## Using AI assistants wisely 🤖

AI tools (ChatGPT, Claude, Copilot…) are great teachers if you use them like a tutor, not like a homework machine:

- ✅ "Explain this error message to a beginner."
- ✅ "Explain what this line does: `const [a, b] = arr;`"
- ✅ "Give me a hint, not the answer, for why my loop runs forever."
- ❌ "Write my whole capstone." — you will not be able to answer interview questions about code you didn't write.

Always **read and understand** any code before you use it, and test it yourself.

## Great free references

| Need | Go to |
|---|---|
| "How does this HTML/CSS/JS thing work?" | [MDN Web Docs](https://developer.mozilla.org/) — the best reference on the web |
| Short, friendly examples | [W3Schools](https://www.w3schools.com/) |
| Practice with instant feedback | [freeCodeCamp](https://www.freecodecamp.org/learn) |
| Can I use this CSS/JS feature in all browsers? | [caniuse.com](https://caniuse.com/) |
| Someone already had this error | [Stack Overflow](https://stackoverflow.com/) |

## Mindset

- Feeling confused means you are learning something new. That's normal. 💪
- Compare yourself only with **you from last week**.
- Small daily practice beats one long weekend session.

Next: [Glossary →](/course/00-start-here/glossary.md) · then start [Class 0: Git and GitHub →](/course/class-0/git-and-github.md)
