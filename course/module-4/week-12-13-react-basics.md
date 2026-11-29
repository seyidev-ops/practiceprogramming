# Weeks 12–13 · React Fundamentals

> 🧠 **React builds user interfaces out of LEGO bricks called components.** A `Navbar` brick, a `RestaurantCard` brick, a `FilterPanel` brick… You build each once and snap them together. When data changes, React automatically redraws only the bricks that need it.

🎥 **Code-along:** [Create a Vite React app and write a component with state](/media/videos/codealong-05-first-react-component.mp4)

🎬 **Watch:** [React Tutorial for Beginners](https://www.youtube.com/watch?v=SqcY0GlETPk)

## 1. What is React? Its features

React is a **JavaScript library** (made by Meta, open source) for building user interfaces.

| Feature | Plain English |
|---|---|
| **Component-based** | UI is split into small reusable pieces. |
| **Declarative** | You describe *what* the screen should look like for the current data; React works out *how* to update the page. No more `document.getElementById(...).innerHTML = ...` everywhere. |
| **Virtual DOM** | React updates the real page efficiently (see below). |
| **One-way data flow** | Data flows **down** from parent to child via props → predictable apps. |
| **JSX** | Write HTML-like code inside JavaScript. |
| **Huge ecosystem** | Routing, UI kits, charts, testing — there's a library for everything. Also React Native for mobile apps. |

## 2. MVC architecture and React's place in it

In MVC (from [Week 9](/course/module-3/week-09-expressjs.md#8-mvc-architecture)), React is the **V — the View**. Your Express API holds the **Controllers** and Mongoose holds the **Models**:

```text
   React app (VIEW)  ── fetch / JSON ──►  Express routes → CONTROLLERS  ──►  Mongoose MODELS ──► MongoDB
   what users see                         the logic                          the data
```

## 3. React architecture: components in a tree

```text
                     <App>
          ┌────────────┼──────────────────┐
       <Home>       <Filter>           <Details>
      ┌───┴────┐    ┌───┴────────┐      ┌──┴───────────┐
 <Wallpaper> <QuickSearches>  <FilterPanel> <ResultCard>×n  <Carousel> <OrderModal>
                  │
          <QuickSearchItem>×6
```

Each box is a component. Data (props) flows **down** the tree; events (callbacks) flow **up**.

## 4. The Virtual DOM

> 🧠 Changing the real DOM is slow, like repainting a whole house to fix one wall. React keeps a lightweight **copy** of the page in memory (the Virtual DOM). When data changes, it builds a new copy, **compares** the two ("diffing"), and repaints **only the walls that changed** ("reconciliation").

```text
state changes → new virtual DOM → diff with old virtual DOM → minimal real DOM updates
```

## 5. npm, package.json and installation (with Vite)

```bash
npm create vite@latest foodiehub-react -- --template react
cd foodiehub-react
npm install          # downloads React and friends into node_modules
npm run dev          # starts the dev server → http://localhost:5173
```

What you get:

```text
foodiehub-react/
├── index.html          ← the ONE html page (<div id="root">)
├── package.json        ← name, scripts (dev, build, preview), dependencies (react, react-dom)
├── vite.config.js
├── public/             ← files copied as-is (images, favicon)
└── src/
    ├── main.jsx        ← the entry point: mounts <App /> into #root
    ├── App.jsx         ← your top component
    └── index.css
```

- `npm run dev` — development server with instant updates (HMR).
- `npm run build` — creates an optimised `dist/` folder for deployment.

## 6. JSX

JSX looks like HTML but lives inside JavaScript. A build tool turns it into normal JS.

```jsx
const name = 'FoodieHub';
const element = (
  <div className="hero">                           {/* className, not class */}
    <h1>Welcome to {name}</h1>                     {/* { } runs JavaScript */}
    <p>2 + 2 = {2 + 2}</p>
    <img src="/images/hero.svg" alt="" />           {/* every tag must close: <img /> */}
    <label htmlFor="city">City</label>              {/* htmlFor, not for */}
    <button onClick={() => alert('Hi')}>Click</button>   {/* camelCase events */}
    <div style={{ color: 'red', fontSize: 20 }}>Styled</div> {/* style takes an object */}
  </div>
);
```

**JSX rules:** return **one** parent element (or a fragment `<>…</>`); close every tag; use `className` and `htmlFor`; put JavaScript **expressions** (not statements like `if`) inside `{ }`.

## 7. React elements and the render function

A **React element** is a plain object describing what to show — `<h1>Hi</h1>` becomes `React.createElement('h1', null, 'Hi')`. You give React the top element once, and it **renders** (draws) it into the page:

```jsx
// src/main.jsx
import { createRoot } from 'react-dom/client';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(<App />);
```

(React 17 used `ReactDOM.render(<App />, document.getElementById('root'))` — you'll see that in older code.)

## 8. Components

A component is a **function that returns JSX**. Names start with a **Capital Letter**.

```jsx
// src/components/RestaurantCard.jsx
export default function RestaurantCard() {
  return (
    <div className="card">
      <h3>Suya Spot</h3>
      <p>Lagos · $9 for two</p>
    </div>
  );
}

// src/App.jsx
import RestaurantCard from './components/RestaurantCard.jsx';

export default function App() {
  return (
    <main>
      <h1>Restaurants</h1>
      <RestaurantCard />
      <RestaurantCard />
    </main>
  );
}
```

**Class components** (older style, still asked in interviews):

```jsx
import { Component } from 'react';
class Greeting extends Component {
  render() {
    return <h1>Hello, {this.props.name}</h1>;
  }
}
```

## 9. Props — passing data into components

> 🧠 Props are like the **ingredients** you hand to a recipe. The same `RestaurantCard` recipe makes different cards depending on what you pass in. A component must **never change its own props**.

```jsx
function RestaurantCard({ name, city, cost }) {          // destructure the props object
  return (
    <div className="card">
      <h3>{name}</h3>
      <p>{city} · ${cost} for two</p>
    </div>
  );
}

<RestaurantCard name="Suya Spot" city="Lagos" cost={9} />      // strings in quotes, other values in { }
<RestaurantCard name="Hakka House" city="Mumbai" cost={15} />
```

You can pass anything as a prop: numbers, arrays, objects, even **functions** (that's how children talk back to parents — next lesson). The special prop `children` is whatever you put between the tags: `<Card>Hello</Card>`.

## ✍️ Exercises

1. Create a Vite React app, delete the demo content, and show "Hello FoodieHub".
2. Make a `MealCard` component with props `title`, `description`, `image` and show 3 of them.
3. Make a `Header` and a `Footer` component and use them in `App`.
4. Rewrite `MealCard` as a class component (just to see the difference).

Practice: start [P9 · Expense tracker](/practice-projects/p09-react-expense-tracker/README.md).

## ✅ Checklist

- [ ] I can explain components, the Virtual DOM and one-way data flow
- [ ] I can create and run a Vite React app
- [ ] I know the JSX rules (className, { }, one parent, closed tags)
- [ ] I can build components and pass props
