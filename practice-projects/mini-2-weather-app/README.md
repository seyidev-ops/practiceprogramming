# ⭐ Mini Project 2 · Simple Weather App

**Module 2 mini project** · HTML + CSS + JavaScript (fetch, async/await) · 🟡 Medium · ⏱️ 5–8 hours

## 🎯 The brief

> "Build a simple weather app: the user types a city, clicks **Submit**, and a card appears with the city name, its country code, the current temperature in °C, a weather icon and a short description. Show several cities side by side."

## 👀 What it should look like

🎥 **Demo:** [Adding cities, handling an unknown city, and surviving a page refresh (20 s)](/media/videos/mini-2-weather-demo.mp4)

![Weather app](/media/screenshots/mini-2-weather.png)

*(The temperatures in the screenshot and video are example values.)*

🎬 **Watch:** [How To Make Weather App Using JavaScript Step By Step Explained](https://www.youtube.com/watch?v=MIYQR-Ybrn4) — it uses OpenWeatherMap (needs a free key); our version uses Open-Meteo (no key). The ideas are identical.

## 🌐 The API (free, no sign-up)

We use **[Open-Meteo](https://open-meteo.com/)** — two requests:

1. **City → coordinates** (geocoding):
   `https://geocoding-api.open-meteo.com/v1/search?name=Paris&count=1`
   → `{ "results": [ { "name": "Paris", "country_code": "FR", "latitude": 48.85, "longitude": 2.35 } ] }`
2. **Coordinates → current weather**:
   `https://api.open-meteo.com/v1/forecast?latitude=48.85&longitude=2.35&current=temperature_2m,weather_code,is_day`
   → `{ "current": { "temperature_2m": 9.1, "weather_code": 53, "is_day": 1 } }`

Paste both URLs in your browser first to see the real JSON. The `weather_code` is a number (0 = clear sky, 61 = rain…) — you'll turn it into an emoji + text with a lookup object.

## 📋 Requirements

- [ ] A form with a text input and a **Submit** button; pressing Enter also works
- [ ] For each city: name + country badge, rounded temperature with °C, an icon, a description in capitals
- [ ] Cards in a responsive grid (CSS Grid `repeat(auto-fill, minmax(230px, 1fr))`)
- [ ] Friendly error for unknown cities ("We could not find …") and for network failures
- [ ] No duplicates ("You already have Paris on the list")
- [ ] Button disabled while loading
- [ ] Cities saved in **localStorage** and reloaded on refresh; each card has a ✕ to remove it

## 🪜 Hints

<details><summary>Hint 1 — the async function</summary>

```js
async function getWeather(city) {
  const geo = await (await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`)).json();
  if (!geo.results?.length) throw new Error(`We could not find "${city}"`);
  const { name, country_code, latitude, longitude } = geo.results[0];
  const w = await (await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code,is_day`)).json();
  return { name, country: country_code, temp: Math.round(w.current.temperature_2m), code: w.current.weather_code };
}
```
</details>

<details><summary>Hint 2 — codes to icons</summary>

```js
const WEATHER = { 0: ['☀️', 'Clear sky'], 2: ['⛅', 'Partly cloudy'], 61: ['🌧️', 'Light rain'], 95: ['⛈️', 'Thunderstorm'] /* … */ };
const [icon, text] = WEATHER[code] || ['🌡️', 'Unknown'];
```
</details>

<details><summary>Hint 3 — handling errors</summary>

Wrap the call in `try { … } catch (err) { message.textContent = err.message; } finally { button.disabled = false; }`.
</details>

## 🚀 Stretch goals

- A °C / °F toggle.
- Show a 3-day forecast (add `&daily=temperature_2m_max,temperature_2m_min,weather_code` to the URL).
- "Use my location" button with `navigator.geolocation`.
- Change the page background to match the weather.

## 🔑 Solution

[`solution/`](/practice-projects/mini-2-weather-app/solution/) — [open it](/practice-projects/mini-2-weather-app/solution/index.html) · main logic in [`app.js`](/practice-projects/mini-2-weather-app/solution/app.js)
