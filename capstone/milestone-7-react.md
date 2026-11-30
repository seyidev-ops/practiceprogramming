# Milestone 7 · Build the FoodieHub Front End with React

**Module 4 · Weeks 12–17** · ⏱️ 20–30 hours · Uses: [Weeks 12–13](/course/module-4/week-12-13-react-basics.md), [Weeks 14–15](/course/module-4/week-14-15-react-state-data.md), [Weeks 16–17](/course/module-4/week-16-17-react-router-forms.md)

## 🎯 Goal

A React (Vite) single-page app that talks to your Milestone 6 API: Home, Filter and Details pages with routing, live data, log in / sign up, and the full ordering flow up to the "Proceed to pay" button (payment itself is Milestone 8).

## 👀 What it should look like

🎥 **Demo:** [The complete flow in React (48 s)](/media/videos/capstone-final-demo.mp4)

| Home | Filter | Details | Order modal |
|---|---|---|---|
| ![](/media/screenshots/capstone-react-home.png) | ![](/media/screenshots/capstone-react-filter.png) | ![](/media/screenshots/capstone-react-details.png) | ![](/media/screenshots/capstone-react-order-modal.png) |

| Phone: home | Phone: filter | 404 page |
|---|---|---|
| ![](/media/screenshots/capstone-react-home-phone.png) | ![](/media/screenshots/capstone-react-filter-phone.png) | ![](/media/screenshots/capstone-react-404.png) |

## 🧱 The component plan

```text
src/
├── main.jsx                 BrowserRouter + AuthProvider + global CSS
├── App.jsx                  <Routes>: /  /filter  /restaurant/:id  /payment/result  *
├── api.js                   one fetch helper (adds JSON headers + token, throws on errors)
├── context/AuthContext.jsx  user + token for the whole app (login, signup, logout)
├── components/
│   ├── Header.jsx           red bar for inner pages
│   ├── AuthButtons.jsx      Log in / Sign up buttons + modal (react-bootstrap)
│   ├── Wallpaper.jsx        hero: location dropdown + AsyncTypeahead search
│   ├── QuickSearches.jsx    fetches meal types → QuickSearchItem ×6
│   ├── QuickSearchItem.jsx  onClick → navigate('/filter?mealtype=…')
│   ├── FilterPanel.jsx      location, cuisines, cost, sort (controlled inputs)
│   ├── ResultCard.jsx       one restaurant
│   ├── Pagination.jsx
│   ├── OrderModal.jsx       menu → add/remove → subtotal → delivery form
│   └── ErrorBoundary.jsx    class component (lifecycle methods)
└── pages/  Home.jsx  Filter.jsx  Details.jsx  PaymentResult.jsx  NotFound.jsx
```

## 🪜 Steps

### Part A — Setup and the Home page (weeks 12–15)

**A1. Create the app and install libraries**

```bash
npm create vite@latest foodiehub-frontend -- --template react
cd foodiehub-frontend
npm install react-router-dom bootstrap bootstrap-icons react-bootstrap react-bootstrap-typeahead
npm run dev
```

Copy the `images/` folder into `public/images/`. Import Bootstrap CSS, Bootstrap Icons CSS and the typeahead CSS in `main.jsx`.

**A2. Proxy API calls to Express** (no CORS headaches in development) — `vite.config.js`:

```js
server: { proxy: { '/api': 'http://localhost:5000' } }
```

Now `fetch('/api/locations')` from React reaches your Express server. Run **both**: `npm run dev` in the backend folder *and* in the frontend folder (two terminals).

✅ **Check:** <http://localhost:5173/api/locations> shows the JSON from Express.

**A3. `api.js` helper** — one function for all requests (see the [solution](/capstone/solutions/frontend-react/src/api.js)).

**A4. Routing skeleton** — `App.jsx` with the five routes and simple placeholder pages. Add `NotFound` for `*`.

✅ **Check:** `/filter`, `/restaurant/9` and `/whatever` each show different text.

**A5. Home = `Wallpaper` + `QuickSearches`**, with the `location` state **lifted up** into `Home` and saved to sessionStorage.

**A6. Location dropdown** — `useEffect(() => api('/locations').then(setLocations), [])`.

**A7. Search box** — `AsyncTypeahead` calling `/api/restaurants?q=…&location=…`; on select, `navigate('/restaurant/' + id)`.

**A8. Quick searches** — map meal types to `QuickSearchItem`s (with `key`!), each navigating to `/filter?mealtype=…&location=…` on click.

**A9. Auth** — `AuthContext` (login/signup call your API, keep `{ user, token }` in state + localStorage) and `AuthButtons` (react-bootstrap `Modal` with a controlled form). The header shows "Hi, Ada 👋" after logging in.

✅ **Check (Part A):** home page matches the screenshot; choosing a city + clicking "Dinner" opens `/filter?mealtype=3&location=…`; sign up works and survives a page refresh.

### Part B — Filter and Details pages (weeks 16–17)

**B1. Filter page state** — `const [filters, setFilters] = useState({ location, cuisine: [], cost: '', sort: 1, page: 1 })`, `mealtype` from `useSearchParams()`.

**B2. One `useEffect([filters, mealtype])`** that builds the query string and calls `/api/restaurants/filter`. Ignore late answers with a `cancelled` flag in the cleanup.

**B3. `FilterPanel`** — controlled select, checkboxes (array toggle), radios and sort buttons; every change resets `page` to 1.

**B4. `ResultCard`** (with `<Link to={'/restaurant/' + id}>`) and **`Pagination`**.

✅ **Check:** the same numbers as the API: Lunch → "7 restaurant(s) found", 4 pages.

**B5. Details page** — `useParams()` → fetch `/api/restaurants/:id` → react-bootstrap `Carousel` + `Tabs`. Spinner while loading; friendly error for a bad id.

**B6. `OrderModal`** — opens on "Place Online Order"; fetches `/api/restaurants/:id/menu`; `cart` object state; **Add / − / +**; **subtotal** computed with `reduce`; "Pay Now" disabled at $0; switches to a validated **delivery form**.

**B7. Place the order** — `POST /api/orders` with `{ restaurant_id, items: [{item_id, quantity}], customer }` and the token if logged in. (Milestone 8 continues from here to payment.)

**B8. Error boundary + 404** — wrap `<Routes>` in the class-based `ErrorBoundary`.

## 🧯 Common problems

| Problem | Fix |
|---|---|
| `Failed to fetch` / `ECONNREFUSED` in the Vite terminal | The Express server isn't running, or it's on a different port than the proxy. |
| Infinite requests in the Network tab | A `useEffect` without a dependency array that sets state — add `[]` or the right dependencies. |
| "Each child in a list should have a unique key" | Add `key={item.id}` to the top element inside `.map()`. |
| Page refresh on `/restaurant/9` gives 404 (after deploying) | Configure the SPA fallback — see [Deployment](/course/module-4/week-18-deployment.md). |
| Checkbox doesn't stay ticked | It's controlled: `checked` must come from state and `onChange` must update it. |
| Images missing | Files in `public/images/` are served from `/images/…` — note the leading slash. |

## ☑️ Done when…

- [ ] 5 routes including a 404 page; navigation without full reloads
- [ ] Home: dropdown, typeahead search, quick searches, auth modals
- [ ] Filter: location, cuisines, cost, sort, pagination — all from the API
- [ ] Details: carousel, tabs, order modal with add/remove and correct subtotal
- [ ] Delivery form validated; `POST /api/orders` succeeds
- [ ] Works on a phone-sized screen; no errors or key warnings in the Console

## 💾 Commit

```bash
git add . && git commit -m "Milestone 7: React front end with routing, filters and ordering" && git push
```

## 🔑 Reference solution

[`capstone/solutions/frontend-react/`](/capstone/solutions/frontend-react/) — how to run both apps together: [solutions README](/capstone/solutions/README.md).

Next: ⭐ [COVID tracker mini project](/practice-projects/mini-4-covid-tracker/README.md), then [Milestone 8 — Payments & deployment →](/capstone/milestone-8-payment-deploy.md)
