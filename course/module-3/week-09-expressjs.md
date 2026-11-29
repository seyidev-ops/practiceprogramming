# Week 9 · Express.js

> 🧠 **Express is a toolkit that makes Node servers short and readable.** Plain Node is like cooking over a campfire; Express gives you a proper kitchen with labelled stations ("routes") and helpers.

🎥 **Code-along:** [Build your first Express API: GET, URL params, POST and status codes](/media/videos/codealong-04-first-express-api.mp4)

🎬 **Watch:** [Express Crash Course](https://www.youtube.com/watch?v=CnH3kAXSrmU)

## 1. Express features and installation

- **Routing** — "when someone asks for `GET /api/restaurants`, run this function".
- **Middleware** — small functions that run on every request (logging, reading JSON, checking logins).
- **Helpers** — `res.json()`, `res.status()`, `req.params`, `req.query`, `req.body`.

```bash
mkdir foodiehub-api && cd foodiehub-api
npm init -y
npm install express
npm install -D nodemon
```

```js
// server.js
const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Hello from Express!');
});

app.listen(3000, () => console.log('Server on http://localhost:3000'));
```

## 2. Body parser (reading JSON that clients send)

When a client sends JSON in a POST, Express needs to **parse** (read) it into `req.body`. In old tutorials you'll see the `body-parser` package. Today it's built in:

```js
app.use(express.json());                          // ✅ modern: JSON bodies → req.body
app.use(express.urlencoded({ extended: true }));  // HTML form posts → req.body
// old way (still works): const bodyParser = require('body-parser'); app.use(bodyParser.json());
```

## 3. GET and POST REST APIs

**REST** is a simple, popular style for APIs:

- URLs name **things** (nouns): `/api/restaurants`, `/api/orders/7`
- HTTP verbs say **what to do** with them: GET, POST, PUT/PATCH, DELETE
- Data travels as **JSON**

```js
const restaurants = [
  { id: 1, name: 'Mama Put Kitchen', city: 'Lagos', cost: 12 },
  { id: 2, name: 'Vada Pav Express', city: 'Mumbai', cost: 4 },
];

// GET all
app.get('/api/restaurants', (req, res) => {
  res.json(restaurants);
});

// POST = create
app.post('/api/restaurants', (req, res) => {
  const { name, city, cost } = req.body;
  if (!name || !city) {
    return res.status(400).json({ message: 'name and city are required' });  // validate on the server!
  }
  const restaurant = { id: restaurants.length + 1, name, city, cost: Number(cost) || 0 };
  restaurants.push(restaurant);
  res.status(201).json(restaurant);    // 201 Created
});
```

## 4. Request params (route parameters) and query strings

```js
// Route parameter: /api/restaurants/2   → req.params.id === '2'
app.get('/api/restaurants/:id', (req, res) => {
  const found = restaurants.find((r) => r.id === Number(req.params.id));
  if (!found) return res.status(404).json({ message: 'Restaurant not found' });
  res.json(found);
});

// Query string: /api/search?city=Lagos&maxCost=20 → req.query.city === 'Lagos'
app.get('/api/search', (req, res) => {
  const { city, maxCost } = req.query;
  let result = restaurants;
  if (city) result = result.filter((r) => r.city === city);
  if (maxCost) result = result.filter((r) => r.cost <= Number(maxCost));
  res.json(result);
});
```

| Use | When | Example |
|---|---|---|
| **Params** `/:id` | identify ONE specific thing | `/api/restaurants/9` |
| **Query** `?a=1&b=2` | optional filters, sorting, pages | `/api/restaurants/filter?mealtype=1&sort=-1&page=2` |
| **Body** `req.body` | data to create/update (POST/PUT) | `{ "name": "Suya Spot" }` |

## 5. Routing with Express Router

As your API grows, split routes into files:

```js
// routes/restaurantRoutes.js
const router = require('express').Router();
router.get('/', listRestaurants);         // GET /api/restaurants
router.get('/:id', getRestaurant);        // GET /api/restaurants/9
module.exports = router;

// app.js
app.use('/api/restaurants', require('./routes/restaurantRoutes'));   // the "base route"
```

> ⚠️ **Route order matters.** Put `router.get('/filter', …)` **before** `router.get('/:id', …)`, or Express will think the word "filter" is an id.

## 6. Middleware

Middleware are functions with `(req, res, next)` that run **in order** before your route. Call `next()` to continue.

```js
// a logger: runs on EVERY request
app.use((req, res, next) => {
  console.log(new Date().toLocaleTimeString(), req.method, req.url);
  next();
});

// protect one route only
function requireLogin(req, res, next) {
  if (!req.headers.authorization) return res.status(401).json({ message: 'Please log in' });
  next();
}
app.get('/api/orders/mine', requireLogin, listMyOrders);

// error handler: 4 arguments, registered LAST
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: 'Something went wrong' });
});
```

> 💡 **Express 5** automatically sends errors thrown inside `async` route handlers to your error handler — no more wrapping every route in `try/catch` (Express 4 needed that).

## 7. Client–server connection using Express (and CORS)

Your front end runs on one address (e.g. `http://localhost:5173` or `5500` for Live Server) and the API on another (`http://localhost:5000`). Browsers block that by default — a safety rule called **CORS**. Allow your front end:

```bash
npm install cors
```

```js
const cors = require('cors');
app.use(cors({ origin: 'http://localhost:5173' }));   // or cors() to allow everyone (fine while learning)
```

Then the front end can call it:

```js
const res = await fetch('http://localhost:5000/api/restaurants');
const restaurants = await res.json();
```

🎬 **Watch:** [CORS in 100 Seconds](https://www.youtube.com/watch?v=4KHiSt0oLJ0)

## 8. MVC architecture

> 🧠 **MVC** splits code into three jobs, like a restaurant:
> - **Model** = the store room: the shape of the data and how to save/load it (`models/Restaurant.js`).
> - **View** = the plate the customer sees: in an API that's the JSON (or the React app).
> - **Controller** = the chef: takes the order (request), uses the models, prepares the response (`controllers/restaurantController.js`).
> **Routes** are the waiter who maps "GET /api/restaurants" to the right chef.

```text
foodiehub-backend/
├── server.js                  ← starts everything
└── src/
    ├── app.js                 ← express app + middleware
    ├── config/db.js           ← database connection
    ├── models/                ← M: data shapes (Mongoose schemas)
    ├── controllers/           ← C: the logic for each route
    ├── routes/                ← URL → controller
    └── middleware/            ← auth, error handling
```

This is exactly how the capstone backend is organised: [capstone/solutions/backend](/capstone/solutions/backend/).

🎬 **Watch:** [What is MVC? Model View Controller Explained](https://www.youtube.com/watch?v=H_-7oO0R17c)

## 9. Debugging APIs in Chrome: the Inspect panel

Open DevTools (<kbd>F12</kbd>) on your front end and learn each tab:

| Panel | Use it to… |
|---|---|
| **Elements** | see and edit the live HTML/CSS |
| **Console** | read errors, run JavaScript, `console.log` output |
| **Sources** | read your JS files, set breakpoints, step through code |
| **Network** | see **every request** to your API: URL, method, status, request body, response, timing. **Your #1 API debugging tool.** Filter by **Fetch/XHR**. |
| **Application** | inspect localStorage, sessionStorage, cookies; clear them |
| **Performance** | record what's slow when the page loads or you click |

**Typical API bug hunt:** Network tab → click the red request → **Headers** (right URL? right method?) → **Payload** (did you send what you think?) → **Response** (what did the server say?). Then check the server's terminal for its log/error.

🎬 **Watch:** [Chrome Dev Tools Network Traffic](https://www.youtube.com/watch?v=bQyXQDQFPag)

## ✍️ Exercises

1. Build the API from the code-along video and test all routes in Postman.
2. Add `PUT /api/restaurants/:id` (update) and `DELETE /api/restaurants/:id`.
3. Add a middleware that adds a `X-Response-Time` header.
4. Move the routes into `routes/` and the logic into `controllers/` (MVC).
5. Call your API from a simple HTML page with `fetch` and show the list — and fix the CORS error you'll probably see first!

## 🏆 Capstone

→ **[Milestone 5: Build the FoodieHub backend with Express](/capstone/milestone-5-backend.md)**

## ✅ Checklist

- [ ] I can create an Express server with GET and POST routes
- [ ] I know when to use params, query strings and the body
- [ ] I can write middleware and an error handler
- [ ] I can explain MVC and organise my files that way
- [ ] I fixed a CORS error and debugged a request in the Network tab
