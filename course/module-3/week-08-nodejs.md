# Week 8 · Node.js

> 🧠 **Backend development** is building the kitchen: the part of the app users never see, which stores data, applies rules ("you can't order from a closed restaurant"), keeps secrets (payment keys) and serves the same data to every user.
> **Node.js** lets you write that kitchen in **JavaScript** — the language you already know.

🎬 **Watch:** [Node.js Crash Course](https://www.youtube.com/watch?v=32M1al-Y6Ag)

## 1. Node.js and its installation

You installed Node in [Setup](/course/00-start-here/setup.md). Check it:

```bash
node --version     # v22.x or newer
npm --version
```

Run JavaScript without a browser:

```bash
node                # opens the "REPL" — type JS, press Enter. Exit with Ctrl+C twice.
```

Create `hello.js`:

```js
console.log('Hello from Node!', 2 + 2);
console.log('Today is', new Date().toDateString());
```

```bash
node hello.js
```

> 💡 In Node there is **no** `document`, `window` or `alert` — there's no page! Instead you get access to files, the network and the operating system.

## 2. The single-threaded vs multi-threaded model

> 🧠 **A multi-threaded server** is like a restaurant that hires **one waiter per table**. 1,000 tables = 1,000 waiters — expensive, and they mostly stand around waiting for the kitchen.
> **Node.js is single-threaded**: it's like **one super-fast waiter** who takes an order, hands it to the kitchen, and immediately moves to the next table instead of waiting. When food is ready, the kitchen rings a bell (an *event*), and the waiter delivers it.

This "don't wait, come back later" style is called **non-blocking I/O** and the bell system is the **event loop**. It's why Node handles thousands of users with little memory.

- ✅ Great for: APIs, chat apps, streaming — lots of waiting on network/database.
- ⚠️ Not great for: heavy number-crunching (video encoding, big math). A long calculation blocks the one waiter for everyone. (Node has *worker threads* for that.)

```js
const fs = require('fs');
console.log('1. order taken');
fs.readFile('menu.txt', 'utf8', (err, text) => console.log('3. file ready')); // non-blocking
console.log('2. serving the next table');
```

🎬 **Watch:** [The Genius Behind Node.js Single Thread Model](https://www.youtube.com/watch?v=os7KcmJvtN4)

## 3. Modules

A **module** is just a file (or package) of code you can reuse. Three main types:

| Type | Example | How to get it |
|---|---|---|
| **Core (built-in) modules** | `fs` (files), `path`, `http`, `os`, `events` | Already in Node |
| **Local modules** | your own `utils.js` | You write them |
| **Third-party modules (packages)** | `express`, `mongoose`, `nodemon` | `npm install` |

## 4. How to import (and export) a module

Node supports two styles. This class uses **CommonJS** in the backend (most tutorials and older jobs use it) and **ES modules** in React.

```js
// ---- CommonJS ----
// money.js
function money(n) { return `$${n.toFixed(2)}`; }
module.exports = { money };

// app.js
const { money } = require('./money');   // local file: start with ./
const fs = require('fs');               // core module: just the name
console.log(money(12));
```

```js
// ---- ES modules (add "type": "module" to package.json, or use .mjs files) ----
export function money(n) { return `$${n.toFixed(2)}`; }
import { money } from './money.js';
```

## 5. npm, package.json, local and global packages

```bash
mkdir my-server && cd my-server
npm init -y                 # creates package.json — the project's "ID card"
npm install express         # a LOCAL package: goes into ./node_modules, listed in "dependencies"
npm install -D nodemon      # a DEV dependency: only needed while developing
npm install -g serve        # a GLOBAL package: a command available everywhere on your computer
npx serve .                 # run a package command WITHOUT installing it globally
```

```json
{
  "name": "my-server",
  "version": "1.0.0",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  },
  "dependencies": { "express": "^5.1.0" },
  "devDependencies": { "nodemon": "^3.1.0" }
}
```

- `npm run dev` runs the `dev` script. `npm start` runs `start`.
- `node_modules` can be huge — **never commit it**; add it to `.gitignore`. Anyone can recreate it with `npm install`.
- `package-lock.json` records exact versions — **do commit it**.

## 6. Request and response in a server (plain Node)

```js
// server.js — using only the built-in http module
const http = require('http');

const server = http.createServer((req, res) => {
  console.log(req.method, req.url);           // the REQUEST: what the client asked for

  if (req.url === '/api/hello') {
    res.writeHead(200, { 'Content-Type': 'application/json' });   // the RESPONSE: status + headers
    res.end(JSON.stringify({ message: 'Hello from Node' }));      // ...and body
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not found');
  }
});

server.listen(3000, () => console.log('Listening on http://localhost:3000'));
```

Run `node server.js` and open <http://localhost:3000/api/hello>. Stop the server with <kbd>Ctrl</kbd>+<kbd>C</kbd>.

**localhost** = "this computer". **3000** = the **port** (a numbered door).

Doing every route like this gets messy fast — that's why we use **Express** next week.

## 7. Nodemon — auto-restart

Every code change normally needs a server restart. Nodemon watches your files and restarts for you:

```bash
npm install -D nodemon
npx nodemon server.js        # or add "dev": "nodemon server.js" and run: npm run dev
```

## 8. HTTP verbs (methods) in an API

| Verb | Meaning | FoodieHub example |
|---|---|---|
| **GET** | Read data | `GET /api/restaurants` |
| **POST** | Create something new | `POST /api/orders` |
| **PUT** | Replace / update something | `PUT /api/users/42` |
| **PATCH** | Update part of something | `PATCH /api/orders/7` `{ "status": "paid" }` |
| **DELETE** | Delete something | `DELETE /api/orders/7` |

## 9. Status codes

The 3-digit number at the start of every response:

| Range | Meaning | Common codes |
|---|---|---|
| 2xx | ✅ Success | **200** OK · **201** Created · **204** No Content · **206** Partial Content (video streaming) |
| 3xx | ↪️ Go elsewhere | **301** Moved permanently · **304** Not modified (use your cache) |
| 4xx | 🙋 *You* (the client) made a mistake | **400** Bad request · **401** Not logged in · **403** Not allowed · **404** Not found · **409** Conflict (e.g. email already used) |
| 5xx | 🔥 The *server* broke | **500** Internal server error · **503** Service unavailable |

## 10. Postman — test APIs without a front end

[Postman](https://www.postman.com/downloads/) (or the free VS Code extensions **REST Client** / **Thunder Client**) lets you send any request — GET, POST with a JSON body, headers — and see the response.

1. New request → choose the method (GET/POST…) → type the URL `http://localhost:3000/api/hello`.
2. For POST: **Body → raw → JSON**, type `{ "name": "Suya Spot" }`.
3. Click **Send**. Look at the **status**, **time** and **body**.

🎬 **Watch:** [Learn Postman for API Testing (Step-by-Step Tutorial)](https://www.youtube.com/watch?v=wEOLZq-7DYs)

## ✍️ Exercises

1. Write `greet.js` that exports a `greet(name)` function; import and use it in `index.js`.
2. Use the `fs` module to read a `restaurants.json` file and print how many restaurants it has.
3. Extend the plain-Node server: `/api/time` returns the current time as JSON; anything else returns 404.
4. Call your server from Postman and from the browser.

## ✅ Checklist

- [ ] I can explain single-threaded, non-blocking Node with the waiter analogy
- [ ] I can import core, local and npm modules
- [ ] I understand package.json, dependencies and why node_modules is git-ignored
- [ ] I know the 5 HTTP verbs and the common status codes
- [ ] I've tested an API with Postman (or REST Client)
