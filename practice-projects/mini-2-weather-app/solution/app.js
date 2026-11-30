/* Simple Weather App
   Uses the free Open-Meteo APIs (no API key needed):
   1. Geocoding API: city name  -> latitude/longitude
   2. Forecast API:  lat/lon    -> current temperature + weather code          */

const form = document.getElementById('searchForm');
const input = document.getElementById('cityInput');
const message = document.getElementById('message');
const list = document.getElementById('cities');
const button = form.querySelector('button');

// WMO weather codes -> an emoji and a description
const WEATHER = {
  0: ['☀️', 'Clear sky'], 1: ['🌤️', 'Mainly clear'], 2: ['⛅', 'Partly cloudy'], 3: ['☁️', 'Overcast'],
  45: ['🌫️', 'Fog'], 48: ['🌫️', 'Rime fog'], 51: ['🌦️', 'Light drizzle'], 53: ['🌦️', 'Drizzle'], 55: ['🌧️', 'Dense drizzle'],
  61: ['🌧️', 'Light rain'], 63: ['🌧️', 'Rain'], 65: ['🌧️', 'Heavy rain'], 71: ['🌨️', 'Light snow'], 73: ['🌨️', 'Snow'],
  75: ['❄️', 'Heavy snow'], 80: ['🌦️', 'Rain showers'], 81: ['🌧️', 'Heavy showers'], 82: ['⛈️', 'Violent showers'],
  95: ['⛈️', 'Thunderstorm'], 96: ['⛈️', 'Thunderstorm with hail'], 99: ['⛈️', 'Thunderstorm with hail'],
};

// Cities we already show (saved so they come back after a page refresh)
let saved = JSON.parse(localStorage.getItem('weather_cities') || '[]');

async function getWeather(cityName) {
  // Step 1: find the city
  const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1`;
  const geoRes = await fetch(geoUrl);
  if (!geoRes.ok) throw new Error('Could not reach the geocoding service');
  const geo = await geoRes.json();
  if (!geo.results || geo.results.length === 0) throw new Error(`We could not find "${cityName}" 😕`);
  const { name, country_code, latitude, longitude } = geo.results[0];

  // Step 2: get the current weather for that place
  const wUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code,is_day`;
  const wRes = await fetch(wUrl);
  if (!wRes.ok) throw new Error('Could not reach the weather service');
  const { current } = await wRes.json();
  return { name, country: country_code, temp: Math.round(current.temperature_2m), code: current.weather_code, isDay: current.is_day };
}

function renderCard(city) {
  let [icon, text] = WEATHER[city.code] || ['🌡️', 'Unknown'];
  if (city.code === 0 && !city.isDay) icon = '🌙';
  const card = document.createElement('article');
  card.className = 'city';
  card.dataset.name = city.name.toLowerCase();
  card.innerHTML = `
    <button class="remove" title="Remove" aria-label="Remove ${city.name}">✕</button>
    <h2>${city.name}<sup class="country">${city.country}</sup></h2>
    <div class="temp">${city.temp}<sup>°C</sup></div>
    <div class="icon">${icon}</div>
    <div class="desc">${text}</div>`;
  card.querySelector('.remove').addEventListener('click', () => {
    card.remove();
    saved = saved.filter((n) => n.toLowerCase() !== city.name.toLowerCase());
    localStorage.setItem('weather_cities', JSON.stringify(saved));
  });
  list.prepend(card);
}

async function addCity(cityName, { save = true } = {}) {
  message.textContent = '';
  if (list.querySelector(`[data-name="${cityName.toLowerCase()}"]`)) {
    message.textContent = `You already have ${cityName} on the list.`;
    return;
  }
  try {
    button.disabled = true;
    const city = await getWeather(cityName);
    if (list.querySelector(`[data-name="${city.name.toLowerCase()}"]`)) {
      message.textContent = `You already have ${city.name} on the list.`;
      return;
    }
    renderCard(city);
    if (save) { saved.push(city.name); localStorage.setItem('weather_cities', JSON.stringify(saved)); }
  } catch (err) {
    message.textContent = err.message;
  } finally {
    button.disabled = false;
  }
}

form.addEventListener('submit', (event) => {
  event.preventDefault();                 // stop the page reloading
  const city = input.value.trim();
  if (city) addCity(city);
  form.reset();
  input.focus();
});

// Show saved cities when the page opens
saved.forEach((name) => addCity(name, { save: false }));
