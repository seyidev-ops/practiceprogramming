# Interview Questions · Module 4 (React, Payments, Deployment)

## React fundamentals

**1. What is React?**
A JavaScript library for building user interfaces from reusable components, using a declarative style and a virtual DOM.

**2. What is the Virtual DOM? How does reconciliation work?**
An in-memory representation of the UI. On every state change React builds a new virtual tree, diffs it with the previous one, and applies only the minimal changes to the real DOM.

**3. What is JSX? Can browsers read it?**
A syntax extension that looks like HTML inside JavaScript. Browsers can't read it — tools like Vite/Babel compile it to `React.createElement` (or `jsx()`) calls.

**4. Functional vs class components?**
Functional components are plain functions that use hooks for state and effects — the modern standard. Class components extend `React.Component`, use `this.state`, `setState` and lifecycle methods. Error boundaries still require classes.

**5. Props vs state?**
Props are inputs passed from a parent; read-only. State is data owned by a component that can change over time and triggers a re-render.

**6. Why must you not modify state directly?**
React wouldn't know it changed (no re-render), and mutating breaks comparisons. Always use the setter with a new value/copy.

**7. Explain the component lifecycle.**
Mounting (constructor → render → componentDidMount), updating (render → componentDidUpdate), unmounting (componentWillUnmount). With hooks, `useEffect` covers all three via its dependency array and cleanup function.

**8. What does the dependency array of `useEffect` do?**
`[]` → run once after mount. `[a, b]` → run after mount and whenever `a` or `b` change. Omitted → run after every render.

**9. Name some hooks.**
`useState`, `useEffect`, `useContext`, `useRef`, `useMemo`, `useCallback`, `useReducer`, plus router hooks `useParams`, `useNavigate`, `useSearchParams`.

**10. Rules of hooks?**
Call them only at the top level of a component or custom hook (not in loops/conditions), and only from React functions.

**11. Why do list items need a `key`?**
So React can identify which items changed, were added or removed. Use stable unique ids, not array indexes when the list can change order.

**12. Controlled vs uncontrolled components?**
Controlled: the input's value is driven by React state (`value` + `onChange`). Uncontrolled: the DOM keeps the value and you read it with a ref.

**13. How do you pass data from child to parent?**
The parent passes a callback function as a prop; the child calls it with the data.

**14. What is "lifting state up"?**
Moving shared state to the closest common parent so siblings can use it via props.

**15. What is prop drilling and how do you avoid it?**
Passing props through many layers that don't need them. Avoid it with Context, composition, or a state library (Redux, Zustand).

**16. What is Context?**
A way to share values (theme, logged-in user) with any component in a tree without passing props manually.

**17. What are fragments?**
`<>…</>` — group multiple elements without adding an extra DOM node.

**18. Conditional rendering techniques?**
`if` with early return, the ternary `a ? <A/> : <B/>`, and `&&` for show/hide.

**19. What is a single-page application (SPA)? How does React Router work?**
One HTML page; JavaScript swaps views based on the URL using the History API, without full reloads. React Router maps paths to components (`Routes`, `Route`), supports params, nested routes, links and programmatic navigation.

**20. `Link` vs `<a>`?**
`Link` changes the URL and renders the new route without reloading the page; `<a>` triggers a full page load.

**21. How do you read URL params and query strings in React Router?**
`useParams()` for `/restaurant/:id`; `useSearchParams()` for `?mealtype=1`.

**22. How do you fetch data in React?**
In `useEffect` (or an event handler) with `fetch`/axios, store results in state, handle loading and error states, and clean up/ignore stale responses. Larger apps use libraries like TanStack Query.

**23. What is `useMemo` / `useCallback` for?**
Caching an expensive computed value / a function between renders to avoid unnecessary work or re-renders. Use only when needed.

**24. What is an error boundary?**
A class component with `getDerivedStateFromError`/`componentDidCatch` that catches rendering errors in its children and shows a fallback UI.

**25. How do you improve React performance?**
Avoid unnecessary renders (memo, stable keys), code-split with `lazy`/`Suspense`, virtualise long lists, keep state local, and build for production.

**26. What is Vite? Why not Create React App?**
A fast build tool/dev server with instant hot reload. CRA is deprecated and slow; Vite is the officially recommended lightweight option.

## Payments

**27. Why must payment secret keys stay on the server?**
Anyone can read front-end code. A leaked secret key lets attackers create charges or refunds on your account.

**28. Why shouldn't the server trust the price sent by the browser?**
Users can edit requests in DevTools. The server must look up prices in its own database.

**29. What is a webhook?**
An HTTP request the payment provider sends to *your* server when an event happens (payment succeeded), so you can update the order even if the user closes the tab.

## Deployment

**30. How do you deploy a MERN app?**
Database on Atlas; API on a Node host (Render/Railway) with env vars; React built with `npm run build` and served from a static host (Vercel/Netlify) or by Express itself; configure CORS, `VITE_API_URL` and SPA fallback.

**31. What are environment variables?**
Configuration and secrets provided by the environment (`process.env.X` in Node, `import.meta.env.VITE_X` in Vite) so code doesn't hardcode them. Anything with `VITE_` ends up in the browser — never put secrets there.

**32. What is DNS? A vs CNAME record?**
The system that maps domain names to IP addresses. An A record points a name to an IP; a CNAME points a name to another name.

## Practical tasks you might get

1. Build a counter / to-do list in React in 20 minutes.
2. Fetch and display users from `https://jsonplaceholder.typicode.com/users` with loading and error states.
3. Build a search box that filters a list as you type.
4. Explain your capstone's folder structure and data flow from a click to the database and back.

Next: [Final evaluation →](/evaluation/README.md)
