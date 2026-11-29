# ⭐ Mini Project 4 · COVID-19 Tracker App (React)

**Module 4 mini project** · React + an external API + charts · 🔴 Harder · ⏱️ 8–12 hours

## 🎯 The brief

> "Build a dashboard that shows COVID-19 statistics worldwide and per country: cards for confirmed, recovered, deceased and active cases with today's change, a chart of the last 90 days, and a list of countries by number of cases. Choosing a country (dropdown or table) updates everything."

## 👀 What it should look like

🎥 **Demo:** [Switching cards, countries and the chart (15 s)](/media/videos/mini-4-covid-demo.mp4)

![COVID tracker](/media/screenshots/mini-4-covid.png)

The screenshot shows the **offline sample-data mode** (yellow notice), which kicks in automatically when the live API can't be reached. With internet access you'll see real figures from the API.

🎬 **Watch:** [Build a COVID-19 Tracker Application - React JS Project (Hooks, Material UI, Charts)](https://www.youtube.com/watch?v=khJlrj3Y6Ls)

## 🌐 The API

[disease.sh](https://disease.sh/docs/) — free, no key:

| Data | URL |
|---|---|
| World totals | `https://disease.sh/v3/covid-19/all` |
| All countries (sorted) | `https://disease.sh/v3/covid-19/countries?sort=cases` |
| Last 90 days, world | `https://disease.sh/v3/covid-19/historical/all?lastdays=90` |
| Last 90 days, one country | `https://disease.sh/v3/covid-19/historical/Kenya?lastdays=90` |

> 💡 Public APIs come and go. A good app **fails gracefully** — that's why our solution falls back to clearly labelled sample data. (The original curriculum's COVID19India API has already shut down!)

## 📋 Requirements

- [ ] Components: `App`, `StatCard`, `HistoryChart`, `CountryTable` (props in, callbacks out)
- [ ] `useEffect` #1 loads world totals + countries once; `useEffect` #2 reloads history whenever the country changes
- [ ] Loading states for the page and the chart
- [ ] 4 stat cards; clicking Confirmed / Recovered / Deceased switches the chart
- [ ] Line chart of the last 90 days (use **Recharts**)
- [ ] Country dropdown **and** clickable country table, kept in sync
- [ ] Numbers formatted with `toLocaleString()` (e.g. 1,234,567)
- [ ] Error handling with a fallback

## 🪜 Hints

<details><summary>Hint 1 — create the project</summary>

```bash
npm create vite@latest covid-tracker -- --template react
cd covid-tracker && npm install recharts && npm run dev
```
</details>

<details><summary>Hint 2 — turn the history object into chart data</summary>

The API returns `{ cases: { "1/22/26": 123, … } }`. Recharts wants an array:

```js
const data = Object.entries(history.cases).map(([date, value]) => ({ date, value }));
<LineChart data={data}><XAxis dataKey="date" /><YAxis /><Line dataKey="value" /></LineChart>
```
</details>

<details><summary>Hint 3 — one state for the selected country</summary>

`const [country, setCountry] = useState('all')` lives in `App`. Pass `country` and `setCountry` down to both the `<select>` and `CountryTable`.
</details>

## 🚀 Stretch goals

- A map coloured by cases (e.g. with `react-simple-maps`).
- "Per million" toggle.
- Dark mode.
- Rebuild the UI with **MUI** components (as in the video).

## 🔑 Solution

[`solution/`](/practice-projects/mini-4-covid-tracker/solution/) — `npm install && npm run dev` · start with [`App.jsx`](/practice-projects/mini-4-covid-tracker/solution/src/App.jsx)
