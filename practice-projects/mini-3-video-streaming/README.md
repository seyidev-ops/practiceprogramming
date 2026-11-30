# ⭐ Mini Project 3 · Backend of a Video Streaming Platform ("StreamTube")

**Module 3 mini project** · Node.js + Express + MongoDB · 🔴 Harder · ⏱️ 8–12 hours

## 🎯 The brief

> "Build the backend of a small video platform. It must **list multiple videos**, **fetch** a video's details, and **stream** a video when the user **clicks on its link to play it**. Count views, allow likes, and let users search by title. A tiny front end is provided to show it working."

## 👀 What it should look like

🎥 **Demo:** [Listing, playing (streaming), liking and searching videos (20 s)](/media/videos/mini-3-streamtube-demo.mp4)

| Video list (trending) | Playing a video |
|---|---|
| ![](/media/screenshots/mini-3-streamtube-home.png) | ![](/media/screenshots/mini-3-streamtube-player.png) |

In DevTools → **Network**, the video request shows status **206 Partial Content** — the browser downloads it in pieces.

🎬 **Watch:** [Streaming video with Node.js and React: a step-by-step guide](https://www.youtube.com/watch?v=XfX2Ap30pwU)

## 📋 Requirements (API)

| Method & URL | Does | Status |
|---|---|---|
| `GET /api/videos` | list all videos (newest first) | 200 |
| `GET /api/videos?sort=views` | trending: most viewed first | 200 |
| `GET /api/videos?q=guitar` | search titles (case-insensitive) | 200 |
| `GET /api/videos/:id` | one video's details | 200 / 404 / 400 (bad id) |
| `POST /api/videos/:id/view` | add 1 to views, return the new count | 200 |
| `POST /api/videos/:id/like` | add 1 to likes | 200 |
| `GET /api/videos/:id/stream` | stream the MP4 using the **Range** header | **206** (or 200 without Range) |

- [ ] A Mongoose `Video` model: `title` (required), `description`, `category`, `filename`, `thumbnail`, `duration`, `views`, `likes`, timestamps
- [ ] `npm run seed` inserts the 6 sample videos (the MP4 files are in `media/videos/`)
- [ ] Thumbnails served as static files; the small front end in `public/` served by Express
- [ ] Errors return JSON, never crash the server

## 🧠 How video streaming works

```text
Browser <video src="/api/videos/ID/stream">
   │  GET …/stream   Range: bytes=0-
   ▼
Express: read file size → send bytes 0 … 1 MB with status 206 and Content-Range: bytes 0-1048575/5242880
   │
   │  (user skips to the middle)   Range: bytes=2621440-
   ▼
Express: send that chunk → playback starts immediately, no need to download the whole file first
```

## 🪜 Hints

<details><summary>Hint 1 — the stream route</summary>

```js
const range = req.headers.range;
const size = fs.statSync(filePath).size;
const CHUNK = 1024 * 1024;
const start = Number(range.replace(/bytes=/, '').split('-')[0]);
const end = Math.min(start + CHUNK - 1, size - 1);
res.writeHead(206, {
  'Content-Range': `bytes ${start}-${end}/${size}`,
  'Accept-Ranges': 'bytes',
  'Content-Length': end - start + 1,
  'Content-Type': 'video/mp4',
});
fs.createReadStream(filePath, { start, end }).pipe(res);
```
</details>

<details><summary>Hint 2 — counting views atomically</summary>

`Video.findByIdAndUpdate(id, { $inc: { views: 1 } }, { new: true })` — `$inc` is safe even when many people watch at once.
</details>

<details><summary>Hint 3 — security</summary>

Never build a file path straight from user input. Use the filename stored in the database and `path.basename()` so nobody can request `../../secret.txt`.
</details>

## ▶️ Run the solution

```bash
cd practice-projects/mini-3-video-streaming/solution
npm install
cp .env.example .env      # set MONGO_URI
npm run seed
npm run dev               # http://localhost:4000
```

## 🚀 Stretch goals

- Upload videos with `multer` (`POST /api/videos`).
- Comments collection (reference the video id).
- Categories page (`GET /api/videos?category=Music`) and pagination.
- Rebuild the front end in React in Module 4.

## 🔑 Solution

[`solution/`](/practice-projects/mini-3-video-streaming/solution/) — routes in [`videoRoutes.js`](/practice-projects/mini-3-video-streaming/solution/src/routes/videoRoutes.js)

*The sample clips are generated test videos made for this class.*
