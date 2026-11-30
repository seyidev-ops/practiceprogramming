import { useNavigate } from 'react-router-dom';

// Receives data from its parent through "props".
export default function QuickSearchItem({ meal, location }) {
  const navigate = useNavigate();
  const goToFilter = () => {
    const params = new URLSearchParams({ mealtype: meal.mealtype_id });
    if (location) params.set('location', location);
    navigate(`/filter?${params}`);                     // onClick navigation
  };

  return (
    <div className="col">
      <div role="button" tabIndex={0} onClick={goToFilter} onKeyDown={(e) => e.key === 'Enter' && goToFilter()}
           className="card quick-card h-100 flex-row overflow-hidden">
        <img src={`/${meal.image}`} className="quick-img" alt={meal.name} />
        <div className="card-body">
          <h5 className="card-title">{meal.name}</h5>
          <p className="card-text text-secondary small">{meal.content}</p>
        </div>
      </div>
    </div>
  );
}
