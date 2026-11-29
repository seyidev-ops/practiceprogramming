// Each task is an object: { id, text, done }
// The whole list is saved in localStorage so it survives a page refresh.
let todos = JSON.parse(localStorage.getItem('todos') || '[]');
let filter = 'all';

const form = document.getElementById('form');
const input = document.getElementById('text');
const list = document.getElementById('list');

function save() {
  localStorage.setItem('todos', JSON.stringify(todos));
}

function render() {
  const visible = todos.filter((t) => filter === 'all' || (filter === 'done' ? t.done : !t.done));
  list.innerHTML = '';
  for (const todo of visible) {
    const li = document.createElement('li');
    li.className = todo.done ? 'done' : '';
    li.innerHTML = `
      <input type="checkbox" ${todo.done ? 'checked' : ''} aria-label="Mark done">
      <span></span>
      <button class="delete" aria-label="Delete">🗑️</button>`;
    li.querySelector('span').textContent = todo.text;   // textContent is safe from HTML injection
    li.querySelector('input').addEventListener('change', () => { todo.done = !todo.done; save(); render(); });
    li.querySelector('.delete').addEventListener('click', () => { todos = todos.filter((t) => t.id !== todo.id); save(); render(); });
    list.appendChild(li);
  }
  const left = todos.filter((t) => !t.done).length;
  document.getElementById('count').textContent = `${left} item${left === 1 ? '' : 's'} left`;
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  todos.push({ id: Date.now(), text, done: false });
  input.value = '';
  save();
  render();
});

document.getElementById('filters').addEventListener('click', (e) => {
  if (!e.target.dataset.filter) return;
  filter = e.target.dataset.filter;
  document.querySelectorAll('#filters button').forEach((b) => b.classList.toggle('active', b === e.target));
  render();
});

document.getElementById('clear').addEventListener('click', () => {
  todos = todos.filter((t) => !t.done);
  save();
  render();
});

render();
