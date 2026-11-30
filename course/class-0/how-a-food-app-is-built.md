# Class 0 · How a Site Like Zomato Is Built

Our capstone, **FoodieHub**, is a restaurant-discovery and food-ordering app in the style of Zomato. Let's take it apart to see what's inside — and which part of the class teaches each piece.

🎥 **Demo:** [The finished FoodieHub app](/media/videos/capstone-final-demo.mp4)

## The three screens

| Home page | Filter (search results) page | Restaurant details page |
|---|---|---|
| ![Home](/media/screenshots/capstone-react-home.png) | ![Filter](/media/screenshots/capstone-react-filter.png) | ![Details](/media/screenshots/capstone-react-details.png) |
| Pick a city, search restaurants, or click a **Quick Search** (Breakfast, Lunch…) | Filter by city, cuisine, price; sort; pages of results | Photos, tabs (Overview / Contact), **Place Online Order** |

## What happens behind one click

You click **"Dinner"**, then tick **"Indian"**:

```text
React (browser)                          Express (server)                     MongoDB (database)
───────────────                          ────────────────                     ──────────────────
navigate to /filter?mealtype=3
fetch GET /api/restaurants/filter  ───►  read the query string
       ?mealtype=3&cuisine=2             build a query { mealtype_ids: 3,  ──►  find matching restaurant
                                                  cuisine_ids: {$in:[2]} }      documents, sort by price
                                         send JSON  ◄──────────────────────────  [ {...}, {...} ]
draw the result cards  ◄───────────────  200 OK [ {...}, {...} ]
```

## Which module builds which part

| Part of FoodieHub | Built with | Module / milestone |
|---|---|---|
| Page structure (headings, images, forms) | HTML | Module 1 · [M1](/capstone/milestone-1-html.md) |
| Colours, layout, cards | CSS | Module 1 · [M2](/capstone/milestone-2-css.md) |
| Works on phones, navbar, modals, carousel | Bootstrap | Module 1 · [M3](/capstone/milestone-3-bootstrap.md) |
| Search suggestions, filters, cart, form checks | JavaScript | Module 2 · [M4](/capstone/milestone-4-javascript.md) |
| The API (`/api/restaurants/...`) | Node.js + Express | Module 3 · [M5](/capstone/milestone-5-backend.md) |
| Saving restaurants, users and orders | MongoDB | Module 3 · [M6](/capstone/milestone-6-mongodb.md) |
| A fast, component-based front end | React | Module 4 · [M7](/capstone/milestone-7-react.md) |
| Paying for orders, going live | Stripe, Render/Vercel | Module 4 · [M8](/capstone/milestone-8-payment-deploy.md) |

## The data, drawn as boxes

```text
locations            mealtypes             cuisines
{ location_id: 3,    { mealtype_id: 1,     { cuisine_id: 2,
  name: "Mumbai" }     name: "Breakfast" }   name: "Indian" }
        ▲                     ▲                     ▲
        │ location_id         │ mealtype_ids        │ cuisine_ids
        └──────────────┬──────┴─────────────────────┘
                 restaurants
                 { restaurant_id: 9, name: "Bombay Breakfast Club",
                   location_id: 3, mealtype_ids: [1], cuisine_ids: [2],
                   min_price: 7, rating: 4.7,
                   menu: [ { name: "Masala Dosa", price: 3 }, ... ] }

users  { name, email, password(hash) }        orders { restaurant_id, items[], total, customer{}, status }
```

## ✍️ Exercise: plan like a developer

Open a real food-delivery website or app you know. On paper (or in a doc), write:

1. The 3 most important screens.
2. For each screen: what **data** it shows, and what the user can **do**.
3. Which actions need the **server** (anything shared between users or that must be safe, like payments) and which can stay in the **browser** (opening a menu, switching a tab).

## ✅ Checklist

- [ ] I can name the 3 FoodieHub screens and what each does
- [ ] I can explain what the browser, server and database each do when I filter restaurants
- [ ] I created my empty `foodiehub` repository on GitHub

Next: [Jobs & interview tips →](/course/class-0/jobs-and-interview-tips.md)
