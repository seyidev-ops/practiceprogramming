/* =============================================================
   common.js - code shared by ALL pages
   - builds the navbar (shows "Hi, Ada" when you are logged in)
   - adds the Log in / Sign up pop-ups (modals) to the page
   - small helpers: money(), getParam(), setCookie()
   ============================================================= */

// ---------- small helpers ----------
const money = (amount) => `$${amount}`;

// Reads a value from the "query string", e.g. filter.html?mealtype=1
function getParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

// Cookies are tiny pieces of text the browser sends to the server with every request
function setCookie(name, value, days) {
  const expires = new Date(Date.now() + days * 24 * 60 * 60 * 1000).toUTCString();
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/`;
}
function getCookie(name) {
  const found = document.cookie.split('; ').find((row) => row.startsWith(name + '='));
  return found ? decodeURIComponent(found.split('=')[1]) : null;
}

// ---------- "accounts" stored in localStorage ----------
// NOTE: this is ONLY for practice. Real apps never keep passwords in the browser.
// In Module 3 you will move sign up / log in to a real server and database.
const Auth = {
  users() { return JSON.parse(localStorage.getItem('fh_users') || '[]'); },
  current() { return JSON.parse(localStorage.getItem('fh_user') || 'null'); },
  signup(name, email, password) {
    const users = this.users();
    if (users.some((u) => u.email === email)) throw new Error('That email already has an account');
    users.push({ name, email, password });
    localStorage.setItem('fh_users', JSON.stringify(users));
    this.loginAs({ name, email });
  },
  login(email, password) {
    const user = this.users().find((u) => u.email === email && u.password === password);
    if (!user) throw new Error('Wrong email or password');
    this.loginAs({ name: user.name, email: user.email });
  },
  loginAs(user) { localStorage.setItem('fh_user', JSON.stringify(user)); },
  logout() { localStorage.removeItem('fh_user'); },
};

// ---------- build the navbar buttons ----------
function renderNavbar() {
  const box = document.getElementById('authArea');
  if (!box) return;
  const user = Auth.current();
  if (user) {
    box.innerHTML = `
      <span class="navbar-text text-white me-2">Hi, ${user.name.split(' ')[0]} 👋</span>
      <button class="btn btn-outline-light" id="logoutBtn">Log out</button>`;
    document.getElementById('logoutBtn').addEventListener('click', () => { Auth.logout(); renderNavbar(); });
  } else {
    box.innerHTML = `
      <button class="btn btn-link text-white text-decoration-none" data-bs-toggle="modal" data-bs-target="#loginModal">Log in</button>
      <button class="btn btn-outline-light" data-bs-toggle="modal" data-bs-target="#signupModal">Sign up</button>`;
  }
}

// ---------- add the two modals to the page with a template string ----------
function injectAuthModals() {
  const modal = (id, title, fields, button) => `
    <div class="modal fade" id="${id}" tabindex="-1" aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered">
        <form class="modal-content" novalidate>
          <div class="modal-header"><h5 class="modal-title">${title}</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button></div>
          <div class="modal-body">${fields}<div class="alert alert-danger d-none small mb-0"></div></div>
          <div class="modal-footer"><button type="submit" class="btn btn-danger w-100">${button}</button></div>
        </form>
      </div>
    </div>`;
  const field = (name, label, type, extra = '') => `
    <div class="mb-3"><label class="form-label">${label}</label>
      <input name="${name}" type="${type}" class="form-control" required ${extra}>
      <div class="invalid-feedback">Please enter a valid ${label.toLowerCase()}.</div></div>`;

  document.body.insertAdjacentHTML('beforeend',
    modal('loginModal', 'Log in', field('email', 'Email', 'email') + field('password', 'Password', 'password'), 'Log in') +
    modal('signupModal', 'Create an account',
      field('name', 'Full name', 'text', 'minlength="2"') + field('email', 'Email', 'email') +
      field('password', 'Password', 'password', 'minlength="6"'), 'Sign up'));

  // One function handles BOTH forms
  for (const id of ['loginModal', 'signupModal']) {
    const form = document.querySelector(`#${id} form`);
    form.addEventListener('submit', (event) => {
      event.preventDefault();                      // stop the page from reloading
      form.classList.add('was-validated');         // show Bootstrap's red/green borders
      if (!form.checkValidity()) return;            // built-in HTML validation
      const { name, email, password } = Object.fromEntries(new FormData(form));
      const errorBox = form.querySelector('.alert');
      try {
        if (id === 'signupModal') Auth.signup(name.trim(), email.trim(), password);
        else Auth.login(email.trim(), password);
        bootstrap.Modal.getInstance(document.getElementById(id)).hide();
        form.reset(); form.classList.remove('was-validated'); errorBox.classList.add('d-none');
        renderNavbar();
      } catch (err) {
        errorBox.textContent = err.message;
        errorBox.classList.remove('d-none');
      }
    });
  }
}

// Runs on every page once the HTML has loaded
document.addEventListener('DOMContentLoaded', () => {
  injectAuthModals();
  renderNavbar();
  setCookie('fh_last_visit', new Date().toISOString(), 30);   // cookie demo
});
