# Week 18 · Deployment, Hosting and Domains

> 🧠 **Deployment** = moving your app from your laptop ("it works on my machine") to a computer on the internet that's always on, so anyone can visit it. **Hosting** = renting that computer. A **domain** = the friendly name people type (`foodiehub.com`) instead of an IP address.

🎬 **Watch:** [How to Deploy MERN (React Node Express Mongo) App to Render](https://www.youtube.com/watch?v=v-gNinaxZkA)

## 1. What gets deployed where

| Part | What it is | Free/cheap hosts |
|---|---|---|
| Static sites (Modules 1–2, StreamFlix, Weather app) | Just files | **GitHub Pages**, Netlify, Vercel |
| React front end | `npm run build` → a `dist/` folder of static files | **Vercel**, **Netlify**, Render static site |
| Express API | A Node process that must keep running | **Render**, Railway, Fly.io (Heroku is paid now) |
| MongoDB | The database | **MongoDB Atlas** (free M0 tier) |

> 💡 **About Heroku:** the curriculum mentions Heroku. It was the classic place to deploy Node apps, but its free plan ended in November 2022. The ideas (connect GitHub, set environment variables, `npm start`, a `Procfile`) are identical on Render, which still has a free tier. If your employer uses Heroku: `heroku create`, `heroku config:set MONGO_URI=…`, `git push heroku main`.

## 2. Before you deploy: a checklist

- [ ] `package.json` has `"start": "node server.js"` (hosts run `npm start`).
- [ ] The server uses `process.env.PORT` (hosts choose the port).
- [ ] **No secrets in code.** All of them come from environment variables.
- [ ] `.gitignore` contains `node_modules` and `.env`.
- [ ] Atlas **Network Access** allows `0.0.0.0/0` (the host's IP changes).
- [ ] CORS allows your real front-end URL (`CLIENT_URL`).
- [ ] The front end calls the API using an environment variable (`VITE_API_URL`), not `localhost`.

## 3. Option A — one service on Render (simplest for FoodieHub)

The capstone backend can **serve the built React app itself** (see `src/app.js`), so one Render "Web Service" runs everything at one URL — no CORS problems.

1. Push your `foodiehub` repo to GitHub.
2. Go to <https://render.com/> → sign up with GitHub → **New → Web Service** → pick your repo.
3. Settings (adjust folder names to your repo):
   - **Root directory:** `capstone/solutions` (or wherever `backend/` and `frontend-react/` live)
   - **Build command:** `cd frontend-react && npm install && npm run build && cd ../backend && npm install`
   - **Start command:** `cd backend && npm start`
4. **Environment variables:** `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL` (= your Render URL, e.g. `https://foodiehub.onrender.com`), optionally `STRIPE_SECRET_KEY`. Also set `NODE_VERSION=22`.
5. Click **Create**. Watch the logs. When you see "MongoDB connected", open the URL. 🎉
6. Seed the cloud database once from your laptop: put the Atlas `MONGO_URI` in your local `.env` and run `npm run seed`.

> ⚠️ Free Render services "sleep" after inactivity; the first visit after a while takes ~30–60 seconds to wake up. That's normal.

🎬 **Watch:** [How to Deploy a Node/Express App to Render](https://www.youtube.com/watch?v=tNpoc86cHrQ)

## 4. Option B — front end on Vercel/Netlify + API on Render

1. Deploy the backend on Render as above, but with root `backend`, build `npm install`, start `npm start`.
2. Deploy the React app on **Vercel**: *Add New Project* → import repo → **Root directory** `frontend-react` → framework *Vite* (build `npm run build`, output `dist`).
3. In Vercel's **Environment Variables** set `VITE_API_URL=https://your-api.onrender.com`. Redeploy.
4. In Render set `CLIENT_URL=https://your-app.vercel.app` (for CORS and payment redirects).
5. **SPA fallback** so refreshing `/restaurant/9` works:
   - Vercel: add `vercel.json` → `{ "rewrites": [{ "source": "/(.*)", "destination": "/" }] }`
   - Netlify: add `public/_redirects` → `/*  /index.html  200`

🎬 **Watch:** [How To Deploy A React App To Vercel (Simple)](https://www.youtube.com/watch?v=hAuyNf0Uk-w)

## 5. Static sites on GitHub Pages (Modules 1–2 projects, and this class!)

1. Repo → **Settings → Pages**.
2. **Source:** *Deploy from a branch* → `main` → `/ (root)` → Save.
3. After a minute your site is at `https://<username>.github.io/<repo>/`.

## 6. Domains

1. Buy a domain from a registrar (Namecheap, Cloudflare, Porkbun, Google-alternatives… often $10–15/year). Some student packs (GitHub Student Developer Pack) include a free one.
2. In your host (Vercel/Netlify/Render) → **Settings → Custom domain** → add `foodiehub.com`.
3. The host shows **DNS records** to add at your registrar:
   - an **A record** (`@` → an IP address) for the bare domain, and/or
   - a **CNAME record** (`www` → `your-app.vercel.app`).
4. Wait for DNS to update (minutes to a few hours). The host gives you **HTTPS** automatically (free SSL certificate).

> 🧠 **DNS is the internet's phone book.** The domain is the name; the A/CNAME records are the phone number it points to.

## 7. After deploying

- Test **every** feature on the live URL, on your phone too.
- Check the host's **logs** when something fails (the same errors you'd see in your terminal).
- Add the live link to your GitHub README and your [portfolio](/career/portfolio.md). 🚀

## ✅ Checklist

- [ ] My front end and API are live on the internet
- [ ] Secrets are set as environment variables on the host, not in code
- [ ] Refreshing a deep link (e.g. `/restaurant/9`) works
- [ ] (Optional) I connected a custom domain with HTTPS

Next: [Interview questions (React) →](/course/module-4/interview-prep.md)
