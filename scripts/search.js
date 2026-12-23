(() => {
let posts = [];
let currentPage = 1;
const PER_PAGE = 9;

const escapeHtml = s => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const normalize = s => s.replace(/[‘’]/g, "'").replace(/[“”]/g, '"').toLowerCase();
const getWords = query => normalize(query).split(/\s+/).filter(Boolean);

// Marks every searched word, and escapes the text so it is always safe to display
function highlight(text, words) {
  if (!words.length) return escapeHtml(text);
  const pattern = words.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).sort((a, b) => b.length - a.length).join('|');
  return text.split(new RegExp(`(${pattern})`, 'gi'))
    .map((part, i) => i % 2 ? `<mark class="highlight">${escapeHtml(part)}</mark>` : escapeHtml(part))
    .join('');
}

// Every word must appear somewhere in the post. Title matches come first, then tag and description, then body.
function score(post, words) {
  const title = normalize(post.title), intro = normalize(`${post.tag} ${post.desc}`), body = normalize(post.body);
  let total = 0;
  for (const w of words) {
    if (title.includes(w)) total += 10;
    else if (intro.includes(w)) total += 4;
    else if (body.includes(w)) total += 1;
    else return 0;
  }
  return total;
}

// Shows the part of the post where the search was found
function getSnippet(post, words, phrase) {
  if (!words.length) return post.desc;
  const body = normalize(post.body);
  let idx = body.indexOf(phrase), len = phrase.length;
  if (idx < 0) {
    const word = words.find(w => !normalize(post.desc).includes(w) && body.includes(w));
    if (!word) return post.desc;
    idx = body.indexOf(word); len = word.length;
  }
  let start = Math.max(0, idx - 70), end = Math.min(post.body.length, idx + len + 90);
  if (start > 0) start = post.body.indexOf(' ', start) + 1;
  if (start > idx) start = idx;
  if (end < post.body.length) end = Math.max(idx + len, post.body.lastIndexOf(' ', end));
  return (start > 0 ? '…' : '') + post.body.slice(start, end) + (end < post.body.length ? '…' : '');
}

function render(query) {
  const words = getWords(query);
  const q = words.join(' ');
  const results = document.getElementById('results');
  const count = document.getElementById('search-count');

  const filtered = q
    ? posts.map(p => ({ p, s: score(p, words) })).filter(r => r.s > 0).sort((a, b) => b.s - a.s).map(r => r.p)
    : posts;

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  if (currentPage > totalPages) currentPage = 1;

  const paginated = filtered.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE);

  count.textContent = q
    ? `${filtered.length} result${filtered.length !== 1 ? 's' : ''} for "${query.trim()}"`
    : `${posts.length} post${posts.length !== 1 ? 's' : ''} total`;

  if (filtered.length === 0) {
    results.innerHTML = '<p class="no-results">No scrolls found for that search. Try another keyword.</p>';
    document.getElementById('pagination').innerHTML = '';
    return;
  }

  results.innerHTML = paginated.map(p => {
    const snippet = getSnippet(p, words, q);
    const date = p.date ? `<span class="post-date">${p.date}</span>` : '';
    return `
      <div class="post-card">
        <div class="tag" data-tag="${escapeHtml(p.tag)}">${highlight(p.tag, words)}</div>
        ${date}
        <h3><a class="post-title-link" href="${p.href}">${highlight(p.title, words)}</a></h3>
        <p>${highlight(snippet, words)}</p>
        <a class="read-more" href="${p.href}"><span class="scroll"></span>Open the scroll</a>
      </div>`;
  }).join('');

  if (totalPages <= 1) {
    document.getElementById('pagination').innerHTML = '';
    return;
  }

  let pages = '';
  for (let i = 1; i <= totalPages; i++) {
    pages += `<button class="page-btn ${i === currentPage ? 'active' : ''}" data-page="${i}">${i}</button>`;
  }

  document.getElementById('pagination').innerHTML = `
    <button class="page-btn" id="prev-btn" ${currentPage === 1 ? 'disabled' : ''}>← Prev</button>
    ${pages}
    <button class="page-btn" id="next-btn" ${currentPage === totalPages ? 'disabled' : ''}>Next →</button>
  `;

  document.querySelectorAll('.page-btn[data-page]').forEach(btn => {
    btn.addEventListener('click', () => {
      currentPage = parseInt(btn.dataset.page);
      render(query);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  document.getElementById('prev-btn')?.addEventListener('click', () => {
    if (currentPage > 1) {
      currentPage--;
      render(query);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  document.getElementById('next-btn')?.addEventListener('click', () => {
    if (currentPage < totalPages) {
      currentPage++;
      render(query);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });
}

const ready = fetch('/data/search.json').then(r => { if (!r.ok) throw r; return r.json(); }).then(data => { posts = data; });

// The search page
const pageInput = document.getElementById('search-input');
if (pageInput) ready.then(() => {
  try { const asked = sessionStorage.getItem('search'); if (asked) { pageInput.value = asked; sessionStorage.removeItem('search'); } } catch { }   // typed in the menu
  render(pageInput.value);
  pageInput.addEventListener('input', e => {
    currentPage = 1;
    render(e.target.value);
  });
}).catch(() => {
  document.getElementById('search-count').textContent = 'Search is unavailable right now. Try again in a moment.';
});

// The search in the menu: results appear under the box while typing
window.quickSearch = (input, found) => {
  const show = () => {
    const words = getWords(input.value), q = words.join(' ');
    found.hidden = !q;
    if (!q) { found.innerHTML = ''; return; }
    ready.then(() => {
      if (getWords(input.value).join(' ') !== q) return;
      const list = posts.map(p => ({ p, s: score(p, words) })).filter(r => r.s > 0).sort((a, b) => b.s - a.s);
      const all = `<a class="all" href="/search.html">${list.length > 1 ? `See all ${list.length} results` : 'Open the search page'} →</a>`;
      found.innerHTML = (list.slice(0, 3).map(({ p }) => `<a href="${p.href}"><b>${highlight(p.title, words)}</b><span>${highlight(getSnippet(p, words, q), words)}</span></a>`).join('')
        || '<p>No scrolls found. Try another word.</p>') + all;
      found.scrollTop = 0;
    }).catch(() => { found.innerHTML = '<p>Search is unavailable right now. Try again in a moment.</p>'; });
  };
  input.addEventListener('input', show);
  // the big page gets the same words. They stay in this browser tab
  found.addEventListener('click', e => { if (e.target.closest('.all')) try { sessionStorage.setItem('search', input.value.trim()); } catch { } });
  show();
};
})();
