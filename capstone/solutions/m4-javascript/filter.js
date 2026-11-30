/* filter.js - filtering, sorting and pagination done in the browser */
const { locations, mealtypes, cuisines, restaurants } = FOODIEHUB_DATA;
const PER_PAGE = 2;

// Everything the user has chosen lives in ONE object called "state"
const state = {
  mealtype: Number(getParam('mealtype')) || null,
  location: getParam('location') || sessionStorage.getItem('fh_location') || '',
  cuisines: [],
  cost: '',
  sort: 1,
  page: 1,
};

const form = document.getElementById('filterBox');
const locationFilter = document.getElementById('locationFilter');

// Build the location dropdown and the cuisine checkboxes from the data
locations.forEach((l) => locationFilter.insertAdjacentHTML('beforeend', `<option value="${l.location_id}">${l.name}</option>`));
locationFilter.value = state.location;
document.getElementById('cuisineBox').innerHTML = cuisines.map((c) => `
  <div class="form-check">
    <input class="form-check-input" type="checkbox" name="cuisine" value="${c.cuisine_id}" id="c${c.cuisine_id}">
    <label class="form-check-label" for="c${c.cuisine_id}">${c.name}</label>
  </div>`).join('');

// Whenever ANY input in the form changes, read the form again and re-render
form.addEventListener('change', () => {
  const formData = new FormData(form);
  state.location = formData.get('location');
  state.cuisines = formData.getAll('cuisine').map(Number);
  state.cost = formData.get('cost');
  state.sort = Number(formData.get('sort'));
  state.page = 1;                               // new filters -> back to page 1
  render();
});

// Pure function: takes all restaurants + state, returns the matching list
function applyFilters(list, s) {
  let result = list.filter((r) => {
    if (s.mealtype && !r.mealtype_ids.includes(s.mealtype)) return false;
    if (s.location && r.location_id !== Number(s.location)) return false;
    if (s.cuisines.length && !r.cuisine_ids.some((id) => s.cuisines.includes(id))) return false;
    if (s.cost) {
      const [low, high] = s.cost.split('-').map(Number);
      if (r.min_price < low || r.min_price > high) return false;
    }
    return true;
  });
  // sort() changes the array, so we copy it first with the spread operator
  result = [...result].sort((a, b) => (a.min_price - b.min_price) * s.sort);
  return result;
}

function render() {
  const meal = mealtypes.find((m) => m.mealtype_id === state.mealtype);
  const city = locations.find((l) => l.location_id === Number(state.location));
  const title = `${meal ? meal.name : 'All'} places${city ? ' in ' + city.name : ''}`;
  document.getElementById('pageTitle').textContent = title;
  document.title = `${title} | FoodieHub`;

  const matches = applyFilters(restaurants, state);
  const totalPages = Math.max(1, Math.ceil(matches.length / PER_PAGE));
  const start = (state.page - 1) * PER_PAGE;
  const pageItems = matches.slice(start, start + PER_PAGE);

  document.getElementById('resultCount').textContent = `${matches.length} restaurant(s) found`;
  document.getElementById('results').innerHTML = pageItems.length
    ? pageItems.map(cardHTML).join('')
    : '<div class="card empty-state">😕 No results. Try removing a filter.</div>';

  // Pagination buttons
  let pages = `<li class="page-item ${state.page === 1 ? 'disabled' : ''}"><a class="page-link" href="#" data-page="${state.page - 1}">&laquo;</a></li>`;
  for (let p = 1; p <= totalPages; p++) {
    pages += `<li class="page-item ${p === state.page ? 'active' : ''}"><a class="page-link" href="#" data-page="${p}">${p}</a></li>`;
  }
  pages += `<li class="page-item ${state.page === totalPages ? 'disabled' : ''}"><a class="page-link" href="#" data-page="${state.page + 1}">&raquo;</a></li>`;
  document.getElementById('pagination').innerHTML = pages;
}

function cardHTML(r) {
  return `
    <article class="card shadow-sm mb-3">
      <div class="card-body">
        <div class="d-flex gap-3">
          <img src="${r.image}" class="result-img rounded-3" alt="${r.name}">
          <div>
            <h2 class="h4 fw-bold mb-1"><a href="details.html?id=${r.restaurant_id}" class="link-dark text-decoration-none">${r.name}</a></h2>
            <p class="fw-semibold mb-0">${r.locality} <span class="badge text-bg-success ms-1">${r.rating.toFixed(1)} ★</span></p>
            <p class="text-secondary small mb-0">${r.address}</p>
          </div>
        </div>
        <hr>
        <table class="table table-sm table-borderless mb-0 small"><tbody>
          <tr><td class="text-secondary text-nowrap pe-3">CUISINES:</td><td>${r.cuisines.join(', ')}</td></tr>
          <tr><td class="text-secondary">COST FOR TWO:</td><td>${money(r.min_price)}</td></tr>
        </tbody></table>
      </div>
    </article>`;
}

// Event delegation: ONE listener on the parent handles clicks on every page button
document.getElementById('pagination').addEventListener('click', (event) => {
  const link = event.target.closest('[data-page]');
  if (!link) return;
  event.preventDefault();
  const page = Number(link.dataset.page);
  if (page >= 1) { state.page = page; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
});

render();
