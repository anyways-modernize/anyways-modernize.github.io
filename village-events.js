/* Everything that only shows on special days. village.js loads this file when it is needed.
   Dates follow the visitor's own clock; nothing about the visitor is saved except the on/off choice, in their own browser */
window.villageEvents = function (host, root, patchDay) {
  'use strict';
  const rand = (a, b) => Math.random() * (b - a) + a;

  /* ── HOLIDAY DECORATIONS ──
     Christmas: December 1 to 26, with falling snow, colored lights and a Santa hat.
     In between: December 27 to 30, with snow only.
     New Year: December 31 to January 3, with fireworks, golden lights, party hats
     and the new year drawn in the sky.
     The round button turns them on and off, and the choice is remembered. */
  const LOVE = 'M0 .95C-1.250 .100 -1.050 -.850 -.500 -.850C-.180 -.850 0 -.620 0 -.420C0 -.620 .180 -.850 .500 -.850C1.050 -.850 1.250 .100 0 .95Z';

  /* Valentine: little hearts on a string along the boxes, and a heart on the "i" of the homepage title.
     Spring uses the same code for grass, flowers and eggs growing on top of the boxes.
     Everything swings when the mouse or a finger passes. Nothing is saved or sent */
  function garlands(kind) {
    const page = document.documentElement, style = document.createElement('style'), NS = 'http://www.w3.org/2000/svg';
    style.textContent = `.drift{position:absolute;pointer-events:none;overflow:visible;opacity:0;transition:opacity 1.4s;left:-1px;top:-1px}.snowed-in .drift{opacity:1}
.hero h1{position:relative}.drift.low{top:auto;bottom:-1px}.spider{transition:transform 2.6s ease-in-out}.spider.shy{transition:transform .35s ease-out}.dangle{animation:dangle 5s ease-in-out infinite alternate}@keyframes dangle{from{transform:rotate(-4deg)}to{transform:rotate(4deg)}}@media (prefers-reduced-motion:reduce){.dangle{animation:none}}`;
    document.head.appendChild(style);
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, colors = ['#e0607a', '#ff9db0', '#c94a63', '#ffc3cd'], all = [];
    const layer = () => { const s = document.createElementNS(NS, 'svg'); s.setAttribute('class', 'drift'); s.setAttribute('width', 1); s.setAttribute('height', 1); s.setAttribute('aria-hidden', 'true'); return s; };
    const watch = new ResizeObserver(list => list.forEach(e => e.target._drift && e.target._drift()));
    function box(el) {
      if (el._drift) return;
      const s = layer(), b = { el, s, hearts: [] }; let last = 0;
      if (kind === 'love' && el.matches('.open-tab')) s.style.transform = 'translateY(-9px)';   // not over the word
      el._drift = () => {
        const w = el.offsetWidth; if (!w || w === last) return; last = w; b.hearts = [];
        if (kind === 'spook') return haunt(b, s, w);
        if (kind !== 'love') return meadow(b, s, w);
        const from = 15, to = w - 15, n = Math.max(2, Math.round((to - from) / 130)), step = (to - from) / n; let line = `M${from} 3`, out = '';
        for (let i = 0; i < n; i++) {
          const x = from + i * step, sag = 15; line += `Q${(x + step / 2).toFixed(1)} ${3 + sag} ${(x + step).toFixed(1)} 3`;
          [.17, .5, .83].forEach((q, j) => {
            const hx = x + step * q, hy = 3 + 2 * q * (1 - q) * sag, r = j === 1 ? 5.4 : 4.1;
            out += `<g transform="translate(${hx.toFixed(1)} ${hy.toFixed(1)})"><g><path d="M0 -.5V3" stroke="#7a5561" stroke-width="1"/><path d="${LOVE}" transform="translate(0 ${(2.4 + r).toFixed(1)}) scale(${r})" fill="${colors[(i * 3 + j) % 4]}"/></g></g>`;
            b.hearts.push({ x: hx, y: hy });
          });
        }
        s.innerHTML = `<path d="${line}" fill="none" stroke="#7a5561" stroke-width="1.2"/>${out}`;
        [...s.querySelectorAll(':scope>g>g')].forEach((g, i) => { b.hearts[i].g = g; });
      };
      el.appendChild(s); all.push(b); el._drift(); watch.observe(el);
    }
    /* Halloween: cobwebs in the top corners, a pumpkin on the edge, and a shy spider hanging underneath */
    function haunt(b, s, w) {
      const f1 = v => v.toFixed(1), web = k => {          // k = 1 left corner, -1 right corner
        const X = k > 0 ? 0 : w, size = b.el.matches('.open-tab') ? 19 : 46, rays = [0, 22, 45, 68, 90].map(a => [Math.cos(a / 57.3), Math.sin(a / 57.3)]), reach = [1, .8, .92, .78, 1];
        let d = rays.map(([c, q], i) => `M${f1(X + k * 5)} 5L${f1(X + k * (5 + c * size * reach[i]))} ${f1(5 + q * size * reach[i])}`).join('');
        [.3, .52, .74].forEach(r => { for (let i = 0; i < 4; i++) { const p = rays[i], q = rays[i + 1], a = r * size * reach[i], z = r * size * reach[i + 1]; d += `M${f1(X + k * (5 + p[0] * a))} ${f1(5 + p[1] * a)}Q${f1(X + k * (5 + (p[0] + q[0]) / 2 * (a + z) / 2 * .8))} ${f1(5 + (p[1] + q[1]) / 2 * (a + z) / 2 * .8)} ${f1(X + k * (5 + q[0] * z))} ${f1(5 + q[1] * z)}`; } });
        return `<path d="${d}" fill="none" stroke="#c3d2e0" stroke-opacity=".5" stroke-width=".8" stroke-linecap="round"/>`; };
      const x = w * rand(.3, .7), n = Math.random() < .5 ? 0 : 1, small = x + (Math.random() < .5 ? -19 : 19);
      s.innerHTML = '<defs><radialGradient id="boxglow"><stop offset="0" stop-color="#ff9a3d" stop-opacity=".4"/><stop offset="1" stop-color="#ff9a3d" stop-opacity="0"/></radialGradient></defs>' + web(1) + web(-1) + `<g transform="translate(${f1(x)} 1)"><g><circle cy="-7" r="30" fill="url(#boxglow)"/><g transform="scale(1.3)">${PUMPKIN[n]}</g></g></g><g transform="translate(${f1(small)} 1)"><g><g transform="scale(.8)">${PUMPKIN[1 - n]}</g></g></g>`;
      b.hearts = [...s.querySelectorAll(':scope>g>g')].map((g, i) => ({ x: i ? small : x, y: 0, g }));
      if (!b.low) { b.low = layer(); b.low.classList.add('low'); b.el.appendChild(b.low); b.at = rand(.12, .88); b.len = rand(18, 34); }
      const sx = 26 + b.at * (w - 52), L = b.len; b.spiderX = sx;
      b.low.innerHTML = `<g transform="translate(${f1(sx)} 0)"><g class="dangle"><g class="spider"><path d="M0 -60V${f1(L)}" stroke="#c3d2e0" stroke-opacity=".6" stroke-width=".8"/><g transform="translate(0 ${f1(L)})" fill="none" stroke="#141019" stroke-width="1.100" stroke-linecap="round"><path d="M-3 1Q-7 -4 -9 1M-3 2.500Q-8 0 -9.500 5M-3 4Q-7 4 -8 9M3 1Q7 -4 9 1M3 2.500Q8 0 9.500 5M3 4Q7 4 8 9" stroke="#8877a6"/><ellipse cy="3.500" rx="4.200" ry="4.700" fill="#4b3d66" stroke="#8877a6" stroke-width=".7"/><circle cy="8" r="2.700" fill="#4b3d66" stroke="#8877a6" stroke-width=".7"/><path d="M-1.100 8.300h0M1.100 8.300h0" stroke="#ffd84d" stroke-width="1.300"/></g></g></g></g>`;
      b.low.style.clipPath = 'inset(0 -9999px -9999px -9999px)';   // the thread comes out from under the box
      b.spider = b.low.querySelector('.spider');
    }
    const shy = (b, p) => {                                 // climbs up when the mouse comes close, and comes back later
      const o = b.low.getBoundingClientRect(); if (Math.abs(p[0] - o.left - b.spiderX) > 42 || p[1] < o.top - 8 || p[1] > o.top + b.len + 48) return;
      b.spider.classList.add('shy'); b.spider.style.transform = `translateY(${-b.len - 14}px)`; clearTimeout(b.back);
      b.back = setTimeout(() => { b.spider.classList.remove('shy'); b.spider.style.transform = ''; }, 3500);
    };

    /* Grass along the top edge, in small tufts that can move one by one */
    function meadow(b, s, w) {
      const R = 20, n = Math.round((w - 16) / 13), f1 = v => v.toFixed(1), FL = kind === 'summer' ? ['#f6c544', '#f3efe2', '#e2664f', '#f6c544'] : ['#eda3b7', '#e6ecf2', '#b9a3e3', '#f0c25c'], SH = [['#f0a8bd', '#fff0f4'], ['#a9d3f2', '#f4fbff'], ['#f3c56b', '#fff6dd'], ['#c9b3ee', '#f8f3ff']];
      const eggAt = new Set(); if (kind === 'easter') for (let i = 0, k = Math.max(2, Math.min(4, Math.round(w / 260))); i < k; i++) eggAt.add(Math.round(n * (i + rand(.25, .75)) / k));
      let out = '', c = Math.floor(rand(0, 4));
      for (let i = 0; i <= n; i++) {
        const x = 13 + (w - 26) * i / n, e = Math.min(x, w - x), y = e < R ? R - Math.sqrt(R * R - (R - e) ** 2) : 0; let d = '';
        for (let j = 0; j < 7; j++) { const a = rand(-7.5, 7.5), l = rand(4, 10.5), k = rand(-2.5, 2.5); d += `M${f1(a - 1)} 2Q${f1(a + k * .3)} ${f1(-l * .6)} ${f1(a + k)} ${f1(-l)}Q${f1(a + k * .5 + .7)} ${f1(-l * .5)} ${f1(a + 1)} 2Z`; }
        let top = ''; const egg = eggAt.has(i);
        if (egg) { const q = SH[c++ % 4]; top = `<g transform="rotate(${f1(rand(-15, 15))}) scale(1.35)"><path d="M0 .8C-3.600 .8 -4.600 -2 -4.300 -4.200C-3.900 -7.200 -1.900 -9.600 0 -9.600C1.900 -9.600 3.900 -7.200 4.300 -4.200C4.600 -2 3.600 .8 0 .8Z" fill="${q[0]}"/><path d="M-4.100 -3.600l1.400 -1.500l1.400 1.500l1.400 -1.500l1.400 1.500l1.400 -1.500l1.200 1.400" fill="none" stroke="${q[1]}" stroke-width="1"/></g>`; }
        else if (Math.random() < .3) { const l = rand(8, 14), a = rand(-3, 3); top = `<path d="M0 1Q${f1(a * .3)} ${f1(-l * .5)} ${f1(a)} ${f1(-l)}" fill="none" stroke="#5a8d69" stroke-width="1.200"/><path d="${[0, 1, 2, 3, 4].map(k => `M${f1(a + 2.2 * Math.sin(k * 1.257))} ${f1(-l - 2.2 * Math.cos(k * 1.257))}h0`).join('')}" stroke="${FL[Math.floor(rand(0, 4))]}" stroke-width="2.800" stroke-linecap="round"/><circle cx="${f1(a)}" cy="${f1(-l)}" r="1.200" fill="#f3c869"/>`; }
        out += `<g transform="translate(${f1(x)} ${f1(y)})"><g>${egg ? top : ''}<path d="${d}" fill="${i % 2 ? '#4a7d5c' : '#3f6b50'}"/>${egg ? '' : top}</g></g>`;
        b.hearts.push({ x, y });
      }
      s.innerHTML = out; [...s.querySelectorAll(':scope>g>g')].forEach((g, i) => { b.hearts[i].g = g; });
    }
    const cover = window.dressBoxes = () => document.querySelectorAll('.hero-card,.post-card,.container,.sign,.open-tab').forEach(box);
    cover();
    const results = document.getElementById('results');       // search results appear later
    if (results) new MutationObserver(cover).observe(results, { childList: true });

    let from = null, to = null, queued = false;
    function swing() {
      queued = false; if (!to || calm || !page.classList.contains('snowed-in')) return;
      const p = from || to, q = to; from = q; const push = Math.max(-1, Math.min(1, (q[0] - p[0]) / 14)) || .4;
      for (let i = all.length - 1; i >= 0; i--) if (!all[i].el.isConnected) { watch.unobserve(all[i].el); all.splice(i, 1); }
      all.forEach(b => {
        if (b.spider) shy(b, q);
        const o = b.s.getBoundingClientRect(); if (Math.min(p[1], q[1]) > o.top + 34 || Math.max(p[1], q[1]) < o.top - 12) return;
        const a = Math.min(p[0], q[0]) - 10, z = Math.max(p[0], q[0]) + 10;
        b.hearts.forEach(c => {
          const x = o.left + c.x; if (x < a || x > z || (c.move && c.move.playState === 'running' && c.move.currentTime < 350)) return;
          const k = -push * (kind === 'love' ? 48 : -24); c.move = c.g.animate([0, 1, -.72, .5, -.32, .18, -.08, 0].map(v => ({ transform: `rotate(${(v * k).toFixed(1)}deg)`, easing: 'ease-in-out' })), 1900);
        });
      });
    }
    const move = (x, y, target) => { if (target instanceof Element && target.closest('nav')) { from = to = null; return; } to = [x, y]; if (!queued) { queued = true; requestAnimationFrame(swing); } };
    addEventListener('pointermove', e => { if (e.pointerType !== 'touch') move(e.clientX, e.clientY, e.target); }, { passive: true });
    addEventListener('touchstart', () => { from = to = null; }, { passive: true });
    addEventListener('touchmove', e => { const f = e.touches[0]; move(f.clientX, f.clientY, document.elementFromPoint(f.clientX, f.clientY)); }, { passive: true });
    addEventListener('scroll', () => { from = null; }, { passive: true });

    /* Title: find the dot of each "i" in the shape of the letters and lay a heart over it */
    const title = document.querySelector('.hero h1');
    if (title) {
      const s = layer(); s.style.left = s.style.top = '0'; title.appendChild(s);
      title._drift = () => {
        const o = title.getBoundingClientRect(), cs = getComputedStyle(title), size = parseFloat(cs.fontSize), range = document.createRange(), c = document.createElement('canvas'), g = c.getContext('2d', { willReadFrequently: true });
        const W = c.width = Math.ceil(size * 2), H = c.height = Math.ceil(size * 3); let out = '';
        title.childNodes.forEach(n => { if (n.nodeType === 3) for (let i = 0; i < n.length; i++) {
          if (n.data[i] !== 'i') continue;
          range.setStart(n, i); range.setEnd(n, i + 1); const r = range.getBoundingClientRect();
          g.clearRect(0, 0, W, H); g.font = `${cs.fontWeight} ${size * 2}px ${cs.fontFamily}`;
          const rise = g.measureText('i').fontBoundingBoxAscent, base = size * 2.4; g.fillText('i', 0, base);
          const px = g.getImageData(0, 0, W, H).data; let top = -1, bottom = -1, left = W, right = 0;
          for (let y = 0; y < H; y++) { let any = false; for (let x = 0; x < W; x++) if (px[(y * W + x) * 4 + 3] > 120) { any = true; left = Math.min(left, x); right = Math.max(right, x); } if (any && top < 0) top = y; if (!any && top >= 0) { bottom = y; break; } }
          if (bottom < 0) continue;
          const x = r.left - o.left + (left + right) / 4, y = r.top - o.top + (rise - base + (top + bottom) / 2) / 2, k = (bottom - top) / 2 * .98;
          const at = `transform="translate(${x.toFixed(1)} ${(y - k * .06).toFixed(1)}) scale(${k.toFixed(2)})"`;
          out += kind === 'love' ? `<path d="${LOVE}" ${at} fill="#ff6f8b"/>`
            : kind === 'summer' ? `<g ${at}><path d="M0 -1.750Q1.250 -.750 1.150 .250Q1.050 1.100 0 1.100Q-1.050 1.100 -1.150 .250Q-1.200 -.350 -.700 -.850Q-.550 -.350 -.200 -.300Q-.450 -1.100 0 -1.750Z" fill="#ee6a2c"/><path d="M.050 -.500Q.700 .050 .600 .500Q.500 .950 0 .950Q-.550 .950 -.600 .450Q-.550 .100 -.300 -.050Q-.050 .050 .050 -.500Z" fill="#ffd867"/></g>`
            : kind === 'spook' ? `<g transform="translate(${x.toFixed(1)} ${(y + k * 1.02).toFixed(1)}) scale(${(k / 6.4).toFixed(3)})">${PUMPKIN[0]}</g>`
            : kind === 'easter' ? `<g ${at}><path d="M0 .8C-.700 .8 -.880 .3 -.820 -.150C-.740 -.800 -.360 -1.250 0 -1.250C.360 -1.250 .740 -.800 .820 -.150C.880 .3 .700 .8 0 .8Z" fill="#a9d3f2"/><path d="M-.780 -.200l.26 -.28l.26 .28l.26 -.28l.26 .28l.26 -.28l.26 .28" fill="none" stroke="#f4fbff" stroke-width=".17"/></g>`
            : `<g ${at}><path d="M0 -.620h0M.590 -.190h0M.360 .500h0M-.360 .500h0M-.590 -.190h0" stroke="#f4b6c6" stroke-width=".82" stroke-linecap="round"/><circle r=".34" fill="#ffd84d"/></g>`;
        } });
        s.innerHTML = out;
      };
      document.fonts.load(`${getComputedStyle(title).fontWeight} 40px Lexend`).catch(() => {}).then(() => { title._drift(); watch.observe(title); });
    }
    return page;
  }

  const PUMPKIN = ['<path d="M-.8 -12.200Q-1 -15 1.800 -15.600L2.600 -14.200Q1 -13.800 1.200 -12Z" fill="#56703f"/><ellipse cx="-4.200" cy="-6" rx="4.600" ry="5.900" fill="#b4571d"/><ellipse cx="4.200" cy="-6" rx="4.600" ry="5.900" fill="#b4571d"/><ellipse cy="-6.100" rx="5" ry="6.300" fill="#d9742c"/><path d="M-2.200 -11.600Q-4.600 -6 -2.200 -.6M2.200 -11.600Q4.600 -6 2.200 -.6" fill="none" stroke="#b4571d" stroke-width=".7"/><path class="flicker" d="M-4.600 -7.400L-1.600 -7L-3.300 -9.800ZM4.600 -7.400L1.600 -7L3.300 -9.800ZM-5 -4.600L-3 -3.700L-1.500 -4.700L0 -3.600L1.500 -4.700L3 -3.700L5 -4.600Q3.600 -1.300 0 -1.300Q-3.600 -1.300 -5 -4.600Z" fill="#ffd765"/>', '<path d="M-.8 -12.200Q-1 -15 1.800 -15.600L2.600 -14.200Q1 -13.800 1.200 -12Z" fill="#56703f"/><ellipse cx="-4.200" cy="-6" rx="4.600" ry="5.900" fill="#b4571d"/><ellipse cx="4.200" cy="-6" rx="4.600" ry="5.900" fill="#b4571d"/><ellipse cy="-6.100" rx="5" ry="6.300" fill="#d9742c"/><path d="M-2.200 -11.600Q-4.600 -6 -2.200 -.6M2.200 -11.600Q4.600 -6 2.200 -.6" fill="none" stroke="#b4571d" stroke-width=".7"/><path class="flicker" d="M-4.400 -9.200L-1.700 -7.700L-4.400 -6.700ZM4.400 -9.200L1.700 -7.700L4.400 -6.700ZM-4.600 -2.200Q0 -6.400 4.600 -2.200Q2.500 -3.300 1.200 -2.800L.6 -1.800L-.6 -1.800L-1.200 -2.800Q-2.500 -3.300 -4.600 -2.200Z" fill="#ffd765"/>'];

  /* Snow lying on the boxes and on the homepage title. It stays still until the mouse or a finger brushes it off,
     then it slowly builds up again. Nothing runs while nobody touches it, and nothing is saved or sent */
  function snowDrifts() {
    const page = document.documentElement, style = document.createElement('style');
    style.textContent = `.drift{position:absolute;pointer-events:none;overflow:visible;opacity:0;transition:opacity 1.4s}.snowed-in .drift{opacity:1}
.drift-top{left:-1px;top:-1px}.drift-ice{left:-1px;bottom:-1px}.drift-title{left:0;top:0}.hero h1{position:relative}
.clump{position:absolute;z-index:30;pointer-events:none;border-radius:50% 45% 55% 40%;background:#d5e2ee}`;
    document.head.appendChild(style);
    const svg = (name, inside) => {
      const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      s.setAttribute('class', 'drift ' + name); s.setAttribute('width', 1); s.setAttribute('height', 1); s.setAttribute('aria-hidden', 'true');
      s.innerHTML = inside || ''; return s;
    };
    const paint = svg('', '<defs><linearGradient id="driftfill" gradientUnits="userSpaceOnUse" x1="0" y1="-14" x2="0" y2="16"><stop offset="0" stop-color="#e3ecf4"/><stop offset=".5" stop-color="#bccddd"/><stop offset="1" stop-color="#8ea7be"/></linearGradient><linearGradient id="driftice" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c3d8ea" stop-opacity=".85"/><stop offset="1" stop-color="#9fc3e2" stop-opacity=".35"/></linearGradient></defs>');
    paint.style.left = paint.style.top = '0'; document.body.appendChild(paint);

    const smooth = p => p.slice(1).reduce((d, q, i) => d + `Q${p[i][0].toFixed(1)} ${p[i][1].toFixed(1)} ${((p[i][0] + q[0]) / 2).toFixed(1)} ${((p[i][1] + q[1]) / 2).toFixed(1)}`, '');
    const shape = (up, down) => `M${up[0][0].toFixed(1)} ${up[0][1].toFixed(1)}${smooth(up)}L${down[0][0].toFixed(1)} ${down[0][1].toFixed(1)}${smooth(down)}Z`;
    const all = [];                                            // every patch of snow on the page
    const watch = new ResizeObserver(list => list.forEach(e => e.target._drift && e.target._drift()));

    function box(el) {
      if (el._drift) return;
      const top = svg('drift-top'), ice = svg('drift-ice'), R = el.matches('.sign,.open-tab') ? 10 : 20, a = [0, 1, 2, 3, 4].map(() => rand(0, 6.28));
      const cold = [0, 1, 2].map(i => [(i + rand(.1, .8)) / 3, Math.round(rand(2, 4)), rand(0, 1)]);
      let last = 0;
      const drift = { el, svg: top, strips: [], ice: [], draw() {
        const p = drift.strips[0], up = p.map(s => [s.x, s.y - s.h * s.a]), down = p.map(s => [s.x, s.y + s.d * s.a]).reverse();
        top.innerHTML = `<path fill="url(#driftfill)" d="${shape(up, down)}"/>`;
      } };
      el._drift = () => {
        const w = el.offsetWidth; if (!w || w === last) return; last = w;
        const strip = [], n = Math.max(20, Math.round(w / 7));
        for (let i = 0; i <= n; i++) {
          const x = 5 + (w - 10) * i / n, e = Math.min(x, w - x), y = e < R ? R - Math.sqrt(R * R - (R - e) ** 2) : 0;   // follows the round corners
          const end = Math.min(1, (e - 5) / 26) ** .6;
          strip.push({ x, y, a: 1, h: end * (7.5 + 2.6 * Math.sin(x / 31 + a[0]) + 1.8 * Math.sin(x / 73 + a[1])),
            d: 1 + end * (2.6 + 2.2 * Math.sin(x / 13 + a[2]) + 4.2 * Math.max(0, Math.sin(x / 29 + a[3])) * Math.max(0, Math.sin(x / 11 + a[4]))) });
        }
        drift.strips = [strip]; drift.draw();
        ice.innerHTML = ''; drift.ice = [];
        cold.forEach(([at, count, seed]) => {
          let x = R + 6 + at * (w - 2 * R - 60);
          for (let i = 0; i < count; i++) {
            const s = (seed * 97 + i * .618) % 1, l = 5 + 11 * s, b = 1.5 + 1.2 * s, p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
            p.setAttribute('fill', 'url(#driftice)');
            p.setAttribute('d', `M${(x - b).toFixed(1)} 0Q${(x - b * .3).toFixed(1)} ${(l * .5).toFixed(1)} ${x.toFixed(1)} ${l.toFixed(1)}Q${(x + b * .3).toFixed(1)} ${(l * .5).toFixed(1)} ${(x + b).toFixed(1)} 0Z`);
            ice.appendChild(p); drift.ice.push({ x, l, p, on: true });
            x += 6.5 + 5 * ((s * 7) % 1);
          }
        });
      };
      all.push(drift);
      el.append(top, ice); el._drift(); watch.observe(el);
    }
    const cover = window.dressBoxes = () => document.querySelectorAll('.hero-card,.post-card,.container,.sign,.open-tab').forEach(box);
    cover();
    const results = document.getElementById('results');       // search results appear later
    if (results) new MutationObserver(cover).observe(results, { childList: true });

    /* Title: read the shape of the letters once, then lay snow on every top edge that is flat enough */
    const title = document.querySelector('.hero h1');
    if (title) {
      const snow = svg('drift-title'); title.appendChild(snow);
      const drift = { el: title, svg: snow, strips: [], ice: [], draw() {
        snow.innerHTML = `<path fill="#d3e0ec" d="${drift.strips.map(p => shape(p.map(s => [s.x, s.y - s.h * s.a]), p.map(s => [s.x, s.y + s.d * s.a]).reverse())).join('')}"/>`;
      } };
      all.push(drift);
      title._drift = () => {
        const o = title.getBoundingClientRect(), cs = getComputedStyle(title), size = parseFloat(cs.fontSize), k = 2, lines = [], range = document.createRange();
        title.childNodes.forEach(n => {
          if (n.nodeType !== 3) return;
          for (let i = 0; i < n.length; i++) {
            range.setStart(n, i); range.setEnd(n, i + 1); const r = range.getClientRects()[0]; if (!r || !r.width) continue;
            const l = lines[lines.length - 1];
            if (l && Math.abs(l.y - r.top) < size / 2) l.text += n.data[i]; else lines.push({ y: r.top, x: r.left, text: n.data[i] });
          }
        });
        const c = document.createElement('canvas'), g = c.getContext('2d', { willReadFrequently: true });
        const W = c.width = Math.ceil(o.width * k), H = c.height = Math.ceil(size * 1.6 * k), font = `${cs.fontWeight} ${size * k}px ${cs.fontFamily}`;
        drift.strips = [];
        lines.forEach(l => {
          g.clearRect(0, 0, W, H); g.font = font;
          const rise = g.measureText('x').fontBoundingBoxAscent, base = Math.round(size * 1.2 * k);
          g.fillText(l.text, (l.x - o.left) * k, base);
          const px = g.getImageData(0, 0, W, H).data, topOf = [];
          for (let x = 0; x < W; x++) { let y = 0; while (y < H && px[(y * W + x) * 4 + 3] < 120) y++; topOf.push(y < H ? y : -1); }
          const off = l.y - o.top + (rise - base) / k;          // canvas row -> place in the title
          for (let x = 0, s; x < W; x = Math.max(x, s) + 1) {
            s = x; if (topOf[x] < 0) continue;
            while (x + 1 < W && topOf[x + 1] >= 0 && Math.abs(topOf[x + 1] - topOf[x]) <= 1) x++;
            const len = x - s; if (len < size * k * .055) continue;
            const strip = [], tall = Math.min(size * .085, len / k * .5);
            for (let j = 0; j <= 12; j++) {
              const i = Math.round(s + len * j / 12), u = j / 12, X = i / k;
              strip.push({ x: X, y: off + topOf[i] / k, a: 1, h: tall * Math.sqrt(Math.max(0, 1 - (2 * u - 1) ** 2)) * (.86 + .14 * Math.sin(X * .7)), d: 1.2 + size * .02 * (1 + Math.sin(X * .9)) });
            }
            drift.strips.push(strip);
          }
        });
        drift.draw();
      };
      document.fonts.load(`${getComputedStyle(title).fontWeight} 40px Lexend`).catch(() => {}).then(() => { title._drift(); watch.observe(title); });
    }
    /* Brushing: snow under the mouse or finger comes off in little clumps */
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, REST = 20000, GROW = 15;   // comes back after 20 s, over 15 s
    let clumps = 0, from = null, to = null, queued = false, grower = 0;
    function fall(x, y, size, push, make) {
      if (calm || clumps > 70) return;
      const c = make || document.createElement('i');
      if (!make) { c.className = 'clump'; c.style.cssText = `left:${x + scrollX - size / 2}px;top:${y + scrollY - size / 2}px;width:${size}px;height:${size * .85}px`; document.body.appendChild(c); }
      clumps++;
      const far = rand(70, 170), side = push + rand(-14, 14), turn = rand(-200, 200), at = q => `translate(${side * Math.sqrt(q)}px,${far * q * q - 7 * Math.sin(Math.PI * q)}px) rotate(${turn * q}deg)`;
      c.animate([0, .25, .5, .75, 1].map(q => ({ transform: at(q), opacity: q < .6 ? 1 : (1 - q) / .4 })), { duration: rand(650, 1050), fill: 'forwards' }).onfinish = () => { clumps--; c.remove(); };
    }
    function brush() {
      queued = false; if (!to) return;
      const p = from || to, q = to, steps = Math.max(1, Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / 5)), push = Math.max(-45, Math.min(45, (q[0] - p[0]) * .9)); from = q;
      if (!page.classList.contains('snowed-in')) return;
      for (let i = all.length - 1; i >= 0; i--) if (!all[i].el.isConnected) { watch.unobserve(all[i].el); all.splice(i, 1); }
      all.forEach(d => {
        const o = d.svg.getBoundingClientRect(), b = d.el.getBoundingClientRect();
        if (Math.max(p[1], q[1]) < b.top - 24 || Math.min(p[1], q[1]) > b.bottom + 24 || Math.max(p[0], q[0]) < b.left - 20 || Math.min(p[0], q[0]) > b.right + 20) return;
        let hit = false;
        for (let i = 0; i <= steps; i++) {
          const x = p[0] + (q[0] - p[0]) * i / steps - o.left, y = p[1] + (q[1] - p[1]) * i / steps - o.top;
          d.strips.forEach(strip => {
            if (x < strip[0].x - 18 || x > strip[strip.length - 1].x + 18) return;
            strip.forEach(s => {
              const dx = Math.abs(s.x - x); if (dx > 18 || y < s.y - s.h - 8 || y > s.y + s.d + 8) return;
              const left = Math.max(0, (dx - 9) / 9), gone = s.a - left; if (gone <= .02) return;
              s.a = left; hit = true;
              if (Math.random() < gone * (d.ice.length ? .75 : .3)) fall(o.left + s.x, o.top + s.y - s.h * .4, rand(2.5, d.ice.length ? 6.5 : 5), push);
            });
          });
          const under = p[1] + (q[1] - p[1]) * i / steps - b.bottom;
          if (under > -7 && under < 22) d.ice.forEach(c => {
            if (!c.on || Math.abs(c.x - 1 - (p[0] + (q[0] - p[0]) * i / steps - b.left)) > 7) return;
            c.on = false; hit = true; c.p.style.opacity = 0;
            const copy = svg('', c.p.outerHTML); copy.style.cssText = `opacity:1;transition:none;z-index:30;left:${b.left + scrollX - 1}px;top:${b.bottom + scrollY - 1}px;transform-origin:${c.x}px 0`;
            copy.firstChild.style.opacity = 1;
            if (!calm) { document.body.appendChild(copy); fall(0, 0, 0, 0, copy); if (!copy.getAnimations().length) copy.remove(); }
          });
        }
        if (hit) { d.touched = performance.now(); d.bare = true; d.draw(); if (!grower) grower = setInterval(grow, 150); }
      });
    }
    function grow() {
      const now = performance.now(); let busy = false;
      all.forEach(d => {
        if (!d.bare) return; busy = true;
        if (now - d.touched < REST) return;
        let full = true;
        d.strips.forEach(strip => strip.forEach(s => { if (s.a < 1) { s.a = Math.min(1, s.a + .15 / GROW); full = full && s.a === 1; } }));
        if (full) { d.bare = false; d.ice.forEach(c => { if (!c.on) { c.on = true; c.p.style.transition = 'opacity 3s'; c.p.style.opacity = 1; } }); }
        d.draw();
      });
      if (!busy) { clearInterval(grower); grower = 0; }
    }
    const move = (x, y, target) => {
      if (target instanceof Element && target.closest('nav')) { from = to = null; return; }
      to = [x, y]; if (!queued) { queued = true; requestAnimationFrame(brush); }
    };
    const stop = () => { from = to = null; };
    addEventListener('pointermove', e => { if (e.pointerType !== 'touch') move(e.clientX, e.clientY, e.target); }, { passive: true });
    document.documentElement.addEventListener('mouseleave', stop);
    addEventListener('touchstart', stop, { passive: true });
    addEventListener('touchmove', e => { const f = e.touches[0]; move(f.clientX, f.clientY, document.elementFromPoint(f.clientX, f.clientY)); }, { passive: true });
    addEventListener('touchend', stop, { passive: true });
    addEventListener('scroll', () => { from = null; }, { passive: true });
    return page;
  }

  function startHolidays() {
    const now = () => new Date(), month = now().getMonth(), day = now().getDate();
    const newYear = (month === 11 && day === 31) || (month === 0 && day <= 3), christmas = month === 11 && day <= 26;
    const lateSnow = month === 0 && day > 3 && day <= 15;     // after the New Year event: snow only, until January 15
    const valentine = month === 1 && day >= 5 && day <= 15;
    // Easter moves every year, so it is worked out here (Sunday, day number of the year's calendar)
    const easterOf = y => { const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = b >> 2, e = b % 4, g = Math.floor((8 * b + 13) / 25), H = (19 * a + b - d - g + 15) % 30, i = c >> 2, k = c % 4, l = (32 + 2 * e + 2 * i - H - k) % 7, m = Math.floor((a + 11 * H + 22 * l) / 451), n = H + l - 7 * m + 114; return new Date(y, Math.floor(n / 31) - 1, n % 31 + 1); };
    const year = now().getFullYear(), today = new Date(year, month, day), sunday = easterOf(year), away = n => new Date(year, sunday.getMonth(), sunday.getDate() + n);
    const easter = today >= Math.min(new Date(year, 2, 20), away(-10)) && today <= away(1);      // eggs until Easter Monday
    const spring = easter || (today >= new Date(year, 2, 20) && today <= new Date(year, 3, 10)); // petals, flowers and bunnies until at least April 10
    const halloween = month === 9 && day >= 20, polar = (month === 0 && day >= 16) || (month === 1 && day <= 4), summer = (month === 5 && day >= 21) || month === 6 || month === 7;
    const season = halloween || polar || summer || month === 11 || newYear || lateSnow || valentine || spring, patch = day === patchDay || day === patchDay + 1;
    if (!season && !patch) return;
    if (patch) { patchPages(); cveCount(day === patchDay); }

    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let saved = null;
    try { saved = localStorage.getItem('snow'); } catch (e) {}
    let on = saved !== 'off';
    if (easter) host.classList.add('easter');
    if (season) host.classList.add(polar ? 'polar' : summer ? 'summer' : halloween ? 'halloween' : spring ? 'spring' : valentine ? 'valentine' : newYear ? 'new-year' : christmas ? 'christmas' : 'plain-snow');

    const canvas = document.createElement('canvas'), ctx = canvas.getContext('2d');
    if (newYear) { canvas.className = 'sky'; root.insertBefore(canvas, root.querySelector('svg')); }  // behind the houses
    else root.appendChild(canvas);
    let w = 0, h = 0, raf = 0, prev = 0, stopTimer = 0;

    /* Falling snow */
    let flakes = [];
    const flake = anywhere => {
      const near = Math.random();                       // 0 = far away, 1 = close
      return { x: rand(-20, w + 20), y: anywhere ? rand(0, h) : rand(-20, 0), r: .6 + near * 1.5, v: 13 + near * 20,
        sway: rand(4, 14), speed: rand(.4, 1), phase: rand(0, 6.28), light: .35 + near * .5, land: h * rand(.935, .985) };
    };
    function snowfall(time, dt) {
      ctx.fillStyle = '#e8f1fa';
      flakes.forEach((f, i) => {
        f.y += f.v * dt; f.x += 5 * dt;
        if (f.y > f.land) f = flakes[i] = flake(false);
        const fadeIn = Math.max(0, Math.min(1, f.y / (h * .3))), fadeOut = Math.max(0, Math.min(1, (f.land - f.y) / 8));
        ctx.globalAlpha = f.light * fadeIn * fadeOut;
        ctx.beginPath(); ctx.arc(f.x + Math.sin(time / 1000 * f.speed + f.phase) * f.sway, f.y, f.r, 0, 6.283); ctx.fill();
      });
    }

    /* Valentine: a few soft hearts float up from the rooftops */
    const HEART = new Path2D(LOVE), ROSE = ['#ff6f8b', '#ff9db0', '#ffc3cd', '#e0506c'];
    let hearts = [];
    const heart = anywhere => { const near = Math.random(), from = h * rand(.6, .9);
      return { x: rand(0, w), from, y: anywhere ? rand(h * .1, from) : from, to: h * rand(.02, .3), r: 2.6 + near * 4.4, v: 7 + near * 9, sway: rand(5, 14), speed: rand(.35, .8), phase: rand(0, 6.28), light: .3 + near * .5, color: ROSE[Math.floor(Math.random() * 4)] }; };
    function lovely(time, dt) {
      hearts.forEach((f, i) => {
        f.y -= f.v * dt; if (f.y < f.to) f = hearts[i] = heart(false);
        const s = Math.sin(time / 1000 * f.speed + f.phase), fade = Math.min(1, (f.from - f.y) / 18, (f.y - f.to) / 30);
        ctx.save(); ctx.globalAlpha = f.light * Math.max(0, fade); ctx.fillStyle = f.color;
        ctx.translate(f.x + s * f.sway, f.y); ctx.rotate(s * .22); ctx.scale(f.r, f.r); ctx.fill(HEART); ctx.restore();
      });
    }

    /* Spring: cherry petals drift down, butterflies wander over the flowers */
    const PETAL = ['#f4b6c6', '#e795ab', '#f9d5de'], WING = ['#f3c56b', '#a9d3f2', '#f0a8bd', '#c9b3ee'];
    let petals = [], flies = [], bits = [];
    const petal = anywhere => { const near = Math.random(); return { x: rand(-w * .15, w), y: anywhere ? rand(0, h) : rand(-14, 0), r: 1.7 + near * 2, v: 9 + near * 12, wind: 7 + near * 9, sway: rand(5, 16), speed: rand(.5, 1.1), phase: rand(0, 6.28), light: .3 + near * .45, land: h * rand(.93, .985), color: PETAL[Math.floor(Math.random() * 3)] }; };
    function springAir(time, dt) {
      const s = time / 1000, u = h / 268;
      petals.forEach((f, i) => {
        f.y += f.v * dt; f.x += f.wind * dt; if (f.y > f.land || f.x > w + 20) f = petals[i] = petal(false);
        const a = s * f.speed + f.phase;
        ctx.save(); ctx.globalAlpha = f.light * Math.max(0, Math.min(1, f.y / (h * .25), (f.land - f.y) / 10)); ctx.fillStyle = f.color;
        ctx.translate(f.x + Math.sin(a) * f.sway, f.y); ctx.rotate(a * 1.3); ctx.scale(1, .35 + .5 * Math.abs(Math.sin(a * 1.7)));
        ctx.beginPath(); ctx.ellipse(0, 0, f.r * 1.35, f.r, 0, 0, 6.283); ctx.fill(); ctx.restore();
      });
      flies.forEach(b => {
        const x = b.x + Math.sin(s * b.a + b.p) * b.w + Math.sin(s * b.a * 2.3) * 9 * u, y = b.y + Math.sin(s * b.b + b.p) * 13 * u, flap = .25 + .75 * Math.abs(Math.sin(s * 9 + b.p)), lean = Math.cos(s * b.a + b.p) * .5;
        ctx.save(); ctx.globalAlpha = .85; ctx.translate(x, y); ctx.rotate(lean); ctx.scale(u, u); ctx.fillStyle = b.color;
        [-1, 1].forEach(k => { ctx.beginPath(); ctx.ellipse(k * 2 * flap, -1.1, 2.1 * flap, 2.1, k * .4, 0, 6.283); ctx.ellipse(k * 1.5 * flap, 1.4, 1.5 * flap, 1.4, 0, 0, 6.283); ctx.fill(); });
        ctx.fillStyle = '#2a2230'; ctx.fillRect(-.4, -2.1, .8, 4.4); ctx.restore();
      });
      bits = bits.filter(p => { p.age += dt; if (p.age > 1.6) return false; p.vy += 70 * dt; p.x += p.vx * dt; p.y += p.vy * dt;
        ctx.globalAlpha = Math.min(1, (1.6 - p.age) * 1.4); ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill(); return true; });
      ctx.globalAlpha = 1;
    }
    const sparkle = (x, y, n) => { for (let i = 0; i < n; i++) { const a = rand(-2.9, -.25), v = rand(25, 85); bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: rand(1, 2.4), age: 0, color: [...PETAL, ...WING][Math.floor(Math.random() * 7)] }); } };

    /* Northern lights: curtains of light behind the whole page. Drawn very small and stretched, which makes them soft and cheap */
    const lights = document.createElement('canvas').getContext('2d', { alpha: true });
    let pointer = null, bend = 0, tick = 0;
    const strip = (() => { if (!polar) return null; const c = document.createElement('canvas'); c.width = 1; c.height = 64; const g = c.getContext('2d'), f = g.createLinearGradient(0, 0, 0, 64);
      [[0, 'rgba(150,90,255,0)'], [.3, 'rgba(140,95,255,.16)'], [.6, 'rgba(60,190,220,.3)'], [.8, 'rgba(56,235,160,.58)'], [.9, 'rgba(130,250,195,.66)'], [1, 'rgba(90,240,170,0)']].forEach(([a, b]) => f.addColorStop(a, b)); g.fillStyle = f; g.fillRect(0, 0, 1, 64); return c; })();
    function polarPages() {
      const page = document.documentElement, style = document.createElement('style'), c = lights.canvas;
      style.textContent = `.aurora{position:fixed;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none;opacity:0;transition:opacity 2s}.snowed-in .aurora{opacity:.62}
.snowed-in .post-card,.snowed-in .hero-card,.snowed-in .container{border-color:rgba(110,230,180,.38);box-shadow:0 -10px 34px -14px rgba(90,240,175,.4),0 10px 30px rgba(0,0,0,.35)}`;
      document.head.appendChild(style); c.className = 'aurora'; c.setAttribute('aria-hidden', 'true'); document.body.appendChild(c);
      addEventListener('pointermove', e => { if (e.pointerType !== 'touch') pointer = e.clientX / innerWidth; }, { passive: true });     // the lights lean towards the mouse; the position is not kept
      return page;
    }
    function northernLights(time, dt, once) {
      if (!once && (tick = (tick + 1) % 2)) return;          // half the frames are plenty for something this slow
      const s = time / 1000, W = lights.canvas.width, H = lights.canvas.height; lights.clearRect(0, 0, W, H); lights.globalCompositeOperation = 'lighter';
      bend += ((pointer === null ? 0 : 1) - bend) * .02;
      [[.36, .30, .9, 0], [.52, .36, 1, 2.1], [.68, .28, .7, 4.4]].forEach(([base, len, power, seed], k) => {
        for (let x = 0; x < W; x++) {
          const u = x / W, wave = Math.sin(u * 4.2 + s * .11 + seed) * .07 + Math.sin(u * 9.5 - s * .17 + seed * 2) * .035 + Math.sin(u * 21 + s * .23) * .01;
          const near = pointer === null ? 0 : bend * Math.exp(-(((u - pointer) / .11) ** 2));
          let a = .5 + .5 * Math.sin(u * 3.1 - s * .13 + seed * 1.7); a *= .55 + .45 * Math.sin(u * 7.7 + s * .21 + seed); a *= .72 + .28 * Math.sin(u * 63 + s * .9 + Math.sin(u * 17) * 3); a = Math.max(0, a) * power * .75 + near * .28;
          if (a < .02) continue;
          const tall = H * len * (.75 + .35 * Math.sin(u * 13 + s * .3 + seed) + near * .35), y = H * (base + wave - near * .03);
          lights.globalAlpha = Math.min(.95, a); lights.drawImage(strip, 0, 0, 1, 64, x, y - tall, 1.6, tall);
        }
      });
    }

    /* Summer: a campfire with marshmallows, fireflies and shooting stars */
    const FIRE = 237;
    let flies2 = [], embers = [], stars = [], heat = 0, nextStar = 4;
    function flame(s, X, Y, wide, tall, color, seed) {
      const lean = Math.sin(s * 1.7 + seed) * wide * .22, tip = Y - tall * (.86 + .14 * Math.sin(s * 7.3 + seed)), side = q => X + q * wide * (.92 + .08 * Math.sin(s * 9 + seed * 2 + q));
      ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(side(-.75), Y); ctx.bezierCurveTo(side(-1.25), Y - tall * .32, X - wide * .35 + lean * .4, Y - tall * .5, X + lean, tip); ctx.bezierCurveTo(X + wide * .3 + lean * .5, Y - tall * .55, side(1.3), Y - tall * .36, side(.75), Y); ctx.quadraticCurveTo(X, Y + wide * .3, side(-.75), Y); ctx.fill();
    }
    function campfire(time, dt) {
      const s = time / 1000, u = h / 268, X = w / 2 + (FIRE - 340) * u, Y = h - 19 * u; heat = Math.max(0, heat - dt * .45);
      const big = 1 + heat * .7, flick = .9 + .06 * Math.sin(s * 11) + .05 * Math.sin(s * 17.3 + 1);
      nextStar -= dt; if (nextStar < 0) { nextStar = rand(5, 13); const way = Math.random() < .5 ? -1 : 1; stars.push({ x: w * rand(.15, .85), y: h * rand(.03, .25), vx: way * rand(260, 380) * u, vy: rand(70, 130) * u, age: 0, life: rand(.7, 1.1) }); }
      ctx.lineCap = 'round';
      stars = stars.filter(p => { p.age += dt; if (p.age > p.life) return false; p.x += p.vx * dt; p.y += p.vy * dt; const a = Math.sin(Math.PI * p.age / p.life), g = ctx.createLinearGradient(p.x, p.y, p.x - p.vx * .2, p.y - p.vy * .2); g.addColorStop(0, `rgba(255,250,225,${.95 * a})`); g.addColorStop(1, 'rgba(190,215,255,0)'); ctx.strokeStyle = g; ctx.lineWidth = 1.8 * Math.max(.8, u); ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.vx * .2, p.y - p.vy * .2); ctx.stroke(); return true; });
      const glow = (x, y, r, a, c) => { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${c},${a})`); g.addColorStop(1, `rgba(${c},0)`); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); };
      ctx.globalCompositeOperation = 'lighter'; glow(X, Y - 10 * u, 90 * u * big * flick, .2, '255,140,50');
      flies2.forEach(f => { const a = Math.max(0, Math.sin(s * f.s + f.p * 3)) ** 2; if (a < .03) return; glow(f.x + Math.sin(s * f.a + f.p) * f.w, f.y + Math.sin(s * f.b * 1.7 + f.p) * 16 * u, 6.5 * Math.max(.8, u), .85 * a, '225,240,120'); });
      ctx.globalCompositeOperation = 'source-over';
      flame(s, X, Y, 10.5 * u, 27 * u * big * flick, '#e8622a', 0); flame(s * 1.15, X - 4.5 * u, Y, 5.5 * u, 17 * u * big, '#e8622a', 2); flame(s * 1.1, X + 5 * u, Y, 5 * u, 15 * u * big, '#e8622a', 4);
      flame(s * 1.2, X, Y, 7 * u, 18.500 * u * big * flick, '#f9a53a', 1); flame(s * 1.35, X + .5 * u, Y, 4.2 * u, 11 * u * big, '#ffe08a', 3);
      if (Math.random() < dt * (7 + heat * 60)) embers.push({ x: X + rand(-6, 6) * u, y: Y - 12 * u, vx: rand(-9, 9) * u, vy: -rand(26, 55) * u * big, age: 0, life: rand(1, 2.2), r: rand(.6, 1.3) * Math.max(.8, u) });
      embers = embers.filter(p => { p.age += dt; if (p.age > p.life) return false; p.x += (p.vx + Math.sin(s * 3 + p.life * 9) * 9 * u) * dt; p.y += p.vy * dt; ctx.globalAlpha = 1 - p.age / p.life; ctx.fillStyle = p.age < .5 ? '#ffe08a' : '#ff9440'; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill(); return true; });
      ctx.globalAlpha = 1;
    }

    /* Halloween: bats, low fog, and a witch who flies past the moon now and then */
    let bats = [], fogs = [], ghosts = [];
    const witch = { next: 0, x: 0, way: 1 };
    const bat = () => ({ x: rand(0, w), y: h * rand(.08, .5), v: rand(22, 48) * (Math.random() < .5 ? -1 : 1), size: rand(4, 8), p: rand(0, 6.28), a: rand(.5, 1.1), f: rand(8, 12) });
    const WITCH = new Path2D('M-26 6L22 1L22 3L-26 8ZM-27 3L-40 1Q-44 7 -40 13L-27 10ZM-8 4Q-10 -8 -2 -13L4 -13Q8 -6 6 3ZM-6 -10Q-18 -8 -24 -1Q-14 -2 -8 3ZM4 -10L14 -1L12 1L2 -5ZM-3 4L5 3L12 10L16 10L16 12L10 12ZM1 -18a4.200 4.200 0 1 0 .1 0ZM-8 -17.500Q1 -21 11 -18.500L10.500 -17Q1 -18.500 -7.500 -16ZM-4 -18.500L-1 -28Q-3 -31 -8 -31Q-1 -35 3 -29L7 -19.500Z');
    const BAT = new Path2D('M0 -2.500L-1.600 -5.200L-2.600 -2.600Q-6.500 -7.500 -15 -6Q-11.500 -3 -11.500 1.500Q-8.500 -.8 -6.300 3.200Q-3.300 1.200 0 5.500Q3.300 1.200 6.300 3.200Q8.500 -.8 11.500 1.500Q11.500 -3 15 -6Q6.500 -7.500 2.600 -2.600L1.600 -5.200Z');
    const GHOST = new Path2D('M-7 10V-3C-7 -9 -4 -12 0 -12C4 -12 7 -9 7 -3V10L4.500 7.500L2.300 10L0 7.500L-2.300 10L-4.500 7.500Z');
    function night(time, dt) {
      const s = time / 1000, u = h / 268;
      fogs.forEach(f => { f.x += f.v * dt; if (f.x < -f.r * 1.5) f.x = w + f.r; if (f.x > w + f.r * 1.5) f.x = -f.r;
        ctx.save(); ctx.translate(f.x, f.y + Math.sin(s * .3 + f.p) * 5); ctx.scale(1.7, .3); const g = ctx.createRadialGradient(0, 0, 0, 0, 0, f.r); g.addColorStop(0, 'rgba(176,196,214,.12)'); g.addColorStop(1, 'rgba(176,196,214,0)'); ctx.fillStyle = g; ctx.fillRect(-f.r, -f.r, f.r * 2, f.r * 2); ctx.restore(); });
      witch.next -= dt;
      if (witch.next < 0 && !witch.on) { witch.on = true; witch.way = Math.random() < .5 ? -1 : 1; witch.x = witch.way > 0 ? -60 * u : w + 60 * u; }
      if (witch.on) { witch.x += witch.way * 78 * u * dt; const y = 62 * u + Math.sin(s * 1.4) * 7 * u; ctx.save(); ctx.translate(witch.x, y); ctx.scale(witch.way * u * .62, u * .62); ctx.rotate(Math.cos(s * 1.4) * .07); ctx.fillStyle = '#0b0a12'; ctx.shadowColor = 'rgba(150,130,190,.55)'; ctx.shadowBlur = 5; ctx.fill(WITCH); ctx.restore();
        if (witch.x < -80 * u || witch.x > w + 80 * u) { witch.on = false; witch.next = rand(16, 32); } }
      ctx.fillStyle = '#4a3f66';
      bats.forEach((b, i) => { b.x += b.v * dt; const y = b.y + Math.sin(s * b.a + b.p) * 16 * u + Math.sin(s * b.a * 2.7) * 5 * u, k = b.size * u / 7;
        if (b.x < -30 || b.x > w + 30) { const v = b.v < 0 ? 1 : -1; bats[i] = Object.assign(bat(), { x: v > 0 ? -25 : w + 25 }); bats[i].v = Math.abs(bats[i].v) * v; return; }
        const f = Math.sin(s * b.f + b.p); ctx.save(); ctx.translate(b.x, y - f * 1.5 * k); ctx.rotate(Math.sign(b.v) * .12); ctx.scale(k * (1 - .12 * Math.abs(f)), k * (.62 + .5 * f)); ctx.fill(BAT); ctx.restore(); });
      ghosts = ghosts.filter(g => { g.age += dt; if (g.age > 3.4) return false; const q = g.age / 3.4, y = g.y - (14 + 92 * q) * u, k = Math.min(1, g.age * 3) * u * 1.15;
        ctx.save(); ctx.globalAlpha = .9 * Math.min(1, (1 - q) * 2); ctx.translate(g.x + Math.sin(g.age * 3.2) * 9 * u, y); ctx.rotate(Math.sin(g.age * 3.2 + 1) * .14); ctx.scale(k, k); ctx.fillStyle = '#eef4fa'; ctx.fill(GHOST); ctx.fillStyle = '#1c2436'; [-2.6, 2.6].forEach(x => { ctx.beginPath(); ctx.ellipse(x, -4, 1.2, 1.7, 0, 0, 6.283); ctx.fill(); }); ctx.beginPath(); ctx.ellipse(0, .4, 1.6, 2.3, 0, 0, 6.283); ctx.fill(); ctx.restore(); return true; });
      bits = bits.filter(p => { p.age += dt; if (p.age > 1.7) return false; p.vy += 110 * dt; p.x += p.vx * dt; p.y += p.vy * dt; const k = p.r;
        ctx.save(); ctx.globalAlpha = Math.min(1, (1.7 - p.age) * 2); ctx.translate(p.x, p.y); ctx.rotate(p.age * p.spin); ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(0, 0, k, 0, 6.283); ctx.fill(); ctx.beginPath(); [1, -1].forEach(q => { ctx.moveTo(q * k * .8, 0); ctx.lineTo(q * k * 2.1, -k * .9); ctx.lineTo(q * k * 2.1, k * .9); }); ctx.fill(); ctx.restore(); return true; });
      ctx.globalAlpha = 1;
    }
    if (halloween) {
      const NS = 'http://www.w3.org/2000/svg', svg = root.querySelector('svg'), add = html => { const g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'spooky'); g.innerHTML = html; svg.appendChild(g); return g; }, f1 = n => n.toFixed(1), half = host.clientWidth / host.clientHeight * 134;
      const tomb = (x, a, b, tilt) => `<g transform="translate(${x} 251.500) rotate(${tilt})"><path d="M-16 0V-22Q-16 -35 0 -35Q16 -35 16 -22V0Z" fill="#4c5c6e"/><path d="M-13.500 0V-22Q-13.500 -32.500 0 -32.500Q13.500 -32.500 13.500 -22V0" fill="none" stroke="#6d8095" stroke-width="1"/><g fill="#101a26" font-family="Inter,sans-serif" font-weight="800" text-anchor="middle"><text y="-21" font-size="7">${a}</text><text y="-11.500" font-size="7.400">${b}</text></g><path d="M-19 .5q3 -4 6 0q3 -5 6 0q4 -4 7 0q3 -5 6 0q3 -4 6 0q3 -3 6 0Z" fill="#2c4a3c"/></g>`;
      const tree = (x, k) => `<g transform="translate(${x} 251) scale(${k} 1)" fill="none" stroke="#120f18" stroke-linecap="round"><path d="M0 0Q-2 -22 1 -44" stroke-width="5"/><path d="M0 -26Q-8 -36 -20 -40M-10 -36Q-14 -46 -12 -54M1 -40Q-4 -54 -8 -64M1 -42Q8 -54 20 -58M10 -53Q12 -62 10 -70M0 -20Q8 -28 18 -30" stroke-width="2.200"/><path d="M-20 -40l-6 1M-20 -40l-5 -6M20 -58l7 0M20 -58l4 -6M18 -30l6 3M-8 -64l-4 -5" stroke-width="1.200"/></g>`;
      add(`<circle cx="586" cy="62" r="60" fill="url(#hmoon)"/><circle cx="586" cy="62" r="23" fill="#f0893a" opacity=".5"/><defs><radialGradient id="hmoon"><stop offset="0" stop-color="#ff9a3d" stop-opacity=".45"/><stop offset="1" stop-color="#ff9a3d" stop-opacity="0"/></radialGradient></defs>` + tree(-155, 1) + tree(681, -.9) + tree(849, 1)
        + `<g><ellipse cx="697" cy="195.500" rx="5" ry="6.500" fill="#3a2f3d"/><path d="M693 191l-.5 -4l3 2.200h3l3 -2.200l-.5 4Z" fill="#3a2f3d"/><path class="flicker" d="M695 193.500h0M699 193.500h0" stroke="#ffd84d" stroke-width="2.600" stroke-linecap="round"/></g>`
        + tomb(236, 'RIP', 'IE 11', -3) + tomb(446, 'RIP', 'WIN 10', 2) + tomb(662, 'RIP', 'SKYPE', -2));
      // little skulls hanging on the strings of lights, one per roof and a few along the castle wall
      const strings = [...root.querySelector('.lights path').getAttribute('d').matchAll(/M([-\d.]+) ([-\d.]+)Q([-\d.]+) ([-\d.]+) ([-\d.]+) ([-\d.]+)/g)].map(m => m.slice(1).map(Number));
      const skull = (x, y, k, i) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${k})"><circle cy="3.200" r="8.500" fill="url(#hbone)"/><path d="M0 -.8V.4" stroke="#0a131e" stroke-width=".7"/><g class="flicker" style="animation-delay:-${f1(i * .7 % 2.6)}s"><path d="M-3.300 3C-3.300 .8 -1.900 0 0 0C1.900 0 3.300 .8 3.300 3C3.300 4.300 2.700 4.900 2 5.200V6.800H-2V5.200C-2.700 4.900 -3.300 4.300 -3.300 3Z" fill="#f3f0df"/><path d="M-1.350 3.100h0M1.350 3.100h0" stroke="#1a1420" stroke-width="1.750" stroke-linecap="round"/><path d="M0 4.300L-.45 5h.9ZM-.75 5.700V6.800M.75 5.700V6.800M0 5.700V6.800" stroke="#1a1420" stroke-width=".35" fill="#1a1420"/></g></g>`;
      add('<defs><radialGradient id="hbone"><stop offset="0" stop-color="#fff3c4" stop-opacity=".5"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></radialGradient></defs>' + strings.map(([x0, y0, cx, cy, x1, y1], i) => {
        const starts = k => !strings[k] || !strings[k - 1] || strings[k][0] !== strings[k - 1][4] || strings[k][1] !== strings[k - 1][5], pair = starts(i) ? !starts(i + 1) && starts(i + 2) : starts(i + 1) && starts(i - 1) && !starts(i);
        if (pair) return starts(i) ? skull(x1, y1, 1, i) : '';   // small roofs: in the middle, between the two windows
        return skull((x0 + 2 * cx + x1) / 4, (y0 + 2 * cy + y1) / 4, x1 - x0 > 30 ? 1.15 : .95, i); }).join(''));
      root.querySelector('.lights').after(svg.lastElementChild);   // in front of the windows
      const spots = [116, 310, 370, 500, 566, 612, 20, -12, -110, 745, 808].filter(x => Math.abs(x - 340) < half - 8), yard = add(''), P = spots.map((x, i) => ({ x, k: [1.15, 1.3, 1, .95, 1.2][i % 5] }));
      yard.innerHTML = P.map(({ x, k }, i) => `<g transform="translate(${x} 252)"><circle cy="-7" r="${f1(30 * k)}" fill="url(#hmoon)" opacity=".85"/><ellipse cy="1" rx="${f1(24 * k)}" ry="3.500" fill="url(#hmoon)"/><g><g transform="scale(${k})">${PUMPKIN[i % 2]}</g></g></g>`).join('');
      P.forEach((p, i) => { p.g = yard.querySelectorAll(':scope>g>g')[i]; });
      // two skeletons: one still waiting for his update, one climbing out of the ground to say hello
      const head = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><g class="skull"><path d="M-3.300 3C-3.300 .8 -1.900 0 0 0C1.900 0 3.300 .8 3.300 3C3.300 4.300 2.700 4.900 2 5.200V6.800H-2V5.200C-2.700 4.900 -3.300 4.300 -3.300 3Z" fill="#ebe8d8" stroke="none"/><path d="M-1.350 3.100h0M1.350 3.100h0" stroke="#1a1420" stroke-width="1.750"/><path d="M0 4.200L-.45 4.950h.9ZM-.75 5.700V6.800M.75 5.700V6.800M0 5.700V6.800" stroke="#1a1420" stroke-width=".35" fill="#1a1420"/></g></g>`;
      const ribs = 'M-4.700 -8.300Q0 -6.300 4 -8.800M-5.200 -11Q0 -8.900 4.500 -11.400M-4.800 -13.700Q0 -11.700 4.300 -14';
      const crew = add(`<style>.hello{transform-origin:3.500px -12px;animation:hello 1.500s ease-in-out infinite alternate}@keyframes hello{from{transform:rotate(-14deg)}to{transform:rotate(20deg)}}@media (prefers-reduced-motion:reduce){.hello{animation:none}}</style>
        <g fill="none" stroke="#dcd9c8" stroke-linecap="round" stroke-linejoin="round">
        <g transform="translate(423 251)"><ellipse cx="-27" cy="-6" rx="19" ry="13" fill="url(#hscreen)" stroke="none"/><path d="M-39 -1L-37.500 -13.500H-20.500L-19 -1Z" fill="#26313d" stroke="#5d6f82" stroke-width="1"/><path d="M-36.900 -2.500L-35.800 -12H-22.200L-21.100 -2.500Z" fill="#2f7fd0" stroke="none"/><text class="wait" x="-29" y="-4.700" fill="#fff" stroke="none" font-family="Inter,sans-serif" font-weight="800" font-size="6.600" text-anchor="middle">99%</text><path d="M-41 .2H-17" stroke="#8496a8" stroke-width="1.800"/>
        <path d="M1 -2.500L-8.500 -3.300L-14.500 -1L-15 -3.800" stroke-width="1.700" stroke="#b9b6a6"/><path d="M0 -4Q2.400 -10 .3 -16.500" stroke-width="1.700"/><path d="${ribs}" stroke-width="1.200"/><path d="M-3.600 -3.300Q0 -.6 3.600 -3.300Q0 -5.500 -3.600 -3.300Z" fill="#dcd9c8" stroke-width=".8"/><path d="M-1 -3L-8 -9.500L-11.500 -.6L-14.800 -.7" stroke-width="1.700"/><path d="M-3.500 -14.500L-7 -11.500L-3.800 -17.200" stroke-width="1.500"/><path d="M3.500 -14.500L5.300 -8L1.500 -3.800" stroke-width="1.500"/>${head(-1.300, -26.500, 1.45)}</g>
        <g transform="translate(276 252)"><path d="M0 0L0 -16" stroke-width="1.700"/><path d="${ribs}" transform="translate(0 1.500)" stroke-width="1.200"/><path d="M-3.700 -12.500L-9.500 -8.500L-12 -1.500M-12 -1.500l-2 .8M-12 -1.500l-.5 1.500M-12 -1.500l1.500 1" stroke-width="1.400"/><g class="hello"><path d="M3.700 -12.500L9 -15L11 -23M11 -23l-2.200 -2.600M11 -23l.1 -3.600M11 -23l2.300 -2.500" stroke-width="1.400"/></g>${head(0, -25.500, 1.45)}<path d="M-17 1Q-13 -4 -8 -2Q-4 -5 1 -2.500Q6 -5 9 -2Q14 -3.500 17 1Z" fill="#1d2029" stroke="none"/><path d="M-11 -.8h0M-4 -1.300h0M5 -1h0M11 -.6h0" stroke="#4a4f5c" stroke-width="1.800"/></g></g><defs><radialGradient id="hscreen"><stop offset="0" stop-color="#59a8f5" stop-opacity=".45"/><stop offset="1" stop-color="#59a8f5" stop-opacity="0"/></radialGradient></defs>`);
      root.querySelector('.lights').after(crew);
      const skulls = crew.querySelectorAll('.skull'), screen = crew.querySelector('.wait'); let restart = 0;
      const rattle = (x, up) => {                           // click one: his head jumps off, and the update starts again
        const i = Math.abs(x - 415) < 16 ? 0 : Math.abs(x - 276) < 13 ? 1 : -1; if (i < 0 || up < 8 || up > 48) return false;
        skulls[i].animate([[0, 0], [-7, 180], [-9, 300], [0, 360], [-1.5, 360], [0, 360]].map(([y, a]) => ({ transform: `translateY(${y}px) rotate(${a}deg)` })), { duration: 1000, easing: 'ease-in-out' });
        if (i === 0) { clearInterval(restart); let n = 0; screen.textContent = '0%'; restart = setInterval(() => { n = Math.min(99, n + Math.ceil(rand(1, 9))); screen.textContent = n + '%'; if (n === 99) clearInterval(restart); }, 350); }
        return true; };
      const SWEET = ['#ff8a3d', '#a77bea', '#7fd68a', '#ffd84d', '#ff6f8b'];
      host.pickEgg = (x, up, s) => {                        // trick or treat!
        if (!host.classList.contains('is-snowed')) return false;
        if (rattle(x, up)) return true;
        const p = P.filter(p => Math.abs(p.x - x) < Math.max(10 * p.k, 18 / s) && up > 8 && up < 42).sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x))[0]; if (!p) return false;
        const px = w / 2 + (p.x - 340) * s, py = h - 28 * s; p.n = (p.n ?? Math.floor(rand(0, 2))) + 1;
        p.g.animate([0, 1, -.8, .6, -.4, .2, 0].map(v => ({ transform: `translateY(${-4 * Math.abs(v)}px) rotate(${v * 13}deg)` })), 700);
        if (p.n % 2) for (let i = 0; i < 12; i++) { const a = rand(-2.5, -.64), v = rand(60, 125) * Math.max(.7, s); bits.push({ x: px, y: py, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: rand(1.7, 2.9) * Math.max(.8, s), age: 0, spin: rand(-6, 6), color: SWEET[i % 5] }); }
        else ghosts.push({ x: px, y: py, age: 0 });
        return true;
      };
    }

    /* Spring garden: grass, flowers, cherry trees, and five Easter eggs hidden in a new place on every visit */
    if (spring || summer) {
      const add = (html, before) => { const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.setAttribute('class', 'springtime'); g.innerHTML = html; const s = root.querySelector('svg'); s.insertBefore(g, before || null); return g; };
      const f1 = n => n.toFixed(1), reach = Math.max(420, host.clientWidth / host.clientHeight * 134 + 60), doors = [-217, -89, -30, 36, 102, 340, 518, 588, 637, 723, 787, 906, 965], open = x => doors.every(d => Math.abs(x - d) > (d === 340 ? 24 : 11));
      const blades = (x, y, n, tall, spread) => { let d = ''; for (let i = 0; i < n; i++) { const a = x + rand(-spread, spread), l = tall * rand(.55, 1), k = rand(-2.2, 2.2); d += `M${f1(a - .8)} ${y}Q${f1(a + k * .3)} ${f1(y - l * .6)} ${f1(a + k)} ${f1(y - l)}Q${f1(a + k * .5 + .5)} ${f1(y - l * .5)} ${f1(a + .8)} ${y}Z`; } return d; };
      const tree = (x, k) => { let c = ['', '', '']; for (let i = 0; i < 46; i++) { const a = rand(0, 6.28), r = Math.sqrt(Math.random()); const px = x + Math.cos(a) * r * 30 * k, py = 188 + Math.sin(a) * r * 17 * k; c[Math.min(2, Math.max(0, Math.round(1.2 - (py - 188) / 14 + rand(-.6, .6))))] += `M${f1(px)} ${f1(py)}h0`; }
        return `<path d="M${x - 3 * k} 251Q${x - 1} 228 ${x - 1.5} 205L${x + 1.5} 205Q${x + 1} 228 ${x + 3.5 * k} 251ZM${x} 222L${x - 13 * k} 198M${x} 216L${x + 13 * k} 194" fill="#3a2b33" stroke="#3a2b33" stroke-width="2"/>` + c.map((d, i) => `<path d="${d}" stroke="${(summer ? ['#264d3d', '#35694d', '#4b8562'] : ['#93566c', '#bd7a92', '#dca3b5'])[i]}" stroke-width="${f1(12 * k)}" stroke-linecap="round"/>`).join(''); };
      let back = '', front = '', stems = '', white = '', pink = '', lilac = '', eyes = '', tulips = ['', '', ''];
      for (let x = 340 - reach; x < 340 + reach; x += 8) if (Math.abs(x - 340) > 22) { back += blades(x, 251, 4, 5.5, 5); if (open(x) && Math.random() < .5) back += blades(x, 251, 3, 9, 3); }
      for (let x = 340 - reach; x < 340 + reach; x += rand(9, 26)) {
        if (!open(x) || (x > 124 && x < 198)) continue; const tall = rand(5, 11), y = 251 - tall; stems += `M${f1(x)} 251Q${f1(x + rand(-1.5, 1.5))} ${f1(y + tall / 2)} ${f1(x)} ${f1(y)}`;
        if (Math.random() < .45) tulips[Math.floor(Math.random() * 3)] += `M${f1(x - 2.2)} ${f1(y - 4)}l1.3 1.2l.9 -1.7l.9 1.7l1.3 -1.2q.5 4.3 -2.2 4.5q-2.700 -.2 -2.200 -4.500Z`;
        else { const c = [0, 1, 2, 3, 4].map(i => `M${f1(x + 1.7 * Math.sin(i * 1.257))} ${f1(y - 1.7 * Math.cos(i * 1.257))}h0`).join(''), k = Math.random(); if (k < .4) white += c; else if (k < .7) pink += c; else lilac += c; eyes += `M${f1(x)} ${f1(y)}h0`; }
      }
      const dots = (d, c, s) => `<path d="${d}" stroke="${c}" stroke-width="${s}" stroke-linecap="round"/>`;
      add((summer ? [-155, 849, -340, 1040] : [-155, 681, 849, -340, 1040]).filter(x => Math.abs(x - 340) < reach + 40).map((x, i) => tree(x, i === 1 ? .78 : 1)).join('') + `<path d="${back}" fill="#3f6b50"/><path d="${stems}" fill="none" stroke="#4f8060" stroke-width=".9"/>` + dots(white, '#e6ecf2', 2.1) + dots(pink, '#eda3b7', 2.1) + dots(lilac, '#b9a3e3', 2.1) + dots(eyes, '#f3c869', 1.7) + tulips.map((d, i) => `<path d="${d}" fill="${['#e0697f', '#eebf5a', '#cf8fd0'][i]}"/>`).join(''));

      if (summer) {
        const extra = add(`<g transform="translate(${FIRE} 251)"><ellipse cy="1" rx="19" ry="3.200" fill="#15100f"/><g stroke-linecap="round" fill="none"><path d="M-12 -1L11 -5.500" stroke="#5e3f29" stroke-width="4.600"/><path d="M12 -1L-11 -5.500" stroke="#7a5436" stroke-width="4.600"/><path d="M12 -1h0M-12 -1h0" stroke="#c79a6b" stroke-width="2.600"/></g><g fill="#51606f">${[-16, -10.500, -4, 3, 9.500, 15.500].map((x, i) => `<ellipse cx="${x}" cy="${i % 2 ? 1.200 : .8}" rx="3.600" ry="2.300" fill="${i % 2 ? '#5d6d7d' : '#47545f'}"/>`).join('')}</g></g>
          <g transform="translate(681 251)"><ellipse cy="-9" rx="30" ry="18" fill="url(#tentglow)"/><path d="M-25 0L-2 -32L22 0Z" fill="#c96f3b"/><path d="M-2 -32L22 0H33L6 -32Z" fill="#9c4f28"/><path d="M-11 0L-2 -25L7 0Z" fill="#ffd27a"/><path d="M-2 -25L-11 0H-7Q-3 -9 -2 -25ZM-2 -25L7 0H3Q-1 -9 -2 -25Z" fill="#e0894f"/><path d="M-2 -32V-36M-25 0L-31 1M33 0L38 1" stroke="#5a3d24" stroke-width="1.200"/></g><defs><radialGradient id="tentglow"><stop offset="0" stop-color="#ffc45e" stop-opacity=".5"/><stop offset="1" stop-color="#ffc45e" stop-opacity="0"/></radialGradient></defs>`);
        extra.setAttribute('class', 'sunny');
        if (host.goCamp) host.goCamp(FIRE);
        host.pickEgg = (x, up, s) => {                      // click the fire: it flares up
          if (!host.classList.contains('is-snowed') || Math.abs(x - FIRE) > Math.max(15, 20 / s) || up < 8 || up > 58) return false;
          heat = 1; for (let i = 0; i < 34; i++) embers.push({ x: w / 2 + (FIRE - 340) * s + rand(-7, 7) * s, y: h - 32 * s, vx: rand(-34, 34) * s, vy: -rand(50, 125) * s, age: 0, life: rand(1, 2.3), r: rand(.7, 1.6) * Math.max(.8, s) }); return true; };
      }
      if (easter) {
        const spots = [20, 52, 66, 86, 214, 232, 262, 288, 372, 392, 420, 448, 498, 538, 552, 608, 652, 700, 742, 832, -8, -62, -118, 872].filter(x => Math.abs(x - 340) < Math.min(reach - 60, 560) - 14);
        const box = add(''), SHELL = [['#f0a8bd', '#fff0f4'], ['#a9d3f2', '#f4fbff'], ['#f3c56b', '#fff6dd'], ['#a8d8b0', '#f2fff4'], ['#c9b3ee', '#f8f3ff']];
        box.classList.add('egg'); box.classList.remove('springtime');
        let eggs = [];
        const hide = () => {
          const left = [...spots]; eggs = SHELL.map((c, i) => { const x = left.splice(Math.floor(Math.random() * left.length), 1)[0]; for (let j = left.length - 1; j >= 0; j--) if (Math.abs(left[j] - x) < 40 && left.length > 6) left.splice(j, 1); return { x, c, i, found: false }; });
          box.innerHTML = eggs.map(({ x, c, i }) => `<g transform="translate(${x} 250.5) rotate(${f1(rand(-14, 14))})"><circle cy="-4" r="15" fill="url(#glow)" opacity="0" style="transition:opacity .8s"/><g><path d="M0 .8C-3.600 .8 -4.600 -2 -4.300 -4.200C-3.900 -7.200 -1.900 -9.600 0 -9.600C1.900 -9.600 3.900 -7.200 4.300 -4.200C4.600 -2 3.600 .8 0 .8Z" fill="${c[0]}"/>${i % 2 ? `<path d="M-4.100 -3.200l1.400 -1.500l1.400 1.500l1.400 -1.500l1.400 1.500l1.400 -1.500l1.200 1.400" fill="none" stroke="${c[1]}" stroke-width="1"/>` : `<path d="M-2.400 -5.500h0M0 -3h0M2.400 -5.500h0M-2.200 -1h0M2.200 -1h0M0 -7.600h0" stroke="${c[1]}" stroke-width="1.500" stroke-linecap="round"/>`}</g></g><path d="${blades(x, 251.5, 6, 5.5, 4.5)}" fill="#4f8060"/>`).join('');
          eggs.forEach((e, i) => { e.g = box.querySelectorAll(':scope>g>g')[i]; });
        };
        hide();
        host.pickEgg = (x, up, s) => {
          if (!host.classList.contains('is-snowed')) return false;
          const e = eggs.filter(e => Math.abs(e.x - x) < Math.max(9, 18 / s) && up > 8 && up < 36).sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x))[0]; if (!e) return false;
          const px = w / 2 + (e.x - 340) * s, py = h - 24 * s;
          e.g.animate([0, 1, 0, .4, 0].map((v, i) => ({ transform: `translateY(${-13 * v}px) rotate(${[0, 200, 360, 366, 360][i]}deg)`, easing: v ? 'ease-in' : 'ease-out' })), 900);
          if (!e.found) { e.found = true; e.g.previousElementSibling.setAttribute('opacity', 1); sparkle(px, py, 16); }
          if (eggs.every(e => e.found)) { host.cheer && host.cheer(); eggs.forEach((e, i) => setTimeout(() => sparkle(w / 2 + (e.x - 340) * s, py, 26), 250 + i * 180)); setTimeout(hide, 7000); }
          return true;
        };
      }
    }

    /* Fireworks: a rocket climbs from behind the houses, then opens and drifts down.
       Bursts are soft and spaced out, never a rapid flash. */
    const COLORS = ['#ffd84d', '#ff8a7a', '#8fd0ff', '#9be8a8', '#d9b3ff', '#fff0c2'];
    let rockets = [], sparks = [], glows = [], nextRocket = 0, finale = 0;
    const launch = () => {
      const side = Math.random() < .5 ? rand(.04, .4) : rand(.6, .96);
      rockets.push({ x: w * (Math.random() < .2 ? .5 : side) + rand(-20, 20), y: h * .82, to: h * rand(.36, .58), drift: rand(-12, 12), color: COLORS[Math.floor(Math.random() * COLORS.length)] });
    };
    const burst = r => {
      const n = 84, size = h * rand(.2, .32), second = Math.random() < .4 ? COLORS[Math.floor(Math.random() * COLORS.length)] : r.color, ring = Math.random() < .3;
      glows.push({ x: r.x, y: r.y, size: size * 1.5, color: r.color, age: 0 });
      for (let i = 0; i < n; i++) {
        const a = i / n * 6.283 + rand(-.05, .05), v = size * (ring ? rand(.92, 1.04) : Math.sqrt(rand(.08, 1.05)));
        sparks.push({ x: r.x, y: r.y, vx: Math.cos(a) * v * 1.9, vy: Math.sin(a) * v * 1.9, age: 0, life: rand(1.8, 2.9), color: i % 2 ? r.color : second });
      }
    };
    function fireworks(time, dt) {
      nextRocket -= dt; finale = Math.max(0, finale - dt);
      if (nextRocket <= 0 && rockets.length < 4) { launch(); nextRocket = finale ? rand(.35, .7) : rand(.7, 2); }
      ctx.lineCap = 'round'; ctx.globalCompositeOperation = 'lighter';
      const u = Math.max(.55, Math.min(1.1, h / 430));   // thinner lines on small screens
      glows = glows.filter(g => {                        // soft light in the sky around each burst
        g.age += dt; const k = g.age / 1.1; if (k > 1) return false;
        const light = ctx.createRadialGradient(g.x, g.y, 0, g.x, g.y, g.size);
        light.addColorStop(0, g.color); light.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.globalAlpha = .2 * Math.min(1, g.age * 7) * (1 - k); ctx.fillStyle = light;
        ctx.fillRect(g.x - g.size, g.y - g.size, g.size * 2, g.size * 2); return true;
      });
      rockets = rockets.filter(r => {
        const step = Math.max(40, (r.y - r.to) * 1.7) * dt; r.y -= step; r.x += r.drift * dt;
        ctx.globalAlpha = .75; ctx.strokeStyle = '#ffe3a0'; ctx.lineWidth = 1.9 * u;
        ctx.beginPath(); ctx.moveTo(r.x, r.y); ctx.lineTo(r.x - r.drift * .08, r.y + 9); ctx.stroke();
        if (r.y > r.to + 3) return true;
        burst(r); return false;
      });
      sparks = sparks.filter(p => {
        p.age += dt; if (p.age > p.life) return false;
        const drag = Math.exp(-2.1 * dt); p.vx *= drag; p.vy = p.vy * drag + 26 * dt; p.x += p.vx * dt; p.y += p.vy * dt;
        const k = p.age / p.life, glow = Math.min(1, p.age * 8) * (1 - k) ** .75 * (k > .6 ? .75 + .25 * Math.sin(p.age * 26 + p.vx) : 1);
        const tail = .2 * (1 - k * .5);
        ctx.strokeStyle = p.color; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.vx * tail, p.y - p.vy * tail);
        ctx.globalAlpha = glow * .14; ctx.lineWidth = 5 * u; ctx.stroke();
        ctx.globalAlpha = glow * .55; ctx.lineWidth = 1.7 * u; ctx.stroke();
        ctx.globalAlpha = glow; ctx.lineWidth = 2.4 * u; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x + .1, p.y); ctx.stroke();
        return true;
      });
      ctx.globalCompositeOperation = 'source-over';
    }

    /* The new year, drawn in the sky with little lights */
    const DOTS = { 0: '7555557', 1: '2622227', 2: '7117447', 3: '7113117', 4: '5557111', 5: '7447117', 6: '7447557', 7: '7112222', 8: '7557557', 9: '7557117' };
    if (newYear) {
      const eve = month === 11, year = now().getFullYear() + (eve ? 1 : 0), step = 5.3;
      let path = '';
      [...String(year)].forEach((c, n) => [...DOTS[c]].forEach((row, y) => {
        for (let i = 0; i < 3; i++) if (row & (4 >> i)) path += `M${(481 + (n * 4 + i - 7) * step).toFixed(1)} ${(74 + y * step).toFixed(1)}h0`;
      }));
      root.getElementById('year').setAttribute('d', path); root.getElementById('yglow').setAttribute('d', path);
      if (eve) setTimeout(() => { finale = 14; }, new Date(year, 0, 1) - now());   // a bigger show at midnight
    }

    function resize() {
      const ratio = Math.min(devicePixelRatio || 1, 2);
      w = host.clientWidth; h = host.clientHeight * (newYear ? 1.6 : 1);
      canvas.width = w * ratio; canvas.height = h * ratio; ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      if (!season) return;
      if (polar) { const c = lights.canvas; c.width = Math.max(60, Math.round(innerWidth / 6)); c.height = Math.max(60, Math.round(innerHeight / 6)); }
      else if (summer) flies2 = Array.from({ length: Math.max(8, Math.min(26, Math.round(w / 55))) }, () => ({ x: rand(0, w), y: h * rand(.55, .92), a: rand(.12, .35), b: rand(.2, .5), p: rand(0, 6.28), w: rand(15, 50), s: rand(.5, 1.1) }));
      else if (halloween) { bats = Array.from({ length: w < 700 ? 4 : 8 }, bat); fogs = Array.from({ length: 6 }, (_, i) => ({ x: w * i / 5, y: h * rand(.86, .95), r: h * rand(.5, .85), v: rand(3, 8) * (i % 2 ? 1 : -1), p: rand(0, 6) })); witch.next = witch.next || 5; }
      else if (spring) {
        petals = Array.from({ length: Math.max(12, Math.min(46, Math.round(w * h / 9000))) }, () => petal(true));
        flies = WING.slice(0, w < 700 ? 2 : 4).map((color, i, all) => ({ color, x: w * (i + .5) / all.length + rand(-30, 30), y: h * rand(.62, .8), w: rand(30, 80), a: rand(.18, .34), b: rand(.7, 1.3), p: rand(0, 6) }));
      } else if (valentine) hearts = Array.from({ length: Math.max(9, Math.min(34, Math.round(w * h / 13000))) }, () => heart(true));
      else if (!newYear) flakes = Array.from({ length: Math.min(150, Math.round(w * h / 3000)) }, () => flake(true));
    }
    function frame(time) {
      const dt = Math.min(.05, (time - prev) / 1000 || 0); prev = time;
      ctx.clearRect(0, 0, w, h);
      (polar ? northernLights : summer ? campfire : halloween ? night : spring ? springAir : valentine ? lovely : newYear ? fireworks : snowfall)(time, dt);
      raf = requestAnimationFrame(frame);
    }

    const event = !season ? 'Patch Tuesday' : polar ? 'northern lights' : summer ? 'summer' : halloween ? 'Halloween' : easter ? 'Easter' : spring ? 'spring' : valentine ? 'Valentine' : newYear ? 'New Year' : 'winter';
    const rays = !season ? ['<path d="M4.500 19.500L12.500 11.500M10.200 8.200L15.800 13.800M8.800 9.600L13.400 4.400Q15.500 3 17.600 4.300L16.200 6.500L18.900 9.200L14.400 15.200Z"/>'] : polar ? ['<path d="M3 11Q7.500 5 12 10.500T21 9.500M3 11V17M7.500 8V15M12 10.500V18.500M16.500 13.200V20M21 9.500V16"/>'] : summer ? ['<path d="M12 3Q17.500 8 16.500 12.500Q15.800 16 12 16Q8.200 16 7.500 12.500Q7.200 10 9.200 8Q9.600 10 11 10.500Q10 6 12 3ZM5 20.500L19 16.500M5 16.500L19 20.500"/>'] : halloween ? ['<path d="M12 7.500C9 5.500 3.500 7 3.500 13.500C3.500 19.500 9 21.500 12 19.800C15 21.500 20.500 19.500 20.500 13.500C20.500 7 15 5.500 12 7.500ZM12 7.500Q11.500 4.500 14 3.500M8 11.500l1.800 1.600h-3ZM16 11.500l1.200 1.600h-3ZM8 15.500l1.600 1.200l1.200 -1.200l1.200 1.200l1.200 -1.200l1.200 1.200l1.600 -1.200"/>'] : easter ? ['<path d="M12 3C8.600 3 5.800 8.800 5.800 13.600A6.200 6.900 0 0 0 18.200 13.600C18.200 8.800 15.400 3 12 3ZM6.200 11.500l2 1.900l1.900 -1.900l1.900 1.900l1.900 -1.900l1.900 1.900l2 -1.900"/>'] : spring ? [0, 72, 144, 216, 288].map(a => `<path d="M12 10C8.800 7.500 9.500 3 12 3C14.500 3 15.200 7.500 12 10Z" transform="rotate(${a} 12 12)"/>`) : valentine ? [`<path d="${LOVE}" transform="translate(12 12) scale(8)" vector-effect="non-scaling-stroke"/>`] : newYear
      ? [0, 45, 90, 135, 180, 225, 270, 315].map((a, i) => `<path d="M12 8.500V${i % 2 ? 5.5 : 4}M12 ${i % 2 ? 3 : 1.6}h.01" transform="rotate(${a} 12 12)"/>`)
      : [0, 60, 120, 180, 240, 300].map(a => `<path d="M12 12V2.500M12 5.800L9.600 3.700M12 5.800L14.400 3.700M12 9L9.900 7.200M12 9L14.100 7.200" transform="rotate(${a} 12 12)"/>`);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'snow-toggle';
    button.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><g class="flake">${rays.join('')}</g><path class="slash" d="M3.500 20.500L20.500 3.500"/></svg>`;
    button.setAttribute('aria-label', `${event[0].toUpperCase()}${event.slice(1)} decorations`);
    document.body.appendChild(button);

    const page = !season ? document.documentElement : polar ? polarPages() : summer ? garlands('summer') : halloween ? garlands('spook') : spring ? garlands(easter ? 'easter' : 'spring') : valentine ? garlands('love') : snowDrifts();
    dressFriends(!season ? 'patch' : polar ? 'polar' : summer ? 'summer' : halloween ? 'halloween' : easter ? 'easter' : spring ? 'spring' : valentine ? 'valentine' : newYear ? 'new-year' : christmas ? 'christmas' : 'winter');
    function update() {
      page.classList.toggle('snowed-in', on && season);
      if (patch) {
        page.classList.toggle('patched', on); host.classList.toggle('patch', on);
        if (!host.startFix) { root.getElementById('ptext').textContent = day === patchDay ? 'Updating village… 50%' : 'Village is up to date ✓'; root.getElementById('pfill').setAttribute('width', day === patchDay ? 58 : 116); }   // still picture
        else if (on && !host.fix) host.startFix(day !== patchDay); else if (!on) host.stopFix();
      }
      const moving = on && season && (!calm || saved === 'on');   // people who prefer less motion get the still decorations
      host.classList.toggle('is-snowed', on && season);
      host.classList.toggle('is-snowing', moving);
      button.setAttribute('aria-pressed', on);
      button.title = `Turn the ${event} decorations ${on ? 'off' : 'on'}`;
      canvas.style.opacity = summer && calm && on ? 1 : '';
      clearTimeout(stopTimer);
      if (moving) { if (!raf) { prev = performance.now(); raf = requestAnimationFrame(frame); } }
      else stopTimer = setTimeout(() => { cancelAnimationFrame(raf); raf = 0; }, 1000);
    }
    button.addEventListener('click', () => {
      on = !on; saved = on ? 'on' : 'off';
      try { localStorage.setItem('snow', saved); } catch (e) {}
      update();
    });
    // Coming from another page of the blog: everything is there at once. The slow fade is only for the first page and for the button
    let sameBlog = false; try { sameBlog = new URL(document.referrer).origin === location.origin; } catch (e) {}
    if (sameBlog) {
      const rule = '{transition:none!important}', out = document.createElement('style'), inn = document.createElement('style');
      out.textContent = `html.at-once *${rule}`; inn.textContent = `:host(.at-once) *${rule}`;
      document.head.appendChild(out); root.appendChild(inn); document.documentElement.classList.add('at-once'); host.classList.add('at-once');
      setTimeout(() => { document.documentElement.classList.remove('at-once'); host.classList.remove('at-once'); out.remove(); inn.remove(); }, 400);
    }
    resize(); addEventListener('resize', resize); update();
    if (calm) { const still = () => { if (raf) return; if (summer) { ctx.clearRect(0, 0, w, h); campfire(1000, 0); } if (polar) northernLights(40000, 0, true); }; still(); addEventListener('resize', still); }   // a still picture for people who prefer less motion
  }
  /* The three friends sitting on the notes of a post (css/note.svg) dress up for each event. Same drawing size as that file */
  function dressFriends(event) {
    const notes = document.querySelectorAll('.container .note'), DRESS = {
      'christmas': '<path d="M6 77Q10 71 17 73.500Q24 69.500 29 74Q40 71.500 48 75L50 77ZM100 77Q104 72.500 109 75H140Q152 71 163 74Q172 71.500 178 77Z" fill="#e6eef6"/><g class="him"><path d="M99 9Q99.500 -11 84 -16.500Q66 -21 55 -7Q47.500 3 47.500 17L54.500 18.500Q55 8 62 3L61 9.500Q80 17 99 9Z" fill="#c23b4b"/><path d="M84 -16.500Q66 -21 55 -7Q47.500 3 47.500 17L50.500 17.700Q51 4 59 -4Q68 -13 84 -16.500Z" fill="#dd5f6d"/><path d="M62 3Q66 -3 74 -5M99 9Q99.500 -11 84 -16.500Q93 -8 92 11.500Z" fill="#a32f3f" stroke="none"/><path d="M62 3Q65.500 -2.500 73 -4.500" fill="none" stroke="#a32f3f" stroke-width="1.400" stroke-linecap="round"/><path d="M61 9.500Q80 18.500 99.500 9.300" fill="none" stroke="#f4f8fc" stroke-width="7.500" stroke-linecap="round"/><g fill="#f4f8fc"><circle cx="61.5" cy="9.5" r="4.1"/><circle cx="66" cy="11.8" r="4.1"/><circle cx="71" cy="13.6" r="4.1"/><circle cx="76" cy="14.6" r="4.1"/><circle cx="81" cy="14.9" r="4.1"/><circle cx="86" cy="14.5" r="4.1"/><circle cx="91" cy="13.4" r="4.1"/><circle cx="95.5" cy="11.6" r="4.1"/><circle cx="99" cy="9.3" r="4.1"/></g><path d="M64 14Q80 20.500 97 13.600" fill="none" stroke="#cfdce8" stroke-width="1.500" stroke-linecap="round" opacity=".8"/><g fill="#f4f8fc"><circle cx="51" cy="21" r="5.4"/></g><g fill="#f4f8fc"><circle cx="47.5" cy="19" r="2.6"/><circle cx="54.5" cy="19" r="2.6"/><circle cx="49" cy="24.5" r="2.6"/><circle cx="53.5" cy="24.5" r="2.6"/></g><path d="M48.500 25Q52 27 55 23.500" fill="none" stroke="#cfdce8" stroke-width="1.300" stroke-linecap="round"/></g><g class="cat"><g transform="translate(80.5 40) scale(.5)"><path d="M99 9Q99.500 -11 84 -16.500Q66 -21 55 -7Q47.500 3 47.500 17L54.500 18.500Q55 8 62 3L61 9.500Q80 17 99 9Z" fill="#c23b4b"/><path d="M84 -16.500Q66 -21 55 -7Q47.500 3 47.500 17L50.500 17.700Q51 4 59 -4Q68 -13 84 -16.500Z" fill="#dd5f6d"/><path d="M62 3Q66 -3 74 -5M99 9Q99.500 -11 84 -16.500Q93 -8 92 11.500Z" fill="#a32f3f" stroke="none"/><path d="M62 3Q65.500 -2.500 73 -4.500" fill="none" stroke="#a32f3f" stroke-width="1.400" stroke-linecap="round"/><path d="M61 9.500Q80 18.500 99.500 9.300" fill="none" stroke="#f4f8fc" stroke-width="7.500" stroke-linecap="round"/><g fill="#f4f8fc"><circle cx="61.5" cy="9.5" r="4.1"/><circle cx="66" cy="11.8" r="4.1"/><circle cx="71" cy="13.6" r="4.1"/><circle cx="76" cy="14.6" r="4.1"/><circle cx="81" cy="14.9" r="4.1"/><circle cx="86" cy="14.5" r="4.1"/><circle cx="91" cy="13.4" r="4.1"/><circle cx="95.5" cy="11.6" r="4.1"/><circle cx="99" cy="9.3" r="4.1"/></g><path d="M64 14Q80 20.500 97 13.600" fill="none" stroke="#cfdce8" stroke-width="1.500" stroke-linecap="round" opacity=".8"/><g fill="#f4f8fc"><circle cx="51" cy="21" r="5.4"/></g><g fill="#f4f8fc"><circle cx="47.5" cy="19" r="2.6"/><circle cx="54.5" cy="19" r="2.6"/><circle cx="49" cy="24.5" r="2.6"/><circle cx="53.5" cy="24.5" r="2.6"/></g><path d="M48.500 25Q52 27 55 23.500" fill="none" stroke="#cfdce8" stroke-width="1.300" stroke-linecap="round"/></g></g><g fill="#d2495c"><path d="M34 44L25.500 39.500V48.500ZM34 44L42.500 39.500V48.500Z"/><circle cx="34" cy="44" r="2.400" fill="#ffb3c0"/></g>',
      'winter': '<path d="M4 77Q8 70 16 73Q23 68.500 29 73.500Q41 71 49 75L51 77.500ZM101 77.500Q106 73 112 75.500H142Q153 71 163 74Q173 71.500 180 77.500Z" fill="#e6eef6"/><g stroke="#dfeaf5" stroke-width="1.200" stroke-linecap="round"><path d="M14.6 24H21.4M16.3 21.042L19.7 26.958M19.7 21.042L16.3 26.958"/><path d="M47.4 10H52.6M48.7 7.738L51.3 12.262M51.3 7.738L48.7 12.262"/><path d="M115 16H121M116.5 13.39L119.5 18.61M119.5 13.39L116.5 18.61"/><path d="M148.6 34H155.4M150.3 31.042L153.7 36.958M153.7 31.042L150.3 36.958"/><path d="M167.6 8H172.4M168.8 5.912L171.2 10.088M171.2 5.912L168.8 10.088"/></g><path d="M89 51Q93 57 91 68L98.500 69Q101 57 97 48Z" fill="#a8412f"/><path d="M91 62.500L99 63.500" stroke="#f0e6dc" stroke-width="2"/><path d="M91.500 69V72M94.500 69.500V72.500M97.500 69.500V72.500" stroke="#a8412f" stroke-width="1.500" stroke-linecap="round"/><g class="him"><path d="M60.500 10Q56 -9 68 -14.500Q80 -18.500 92 -14.500Q104 -9 99.500 10Q80 17 60.500 10Z" fill="#e0a93b"/><path d="M60.500 10Q56 -9 68 -14.500Q74 -16.500 80 -16.500Q67 -9 69 12.500Q64 11.500 60.500 10Z" fill="#f0c361"/><path d="M59.400 0Q80 6.500 100.600 0L100.300 -4.200Q80 1.800 59.800 -4.200Z" fill="#fff4dc"/><g fill="none" stroke="#c58c25" stroke-width="1.200" stroke-linecap="round" stroke-linejoin="round"><path d="M65.5 -10.5l1.700 2.300l1.700 -2.300"/><path d="M71.7 -9.3l1.700 2.300l1.700 -2.300"/><path d="M78.2 -8.8l1.700 2.300l1.700 -2.300"/><path d="M84.7 -9.3l1.700 2.300l1.700 -2.300"/><path d="M91 -10.5l1.700 2.300l1.700 -2.300"/></g><path d="M60.8 -2.9L63.2 0.1L65.6 -1.7L68.0 1.1L70.4 -0.8L72.8 1.8L75.2 -0.3L77.6 2.1L80.0 -0.1L82.4 2.1L84.8 -0.3L87.2 1.8L89.6 -0.8L92.0 1.1L94.4 -1.7L96.8 0.1L99.2 -2.9" fill="none" stroke="#c0503f" stroke-width="1.300" stroke-linecap="round" stroke-linejoin="round"/><path d="M58.500 4.500Q80 12.500 101.500 4.500Q104.500 9.500 102 14Q80 22.500 58 14Q55.500 9.500 58.500 4.500Z" fill="#fff4dc"/><path d="M58 14Q80 22.500 102 14Q102.600 12.500 102.700 11Q80 19 57.300 11Q57.400 12.500 58 14Z" fill="#ead9b8"/><g stroke="#dcc79e" stroke-width="1.400" stroke-linecap="round"><path d="M63 7.5V14.0"/><path d="M68.5 9V15.5"/><path d="M74 10V16.5"/><path d="M80 10.4V16.9"/><path d="M86 10V16.5"/><path d="M91.5 9V15.5"/><path d="M97 7.5V14.0"/></g><g fill="#fff4dc"><circle cx="80" cy="-19" r="6.3"/></g><g fill="#fff4dc"><circle cx="75" cy="-17" r="3.3"/><circle cx="85" cy="-17" r="3.3"/><circle cx="76.5" cy="-22.5" r="3.3"/><circle cx="83.5" cy="-22.5" r="3.3"/><circle cx="80" cy="-24.5" r="3.3"/></g><path d="M75.500 -14.500Q80 -12.500 84.500 -14.500" fill="none" stroke="#dcc79e" stroke-width="1.200" stroke-linecap="round"/><path d="M62 40.500Q79 50 98 39.500Q101.500 45 99 50.500Q80 59 61.500 50.500Q59 45 62 40.500Z" fill="#c0503f"/><path d="M70 45L69 53.500M80 46.500V56M90 45L91 53.500" stroke="#f0e6dc" stroke-width="2.200" stroke-linecap="round"/></g><path d="M107.500 63.500Q120 69 133 63.500Q135 66 133.500 69Q120 74 107 69Q105.500 66 107.500 63.500Z" fill="#c0503f"/><path d="M113 66.500L112.500 70M120.500 67.500V71.500M128 66.500L128.500 70" stroke="#f0e6dc" stroke-width="1.500" stroke-linecap="round"/><g class="cat"><g transform="translate(80.5 40) scale(.5)"><path d="M60.500 10Q56 -9 68 -14.500Q80 -18.500 92 -14.500Q104 -9 99.500 10Q80 17 60.500 10Z" fill="#e0a93b"/><path d="M60.500 10Q56 -9 68 -14.500Q74 -16.500 80 -16.500Q67 -9 69 12.500Q64 11.500 60.500 10Z" fill="#f0c361"/><path d="M59.400 0Q80 6.500 100.600 0L100.300 -4.200Q80 1.800 59.800 -4.200Z" fill="#fff4dc"/><g fill="none" stroke="#c58c25" stroke-width="1.200" stroke-linecap="round" stroke-linejoin="round"><path d="M65.5 -10.5l1.700 2.300l1.700 -2.300"/><path d="M71.7 -9.3l1.700 2.300l1.700 -2.300"/><path d="M78.2 -8.8l1.700 2.300l1.700 -2.300"/><path d="M84.7 -9.3l1.700 2.300l1.700 -2.300"/><path d="M91 -10.5l1.700 2.300l1.700 -2.300"/></g><path d="M60.8 -2.9L63.2 0.1L65.6 -1.7L68.0 1.1L70.4 -0.8L72.8 1.8L75.2 -0.3L77.6 2.1L80.0 -0.1L82.4 2.1L84.8 -0.3L87.2 1.8L89.6 -0.8L92.0 1.1L94.4 -1.7L96.8 0.1L99.2 -2.9" fill="none" stroke="#c0503f" stroke-width="1.300" stroke-linecap="round" stroke-linejoin="round"/><path d="M58.500 4.500Q80 12.500 101.500 4.500Q104.500 9.500 102 14Q80 22.500 58 14Q55.500 9.500 58.500 4.500Z" fill="#fff4dc"/><path d="M58 14Q80 22.500 102 14Q102.600 12.500 102.700 11Q80 19 57.300 11Q57.400 12.500 58 14Z" fill="#ead9b8"/><g stroke="#dcc79e" stroke-width="1.400" stroke-linecap="round"><path d="M63 7.5V14.0"/><path d="M68.5 9V15.5"/><path d="M74 10V16.5"/><path d="M80 10.4V16.9"/><path d="M86 10V16.5"/><path d="M91.5 9V15.5"/><path d="M97 7.5V14.0"/></g><g fill="#fff4dc"><circle cx="80" cy="-19" r="6.3"/></g><g fill="#fff4dc"><circle cx="75" cy="-17" r="3.3"/><circle cx="85" cy="-17" r="3.3"/><circle cx="76.5" cy="-22.5" r="3.3"/><circle cx="83.5" cy="-22.5" r="3.3"/><circle cx="80" cy="-24.5" r="3.3"/></g><path d="M75.500 -14.500Q80 -12.500 84.500 -14.500" fill="none" stroke="#dcc79e" stroke-width="1.200" stroke-linecap="round"/></g></g>',
      'new-year': '<g class="him"><path d="M65.500 11C58 27 60 42 76.300 47.600M94.500 11C102 27 100 42 83.700 47.600" fill="none" stroke="#fff1b8" stroke-width="1.100" stroke-linecap="round" opacity=".85"/><g transform="rotate(4 80 12)"><path d="M65 9L78.200 -21Q80 -24 81.800 -21L95 9Q80 17 65 9Z" fill="#d2495c"/><path d="M65 9L78.200 -21Q79 -22.800 80 -22.700Q76.500 -5 74.500 12.700Q69 11.500 65 9Z" fill="#e8697b"/><path d="M69.500 -1.300Q80 4.200 90.500 -1.300L88 -7Q80 -2.600 72 -7Z" fill="#ffd84d"/><path d="M74.300 -12.200Q80 -9.200 85.700 -12.200L83.900 -16.300Q80 -14.500 76.100 -16.300Z" fill="#7dcfff"/><g fill="#fff1b8"><circle cx="65.2" cy="9.6" r="2.900"/><circle cx="69.4" cy="11.7" r="2.900"/><circle cx="74.1" cy="13.1" r="2.900"/><circle cx="79.2" cy="13.8" r="2.900"/><circle cx="84.3" cy="13.5" r="2.900"/><circle cx="89.2" cy="12.3" r="2.900"/><circle cx="93.8" cy="10.3" r="2.900"/></g><circle cx="80" cy="-23.500" r="4.600" fill="#ffd84d"/><circle cx="78.700" cy="-24.900" r="1.500" fill="#fff1b8"/></g></g><g class="cat"><g transform="translate(76.500 39.800) scale(.55)"><g transform="rotate(4 80 12)"><path d="M65 9L78.200 -21Q80 -24 81.800 -21L95 9Q80 17 65 9Z" fill="#d2495c"/><path d="M65 9L78.200 -21Q79 -22.800 80 -22.700Q76.500 -5 74.500 12.700Q69 11.500 65 9Z" fill="#e8697b"/><path d="M69.500 -1.300Q80 4.200 90.500 -1.300L88 -7Q80 -2.600 72 -7Z" fill="#ffd84d"/><path d="M74.300 -12.200Q80 -9.200 85.700 -12.200L83.900 -16.300Q80 -14.500 76.100 -16.300Z" fill="#7dcfff"/><g fill="#fff1b8"><circle cx="65.2" cy="9.6" r="2.900"/><circle cx="69.4" cy="11.7" r="2.900"/><circle cx="74.1" cy="13.1" r="2.900"/><circle cx="79.2" cy="13.8" r="2.900"/><circle cx="84.3" cy="13.5" r="2.900"/><circle cx="89.2" cy="12.3" r="2.900"/><circle cx="93.8" cy="10.3" r="2.900"/></g><circle cx="80" cy="-23.500" r="4.600" fill="#ffd84d"/><circle cx="78.700" cy="-24.900" r="1.500" fill="#fff1b8"/></g></g></g><g stroke-width="2.200" stroke-linecap="round"><path d="M14 30L16 27M58 8L55 5M22 14h.1M140 24L143 27M150 44h.1M104 12h.1" stroke="#ffd84d"/><path d="M8 48h.1M46 22L48 25M108 26L111 24M160 34L158 31" stroke="#7dcfff"/><path d="M30 24h.1M50 38h.1M128 16L130 13M168 50h.1" stroke="#ff8fa3"/></g>',
      'valentine': '<g class="him"><g transform="translate(81 12) scale(2.7)"><g fill="#e05c76"><path d="M-2.600 -.4L-7 -3.700Q-8 -.4 -6.400 2.500ZM-2.600 -.4L1.700 -3.300Q2.600 -.2 1.200 2.500Z"/><circle cx="-2.600" cy="-.4" r="1.300" fill="#ffb3c0"/></g></g></g><g class="cat"><g transform="translate(120.5 46) scale(1.7)"><g fill="#e05c76"><path d="M-2.600 -.4L-7 -3.700Q-8 -.4 -6.400 2.500ZM-2.600 -.4L1.700 -3.300Q2.600 -.2 1.200 2.500Z"/><circle cx="-2.600" cy="-.4" r="1.300" fill="#ffb3c0"/></g></g></g><g fill="#e05c76"><g transform="translate(34 24) scale(2.2)"><path d="M0 2.800C-4.500 -.5 -3 -3.600 -1.200 -3.300Q-.2 -3.100 0 -2Q.2 -3.100 1.200 -3.300C3 -3.600 4.500 -.5 0 2.800Z"/></g><g transform="translate(48 10) scale(1.3)"><path d="M0 2.800C-4.500 -.5 -3 -3.600 -1.200 -3.300Q-.2 -3.100 0 -2Q.2 -3.100 1.200 -3.300C3 -3.600 4.500 -.5 0 2.800Z"/></g><g transform="translate(108 24) rotate(14) scale(1.5)"><path d="M0 2.800C-4.500 -.5 -3 -3.600 -1.200 -3.300Q-.2 -3.100 0 -2Q.2 -3.100 1.200 -3.300C3 -3.600 4.500 -.5 0 2.800Z"/></g><g transform="translate(24 8) rotate(-12) scale(1)"><path d="M0 2.800C-4.500 -.5 -3 -3.600 -1.200 -3.300Q-.2 -3.100 0 -2Q.2 -3.100 1.200 -3.300C3 -3.600 4.500 -.5 0 2.800Z"/></g></g>',
      'easter': '<g class="him"><g transform="translate(81 11) scale(2.2)"><g><path d="M-3.600 .6C-6.400 -5 -6.200 -11.500 -4 -12C-1.900 -12.300 -1.300 -5.500 -1.600 .2ZM.2 .2C-.2 -6 1.600 -12.200 3.700 -11.700C5.800 -11 4.600 -4.500 2.300 .6Z" fill="#dfe5ec"/><path d="M-3.300 -1.500C-4.900 -5.500 -4.800 -9.600 -4 -10C-3 -10 -2.500 -5.500 -2.600 -1.500ZM.8 -1.500C.8 -5.500 2.300 -10 3.400 -9.700C4.300 -9.200 3.400 -5 2 -1.500Z" fill="#dc9aa8"/><path d="M-4 .7Q-.5 -1 3 .7" fill="none" stroke="#dfe5ec" stroke-width="1.500" stroke-linecap="round"/></g></g></g><g class="cat"><g transform="translate(120.5 47) scale(1.5)"><g><path d="M-3.600 .6C-6.400 -5 -6.200 -11.500 -4 -12C-1.900 -12.300 -1.300 -5.500 -1.600 .2ZM.2 .2C-.2 -6 1.600 -12.200 3.700 -11.700C5.800 -11 4.600 -4.500 2.300 .6Z" fill="#dfe5ec"/><path d="M-3.300 -1.500C-4.900 -5.500 -4.800 -9.600 -4 -10C-3 -10 -2.500 -5.500 -2.600 -1.500ZM.8 -1.500C.8 -5.500 2.300 -10 3.400 -9.700C4.300 -9.200 3.400 -5 2 -1.500Z" fill="#dc9aa8"/><path d="M-4 .7Q-.5 -1 3 .7" fill="none" stroke="#dfe5ec" stroke-width="1.500" stroke-linecap="round"/></g></g></g><ellipse cx="12" cy="69" rx="5.500" ry="7.500" fill="#7dcfff"/><path d="M7 67L9.500 70L12 67L14.500 70L17 67" fill="none" stroke="#fff" stroke-width="1.500"/><ellipse cx="172" cy="70" rx="5" ry="6.500" fill="#ffb3c0"/><path d="M167.500 69H176.500M168.500 72.500H175.500" stroke="#fff" stroke-width="1.300"/>',
      'spring': '<g class="him"><g transform="translate(67 14) rotate(-20) scale(1.5)"><g fill="#ffb3c0"><circle cy="-2.600" r="2"/><circle cx="2.500" cy="-.8" r="2"/><circle cx="1.500" cy="2.100" r="2"/><circle cx="-1.500" cy="2.100" r="2"/><circle cx="-2.500" cy="-.8" r="2"/></g><circle r="1.600" fill="#ffd84d"/></g><g transform="translate(75 8) scale(1.7)"><g fill="#fff1f4"><circle cy="-2.600" r="2"/><circle cx="2.500" cy="-.8" r="2"/><circle cx="1.500" cy="2.100" r="2"/><circle cx="-1.500" cy="2.100" r="2"/><circle cx="-2.500" cy="-.8" r="2"/></g><circle r="1.600" fill="#ffd84d"/></g><g transform="translate(85 6.5) scale(1.7)"><g fill="#ffb3c0"><circle cy="-2.600" r="2"/><circle cx="2.500" cy="-.8" r="2"/><circle cx="1.500" cy="2.100" r="2"/><circle cx="-1.500" cy="2.100" r="2"/><circle cx="-2.500" cy="-.8" r="2"/></g><circle r="1.600" fill="#ffd84d"/></g><g transform="translate(94 12) rotate(20) scale(1.5)"><g fill="#d9c8ff"><circle cy="-2.600" r="2"/><circle cx="2.500" cy="-.8" r="2"/><circle cx="1.500" cy="2.100" r="2"/><circle cx="-1.500" cy="2.100" r="2"/><circle cx="-2.500" cy="-.8" r="2"/></g><circle r="1.600" fill="#ffd84d"/></g></g><g class="cat"><g transform="translate(112 45) scale(1.15)"><g fill="#fff1f4"><circle cy="-2.600" r="2"/><circle cx="2.500" cy="-.8" r="2"/><circle cx="1.500" cy="2.100" r="2"/><circle cx="-1.500" cy="2.100" r="2"/><circle cx="-2.500" cy="-.8" r="2"/></g><circle r="1.600" fill="#ffd84d"/></g><g transform="translate(126 45) scale(1.15)"><g fill="#ffb3c0"><circle cy="-2.600" r="2"/><circle cx="2.500" cy="-.8" r="2"/><circle cx="1.500" cy="2.100" r="2"/><circle cx="-1.500" cy="2.100" r="2"/><circle cx="-2.500" cy="-.8" r="2"/></g><circle r="1.600" fill="#ffd84d"/></g></g><path d="M10 77V66M168 77V67" stroke="#6fae7a" stroke-width="2"/><g transform="translate(10 63) scale(1.5)"><g fill="#d9c8ff"><circle cy="-2.600" r="2"/><circle cx="2.500" cy="-.8" r="2"/><circle cx="1.500" cy="2.100" r="2"/><circle cx="-1.500" cy="2.100" r="2"/><circle cx="-2.500" cy="-.8" r="2"/></g><circle r="1.600" fill="#ffd84d"/></g><g transform="translate(168 64) scale(1.4)"><g fill="#ffb3c0"><circle cy="-2.600" r="2"/><circle cx="2.500" cy="-.8" r="2"/><circle cx="1.500" cy="2.100" r="2"/><circle cx="-1.500" cy="2.100" r="2"/><circle cx="-2.500" cy="-.8" r="2"/></g><circle r="1.600" fill="#ffd84d"/></g>',
      'halloween': '<g class="him"><ellipse cx="80" cy="13" rx="31" ry="6.500" fill="#4a3277"/><path d="M50 11.500Q80 3 110 11.500Q109 7.800 80 6.500Q51 7.800 50 11.500Z" fill="#6a4aa3"/><path d="M61.500 12Q67 -2 70 -11Q72 -20 60 -25Q79 -31 87 -15Q91 -4 98.500 12Q80 19 61.500 12Z" fill="#5b3d8e"/><path d="M61.500 12Q67 -2 70 -11Q72 -20 60 -25Q68 -27.500 74 -25Q80 -19 77 -8Q72 4 71 15Q66 14 61.500 12Z" fill="#7552b3"/><path d="M61.500 12Q80 19 98.500 12L95.600 5.500Q80 11.500 64.300 5.500Z" fill="#ec8d3a"/><rect x="75.500" y="7.200" width="9" height="8" rx="1.300" fill="none" stroke="#ffd84d" stroke-width="2.200"/></g><g class="cat"><g transform="translate(80.5 39) scale(0.5)"><ellipse cx="80" cy="13" rx="31" ry="6.500" fill="#4a3277"/><path d="M50 11.500Q80 3 110 11.500Q109 7.800 80 6.500Q51 7.800 50 11.500Z" fill="#6a4aa3"/><path d="M61.500 12Q67 -2 70 -11Q72 -20 60 -25Q79 -31 87 -15Q91 -4 98.500 12Q80 19 61.500 12Z" fill="#5b3d8e"/><path d="M61.500 12Q67 -2 70 -11Q72 -20 60 -25Q68 -27.500 74 -25Q80 -19 77 -8Q72 4 71 15Q66 14 61.500 12Z" fill="#7552b3"/><path d="M61.500 12Q80 19 98.500 12L95.600 5.500Q80 11.500 64.300 5.500Z" fill="#ec8d3a"/><rect x="75.500" y="7.200" width="9" height="8" rx="1.300" fill="none" stroke="#ffd84d" stroke-width="2.200"/></g></g><g><ellipse cx="25.500" cy="61" rx="9" ry="14.500" fill="#d9752b"/><ellipse cx="42.500" cy="61" rx="9" ry="14.500" fill="#d9752b"/><ellipse cx="34" cy="61" rx="10" ry="15.500" fill="#ec8d3a"/><path d="M34 47Q33 42 37 40" stroke="#6f8f4e" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M24 59L28.500 52.500L31.500 59ZM36.500 59L39.500 52.500L44 59ZM23 64Q34 68 45 64Q42 73 34 73Q26 73 23 64Z" fill="#ffe27a"/><path d="M29.500 65.700V69M38.500 65.700V69" stroke="#ec8d3a" stroke-width="3"/></g>',
      'polar': '<defs><linearGradient id="au1" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#5df0b0" stop-opacity=".75"/><stop offset="1" stop-color="#5df0b0" stop-opacity="0"/></linearGradient><linearGradient id="au2" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#8f8bff" stop-opacity=".75"/><stop offset="1" stop-color="#8f8bff" stop-opacity="0"/></linearGradient></defs><defs><linearGradient id="auw" x1="0" x2="1"><stop offset="0" stop-color="#000"/><stop offset=".22" stop-color="#fff"/><stop offset=".78" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient><mask id="aum" maskUnits="userSpaceOnUse" x="-10" y="-40" width="204" height="80"><rect x="-10" y="-40" width="204" height="80" fill="url(#auw)"/></mask></defs><g mask="url(#aum)"><path d="M-10 0Q20 -20 54 -10T114 -12T194 -14V-36H-10Z" fill="url(#au2)" opacity=".75"/><path d="M-10 18Q18 2 46 9T104 1T152 12T194 2V-22Q170 -14 152 -10T104 -20T46 -13T-10 -8Z" fill="url(#au1)" opacity=".85"/></g><path d="M12 36h.1M148 32h.1M172 24h.1M54 26h.1M160 46h.1" stroke="#e8fff5" stroke-width="2" stroke-linecap="round"/><path d="M4 77Q8 70 16 73Q23 68.500 29 73.500Q41 71 49 75L51 77.500ZM101 77.500Q106 73 112 75.500H142Q153 71 163 74Q173 71.500 180 77.500Z" fill="#e6eef6"/><path d="M89 51Q93 57 91 68L98.500 69Q101 57 97 48Z" fill="#5546b4"/><path d="M91 62.500L99 63.500" stroke="#7df0c0" stroke-width="2"/><path d="M91.500 69V72M94.500 69.500V72.500M97.500 69.500V72.500" stroke="#5546b4" stroke-width="1.500" stroke-linecap="round"/><g class="him"><path d="M61.2 10L59.7 24Q61.2 29 63.7 28.500L68.7 14Z" fill="#2c6f86"/><path d="M60.2 24.500Q61.400000000000006 28.500 63.7 28L65.2 24" fill="none" stroke="#7df0c0" stroke-width="1.500"/><path d="M61.7 29V46" stroke="#8f7bea" stroke-width="3.200" stroke-linecap="round" stroke-dasharray=".1 3.700"/><path d="M61.7 45L59.5 51.500M61.7 45V52.500M61.7 45L63.900000000000006 51.500" stroke="#7df0c0" stroke-width="1.700" stroke-linecap="round"/><path d="M98.8 10L100.3 24Q98.8 29 96.3 28.500L91.3 14Z" fill="#2c6f86"/><path d="M99.8 24.500Q98.6 28.500 96.3 28L94.8 24" fill="none" stroke="#7df0c0" stroke-width="1.500"/><path d="M98.3 29V46" stroke="#8f7bea" stroke-width="3.200" stroke-linecap="round" stroke-dasharray=".1 3.700"/><path d="M98.3 45L100.5 51.500M98.3 45V52.500M98.3 45L96.1 51.500" stroke="#7df0c0" stroke-width="1.700" stroke-linecap="round"/><path d="M61.500 13Q60 -6 80 -13Q100 -6 98.500 13Q80 20 61.500 13Z" fill="#2c6f86"/><path d="M61.500 13Q60 -6 80 -13Q69 -5 70 15.500Q65 14.500 61.500 13Z" fill="#3f8ba3"/><path d="M66.500 -4.500Q80 .5 93.500 -4.500L90 -8.500Q80 -5 70 -8.500Z" fill="#8f7bea"/><path d="M62 6L66 1.800L70.500 7.500L75.300 3L80 8.600L84.700 3L89.500 7.500L94 1.800L98 6" fill="none" stroke="#7df0c0" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><path d="M61.300 11Q80 18.500 98.700 11L98.700 14.500Q80 22 61.300 14.500Z" fill="#eaf5f1"/><path d="M66 -.8h.1M73 1.300h.1M87 1.300h.1M94 -.8h.1" stroke="#eaf5f1" stroke-width="1.700" stroke-linecap="round"/><g fill="#a996f5"><circle cx="80" cy="-15" r="4.600"/><circle cx="76.800" cy="-13.500" r="2.400"/><circle cx="83.200" cy="-13.500" r="2.400"/></g><path d="M62 40.500Q79 50 98 39.500Q101.500 45 99 50.500Q80 59 61.500 50.500Q59 45 62 40.500Z" fill="#6a5acd"/><path d="M70 45L69 53.500M80 46.500V56M90 45L91 53.500" stroke="#7df0c0" stroke-width="2.200" stroke-linecap="round"/></g><path d="M107.500 63.500Q120 69 133 63.500Q135 66 133.500 69Q120 74 107 69Q105.500 66 107.500 63.500Z" fill="#6a5acd"/><path d="M113 66.500L112.500 70M120.500 67.500V71.500M128 66.500L128.500 70" stroke="#7df0c0" stroke-width="1.500" stroke-linecap="round"/><g class="cat"><g transform="translate(80.5 40.5) scale(0.5)"><path d="M61.500 13Q60 -6 80 -13Q100 -6 98.500 13Q80 20 61.500 13Z" fill="#2c6f86"/><path d="M61.500 13Q60 -6 80 -13Q69 -5 70 15.500Q65 14.500 61.500 13Z" fill="#3f8ba3"/><path d="M66.500 -4.500Q80 .5 93.500 -4.500L90 -8.500Q80 -5 70 -8.500Z" fill="#8f7bea"/><path d="M62 6L66 1.800L70.500 7.500L75.300 3L80 8.600L84.700 3L89.500 7.500L94 1.800L98 6" fill="none" stroke="#7df0c0" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><path d="M61.300 11Q80 18.500 98.700 11L98.700 14.500Q80 22 61.300 14.500Z" fill="#eaf5f1"/><path d="M66 -.8h.1M73 1.300h.1M87 1.300h.1M94 -.8h.1" stroke="#eaf5f1" stroke-width="1.700" stroke-linecap="round"/><g fill="#a996f5"><circle cx="80" cy="-15" r="4.600"/><circle cx="76.800" cy="-13.500" r="2.400"/><circle cx="83.200" cy="-13.500" r="2.400"/></g></g></g>',
      'summer': '<g class="him"><ellipse cx="80" cy="13.500" rx="30" ry="6.500" fill="#dcb562"/><path d="M50.500 12Q80 4 109.500 12Q107 7.500 80 7Q53 7.500 50.500 12Z" fill="#f3d58f"/><path d="M63 13Q62.500 -7 80 -7.500Q97.500 -7 97 13Q80 19.500 63 13Z" fill="#ecca7d"/><path d="M63 13Q62.500 -7 80 -7.500Q70 -4 70.500 15.500Q66 14.500 63 13Z" fill="#f7dfa3"/><path d="M63 13Q80 19.500 97 13L96.700 6Q80 12.300 63.100 6Z" fill="#c24a5c"/><path d="M54 14.800Q58 17 64 18M96 18Q102 17 106 14.800M71 -2Q80 -5 89 -2" stroke="#c79c49" stroke-width="1.100" fill="none" stroke-linecap="round"/></g><g class="cat"><g transform="translate(80.5 39) scale(0.5)"><ellipse cx="80" cy="13.500" rx="30" ry="6.500" fill="#dcb562"/><path d="M50.500 12Q80 4 109.500 12Q107 7.500 80 7Q53 7.500 50.500 12Z" fill="#f3d58f"/><path d="M63 13Q62.500 -7 80 -7.500Q97.500 -7 97 13Q80 19.500 63 13Z" fill="#ecca7d"/><path d="M63 13Q62.500 -7 80 -7.500Q70 -4 70.500 15.500Q66 14.500 63 13Z" fill="#f7dfa3"/><path d="M63 13Q80 19.500 97 13L96.700 6Q80 12.300 63.100 6Z" fill="#c24a5c"/><path d="M54 14.800Q58 17 64 18M96 18Q102 17 106 14.800M71 -2Q80 -5 89 -2" stroke="#c79c49" stroke-width="1.100" fill="none" stroke-linecap="round"/></g></g><path d="M64 62L45 41" stroke="#a87a4c" stroke-width="2" stroke-linecap="round"/><rect x="38" y="32" width="9" height="8.500" rx="3" transform="rotate(-42 42.500 36)" fill="#fff6e6"/><path d="M39 40Q42 42 45 39" stroke="#d9a763" stroke-width="2" fill="none"/>',
      'patch': '<g class="him"><path d="M64.500 13Q63.500 -4.500 80 -5Q96.500 -4.500 95.500 13Q80 19 64.500 13Z" fill="#ffc83d"/><path d="M64.500 13Q63.500 -4.500 80 -5Q70.500 -2 71 15.300Q67 14.400 64.500 13Z" fill="#ffdd7d"/><path d="M77 -5.600Q80 -7 83 -5.600L84 12H76Z" fill="#ffe9a8"/><path d="M61.500 12Q80 19.500 98.500 12Q99.500 15.500 96.500 16.500Q80 22.500 63.500 16.500Q60.500 15.500 61.500 12Z" fill="#e5a11f"/></g><g class="cat"><g transform="translate(78.9 38.72) scale(0.52)"><path d="M64.500 13Q63.500 -4.500 80 -5Q96.500 -4.500 95.500 13Q80 19 64.500 13Z" fill="#ffc83d"/><path d="M64.500 13Q63.500 -4.500 80 -5Q70.500 -2 71 15.300Q67 14.400 64.500 13Z" fill="#ffdd7d"/><path d="M77 -5.600Q80 -7 83 -5.600L84 12H76Z" fill="#ffe9a8"/><path d="M61.500 12Q80 19.500 98.500 12Q99.500 15.500 96.500 16.500Q80 22.500 63.500 16.500Q60.500 15.500 61.500 12Z" fill="#e5a11f"/></g></g><g transform="translate(8 74) rotate(-12)"><path d="M0 0H15" stroke="#a87a4c" stroke-width="2.600" stroke-linecap="round"/><rect x="-3" y="-5" width="6" height="10" rx="1.200" fill="#b4c6d8"/></g>'
    };
    const me = document.querySelector('.me');                 // the big one on the Traveler page, with the cat in his lap
    if (!notes.length && !me) return;
    const style = document.createElement('style');
    style.textContent = '.dress{position:absolute;right:1.1rem;top:-3.12rem;width:7.2rem;height:3.757rem;overflow:visible;pointer-events:none}.dress,.wear{opacity:0;transition:opacity 1.2s}.snowed-in .dress,.patched .dress,.snowed-in .wear,.patched .wear{opacity:1}@media(max-width:1080px){.snowed-in .meet,.patched .meet{align-items:flex-end}.snowed-in .me,.patched .me{margin-top:2.6rem}}@media(max-width:680px){.snowed-in .meet,.patched .meet{align-items:center}.snowed-in .me,.patched .me{margin-top:3.6rem}}';
    document.head.appendChild(style);
    notes.forEach(note => note.insertAdjacentHTML('afterbegin', `<svg class="dress" viewBox="0 0 184 96" aria-hidden="true">${DRESS[event]}</svg>`));
    if (me) {
      const all = new DOMParser().parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${DRESS[event]}</svg>`, 'image/svg+xml');
      [['.him', 'translate(-129.200 16) scale(4.100)'], ['.cat', 'translate(-76 176) scale(2.700)']].forEach(([part, place]) => {
        const hat = document.importNode(all.querySelector(part), true), g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        g.setAttribute('class', 'wear'); hat.setAttribute('transform', place); g.append(hat); me.append(g);
      });
    }
  }
  /* The chalkboard with this month's Windows CVEs. The number is in data/cves.json (saved by .github/workflows/patch-tuesday.yml).
     On Tuesday it says "coming today" until the number is there. If it never comes, the wooden sign takes its place */
  function cveCount(today) {
    const d = new Date(), y = d.getFullYear(), m = d.getMonth(), month = `${y}-${String(m + 1).padStart(2, '0')}`;
    const late = Date.now() > Date.UTC(y, m, patchDay, 24);                   // 6 hours after Microsoft's release
    const board = (count, when) => {
      root.getElementById('pcount').textContent = count; root.getElementById('pwhen').textContent = when;
      root.getElementById('psign').setAttribute('display', 'none'); root.getElementById('pboard').removeAttribute('display');
    };
    fetch('/data/cves.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : null).catch(() => null).then(data => {
      if (data && data.month === month && data.windows > 0) board(Number(data.windows).toLocaleString('en-US'), today ? 'fixed today' : 'fixed yesterday');
      else if (today && !late) board('?', 'coming today');
    });
  }
  /* Patch Tuesday: second Tuesday of the month, and the day after. It comes on top of any other event */
  function patchPages() {
    const style = document.createElement('style');
    style.textContent = `.plaster{display:none}.patched .plaster{display:block}.plaster{position:absolute;right:-13px;top:16px;width:58px;height:22px;transform:rotate(38deg);pointer-events:none}`;
    document.head.appendChild(style);
    const stick = () => document.querySelectorAll('.hero-card,.post-card,.container').forEach(el => { if (!el.querySelector(':scope>.plaster')) el.insertAdjacentHTML('beforeend', '<svg class="plaster" viewBox="0 0 58 22" aria-hidden="true"><rect x=".5" y=".5" width="57" height="21" rx="10" fill="#d8ae86"/><rect x="18" y=".5" width="22" height="21" fill="#e9caa9"/><path d="M8 7h0M13 7h0M8 15h0M13 15h0M45 7h0M50 7h0M45 15h0M50 15h0M25 7h0M33 7h0M29 11h0M25 15h0M33 15h0" stroke="#b98a62" stroke-width="2" stroke-linecap="round"/></svg>'); });
    stick();
    const results = document.getElementById('results');       // search results appear later
    if (results) new MutationObserver(stick).observe(results, { childList: true });
  }

  startHolidays();
};
