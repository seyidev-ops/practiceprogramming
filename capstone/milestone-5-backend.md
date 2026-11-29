# Milestone 5 · Build the FoodieHub Backend with Node.js and Express

**Module 3 · Weeks 8–9** · ⏱️ 8–10 hours · Uses: [Week 8: Node.js](/course/module-3/week-08-nodejs.md), [Week 9: Express](/course/module-3/week-09-expressjs.md)

## 🎯 Goal

A **REST API** that serves FoodieHub's data as JSON, organised with **MVC** folders. In this milestone the data still comes from the JSON file (no database yet) so you can focus on Express. Milestone 6 swaps the file for MongoDB **without changing the URLs**.

## 👀 What it should look like

🎥 **Code-along:** [Building an Express API: routes, params, POST, status codes](/media/videos/codealong-04-first-express-api.mp4)

When you run `npm run dev` the terminal shows:

```text
🚀 FoodieHub API running at http://localhost:5000
10:42:01 AM GET /api/restaurants/filter?mealtype=1&location=3
```

And these URLs return JSON in your browser / Postman:

| Request | Response (shortened) |
|---|---|
| `GET /api` | `{ "message": "Welcome to the FoodieHub API 🍔" }` |
| `GET /api/locations` | `[ { "location_id": 1, "name": "Lagos", … }, … 4 items ]` |
| `GET /api/mealtypes` | `[ { "mealtype_id": 1, "name": "Breakfast", … }, … 6 items ]` |
| `GET /api/restaurants?location=3&q=va` | `[ { "restaurant_id": 10, "name": "Vada Pav Express", … } ]` |
| `GET /api/restaurants/filter?mealtype=2&page=1` | `{ "restaurants": [ …2 items… ], "page": 1, "totalPages": 4, "total": 7 }` |
| `GET /api/restaurants/9` | `{ "restaurant_id": 9, "name": "Bombay Breakfast Club", … }` |
| `GET /api/restaurants/9/menu` | `[ { "item_id": 901, "name": "Masala Dosa", "price": 3, … }, … ]` |
| `GET /api/restaurants/999` | **404** `{ "message": "Restaurant not found" }` |
| `GET /api/nope` | **404** `{ "message": "Route not found: GET /api/nope" }` |

## 🪜 Steps

### Step 1 — Project setup

```bash
mkdir foodiehub-backend && cd foodiehub-backend
npm init -y
npm install express cors dotenv
npm install -D nodemon
mkdir -p src/controllers src/routes src/middleware src/data
```

Copy [`foodiehub-data.json`](/capstone/solutions/backend/src/seed/foodiehub-data.json) into `src/data/`. Add scripts to `package.json`: `"start": "node server.js"`, `"dev": "nodemon server.js"`. Create `.gitignore` with `node_modules` and `.env`.

### Step 2 — `server.js` and `src/app.js`

`app.js` creates the app and registers middleware (`cors()`, `express.json()`, a request logger) and routes; `server.js` only starts it with `app.listen(process.env.PORT || 5000)`. Keeping them separate makes testing easier later.

✅ **Check:** `npm run dev` → open <http://localhost:5000/api> → the welcome JSON.

### Step 3 — Lookup routes (locations, meal types, cuisines)

`src/controllers/lookupController.js` exports `getLocations`, `getMealTypes`, `getMealType`, `getCuisines`. `src/routes/locationRoutes.js` maps `router.get('/', getLocations)`. In `app.js`: `app.use('/api/locations', require('./routes/locationRoutes'))`.

✅ **Check:** <http://localhost:5000/api/mealtypes> lists 6 meal types.

### Step 4 — Restaurant routes

| Route | Controller | Notes |
|---|---|---|
| `GET /` | `getRestaurants` | optional `?location=` and `?q=` (name contains, case-insensitive) |
| `GET /filter` | `filterRestaurants` | **before** `/:id`! Reads `mealtype, location, cuisine (comma list), lcost, hcost, sort, page`. Returns `{ restaurants, page, totalPages, total }` |
| `GET /:id` | `getRestaurant` | 404 if not found |
| `GET /:id/menu` | `getMenu` | |

Reuse your **`applyFilters` logic from Milestone 4** — the same rules, now on the server.

✅ **Check:** `/api/restaurants/filter?mealtype=2&cuisine=3&sort=-1` returns Chinese lunch places, most expensive first.

### Step 5 — Error handling middleware

`src/middleware/errorHandler.js`: a `notFound` handler (404 JSON) and an `errorHandler(err, req, res, next)` (500 JSON, logs the error). Register them **last** in `app.js`.

✅ **Check:** <http://localhost:5000/api/nope> → 404 JSON, not an HTML error page.

### Step 6 — Test everything in Postman / REST Client

Create a collection with every request from the table above. Save it in your repo (`requests.http` or an exported Postman collection) — reviewers love this.

### Step 7 — Connect the Milestone 4 front end (client–server connection)

In your M4 `home.js`, replace `FOODIEHUB_DATA.locations` with:

```js
const locations = await (await fetch('http://localhost:5000/api/locations')).json();
```

Open the page with Live Server. See the CORS error? `app.use(cors())` fixes it. Use the **Network** tab to watch the request.

## 🧯 Common problems

| Problem | Fix |
|---|---|
| `Cannot GET /api/...` | Route not registered, typo in the path, or the base route in `app.use` differs. |
| `/filter` returns "Restaurant not found" | `/:id` is declared before `/filter`. Swap them. |
| `req.body` is `undefined` | Add `app.use(express.json())` **before** the routes. |
| `EADDRINUSE: port 5000` | Another server is running. Stop it (<kbd>Ctrl</kbd>+<kbd>C</kbd>) or change `PORT`. (On macOS, AirPlay sometimes uses 5000 — use 5001.) |
| CORS error in the browser | `app.use(cors())` on the server. It's never fixed on the front end. |

## ☑️ Done when…

- [ ] MVC folders: `routes/`, `controllers/`, `middleware/`
- [ ] All endpoints in the table work with correct status codes
- [ ] Filtering, sorting and pagination work through query parameters
- [ ] Unknown routes and ids return JSON 404s
- [ ] A saved Postman collection / `requests.http`

## 💾 Commit

```bash
git add . && git commit -m "Milestone 5: Express REST API for FoodieHub (MVC)" && git push
```

## 🔑 Reference solution

The final backend (with MongoDB already added) is in [`capstone/solutions/backend/`](/capstone/solutions/backend/). Compare your controllers with [`restaurantController.js`](/capstone/solutions/backend/src/controllers/restaurantController.js) — the only difference is that it queries MongoDB instead of an array.

Next: [Milestone 6 — MongoDB →](/capstone/milestone-6-mongodb.md)
