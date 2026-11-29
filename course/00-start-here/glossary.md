# Glossary — Coding Words in Plain English

Come back here whenever you meet a word you don't know. Use the search box (website) or <kbd>Ctrl</kbd>+<kbd>F</kbd>.

| Word | Plain English |
|---|---|
| **API** | A "menu" of requests a server will answer, e.g. `GET /api/restaurants`. Like a waiter between you and the kitchen. |
| **Argument / parameter** | The values you pass into a function. In `add(2, 3)`, 2 and 3 are arguments. |
| **Array** | An ordered list: `['Lagos', 'Mumbai', 'London']`. Positions start at 0. |
| **Async / asynchronous** | Code that waits for something slow (like the internet) without freezing the page. |
| **Attribute** | Extra information on an HTML tag: `<img src="pic.jpg" alt="Pizza">` — `src` and `alt` are attributes. |
| **Backend** | The part of an app that runs on a server: business logic, database, security. |
| **Boolean** | A value that is only `true` or `false`. |
| **Bootstrap** | A free library of ready-made CSS (and some JS) that makes pages look good and responsive quickly. |
| **Branch (Git)** | A separate line of work in Git, so you can try things without breaking `main`. |
| **Breakpoint** | A screen width where the layout changes (e.g. at 768px the menu becomes a hamburger). Also: a pause point when debugging code. |
| **Browser** | The app that shows web pages: Chrome, Edge, Firefox, Safari. |
| **Bug** | A mistake in code that makes it behave wrongly. |
| **Callback** | A function you give to another function, to be called later: `button.addEventListener('click', doSomething)`. |
| **CDN** | A fast public file server. We load Bootstrap from a CDN instead of downloading it. |
| **Class (CSS)** | A label you put on HTML elements so CSS can style them: `<div class="card">`. |
| **Class (JS)** | A blueprint for creating objects. |
| **CLI / terminal** | The black text window where you type commands like `npm install`. |
| **Commit (Git)** | A saved snapshot of your project with a message, like a "save point" in a game. |
| **Component (React)** | A reusable piece of UI, written as a function that returns JSX. |
| **Console** | The DevTools tab where JavaScript errors and `console.log` messages appear. |
| **Cookie** | A tiny piece of text the browser stores and sends to the server with every request. |
| **CORS** | A browser safety rule that blocks a page from calling a *different* website's API unless that API allows it. |
| **CRUD** | Create, Read, Update, Delete — the four basic things you do with data. |
| **CSS** | Cascading Style Sheets: the language for colours, fonts and layout. |
| **Database** | An organised place to store data permanently. We use MongoDB. |
| **Debugging** | Finding and fixing bugs. |
| **Deploy** | Putting your app on the internet so anyone can use it. |
| **DevTools** | The developer tools built into the browser (right-click → Inspect). |
| **Document (MongoDB)** | One record, stored like a JSON object: `{ name: 'Suya Spot', rating: 4.2 }`. |
| **Collection (MongoDB)** | A group of documents, like a table: `restaurants`. |
| **DOM** | Document Object Model — the browser's live, editable version of your HTML that JavaScript can change. |
| **Element** | One piece of an HTML page, e.g. a `<p>` paragraph or a `<button>`. |
| **Endpoint / route** | One address in an API, e.g. `GET /api/restaurants/9`. |
| **Environment variable** | A secret or setting kept outside your code (in a `.env` file), e.g. your database password. |
| **Event** | Something that happens on the page: a click, a key press, a form submit. |
| **Express** | A small Node.js library that makes building web servers and APIs easy. |
| **Framework / library** | Ready-made code you build on top of (Bootstrap, Express, React). |
| **Frontend** | The part of an app that runs in the browser — what users see and click. |
| **Function** | A named, reusable block of code: `function greet(name) { return 'Hi ' + name; }` |
| **Git** | A version control tool: it tracks every change to your code. |
| **GitHub** | A website that stores Git projects online and lets people collaborate. |
| **Hook (React)** | A special React function starting with `use`, like `useState` or `useEffect`. |
| **Hosting** | A service that keeps your website online (Render, Vercel, Netlify, GitHub Pages). |
| **HTML** | HyperText Markup Language: the structure and content of a web page. |
| **HTTP methods / verbs** | The type of request: **GET** (read), **POST** (create), **PUT/PATCH** (update), **DELETE** (delete). |
| **HTTP status code** | A number in every response: **200** OK, **201** Created, **400** Bad request, **401** Not logged in, **404** Not found, **500** Server error. |
| **JSON** | JavaScript Object Notation — a text format for data that every language understands. |
| **JSX** | HTML-like syntax inside JavaScript, used by React. |
| **localStorage** | Storage in the browser that stays even after you close it (about 5 MB, per website). |
| **Middleware** | In Express: a function that runs on a request *before* your route, e.g. checking a login token. |
| **Mongoose** | A Node.js library that makes working with MongoDB easier (schemas, validation). |
| **MVC** | Model–View–Controller: a way to organise code into data (Model), display (View) and logic (Controller). |
| **Node.js** | A program that runs JavaScript outside the browser — used to build servers. |
| **npm** | Node Package Manager: installs libraries (`npm install express`). |
| **Object** | A collection of named values: `{ name: 'Ada', age: 25 }`. |
| **Package.json** | The "ID card" of a Node project: its name, scripts and the libraries it needs. |
| **Payment gateway** | A service (Stripe, Paystack, Razorpay…) that safely takes card payments for you. |
| **Port** | A numbered "door" on a computer. Our API runs on port 5000: `http://localhost:5000`. |
| **Props (React)** | Data passed from a parent component to a child component. |
| **Promise** | A JavaScript object meaning "I will give you a value later (or an error)". |
| **Query string** | The part of a URL after `?`: `filter.html?mealtype=1&location=3`. |
| **Repository (repo)** | A project folder tracked by Git. |
| **Request / response** | The question the browser sends and the answer the server sends back. |
| **Responsive design** | A layout that adapts to any screen size, from phone to big monitor. |
| **REST API** | A common style of API that uses URLs for things (`/restaurants`) and HTTP verbs for actions. |
| **Schema** | The "shape" of data: which fields a document has and their types. |
| **Selector (CSS)** | The part of a CSS rule that picks elements: `h1`, `.card`, `#logo`. |
| **Server** | A computer (or program) that answers requests. |
| **sessionStorage** | Like localStorage, but cleared when the browser tab closes. |
| **State (React)** | Data that can change over time and makes React redraw the screen when it does. |
| **String** | Text in code, written in quotes: `'hello'`. |
| **Syntax** | The grammar rules of a programming language. |
| **Tag (HTML)** | The markers that make an element: `<p>` (opening) and `</p>` (closing). |
| **Token (auth)** | A long string the server gives you after login; you send it back to prove who you are. |
| **Variable** | A named box that holds a value: `let price = 12;` |
| **Virtual DOM** | React's lightweight copy of the page that it uses to update only what changed. |
