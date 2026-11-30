# Weeks 14–15 · State, Lifecycle and Building the Home Page

This lesson teaches the ideas that make React apps *alive* — **state** and the **component lifecycle** — and uses them to build the FoodieHub home page: the location dropdown, the restaurant search box, the Quick Search cards and the Log in / Sign up modals.

🎬 **Watch:** [React Tutorial Full Course - Beginner to Pro](https://www.youtube.com/watch?v=TtPXvEcE11E)

## 1. State

> 🧠 **Props** are what a component is *given* (like your name on a badge). **State** is what a component *remembers and can change* (like your mood today). When state changes, React re-renders the component.

```jsx
import { useState } from 'react';

function CartButton() {
  const [count, setCount] = useState(0);            // [current value, function to change it] = useState(start value)
  return (
    <button onClick={() => setCount(count + 1)}>
      🛒 {count} items
    </button>
  );
}
```

Rules of state:

1. **Never change state directly** (`count++` ❌). Always use the setter (`setCount(count + 1)` ✅).
2. For arrays/objects, make a **new** copy: `setCart([...cart, item])`, `setForm({ ...form, email: value })`.
3. If the new value depends on the old one, use the function form: `setCount((c) => c + 1)`.
4. Hooks (`useState`, `useEffect`, …) go at the **top** of the component, never inside `if` or loops.

Class components keep state in `this.state` and update with `this.setState({ count: this.state.count + 1 })`.

## 2. The component lifecycle: mounting, updating and unmounting

Every component has a life:

```text
  MOUNTING                     UPDATING                              UNMOUNTING
  (appears on screen)          (props or state changed → re-render)  (removed from screen)
```

### With hooks: `useEffect`

```jsx
import { useEffect, useState } from 'react';

function Locations() {
  const [locations, setLocations] = useState([]);

  // Runs AFTER the first render only (mounting) — the empty [] means "no dependencies"
  useEffect(() => {
    fetch('/api/locations').then((r) => r.json()).then(setLocations);
  }, []);

  return <select>{locations.map((l) => <option key={l.location_id}>{l.name}</option>)}</select>;
}

// Runs after mounting AND every time `filters` changes (updating)
useEffect(() => { loadResults(filters); }, [filters]);

// The function you RETURN runs before the next effect and on unmounting (cleanup)
useEffect(() => {
  const id = setInterval(tick, 1000);
  return () => clearInterval(id);          // stop the timer when the component goes away
}, []);
```

### With classes: lifecycle methods

| Phase | Class method | Hook equivalent |
|---|---|---|
| Mounting | `constructor()`, `render()`, **`componentDidMount()`** | `useEffect(fn, [])` |
| Updating | `render()`, **`componentDidUpdate(prevProps, prevState)`** | `useEffect(fn, [deps])` |
| Unmounting | **`componentWillUnmount()`** | the cleanup function returned from `useEffect` |
| Errors | `componentDidCatch()`, `static getDerivedStateFromError()` | *(no hook — still needs a class)* |

```jsx
class Clock extends Component {
  state = { now: new Date() };
  componentDidMount() { this.timer = setInterval(() => this.setState({ now: new Date() }), 1000); }
  componentWillUnmount() { clearInterval(this.timer); }
  render() { return <p>{this.state.now.toLocaleTimeString()}</p>; }
}
```

The capstone's [`ErrorBoundary.jsx`](/capstone/solutions/frontend-react/src/components/ErrorBoundary.jsx) is a real class component using these methods.

🎬 **Watch:** [React's useEffect Hook Explained (4 min)](https://www.youtube.com/watch?v=jO1lPbllUz4)

## 3. Passing values between components

```text
Parent  ──props──►  Child                 (data goes DOWN)
Parent  ◄──callback prop──  Child         (events go UP: the parent passes a function, the child calls it)
Sibling A ↔ Sibling B                     ("lift state up" to their common parent)
Anywhere ↔ anywhere                       (Context — e.g. the logged-in user)
```

FoodieHub's home page needs the chosen **city** in two siblings: the `Wallpaper` (which changes it) and `QuickSearches` (which uses it for its links). So the state lives in their parent, `Home`:

```jsx
function Home() {
  const [location, setLocation] = useState('');                 // state lifted up to the parent
  return (
    <>
      <Wallpaper location={location} onLocationChange={setLocation} />   {/* child can CHANGE it */}
      <QuickSearches location={location} />                             {/* child can READ it */}
    </>
  );
}

function Wallpaper({ location, onLocationChange }) {
  return (
    <select value={location} onChange={(e) => onLocationChange(e.target.value)}>…</select>
  );
}
```

For data needed *everywhere* (the logged-in user), use **Context** — see [`AuthContext.jsx`](/capstone/solutions/frontend-react/src/context/AuthContext.jsx).

## 4. Conditional rendering and the ternary operator

```jsx
{isLoading && <p>Loading…</p>}                                       // && : show only if true
{user ? <span>Hi, {user.name}</span> : <button>Log in</button>}      // ternary: this OR that
if (!restaurant) return <Spinner />;                                  // early return
<li className={isActive ? 'page-item active' : 'page-item'}>         // ternary inside attributes
```

## 5. Iteration inside JSX (lists and keys)

```jsx
<div className="row">
  {mealtypes.map((meal) => (
    <QuickSearchItem key={meal.mealtype_id} meal={meal} />
  ))}
</div>
```

Each item in a list needs a **unique, stable `key`** (an id — not the array index if items can move). React uses keys to know which item changed.

## 6. Building the FoodieHub Home page

The home page is made of these components (see the real code in [`frontend-react/src`](/capstone/solutions/frontend-react/src/)):

| Component | Job |
|---|---|
| `Home` | holds the chosen `location` state |
| `Wallpaper` | hero section: logo, **location dropdown**, **restaurant search box** |
| `QuickSearches` | fetches `/api/mealtypes`, renders a card for each |
| `QuickSearchItem` | one card; **onClick navigates** to the filter page |
| `AuthButtons` | **Log in / Sign up** buttons and **modals** |

### 6a. Location dropdown functionality

```jsx
const [locations, setLocations] = useState([]);
useEffect(() => { api('/locations').then(setLocations); }, []);

<select value={location} onChange={(e) => onLocationChange(e.target.value)}>
  <option value="">📍 Select a city</option>
  {locations.map((l) => <option key={l.location_id} value={l.location_id}>{l.name}</option>)}
</select>
```

### 6b. Restaurant search box (React Bootstrap Typeahead)

A **typeahead** (autocomplete) shows suggestions while you type. The library `react-bootstrap-typeahead` does the hard parts (keyboard navigation, highlighting).

```bash
npm install react-bootstrap-typeahead
```

```jsx
import { AsyncTypeahead } from 'react-bootstrap-typeahead';
import 'react-bootstrap-typeahead/css/Typeahead.css';

<AsyncTypeahead
  id="restaurant-search"
  isLoading={loading}
  onSearch={async (text) => {                                   // called while typing
    setLoading(true);
    setOptions(await api(`/restaurants?q=${text}&location=${location}`));
    setLoading(false);
  }}
  options={options}
  labelKey="name"                                               // which field to show
  filterBy={() => true}                                         // the server already filtered
  onChange={([picked]) => picked && navigate(`/restaurant/${picked.restaurant_id}`)}
  placeholder="🔍 Search for restaurants"
/>
```

### 6c. Quick Searches with onClick navigation

```jsx
import { useNavigate } from 'react-router-dom';

function QuickSearchItem({ meal, location }) {
  const navigate = useNavigate();
  const goToFilter = () => navigate(`/filter?mealtype=${meal.mealtype_id}&location=${location}`);
  return (
    <div className="card quick-card" onClick={goToFilter}>
      <img src={`/${meal.image}`} alt={meal.name} />
      <h5>{meal.name}</h5>
    </div>
  );
}
```

### 6d. React Modal, Sign Up and Log In

A **modal** is a pop-up dialog. With **react-bootstrap** (Bootstrap as React components):

```bash
npm install react-bootstrap bootstrap
```

```jsx
import { Modal, Button, Form } from 'react-bootstrap';

const [show, setShow] = useState(false);
<Button onClick={() => setShow(true)}>Sign up</Button>
<Modal show={show} onHide={() => setShow(false)} centered>
  <Modal.Header closeButton><Modal.Title>Create an account</Modal.Title></Modal.Header>
  <Modal.Body>…form…</Modal.Body>
</Modal>
```

(Alternatives you may see: the `react-modal` package, or MUI's `Dialog`.)

Sign up / log in call your API and keep the returned **token** (in state + localStorage) so later requests can prove who you are:

```jsx
const { user, token } = await api('/auth/login', { method: 'POST', body: { email, password } });
```

See the complete working version: [`AuthButtons.jsx`](/capstone/solutions/frontend-react/src/components/AuthButtons.jsx) and [`AuthContext.jsx`](/capstone/solutions/frontend-react/src/context/AuthContext.jsx).

## ✍️ Exercises

1. Make a `LikeButton` that counts likes with `useState`.
2. Fetch `/api/locations` from your Module 3 backend in `useEffect` and show them in a dropdown. (Use Vite's proxy — see [Milestone 7](/capstone/milestone-7-react.md).)
3. Lift state up: two sibling components that share one counter.
4. Show "No results" when an array is empty, and a list when it isn't.

## 🏆 Capstone

Build the home page → **[Milestone 7, Part A](/capstone/milestone-7-react.md)**

## ✅ Checklist

- [ ] I can explain props vs state
- [ ] I can use `useEffect` for mounting, updating and cleanup — and name the class lifecycle methods
- [ ] I can pass data down with props and events up with callbacks
- [ ] I render lists with keys and use conditional rendering
- [ ] My Home page has a working location dropdown, search box, quick searches and auth modals
