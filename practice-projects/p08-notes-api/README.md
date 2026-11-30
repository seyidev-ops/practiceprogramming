# P8 · Notes REST API (Express + MongoDB)

**Express + Mongoose CRUD · 🟡 Medium · ⏱️ 3–5 hours · after Weeks 9–11**

## 🎯 The brief

> Build the backend for a note-taking app: create, list, search, read, update and delete notes. There's no web page — you'll test it with Postman or VS Code's REST Client. This is the smallest complete "real" backend, and a great warm-up for the capstone's Milestone 6.

## 👀 What it should look like

Running the server:

```text
$ npm run dev
📝 Notes API on http://localhost:3000
```

Requests and the responses you should get (from [`requests.http`](/practice-projects/p08-notes-api/solution/requests.http)):

```http
POST /notes   { "title": "Buy groceries", "body": "Rice, tomatoes, peppers", "pinned": true }
→ 201 Created
{ "_id": "6660…", "title": "Buy groceries", "body": "Rice, tomatoes, peppers", "pinned": true,
  "createdAt": "2026-…", "updatedAt": "2026-…", "__v": 0 }

GET /notes?search=buy
→ 200 OK   [ { "_id": "6660…", "title": "Buy groceries", … } ]     (pinned notes first)

PUT /notes/6660…   { "title": "Buy groceries (done)", "pinned": false }
→ 200 OK   { …the updated note… }

DELETE /notes/6660…
→ 204 No Content

GET /notes/6660…          (after deleting)
→ 404 Not Found   { "message": "Note not found" }

GET /notes/not-an-id
→ 400 Bad Request { "message": "Cast to ObjectId failed for value \"not-an-id\" …" }

POST /notes   { "body": "I forgot the title" }
→ 400 Bad Request { "message": "Note validation failed: title: A note needs a title" }
```

## 📋 Requirements

- [ ] Mongoose `Note` schema: `title` (required, trimmed, max 100), `body`, `pinned` (default false), timestamps
- [ ] All 5 CRUD routes with the status codes above (201, 200, 204, 404, 400)
- [ ] `?search=` filters by title, case-insensitive; list sorted pinned-first then newest
- [ ] Validation errors and bad ids → 400 JSON via an error-handling middleware
- [ ] `MONGO_URI` from `.env`; `.env` git-ignored; `.env.example` committed
- [ ] A `requests.http` file (or Postman collection) with every request

## 🪜 Hints

<details><summary>Update with validation</summary>

`Note.findByIdAndUpdate(id, req.body, { new: true, runValidators: true })` — `new: true` returns the updated document; `runValidators` applies schema rules on updates too.
</details>

<details><summary>Case-insensitive search</summary>

`{ title: { $regex: req.query.search, $options: 'i' } }`
</details>

## 🚀 Stretch goals

- Tags (`tags: [String]`) and `GET /notes?tag=work`
- Pagination: `?page=2&limit=10`
- Users + JWT so each user only sees their own notes
- A small front end with `fetch` (or React in Module 4)

## 🔑 Solution

[`solution/`](/practice-projects/p08-notes-api/solution/) — `npm install`, copy `.env.example` to `.env`, `npm run dev`. Routes in [`src/app.js`](/practice-projects/p08-notes-api/solution/src/app.js).
