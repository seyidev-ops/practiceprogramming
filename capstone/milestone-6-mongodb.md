# Milestone 6 · Make the FoodieHub Database with MongoDB

**Module 3 · Weeks 10–11** · ⏱️ 8–12 hours · Uses: [Weeks 10–11: MongoDB](/course/module-3/week-10-11-mongodb.md)

## 🎯 Goal

Move all FoodieHub data into **MongoDB** (Atlas or local) using **Mongoose**: models with validation, a **seed script** (bulk insert), the same API URLs now powered by real queries, plus **users** (sign up / log in with hashed passwords and JWT tokens) and **orders** (prices calculated on the server).

## 👀 What it should look like

**Terminal:**

```text
$ npm run seed
Connected. Clearing old data...
✅ Inserted 4 locations, 6 meal types, 5 cuisines and 16 restaurants.

$ npm run dev
✅ MongoDB connected: cluster0-shard-00-01.abcde.mongodb.net/foodiehub
🚀 FoodieHub API running at http://localhost:5000
```

**MongoDB Compass:** a `foodiehub` database with collections `cuisines`, `locations`, `mealtypes`, `restaurants` (16 documents, each with an embedded `menu` array) — and, after you sign up and order, `users` and `orders`.

**New endpoints:**

| Request | Body | Response |
|---|---|---|
| `POST /api/auth/signup` | `{ "name": "Ada", "email": "ada@example.com", "password": "secret123" }` | **201** `{ "user": {…}, "token": "eyJhbGci…" }` |
| `POST /api/auth/login` | `{ "email": "…", "password": "…" }` | **200** same shape · **401** if wrong |
| `GET /api/auth/me` | header `Authorization: Bearer <token>` | **200** the user · **401** without token |
| `POST /api/orders` | `{ "restaurant_id": 9, "items": [{ "item_id": 901, "quantity": 2 }], "customer": { "name": "Ada", "phone": "08012345678", "address": "12 Example St" } }` | **201** the order with `total` computed **by the server** and `status: "pending"` |
| `GET /api/orders/mine` | token header | the user's orders |

## 🪜 Steps

### Step 1 — Create the database

Follow the Atlas steps in the [lesson](/course/module-3/week-10-11-mongodb.md#5-set-up-mongodb-atlas-free-cloud-database--step-by-step) (or install MongoDB locally). Create `.env` from [`.env.example`](/capstone/solutions/backend/.env.example):

```text
PORT=5000
MONGO_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/foodiehub
JWT_SECRET=some-long-random-text
CLIENT_URL=http://localhost:5173
```

```bash
npm install mongoose bcryptjs jsonwebtoken
```

### Step 2 — Connect (`src/config/db.js`)

Connect once at startup and **only then** start listening. Exit with a clear message if `MONGO_URI` is missing or wrong.

✅ **Check:** `npm run dev` prints `✅ MongoDB connected`.

### Step 3 — Models

Create `Location`, `MealType`, `Cuisine`, `Restaurant` (with an **embedded** `menuItemSchema`), `User` (`email` unique + lowercase; `password` with `select: false`) and `Order` (references a `User`; `items`, `total`, `customer` with a phone **regex**, `status` with an **enum** `pending | paid | failed`). Add `index: true` on fields you filter by (`location_id`, `mealtype_ids`).

### Step 4 — Seed script (bulk insert)

`src/seed/seed.js`: connect → `deleteMany()` each collection → `insertMany()` each array from the JSON → disconnect. Add `"seed": "node src/seed/seed.js"`.

✅ **Check:** `npm run seed`, then open Compass → 16 restaurants. Run it again — still 16 (it clears first).

### Step 5 — Swap arrays for queries

Change each controller from array methods to Mongoose:

| Before (M5) | After (M6) |
|---|---|
| `data.locations` | `await Location.find().sort({ name: 1 })` |
| `restaurants.find(r => r.restaurant_id === id)` | `await Restaurant.findOne({ restaurant_id: id }).select('-menu')` |
| `applyFilters(...)` + `slice` | build a `query` object → `Restaurant.find(query).sort().skip().limit()` + `countDocuments(query)` |

The filter query **parameterised from the user's search** is shown in the [lesson §14](/course/module-3/week-10-11-mongodb.md#14-parameterising-the-api-based-on-user-search).

✅ **Check:** every request from Milestone 5 returns the **same** JSON as before (plus `_id` fields). Your M4/M5 front end doesn't notice the difference — that's the beauty of an API.

### Step 6 — Sign up and log in

```js
const hashed = await bcrypt.hash(password, 10);              // never store the plain password
const user = await User.create({ name, email, password: hashed });
const token = jwt.sign({ id: user._id, name: user.name }, process.env.JWT_SECRET, { expiresIn: '7d' });
```

Login: `findOne({ email }).select('+password')` → `bcrypt.compare` → token. Protect routes with a `protect` middleware that verifies `Authorization: Bearer <token>`.

✅ **Check:** sign up in Postman → copy the token → `GET /api/auth/me` with the header works; without it → 401. In Compass the password looks like `$2b$10$…` (a hash). Signing up twice with the same email → **409**.

### Step 7 — Orders with server-side prices

`POST /api/orders` receives only **item ids and quantities**. Look up each item's price in the restaurant's menu **in the database**, ignore unknown ids, compute the total, save. Link the order to the user if a valid token is sent (guests can still order).

✅ **Check:** send a fake `"price": 0.01` in the body — the saved order still has the real price. 😎

### Step 8 — Indexes and write concern (bonus)

In Compass → `restaurants` → **Indexes**: see the ones Mongoose created. Try `Order.create(data, { writeConcern: { w: 'majority' } })` (Atlas's default anyway).

## 🧯 Common problems

| Problem | Fix |
|---|---|
| `MongooseServerSelectionError` / timeout | Atlas **Network Access** doesn't allow your IP, wrong password, or special characters in the password not URL-encoded (`@` → `%40`). |
| `bad auth : authentication failed` | Wrong database user/password (it's the *database user*, not your Atlas login). |
| Data goes to a database called `test` | Add the database name in the URI: `….mongodb.net/foodiehub?…` |
| `E11000 duplicate key` | Unique field already exists (e.g. email). Return 409 — the error handler does this. |
| `CastError: Cast to ObjectId failed` | An invalid `_id` in the URL → return 400. |

## ☑️ Done when…

- [ ] All data lives in MongoDB; `npm run seed` rebuilds it
- [ ] Models have validation; menu is embedded; orders reference users
- [ ] Search/filter/sort/paginate run as MongoDB queries
- [ ] Sign up / log in with hashed passwords and JWT; protected route returns 401 without a token
- [ ] Orders compute totals on the server
- [ ] `.env` is git-ignored and `.env.example` documents the variables

## 💾 Commit

```bash
git add . && git commit -m "Milestone 6: MongoDB models, seed, auth and orders" && git push
```

## 🔑 Reference solution

[`capstone/solutions/backend/`](/capstone/solutions/backend/) — read [its README](/capstone/solutions/README.md#backend-milestones-5-6-8) for how to run it.

Next: ⭐ [Video streaming mini project](/practice-projects/mini-3-video-streaming/README.md), then [Milestone 7 — React →](/capstone/milestone-7-react.md)
