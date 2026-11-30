// Data comes from the free disease.sh API. If it cannot be reached
// (no internet, API down) we fall back to clearly-labelled SAMPLE data.
import { sampleAll, sampleCountries, sampleHistory } from './sampleData.js';

const BASE = 'https://disease.sh/v3/covid-19';

async function getJSON(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export async function loadOverview() {
  try {
    const [all, countries] = await Promise.all([getJSON(`${BASE}/all`), getJSON(`${BASE}/countries?sort=cases`)]);
    return { all, countries, sample: false };
  } catch {
    return { all: sampleAll, countries: [...sampleCountries].sort((a, b) => b.cases - a.cases), sample: true };
  }
}

export async function loadHistory(country, sample) {
  if (sample) return sampleHistory;
  try {
    const data = await getJSON(`${BASE}/historical/${country === 'all' ? 'all' : encodeURIComponent(country)}?lastdays=90`);
    return country === 'all' ? data : data.timeline;
  } catch {
    return sampleHistory;
  }
}
