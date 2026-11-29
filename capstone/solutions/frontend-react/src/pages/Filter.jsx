import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import FilterPanel from '../components/FilterPanel.jsx';
import ResultCard from '../components/ResultCard.jsx';
import Pagination from '../components/Pagination.jsx';
import { api } from '../api.js';

export default function Filter() {
  const [params] = useSearchParams();                 // reads ?mealtype=1&location=3 from the URL
  const mealtype = params.get('mealtype') || '';
  const [filters, setFilters] = useState({
    location: params.get('location') || '', cuisine: [], cost: '', sort: 1, page: 1,
  });
  const [result, setResult] = useState({ restaurants: [], totalPages: 1, total: 0 });
  const [mealName, setMealName] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (mealtype) api(`/mealtypes/${mealtype}`).then((m) => setMealName(m.name)).catch(() => {});
  }, [mealtype]);

  // Runs again EVERY time the filters change ("updating")
  useEffect(() => {
    const [lcost, hcost] = filters.cost ? filters.cost.split('-') : [];
    const query = new URLSearchParams({ sort: filters.sort, page: filters.page });
    if (mealtype) query.set('mealtype', mealtype);
    if (filters.location) query.set('location', filters.location);
    if (filters.cuisine.length) query.set('cuisine', filters.cuisine.join(','));
    if (lcost) { query.set('lcost', lcost); query.set('hcost', hcost); }

    let cancelled = false;                            // ignore old answers that arrive late
    setLoading(true);
    api(`/restaurants/filter?${query}`)
      .then((data) => { if (!cancelled) setResult(data); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };               // "cleanup" (unmounting/updating)
  }, [filters, mealtype]);

  const firstCity = result.restaurants[0]?.city;
  const title = `${mealName || 'All'} places${filters.location && firstCity ? ` in ${firstCity}` : ''}`;

  return (
    <main className="container py-4">
      <h1 className="h2 fw-bold mb-4">{title}</h1>
      <div className="row g-4">
        <FilterPanel filters={filters} onChange={setFilters} />
        <section className="col-12 col-lg-9">
          <p className="text-secondary small">{loading ? 'Loading…' : `${result.total} restaurant(s) found`}</p>
          {/* Conditional rendering with the ternary operator */}
          {!loading && result.restaurants.length === 0 ? (
            <div className="card p-5 text-center text-secondary">😕 No results. Try removing a filter.</div>
          ) : (
            result.restaurants.map((r) => <ResultCard key={r.restaurant_id} restaurant={r} />)
          )}
          {result.totalPages > 1 && (
            <Pagination page={filters.page} totalPages={result.totalPages}
                        onPage={(p) => { setFilters({ ...filters, page: p }); window.scrollTo(0, 0); }} />
          )}
        </section>
      </div>
    </main>
  );
}
