# Interview Prep · Module 3 (Node.js, Express.js, MongoDB)

## Node.js

**1. What is Node.js?**
A JavaScript runtime built on Chrome's V8 engine that runs JavaScript outside the browser — mainly for servers, APIs and command-line tools.

**2. Why is Node called single-threaded and non-blocking? Is it good for everything?**
Your JavaScript runs on one main thread. Slow I/O (files, network, database) is handed off and its callback runs later through the event loop, so one thread can serve many users. It's great for I/O-heavy apps (APIs, chat), weaker for CPU-heavy work (use worker threads or another service).

**3. What is the event loop?**
The mechanism that takes finished async tasks from queues and runs their callbacks when the call stack is empty.

**4. What is npm? What's in package.json?**
Node's package manager. `package.json` holds the project name, version, scripts and the list of dependencies/devDependencies.

**5. dependencies vs devDependencies? Local vs global packages?**
dependencies are needed to run the app (express); devDependencies only while developing (nodemon). Local packages live in the project's `node_modules`; global ones (`-g`) are CLI tools available everywhere.

**6. What is package-lock.json for?**
Records exact installed versions so every machine installs the same thing. Commit it.

**7. `require` vs `import`?**
`require`/`module.exports` is CommonJS (Node's original). `import`/`export` is the ES module standard (used by browsers and React; in Node with `"type": "module"`).

**8. What are core modules? Name some.**
Built into Node: `fs`, `path`, `http`, `os`, `events`, `crypto`, `stream`.

**9. What is nodemon?**
A dev tool that restarts the server automatically when files change.

**10. What are streams?**
A way to handle data in chunks instead of all at once (reading big files, video streaming). Saves memory and starts faster.

**11. How do you keep secrets out of code?**
Environment variables in a `.env` file (loaded with `dotenv` or `node --env-file`), never committed; set them in the hosting dashboard in production.

## Express.js

**12. What is Express and why use it?**
A minimal web framework for Node that simplifies routing, middleware, request parsing and responses.

**13. What is middleware?**
A function `(req, res, next)` that runs during the request cycle — to log, parse bodies, authenticate, handle errors — and either responds or calls `next()`.

**14. `req.params` vs `req.query` vs `req.body`?**
Params come from the URL path (`/users/:id`), query from after `?` (`?page=2`), body from the request payload (POST/PUT JSON).

**15. What is REST? What makes an API RESTful?**
An architectural style: resources identified by URLs, standard HTTP methods for actions, stateless requests, usually JSON representations.

**16. PUT vs PATCH vs POST?**
POST creates; PUT replaces the whole resource; PATCH updates part of it.

**17. Explain these status codes: 200, 201, 204, 400, 401, 403, 404, 409, 500.**
OK; Created; No Content; Bad Request; Unauthenticated; Forbidden (logged in but not allowed); Not Found; Conflict; Server error.

**18. What is CORS and how do you fix a CORS error?**
A browser security rule that blocks requests to a different origin unless the server allows it. Fix it on the **server** with headers, e.g. the `cors` middleware with the front end's origin.

**19. What is MVC?**
Model (data & database logic), View (what's returned/shown), Controller (handles requests, uses models, sends responses). Separation makes code easier to test and maintain.

**20. How do you handle errors in Express?**
An error-handling middleware with four arguments `(err, req, res, next)` registered last. Express 5 forwards rejected promises from async handlers to it automatically.

**21. How do you secure an Express API?**
Validate input, hash passwords (bcrypt), use JWT/sessions for auth, HTTPS, CORS rules, rate limiting, `helmet` for headers, never trust client prices/ids, keep secrets in env vars.

**22. What is JWT?**
JSON Web Token: a signed token the server gives after login. The client sends it in the `Authorization: Bearer <token>` header; the server verifies the signature to know who's calling.

## MongoDB

**23. SQL vs NoSQL?**
SQL databases store rows in tables with a fixed schema and use joins. NoSQL (like MongoDB) stores flexible documents, scales horizontally easily, and suits rapidly changing or nested data.

**24. Collection, document, field?**
Collection ≈ table; document ≈ row (a JSON-like BSON object); field ≈ column.

**25. What is ObjectId?**
MongoDB's default 12-byte unique `_id`, containing a creation timestamp, random value and counter.

**26. What is BSON?**
Binary JSON — MongoDB's storage format; supports extra types like Date and ObjectId.

**27. Embedding vs referencing?**
Embed data read together and bounded in size (menu inside restaurant). Reference data that is shared or grows unbounded (orders → user id). Use `populate()` in Mongoose to fetch referenced docs.

**28. What is Mongoose? Why use it?**
An ODM (object data modelling) library: schemas, validation, defaults, middleware hooks, and easy query methods.

**29. What is an index and why is it important?**
A sorted lookup structure that makes queries fast (like a book index). Without one, MongoDB scans every document. Too many indexes slow down writes.

**30. What are write concerns?**
How many servers must confirm a write before it's acknowledged: `w:0`, `w:1`, `w:"majority"`, plus `j:true` for the journal. Higher = safer but slower.

**31. What is a replica set? Sharding?**
Replica set: copies of the data on several servers for high availability. Sharding: splitting data across servers for scale.

**32. How do you do pagination in MongoDB?**
`.sort(...).skip((page-1)*limit).limit(limit)` plus `countDocuments` for the total pages. (For huge collections, range-based pagination on `_id` is faster.)

**33. What is the aggregation pipeline?**
A sequence of stages (`$match`, `$group`, `$sort`, `$lookup`, `$project`) to transform and analyse data — like SQL's GROUP BY and JOIN.

## Mini tasks

1. Write an Express route that returns one item by id or 404.
2. Write a Mongoose schema for `Order` with validation.
3. Write a query: restaurants in city 3 with cost between 10 and 30, sorted by rating descending, page 2.
4. Explain, step by step, what happens when the React app calls `GET /api/restaurants/filter?mealtype=1`.

Next: [Module 4 — React →](/course/module-4/README.md)
