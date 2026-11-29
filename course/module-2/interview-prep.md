# Interview Prep · Module 2 (JavaScript)

Say your answer out loud first, then read ours.

## Basics

**1. What is JavaScript and where does it run?**
A programming language for making web pages interactive. It runs in every browser, and on servers with Node.js.

**2. `var` vs `let` vs `const`?**
`var` is function-scoped and hoisted with the value `undefined`; it can be re-declared. `let` and `const` are block-scoped and in the "temporal dead zone" until declared. `const` can't be reassigned (but an object inside it can still be changed).

**3. What are the data types in JavaScript?**
Primitives: string, number, bigint, boolean, undefined, null, symbol. Everything else is an object (arrays, functions, dates…).

**4. `==` vs `===`?**
`==` converts types before comparing (`'5' == 5` is true). `===` compares value *and* type (`'5' === 5` is false). Always use `===`.

**5. `null` vs `undefined`?**
`undefined` means "no value has been given yet". `null` is a value you set on purpose to mean "empty".

**6. What is truthy/falsy?**
Values that act like true/false in conditions. Falsy: `false, 0, '', null, undefined, NaN`. Everything else is truthy (even `'0'` and `[]`).

**7. What is the ternary operator?**
`condition ? valueIfTrue : valueIfFalse` — a one-line if/else that returns a value.

**8. What is a function? Declaration vs expression vs arrow?**
A reusable block of code. Declarations (`function f(){}`) are fully hoisted; expressions (`const f = function(){}`) and arrows (`const f = () => {}`) are not. Arrows have no own `this` or `arguments`.

## Arrays, objects, the DOM

**9. `map` vs `forEach` vs `filter` vs `reduce`?**
`forEach` just loops (returns nothing). `map` returns a new array of transformed items. `filter` returns a new array of items that pass a test. `reduce` boils the array down to one value.

**10. How do you copy an array or object?**
Shallow copy with spread: `[...arr]`, `{...obj}`. Deep copy: `structuredClone(obj)`.

**11. What is the DOM?**
The browser's tree-shaped, live representation of the HTML page that JavaScript can read and change.

**12. `textContent` vs `innerHTML`?**
`textContent` sets plain text (safe). `innerHTML` parses HTML — powerful but can run malicious code if you insert user input (XSS).

**13. What is event bubbling and event delegation?**
Events travel from the clicked element *up* through its parents (bubbling). Delegation uses this: put one listener on a parent and check `event.target`, instead of a listener on every child.

**14. What does `event.preventDefault()` do?**
Stops the browser's default action, e.g. a form reloading the page or a link navigating.

**15. How do you validate a form?**
HTML attributes (`required`, `type`, `pattern`) for quick checks, JavaScript for custom rules and messages, and **always** again on the server.

## Modern JS (ES6+)

**16. Name some ES6 features.**
`let`/`const`, arrow functions, template literals, destructuring, default parameters, spread/rest, classes, modules, Promises, `Map`/`Set`.

**17. What is `this`?**
The object that calls the function. In a method it's the object; alone it's `undefined` (strict mode) or the global object; in an event listener (regular function) it's the element; arrow functions take `this` from the surrounding code.

**18. What is hoisting?**
Declarations are processed before the code runs. Function declarations can be called before they appear; `var` variables exist early as `undefined`; `let`/`const` exist but can't be used before their line (TDZ).

**19. What is a closure?**
A function that remembers the variables from where it was created, even after that outer function has finished.
```js
function counter() { let n = 0; return () => ++n; }
const next = counter(); next(); next(); // 2
```

**20. What is an IIFE and why use it?**
A function that runs immediately: `(function(){ … })()`. It creates a private scope so variables don't leak into the global scope.

**21. Spread vs rest?**
Same `...` syntax. Spread *expands* an array/object into items; rest *collects* remaining items into an array/object (in parameters or destructuring).

**22. What is destructuring?**
Unpacking values from arrays or properties from objects into variables: `const { name } = user; const [a, b] = list;`

## Async

**23. Synchronous vs asynchronous?**
Synchronous code runs one line after another and blocks. Asynchronous code starts a task (network, timer) and continues; the result is handled later via callback, promise or `await`.

**24. What is a callback? What is callback hell?**
A function passed to another function to be called later. Callback hell is deeply nested callbacks that are hard to read and handle errors in; promises/async-await solve it.

**25. What is a Promise? What are its states?**
An object representing a future value. States: pending, fulfilled, rejected. Use `.then()`, `.catch()`, `.finally()`.

**26. async/await?**
Syntax on top of promises. `async` makes a function return a promise; `await` pauses that function until a promise settles. Use `try/catch` for errors.

**27. `Promise.all` vs `Promise.allSettled` vs `Promise.race`?**
`all` waits for all and fails fast on the first rejection. `allSettled` waits for all and reports each result. `race` settles with the first one to finish.

**28. What is the event loop?**
JavaScript runs on one thread. Slow tasks are handed to the browser/Node; when they finish, their callbacks wait in a queue. The event loop moves them onto the call stack when it's empty. (Promises use a higher-priority "microtask" queue.)

**29. Does `fetch` reject on a 404?**
No. It only rejects on network failure. Check `response.ok` or `response.status`.

## Storage

**30. localStorage vs sessionStorage vs cookies?**
localStorage persists until cleared (~5MB); sessionStorage lasts for the tab (~5MB); cookies are small (~4KB), can expire, and are sent to the server with every request.

## Mini coding tasks

Practise these until you can write them in under 5 minutes each: reverse a string, palindrome check, FizzBuzz, find max/min, remove duplicates, count characters/words, flatten an array, debounce a function, sum of an array with `reduce`, two-sum. (See [Week 7 §16](/course/module-2/week-07-modern-async-js.md).)

Next: [Module 3 — Node.js, Express & MongoDB →](/course/module-3/README.md)
