# FoodieHub — Reference Solutions

> ⚠️ **Try first, peek later.** Struggling for a while is how the learning happens. Use these to check your work or to get unstuck on one specific part — then close them and write it yourself.

| Folder | Milestone | How to run |
|---|---|---|
| [`m1-html/`](/capstone/solutions/m1-html/) | 1 | Open `index.html` with Live Server |
| [`m2-css/`](/capstone/solutions/m2-css/) | 2 | Open `index.html` with Live Server |
| [`m3-bootstrap/`](/capstone/solutions/m3-bootstrap/) | 3 | Open `index.html` with Live Server (needs internet for the Bootstrap CDN) |
| [`m4-javascript/`](/capstone/solutions/m4-javascript/) | 4 | Open `index.html` with Live Server |
| [`backend/`](/capstone/solutions/backend/) | 5, 6, 8 | See below |
| [`frontend-react/`](/capstone/solutions/frontend-react/) | 7, 8 | See below |

## Backend (milestones 5, 6, 8)

Requirements: Node.js 20+ and a MongoDB database (free [Atlas](https://www.mongodb.com/cloud/atlas/register) cluster, or MongoDB installed locally).

```bash
cd capstone/solutions/backend
npm install
cp .env.example .env        # Windows: copy .env.example .env   — then edit MONGO_URI and JWT_SECRET
npm run seed                # fills the database with the sample data
npm run dev                 # http://localhost:5000/api
```

API summary:

| Method | URL | Purpose |
|---|---|---|
| GET | `/api/locations` · `/api/mealtypes` · `/api/mealtypes/:id` · `/api/cuisines` | lookup lists |
| GET | `/api/restaurants?location=&q=` | list / search by name |
| GET | `/api/restaurants/filter?mealtype=&location=&cuisine=1,2&lcost=&hcost=&sort=1\|-1&page=&limit=` | filter + sort + paginate |
| GET | `/api/restaurants/:id` · `/api/restaurants/:id/menu` | details, menu |
| POST | `/api/auth/signup` · `/api/auth/login` | accounts (returns a JWT) |
| GET | `/api/auth/me` | current user (Bearer token) |
| POST | `/api/orders` | create an order (server computes prices) |
| GET | `/api/orders/mine` · `/api/orders/:id` | orders |
| POST | `/api/payments/checkout` · `/api/payments/verify` | Stripe Checkout (or demo mode) |

Structure (MVC):

```text
backend/
├── server.js               connect to MongoDB, then listen
├── .env.example            the settings you need
└── src/
    ├── app.js              middleware, routes, error handlers (+ serves the React build if present)
    ├── config/db.js
    ├── models/             Location, MealType, Cuisine, Restaurant (embedded menu), User, Order
    ├── controllers/        lookup, restaurant, auth, order, payment
    ├── routes/             one router per resource
    ├── middleware/         auth (JWT), errorHandler
    └── seed/               seed.js + foodiehub-data.json
```

## React front end (milestones 7, 8)

With the backend running in another terminal:

```bash
cd capstone/solutions/frontend-react
npm install
npm run dev                 # http://localhost:5173 — /api calls are proxied to :5000
```

## Run everything as ONE app (like production)

```bash
cd capstone/solutions/frontend-react && npm install && npm run build
cd ../backend && npm start   # http://localhost:5000 serves the React app AND the API
```

## How these solutions were checked

- The static milestones and the React app were opened in a real browser (Chromium) and every flow in the demo videos was clicked through: filtering, pagination, the cart, form validation, sign-up, ordering and demo-mode payment.
- The React app was built with `npm run build`.
- The Express routes and controllers were exercised end-to-end, but against an **in-memory stand-in for MongoDB** (the recording environment could not run a MongoDB server). With a real database, run `npm run seed` first; if anything behaves differently, check the [Milestone 6 troubleshooting table](/capstone/milestone-6-mongodb.md#-common-problems).
