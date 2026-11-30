// The front end of StreamTube: it only talks to OUR API.
const grid = document.getElementById('grid');
const search = document.getElementById('search');
const player = document.getElementById('player');
const videoEl = document.getElementById('video');
let currentId = null;

const views = (n) => `${n.toLocaleString()} views`;

async function loadVideos(q = '') {
  const res = await fetch(`/api/videos?sort=views${q ? '&q=' + encodeURIComponent(q) : ''}`);
  const videos = await res.json();
  grid.innerHTML = videos.length ? '' : '<p class="empty">No videos found.</p>';
  videos.forEach((v) => {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <img src="/thumbnails/${v.thumbnail}" alt="">
      <h3>${v.title}</h3>
      <p>${v.category} · ${views(v.views)}</p>`;
    card.addEventListener('click', () => play(v._id));     // "click on the link to play"
    grid.appendChild(card);
  });
}

async function play(id) {
  currentId = id;
  const v = await (await fetch(`/api/videos/${id}`)).json();
  videoEl.src = `/api/videos/${id}/stream`;                 // the browser streams it in chunks
  document.getElementById('playerTitle').textContent = v.title;
  document.getElementById('playerDesc').textContent = v.description;
  document.getElementById('likes').textContent = v.likes;
  const { views: count } = await (await fetch(`/api/videos/${id}/view`, { method: 'POST' })).json();
  document.getElementById('playerViews').textContent = views(count);
  player.hidden = false;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.getElementById('likeBtn').addEventListener('click', async () => {
  const { likes } = await (await fetch(`/api/videos/${currentId}/like`, { method: 'POST' })).json();
  document.getElementById('likes').textContent = likes;
});

let timer;
search.addEventListener('input', () => {                    // wait until typing pauses ("debounce")
  clearTimeout(timer);
  timer = setTimeout(() => loadVideos(search.value.trim()), 300);
});

loadVideos();
