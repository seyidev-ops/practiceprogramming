/* details.js - restaurant page + online ordering */
const id = Number(getParam('id')) || 1;
const restaurant = FOODIEHUB_DATA.restaurants.find((r) => r.restaurant_id === id);
const main = document.getElementById('details');

if (!restaurant) {
  main.innerHTML = '<div class="empty-state">Restaurant not found. <a href="index.html">Go home</a></div>';
} else {
  document.title = `${restaurant.name} | FoodieHub`;
  const gallery = [restaurant.image, 'images/restaurant-coffee.svg', 'images/restaurant-curry.svg'];
  main.innerHTML = `
    <div id="gallery" class="carousel slide rounded-3 overflow-hidden mb-4" data-bs-ride="carousel">
      <div class="carousel-inner">
        ${gallery.map((src, i) => `<div class="carousel-item ${i === 0 ? 'active' : ''}">
          <img src="${src}" class="d-block w-100 banner-img" alt="${restaurant.name} photo ${i + 1}"></div>`).join('')}
      </div>
      <button class="carousel-control-prev" type="button" data-bs-target="#gallery" data-bs-slide="prev"><span class="carousel-control-prev-icon"></span><span class="visually-hidden">Previous</span></button>
      <button class="carousel-control-next" type="button" data-bs-target="#gallery" data-bs-slide="next"><span class="carousel-control-next-icon"></span><span class="visually-hidden">Next</span></button>
    </div>
    <div class="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-3">
      <h1 class="h2 fw-bold mb-0">${restaurant.name}</h1>
      <button class="btn btn-danger btn-lg" data-bs-toggle="modal" data-bs-target="#orderModal"><i class="bi bi-bag"></i> Place Online Order</button>
    </div>
    <ul class="nav nav-tabs" role="tablist">
      <li class="nav-item"><button class="nav-link active" data-bs-toggle="tab" data-bs-target="#overview" type="button">Overview</button></li>
      <li class="nav-item"><button class="nav-link" data-bs-toggle="tab" data-bs-target="#contact" type="button">Contact</button></li>
    </ul>
    <div class="tab-content border border-top-0 rounded-bottom p-4 mb-5">
      <div class="tab-pane fade show active" id="overview">
        <h2 class="h5 fw-bold">About this place</h2>
        <h3 class="h6 fw-bold mt-3">Cuisine</h3><p class="text-secondary">${restaurant.cuisines.join(', ')}</p>
        <h3 class="h6 fw-bold">Average Cost</h3><p class="text-secondary">${money(restaurant.min_price)} for two people (approx.)</p>
        <h3 class="h6 fw-bold">Rating</h3><p class="text-secondary mb-0">${'★'.repeat(Math.round(restaurant.rating))} ${restaurant.rating}</p>
      </div>
      <div class="tab-pane fade" id="contact">
        <h3 class="h6 fw-bold">Phone Number</h3><p class="text-danger">${restaurant.contact}</p>
        <h3 class="h6 fw-bold">${restaurant.name}</h3><p class="text-secondary mb-0">${restaurant.address}</p>
      </div>
    </div>`;
}

/* ---------------- Online ordering ---------------- */
const cart = {};                       // { itemId: quantity }
let step = 'menu';
const orderBody = document.getElementById('orderBody');
const nextBtn = document.getElementById('orderNext');

const subtotal = () => restaurant.menu.reduce((sum, item) => sum + item.price * (cart[item.item_id] || 0), 0);

function renderMenu() {
  step = 'menu';
  document.getElementById('orderTitle').textContent = restaurant.name;
  nextBtn.textContent = 'Pay Now';
  orderBody.innerHTML = restaurant.menu.map((item) => `
    <div class="menu-item d-flex justify-content-between align-items-center py-3">
      <div>
        <div class="fw-semibold">${item.veg ? '🟢' : '🔴'} ${item.name}</div>
        <div class="small text-secondary">${item.description}</div>
        <div class="small">${money(item.price)}</div>
      </div>
      ${cart[item.item_id]
        ? `<div class="btn-group btn-group-sm">
             <button class="btn btn-outline-danger" data-remove="${item.item_id}">−</button>
             <span class="btn btn-outline-danger disabled qty">${cart[item.item_id]}</span>
             <button class="btn btn-outline-danger" data-add="${item.item_id}">+</button></div>`
        : `<button class="btn btn-sm btn-outline-danger" data-add="${item.item_id}">Add</button>`}
    </div>`).join('');
  updateTotal();
}

function updateTotal() {
  const total = subtotal();
  document.getElementById('subtotal').textContent = money(total);
  nextBtn.disabled = total === 0;
}

orderBody.addEventListener('click', (event) => {
  const add = event.target.dataset.add;
  const remove = event.target.dataset.remove;
  if (add) cart[add] = (cart[add] || 0) + 1;
  if (remove) { cart[remove] -= 1; if (cart[remove] === 0) delete cart[remove]; }
  if (add || remove) renderMenu();
});

function renderDeliveryForm() {
  step = 'form';
  document.getElementById('orderTitle').textContent = 'Delivery details';
  nextBtn.textContent = 'Proceed to pay';
  const user = Auth.current();
  orderBody.innerHTML = `
    <form id="deliveryForm" novalidate>
      <div class="mb-3"><label class="form-label">Name</label>
        <input name="name" class="form-control" required minlength="2" value="${user ? user.name : ''}">
        <div class="invalid-feedback">Please enter your name.</div></div>
      <div class="mb-3"><label class="form-label">Mobile number</label>
        <input name="phone" class="form-control" required pattern="[0-9]{10,13}" placeholder="10 to 13 digits">
        <div class="invalid-feedback">Phone number must be 10 to 13 digits.</div></div>
      <div class="mb-3"><label class="form-label">Address</label>
        <textarea name="address" class="form-control" rows="2" required minlength="8"></textarea>
        <div class="invalid-feedback">Please enter your full address.</div></div>
    </form>`;
}

nextBtn.addEventListener('click', () => {
  if (step === 'menu') return renderDeliveryForm();
  const form = document.getElementById('deliveryForm');
  form.classList.add('was-validated');
  if (!form.checkValidity()) return;
  // Save the order in localStorage (Module 3 sends it to a real API instead)
  const orders = JSON.parse(localStorage.getItem('fh_orders') || '[]');
  orders.push({ restaurant: restaurant.name, items: { ...cart }, total: subtotal(), ...Object.fromEntries(new FormData(form)), date: new Date().toISOString() });
  localStorage.setItem('fh_orders', JSON.stringify(orders));
  step = 'done';
  orderBody.innerHTML = `<div class="text-center py-4"><div class="display-4">🎉</div>
    <h5 class="mt-2">Order placed!</h5><p class="text-secondary mb-0">Payment is added in Module 4. Total: ${money(subtotal())}</p></div>`;
  nextBtn.disabled = true;
  Object.keys(cart).forEach((k) => delete cart[k]);
});

document.getElementById('orderModal').addEventListener('show.bs.modal', renderMenu);
