import { useEffect, useState } from 'react';
import StatCard from './components/StatCard.jsx';
import HistoryChart from './components/HistoryChart.jsx';
import CountryTable from './components/CountryTable.jsx';
import { loadOverview, loadHistory } from './api.js';

const TYPES = {
  cases: { title: 'Confirmed', color: '#dc2626', today: 'todayCases' },
  recovered: { title: 'Recovered', color: '#16a34a', today: 'todayRecovered' },
  deaths: { title: 'Deceased', color: '#4b5563', today: 'todayDeaths' },
};

export default function App() {
  const [overview, setOverview] = useState(null);   // { all, countries, sample }
  const [country, setCountry] = useState('all');
  const [type, setType] = useState('cases');
  const [history, setHistory] = useState(null);

  // 1. Load the world totals + list of countries once
  useEffect(() => { loadOverview().then(setOverview); }, []);

  // 2. Load the 90-day history every time the selected country changes
  useEffect(() => {
    if (!overview) return;
    setHistory(null);
    loadHistory(country, overview.sample).then(setHistory);
  }, [country, overview]);

  if (!overview) return <div className="loading">Loading data…</div>;

  const current = country === 'all' ? overview.all : overview.countries.find((c) => c.country === country);

  return (
    <div className="layout">
      <header className="top">
        <h1>COVID-19 <span>TRACKER</span></h1>
        <select value={country} onChange={(e) => setCountry(e.target.value)} aria-label="Choose a country">
          <option value="all">🌍 Worldwide</option>
          {overview.countries.map((c) => <option key={c.country} value={c.country}>{c.country}</option>)}
        </select>
      </header>

      {overview.sample && (
        <div className="notice">⚠️ Could not reach the live API, so you are seeing <strong>made-up sample data</strong>. These are not real figures.</div>
      )}
      <p className="updated">{country === 'all' ? 'Worldwide' : country} · Last updated {new Date(overview.all.updated).toLocaleString()}</p>

      <section className="cards">
        {Object.entries(TYPES).map(([key, t]) => (
          <StatCard key={key} title={t.title} color={t.color} total={current?.[key]} today={current?.[t.today]}
                    selected={type === key} onClick={() => setType(key)} />
        ))}
        <StatCard title="Active" color="#2563eb" total={current?.active} today={0} selected={false} onClick={() => {}} />
      </section>

      <section className="grid">
        <div className="panel">
          <h2>{TYPES[type].title} · last 90 days</h2>
          {history ? <HistoryChart history={history} type={type} color={TYPES[type].color} /> : <div className="loading">Loading chart…</div>}
        </div>
        <div className="panel">
          <h2>Cases by country</h2>
          <CountryTable countries={overview.countries.slice(0, 15)} selected={country} onSelect={setCountry} />
        </div>
      </section>
    </div>
  );
}
