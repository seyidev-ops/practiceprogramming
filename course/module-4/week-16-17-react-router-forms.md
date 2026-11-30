# Weeks 16–17 · Routing, the Filter and Details Pages, Ordering and Forms

Now FoodieHub gets multiple "pages" (routing), the full **filter page** (location, cuisines, prices, sort, pagination), the **details page** (carousel, tabs) and the **online ordering** flow (menu modal, add/remove items, subtotal, delivery form).

🎥 **Demo:** [The finished React flow: filter → details → order → pay](/media/videos/capstone-final-demo.mp4)

## 1. Routing and React Router

> 🧠 A React app is **one** HTML page. **Routing** swaps components based on the URL, so `/filter` and `/restaurant/9` *feel* like different pages — but without a full page reload (that's why it's called a **single-page application**, SPA).

```bash
npm install react-router-dom
```

### Configuring the application's components

```jsx
// main.jsx — wrap the app once
import { BrowserRouter } from 'react-router-dom';
createRoot(document.getElementById('root')).render(<BrowserRouter><App /></BrowserRouter>);

// App.jsx — import the page components and map URLs to them
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Filter from './pages/Filter.jsx';
import Details from './pages/Details.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/filter" element={<Filter />} />
      <Route path="/restaurant/:id" element={<Details />} />   {/* dynamic route */}
      <Route path="*" element={<NotFound />} />                 {/* 404: anything else */}
    </Routes>
  );
}
```

React Router's main features: `<Routes>/<Route>`, **dynamic segments** (`:id`), **nested routes** and layouts (`<Outlet />`), `<Link>`/`<NavLink>`, `useNavigate`, `useParams`, `useSearchParams`, and (in its framework mode) data loaders.

🎬 **Watch:** [React Router - Complete Tutorial](https://www.youtube.com/watch?v=oTIJunBa6MA)

### Navigation using links

```jsx
import { Link, NavLink, useNavigate } from 'react-router-dom';

<Link to="/">Home</Link>                                  // instead of <a href> — no page reload
<NavLink to="/filter" className={({ isActive }) => (isActive ? 'active' : '')}>Search</NavLink>

const navigate = useNavigate();
navigate(`/restaurant/${id}`);                            // navigate from code (after a click, a login…)
navigate(-1);                                             // go back
```

### The 404 page and its configuration

`<Route path="*" element={<NotFound />} />` catches every URL no other route matched. Put it **last**.

```jsx
export default function NotFound() {
  return <main className="text-center py-5"><h1>404</h1><p>Page not found</p><Link to="/">Back home</Link></main>;
}
```

![404 page](/media/screenshots/capstone-react-404.png)

> ⚠️ **On a real server**, refreshing `/restaurant/9` asks the server for that path. The host must send back `index.html` for unknown paths (an "SPA fallback"). Vercel/Netlify/Render have a setting for this — see [Deployment](/course/module-4/week-18-deployment.md).

### URL parameters and dynamic routing

```jsx
// route: /restaurant/:id    URL: /restaurant/9
import { useParams } from 'react-router-dom';
const { id } = useParams();                       // '9'
useEffect(() => { api(`/restaurants/${id}`).then(setRestaurant); }, [id]);
```

One `Details` component serves every restaurant — that's **dynamic routing**.

### Query strings

```jsx
// URL: /filter?mealtype=1&location=3
import { useSearchParams } from 'react-router-dom';
const [params, setParams] = useSearchParams();
params.get('mealtype');                          // '1'
setParams({ mealtype: 1, location: 4 });         // updates the URL
```

## 2. The Filter page components

```text
<Filter>                       ← reads ?mealtype, holds `filters` state, fetches results
 ├── <FilterPanel>             ← location dropdown, cuisine checkboxes, price radios, sort buttons
 ├── <ResultCard> × n          ← one per restaurant
 └── <Pagination>              ← page numbers
```

The whole filter page runs on **one state object** and **one effect**:

```jsx
const [filters, setFilters] = useState({ location: '', cuisine: [], cost: '', sort: 1, page: 1 });

useEffect(() => {
  const query = new URLSearchParams({ sort: filters.sort, page: filters.page });
  if (mealtype) query.set('mealtype', mealtype);
  if (filters.location) query.set('location', filters.location);
  if (filters.cuisine.length) query.set('cuisine', filters.cuisine.join(','));
  if (filters.cost) { const [l, h] = filters.cost.split('-'); query.set('lcost', l); query.set('hcost', h); }
  api(`/restaurants/filter?${query}`).then(setResult);
}, [filters, mealtype]);        // ← re-runs whenever ANY filter changes
```

### Search location dropdown

```jsx
<select value={filters.location} onChange={(e) => update({ location: e.target.value })}>
```

### Cuisines checkbox functionality (many choices → an array)

```jsx
const toggleCuisine = (id) => {
  const list = filters.cuisine.includes(id)
    ? filters.cuisine.filter((c) => c !== id)     // untick: take it out
    : [...filters.cuisine, id];                   // tick: add it
  update({ cuisine: list });
};
<input type="checkbox" checked={filters.cuisine.includes(c.cuisine_id)} onChange={() => toggleCuisine(c.cuisine_id)} />
```

### Prices radio buttons (one choice)

```jsx
<input type="radio" name="cost" checked={filters.cost === '10-20'} onChange={() => update({ cost: '10-20' })} />
```

### Sort functionality

```jsx
<button onClick={() => update({ sort: 1 })}>Price ↑</button>
<button onClick={() => update({ sort: -1 })}>Price ↓</button>
```

### Pagination functionality

```jsx
const update = (changes) => setFilters({ ...filters, ...changes, page: 1 });   // new filter → back to page 1
<Pagination page={filters.page} totalPages={result.totalPages}
            onPage={(p) => setFilters({ ...filters, page: p })} />
```

Full code: [`Filter.jsx`](/capstone/solutions/frontend-react/src/pages/Filter.jsx), [`FilterPanel.jsx`](/capstone/solutions/frontend-react/src/components/FilterPanel.jsx), [`Pagination.jsx`](/capstone/solutions/frontend-react/src/components/Pagination.jsx).

## 3. The Details page: carousel and tabs

The curriculum mentions the packages `react-responsive-carousel` and `react-tabs`. `react-bootstrap` (already installed for modals) includes both, so FoodieHub uses its `Carousel` and `Tabs`:

```jsx
import { Carousel, Tabs, Tab } from 'react-bootstrap';

<Carousel>
  {gallery.map((src) => <Carousel.Item key={src}><img src={src} className="d-block w-100" alt="" /></Carousel.Item>)}
</Carousel>

<Tabs defaultActiveKey="overview">
  <Tab eventKey="overview" title="Overview">…cuisine, cost…</Tab>
  <Tab eventKey="contact" title="Contact">…phone, address…</Tab>
</Tabs>
```

If you prefer the curriculum's packages, they work the same way:

```jsx
import { Carousel } from 'react-responsive-carousel';  import 'react-responsive-carousel/lib/styles/carousel.min.css';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs'; import 'react-tabs/style/react-tabs.css';
```

## 4. Online ordering: modal, menu, add/remove items, subtotal

**React Modal on click of "Place Online Order"**:

```jsx
const [showOrder, setShowOrder] = useState(false);
<Button onClick={() => setShowOrder(true)}>Place Online Order</Button>
<OrderModal restaurant={restaurant} show={showOrder} onHide={() => setShowOrder(false)} />
```

**List of menus for the restaurant** (fetched when the modal opens):

```jsx
useEffect(() => { if (show) api(`/restaurants/${restaurant.restaurant_id}/menu`).then(setMenu); }, [show]);
```

**Add / remove menu items** — the cart is an object `{ itemId: quantity }`:

```jsx
const [cart, setCart] = useState({});
const add = (id) => setCart({ ...cart, [id]: (cart[id] || 0) + 1 });
const remove = (id) => {
  const next = { ...cart, [id]: cart[id] - 1 };
  if (next[id] === 0) delete next[id];        // quantity 0 → take it out of the cart
  setCart(next);
};
```

**Subtotal calculation** (derived from state — don't store it separately!):

```jsx
const subtotal = menu.reduce((sum, item) => sum + item.price * (cart[item.item_id] || 0), 0);
```

![Order modal](/media/screenshots/capstone-react-order-modal.png)

Full code: [`OrderModal.jsx`](/capstone/solutions/frontend-react/src/components/OrderModal.jsx).

## 5. React forms

React forms are usually **controlled**: the input's value comes from state, and every keystroke updates state.

```jsx
const [customer, setCustomer] = useState({ name: '', phone: '', address: '' });
const handleChange = (e) => setCustomer({ ...customer, [e.target.name]: e.target.value });

<form onSubmit={(e) => { e.preventDefault(); placeOrder(customer); }}>
  <input name="name" value={customer.name} onChange={handleChange} required />
  <input name="phone" value={customer.phone} onChange={handleChange} pattern="[0-9]{10,13}" required />
  <textarea name="address" value={customer.address} onChange={handleChange} required />
  <button>Proceed to pay</button>
</form>
```

With react-bootstrap you get validation styling: `<Form noValidate validated={validated} onSubmit={…}>` plus `<Form.Control.Feedback type="invalid">`.

For big forms, libraries like **React Hook Form** reduce boilerplate.

## ✍️ Exercises

1. Add a `/about` page and a link to it in the header.
2. Make a `/restaurant/:id` page that shows the id from the URL.
3. Build a checkbox list whose ticked values are kept in an array in state.
4. Build a controlled sign-up form with live validation messages.

Practice: ⭐ [COVID-19 tracker](/practice-projects/mini-4-covid-tracker/README.md).

## 🏆 Capstone

→ **[Milestone 7: The React front end](/capstone/milestone-7-react.md)**

## ✅ Checklist

- [ ] I can set up routes, dynamic routes and a 404 page
- [ ] I navigate with `Link` and `useNavigate`, and read `useParams` / `useSearchParams`
- [ ] My filter page handles location, cuisines, price, sort and pagination
- [ ] My details page has a carousel, tabs and an order modal with a correct subtotal
- [ ] I can build a controlled form
