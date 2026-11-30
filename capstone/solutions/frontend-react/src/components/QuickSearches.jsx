import { useEffect, useState } from 'react';
import QuickSearchItem from './QuickSearchItem.jsx';
import { api } from '../api.js';

export default function QuickSearches({ location }) {
  const [mealtypes, setMealtypes] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    api('/mealtypes').then(setMealtypes).catch((err) => setError(err.message));
  }, []);

  return (
    <main className="container py-5">
      <h2 className="fw-bold">Quick Searches</h2>
      <p className="text-secondary mb-4">Discover restaurants by type of meal</p>
      {error && <div className="alert alert-warning">Could not load meal types: {error}. Is the API running?</div>}
      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
        {/* "Iteration inside JSX": turn each meal type into a card. Every item needs a unique key. */}
        {mealtypes.map((meal) => (
          <QuickSearchItem key={meal.mealtype_id} meal={meal} location={location} />
        ))}
      </div>
    </main>
  );
}
