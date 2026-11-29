import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AsyncTypeahead } from 'react-bootstrap-typeahead';
import { api } from '../api.js';
import AuthButtons from './AuthButtons.jsx';

// The big hero section on the Home page: location dropdown + restaurant search box.
export default function Wallpaper({ location, onLocationChange }) {
  const [locations, setLocations] = useState([]);
  const [options, setOptions] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Runs ONCE after the component appears on screen ("mounting")
  useEffect(() => {
    api('/locations').then(setLocations).catch(() => setLocations([]));
  }, []);

  // Called by the typeahead while the user types
  const search = async (text) => {
    setLoading(true);
    const params = new URLSearchParams({ q: text });
    if (location) params.set('location', location);
    setOptions(await api(`/restaurants?${params}`));
    setLoading(false);
  };

  return (
    <header className="hero d-flex flex-column text-white text-center">
      <div className="container d-flex justify-content-between py-3">
        <span className="fw-bold"><i className="bi bi-phone" /> Get the App</span>
        <AuthButtons />
      </div>
      <div className="container my-auto py-4">
        <div className="logo mx-auto mb-3">e!</div>
        <h1 className="display-6 fw-bold mb-4">Find the best restaurants, cafés and bars</h1>
        <div className="row justify-content-center g-2">
          <div className="col-12 col-md-4 col-lg-3">
            <select className="form-select form-select-lg" aria-label="Select a city"
                    value={location} onChange={(e) => onLocationChange(e.target.value)}>
              <option value="">📍 Select a city</option>
              {locations.map((l) => (
                <option key={l.location_id} value={l.location_id}>{l.name}, {l.country}</option>
              ))}
            </select>
          </div>
          <div className="col-12 col-md-6 col-lg-5 text-dark">
            <AsyncTypeahead
              id="restaurant-search"
              size="lg"
              isLoading={loading}
              minLength={1}
              onSearch={search}
              options={options}
              labelKey="name"
              placeholder="🔍 Search for restaurants"
              filterBy={() => true}
              onChange={([picked]) => picked && navigate(`/restaurant/${picked.restaurant_id}`)}
              renderMenuItemChildren={(r) => (
                <div className="d-flex gap-2 align-items-center">
                  <img src={`/${r.image}`} width="40" height="40" className="rounded object-fit-cover" alt="" />
                  <span><strong>{r.name}</strong><br /><small className="text-secondary">{r.locality}, {r.city}</small></span>
                </div>
              )}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
