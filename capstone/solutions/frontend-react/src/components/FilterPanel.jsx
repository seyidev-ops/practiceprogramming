import { useEffect, useState } from 'react';
import { api } from '../api.js';

const COSTS = [
  { label: 'Any price', value: '' },
  { label: 'Less than $10', value: '0-10' },
  { label: '$10 to $20', value: '10-20' },
  { label: '$20 to $30', value: '20-30' },
  { label: '$30 to $50', value: '30-50' },
  { label: '$50+', value: '50-100000' },
];

// A "controlled" form: every input's value comes from the filters prop,
// and every change calls onChange with the new filters.
export default function FilterPanel({ filters, onChange }) {
  const [locations, setLocations] = useState([]);
  const [cuisines, setCuisines] = useState([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    api('/locations').then(setLocations).catch(() => {});
    api('/cuisines').then(setCuisines).catch(() => {});
  }, []);

  const update = (changes) => onChange({ ...filters, ...changes, page: 1 });

  const toggleCuisine = (id) => {
    const list = filters.cuisine.includes(id) ? filters.cuisine.filter((c) => c !== id) : [...filters.cuisine, id];
    update({ cuisine: list });
  };

  return (
    <aside className="col-12 col-lg-3">
      <button className="btn btn-outline-secondary w-100 d-lg-none mb-2" onClick={() => setOpen(!open)}>
        <i className="bi bi-funnel" /> Filters / Sort
      </button>
      <div className={`card shadow-sm sticky-lg-top filter-card ${open ? '' : 'd-none d-lg-block'}`}>
        <div className="card-body">
          <h2 className="h6 fw-bold">Filters</h2>
          <label className="form-label small text-secondary" htmlFor="loc">Select Location</label>
          <select id="loc" className="form-select form-select-sm mb-3" value={filters.location}
                  onChange={(e) => update({ location: e.target.value })}>
            <option value="">All locations</option>
            {locations.map((l) => <option key={l.location_id} value={l.location_id}>{l.name}</option>)}
          </select>

          <h3 className="h6 fw-bold">Cuisine</h3>
          <div className="mb-3">
            {cuisines.map((c) => (
              <div className="form-check" key={c.cuisine_id}>
                <input className="form-check-input" type="checkbox" id={`cu${c.cuisine_id}`}
                       checked={filters.cuisine.includes(c.cuisine_id)} onChange={() => toggleCuisine(c.cuisine_id)} />
                <label className="form-check-label" htmlFor={`cu${c.cuisine_id}`}>{c.name}</label>
              </div>
            ))}
          </div>

          <h3 className="h6 fw-bold">Cost For Two</h3>
          <div className="mb-3">
            {COSTS.map((c) => (
              <div className="form-check" key={c.label}>
                <input className="form-check-input" type="radio" name="cost" id={`cost${c.value}`}
                       checked={filters.cost === c.value} onChange={() => update({ cost: c.value })} />
                <label className="form-check-label" htmlFor={`cost${c.value}`}>{c.label}</label>
              </div>
            ))}
          </div>

          <h3 className="h6 fw-bold">Sort</h3>
          <div className="btn-group w-100" role="group" aria-label="Sort by price">
            <button className={`btn btn-sm ${filters.sort === 1 ? 'btn-danger' : 'btn-outline-danger'}`} onClick={() => update({ sort: 1 })}>Price ↑</button>
            <button className={`btn btn-sm ${filters.sort === -1 ? 'btn-danger' : 'btn-outline-danger'}`} onClick={() => update({ sort: -1 })}>Price ↓</button>
          </div>
        </div>
      </div>
    </aside>
  );
}
