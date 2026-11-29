/* home.js - makes the home page dynamic */
const { locations, mealtypes, restaurants } = FOODIEHUB_DATA;   // object destructuring

const locationSelect = document.getElementById('locationSelect');
const searchInput = document.getElementById('searchInput');
const suggestionBox = document.getElementById('suggestions');
const quickBox = document.getElementById('quickSearches');

// 1. Fill the location dropdown
locations.forEach((loc) => {
  locationSelect.insertAdjacentHTML('beforeend',
    `<option value="${loc.location_id}">${loc.name}, ${loc.country}</option>`);
});

// Remember the chosen city for this browser tab only (sessionStorage)
locationSelect.value = sessionStorage.getItem('fh_location') || '';
locationSelect.addEventListener('change', () => {
  sessionStorage.setItem('fh_location', locationSelect.value);
  searchInput.value = '';
  showSuggestions();
  renderQuickSearches();         // links now include the chosen city
});

// 2. Quick search cards (one per meal type)
function renderQuickSearches() {
  const loc = locationSelect.value;
  quickBox.innerHTML = mealtypes.map((meal) => `
    <div class="col">
      <a href="filter.html?mealtype=${meal.mealtype_id}${loc ? '&location=' + loc : ''}"
         class="card quick-card h-100 flex-row overflow-hidden text-decoration-none">
        <img src="${meal.image}" class="quick-img" alt="${meal.name}">
        <div class="card-body">
          <h5 class="card-title">${meal.name}</h5>
          <p class="card-text text-secondary small">${meal.content}</p>
        </div>
      </a>
    </div>`).join('');
}

// 3. Restaurant search box with live suggestions ("typeahead")
function showSuggestions() {
  const text = searchInput.value.trim().toLowerCase();
  const loc = Number(locationSelect.value);
  if (!text) { suggestionBox.innerHTML = ''; return; }

  const matches = restaurants
    .filter((r) => (!loc || r.location_id === loc) && r.name.toLowerCase().includes(text))
    .slice(0, 5);

  suggestionBox.innerHTML = matches.length
    ? matches.map((r) => `
        <a class="list-group-item list-group-item-action d-flex gap-3 align-items-center" href="details.html?id=${r.restaurant_id}">
          <img src="${r.image}" width="48" height="48" class="rounded object-fit-cover" alt="">
          <span><strong>${r.name}</strong><br><small class="text-secondary">${r.locality}, ${r.city}</small></span>
        </a>`).join('')
    : '<div class="list-group-item text-secondary">No restaurants found 😕</div>';
}
searchInput.addEventListener('input', showSuggestions);

renderQuickSearches();
