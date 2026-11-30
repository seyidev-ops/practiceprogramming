import { Link } from 'react-router-dom';
import { money } from '../api.js';

export default function ResultCard({ restaurant: r }) {
  return (
    <article className="card shadow-sm mb-3">
      <div className="card-body">
        <div className="d-flex gap-3">
          <img src={`/${r.image}`} className="result-img rounded-3" alt={r.name} />
          <div>
            <h2 className="h4 fw-bold mb-1">
              <Link to={`/restaurant/${r.restaurant_id}`} className="link-dark text-decoration-none">{r.name}</Link>
            </h2>
            <p className="fw-semibold mb-0">{r.locality} <span className="badge text-bg-success ms-1">{r.rating.toFixed(1)} ★</span></p>
            <p className="text-secondary small mb-0">{r.address}</p>
          </div>
        </div>
        <hr />
        <table className="table table-sm table-borderless mb-0 small"><tbody>
          <tr><td className="text-secondary text-nowrap pe-3">CUISINES:</td><td>{r.cuisines.join(', ')}</td></tr>
          <tr><td className="text-secondary">COST FOR TWO:</td><td>{money(r.min_price)}</td></tr>
        </tbody></table>
      </div>
    </article>
  );
}
