/* Course helpers for the Docsify site.
   The Markdown stays readable on GitHub; this plugin only upgrades it on the website:
   - "🎬 Watch:" lines with a YouTube link  -> embedded YouTube player
   - "🎥" lines with a link to an .mp4 file  -> built-in video player (our own demo videos)
   - root links like /media/... or /capstone/solutions/... work on GitHub Pages sub-folders
   - "Mark lesson complete" button + ✓ ticks in the sidebar (saved in this browser only)   */
(function () {
  var REPO = 'https://github.com/seyidev-ops/practiceprogramming';
  var KEY = 'fsc_progress_v1';
  var root = location.origin + location.pathname.replace(/[^/]*$/, '');   // e.g. "https://you.github.io/practiceprogramming/"

  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function save(p) { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) { /* private mode */ } }

  function ytId(url) {
    var m = url.match(/(?:v=|youtu\.be\/|embed\/)([\w-]{11})/);
    return m && m[1];
  }

  function plugin(hook, vm) {
    hook.beforeEach(function (md) {
      // Rewrite root-relative links/images so they work on GitHub Pages AND on GitHub.
      return md.replace(/(\]\(|src=")\/(?!\/)([^)"\s]*)/g, function (all, pre, path) {
        if (/\.md($|#)/.test(path) || path === '' || path.charAt(0) === '#') return all;          // pages: docsify routes them
        if (/\/$/.test(path)) return pre + REPO + '/tree/main/' + path;                           // folders: browse on GitHub
        return pre + root + path;                                                                  // files: served as-is
      });
    });

    hook.doneEach(function () {
      var content = document.querySelector('.markdown-section');
      if (!content) return;

      // 1. YouTube embeds
      content.querySelectorAll('p').forEach(function (p) {
        var text = p.textContent.trim();
        if (text.indexOf('🎬') === 0) {
          var a = p.querySelector('a[href*="youtube.com/watch"], a[href*="youtu.be/"]');
          var id = a && ytId(a.href);
          if (!id) return;
          a.target = '_blank';
          var box = document.createElement('div');
          box.className = 'video-embed';
          box.innerHTML = '<iframe loading="lazy" src="https://www.youtube-nocookie.com/embed/' + id +
            '" title="' + a.textContent.replace(/"/g, '') + '" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>';
          p.classList.add('video-caption');
          p.parentNode.insertBefore(box, p);
        }
        // 2. Our own demo videos
        if (text.indexOf('🎥') === 0) {
          var v = p.querySelector('a[href$=".mp4"]');
          if (!v) return;
          var vid = document.createElement('video');
          vid.className = 'demo-video';
          vid.controls = true; vid.preload = 'metadata'; vid.playsInline = true;
          vid.src = v.getAttribute('href');
          p.classList.add('video-caption');
          p.parentNode.insertBefore(vid, p);
        }
      });

      // 3. Callout boxes: blockquotes that start with an emoji get a colour
      content.querySelectorAll('blockquote').forEach(function (b) {
        var t = b.textContent.trim();
        if (/^💡/.test(t)) b.className = 'tip';
        else if (/^⚠️/.test(t)) b.className = 'warn';
        else if (/^✅/.test(t)) b.className = 'check';
        else if (/^🧠/.test(t)) b.className = 'analogy';
      });

      // 4. "Mark complete" button on lesson pages
      var route = vm.route.path;
      var isLesson = /^\/(course|capstone|practice-projects)\//.test(route) && !/README$|\/$/.test(route.replace(/\.md$/, ''));
      var progress = load();
      if (isLesson) {
        var done = !!progress[route];
        var wrap = document.createElement('div');
        wrap.className = 'complete-box';
        wrap.innerHTML = '<button class="complete-btn ' + (done ? 'done' : '') + '">' +
          (done ? '✅ Completed! (click to undo)' : '☐ Mark this lesson as complete') + '</button>';
        wrap.querySelector('button').onclick = function () {
          var p = load();
          if (p[route]) delete p[route]; else p[route] = Date.now();
          save(p);
          vm.router && window.location.reload();
        };
        content.appendChild(wrap);
      }

      // 5. Ticks in the sidebar
      document.querySelectorAll('.sidebar-nav a').forEach(function (a) {
        var href = (a.getAttribute('href') || '').replace(/^#/, '').split('?')[0];
        if (progress[href] && !a.querySelector('.tick')) a.insertAdjacentHTML('beforeend', ' <span class="tick">✓</span>');
      });

      // 6. Progress summary on the home page
      var summary = document.getElementById('progress-summary');
      if (summary) {
        var count = Object.keys(progress).length;
        var total = Number(summary.getAttribute('data-total')) || 60;
        var pct = Math.min(100, Math.round((count / total) * 100));
        summary.innerHTML = '<div class="bar"><div style="width:' + pct + '%"></div></div>' +
          '<p>You have completed <b>' + count + '</b> of about ' + total + ' lessons and projects (' + pct + '%). ' +
          'Progress is saved in this browser only.</p>';
      }
    });
  }

  window.$docsify = window.$docsify || {};
  window.$docsify.plugins = [plugin].concat(window.$docsify.plugins || []);
})();
