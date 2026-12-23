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
.hero h1{position:relative}`;
    document.head.appendChild(style);
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, colors = ['#e0607a', '#ff9db0', '#c94a63', '#ffc3cd'], all = [];
    const layer = () => { const s = document.createElementNS(NS, 'svg'); s.setAttribute('class', 'drift'); s.setAttribute('width', 1); s.setAttribute('height', 1); s.setAttribute('aria-hidden', 'true'); return s; };
    const watch = new ResizeObserver(list => list.forEach(e => e.target._drift && e.target._drift()));
    function box(el) {
      if (el._drift) return;
      const s = layer(), b = { el, s, hearts: [] }; let last = 0;
      el._drift = () => {
        const w = el.offsetWidth; if (!w || w === last) return; last = w; b.hearts = [];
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
    /* Grass along the top edge, in small tufts that can move one by one */
    function meadow(b, s, w) {
      const R = 20, n = Math.round((w - 16) / 13), f1 = v => v.toFixed(1), FL = ['#eda3b7', '#e6ecf2', '#b9a3e3', '#f0c25c'], SH = [['#f0a8bd', '#fff0f4'], ['#a9d3f2', '#f4fbff'], ['#f3c56b', '#fff6dd'], ['#c9b3ee', '#f8f3ff']];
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
    const cover = () => document.querySelectorAll('.hero-card,.post-card,.container').forEach(box);
    cover();
    const results = document.getElementById('results');       // search results appear later
    if (results) new MutationObserver(cover).observe(results, { childList: true });

    let from = null, to = null, queued = false;
    function swing() {
      queued = false; if (!to || calm || !page.classList.contains('snowed-in')) return;
      const p = from || to, q = to; from = q; const push = Math.max(-1, Math.min(1, (q[0] - p[0]) / 14)) || .4;
      for (let i = all.length - 1; i >= 0; i--) if (!all[i].el.isConnected) { watch.unobserve(all[i].el); all.splice(i, 1); }
      all.forEach(b => {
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
            : kind === 'easter' ? `<g ${at}><path d="M0 .8C-.700 .8 -.880 .3 -.820 -.150C-.740 -.800 -.360 -1.250 0 -1.250C.360 -1.250 .740 -.800 .820 -.150C.880 .3 .700 .8 0 .8Z" fill="#a9d3f2"/><path d="M-.780 -.200l.26 -.28l.26 .28l.26 -.28l.26 .28l.26 -.28l.26 .28" fill="none" stroke="#f4fbff" stroke-width=".17"/></g>`
            : `<g ${at}><path d="M0 -.620h0M.590 -.190h0M.360 .500h0M-.360 .500h0M-.590 -.190h0" stroke="#f4b6c6" stroke-width=".82" stroke-linecap="round"/><circle r=".34" fill="#ffd84d"/></g>`;
        } });
        s.innerHTML = out;
      };
      document.fonts.load(`${getComputedStyle(title).fontWeight} 40px Lexend`).catch(() => {}).then(() => { title._drift(); watch.observe(title); });
    }
    return page;
  }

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
      const top = svg('drift-top'), ice = svg('drift-ice'), R = 20, a = [0, 1, 2, 3, 4].map(() => rand(0, 6.28));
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
    const cover = () => document.querySelectorAll('.hero-card,.post-card,.container').forEach(box);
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
    const season = month === 11 || newYear || lateSnow || valentine || spring, patch = day === patchDay || day === patchDay + 1;
    if (!season && !patch) return;
    if (patch) patchPages(day === patchDay);

    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let saved = null;
    try { saved = localStorage.getItem('snow'); } catch (e) {}
    let on = saved !== 'off';
    if (easter) host.classList.add('easter');
    if (season) host.classList.add(spring ? 'spring' : valentine ? 'valentine' : newYear ? 'new-year' : christmas ? 'christmas' : 'plain-snow');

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

    /* Spring garden: grass, flowers, cherry trees, and five Easter eggs hidden in a new place on every visit */
    if (spring) {
      const add = (html, before) => { const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.setAttribute('class', 'springtime'); g.innerHTML = html; const s = root.querySelector('svg'); s.insertBefore(g, before || null); return g; };
      const f1 = n => n.toFixed(1), reach = Math.max(420, host.clientWidth / host.clientHeight * 134 + 60), doors = [-217, -89, -30, 36, 102, 340, 518, 588, 637, 723, 787, 906, 965], open = x => doors.every(d => Math.abs(x - d) > (d === 340 ? 24 : 11));
      const blades = (x, y, n, tall, spread) => { let d = ''; for (let i = 0; i < n; i++) { const a = x + rand(-spread, spread), l = tall * rand(.55, 1), k = rand(-2.2, 2.2); d += `M${f1(a - .8)} ${y}Q${f1(a + k * .3)} ${f1(y - l * .6)} ${f1(a + k)} ${f1(y - l)}Q${f1(a + k * .5 + .5)} ${f1(y - l * .5)} ${f1(a + .8)} ${y}Z`; } return d; };
      const tree = (x, k) => { let c = ['', '', '']; for (let i = 0; i < 46; i++) { const a = rand(0, 6.28), r = Math.sqrt(Math.random()); const px = x + Math.cos(a) * r * 30 * k, py = 188 + Math.sin(a) * r * 17 * k; c[Math.min(2, Math.max(0, Math.round(1.2 - (py - 188) / 14 + rand(-.6, .6))))] += `M${f1(px)} ${f1(py)}h0`; }
        return `<path d="M${x - 3 * k} 251Q${x - 1} 228 ${x - 1.5} 205L${x + 1.5} 205Q${x + 1} 228 ${x + 3.5 * k} 251ZM${x} 222L${x - 13 * k} 198M${x} 216L${x + 13 * k} 194" fill="#3a2b33" stroke="#3a2b33" stroke-width="2"/>` + c.map((d, i) => `<path d="${d}" stroke="${['#93566c', '#bd7a92', '#dca3b5'][i]}" stroke-width="${f1(12 * k)}" stroke-linecap="round"/>`).join(''); };
      let back = '', front = '', stems = '', white = '', pink = '', lilac = '', eyes = '', tulips = ['', '', ''];
      for (let x = 340 - reach; x < 340 + reach; x += 8) if (Math.abs(x - 340) > 22) { back += blades(x, 251, 4, 5.5, 5); if (open(x) && Math.random() < .5) back += blades(x, 251, 3, 9, 3); }
      for (let x = 340 - reach; x < 340 + reach; x += rand(9, 26)) {
        if (!open(x) || (x > 124 && x < 198)) continue; const tall = rand(5, 11), y = 251 - tall; stems += `M${f1(x)} 251Q${f1(x + rand(-1.5, 1.5))} ${f1(y + tall / 2)} ${f1(x)} ${f1(y)}`;
        if (Math.random() < .45) tulips[Math.floor(Math.random() * 3)] += `M${f1(x - 2.2)} ${f1(y - 4)}l1.3 1.2l.9 -1.7l.9 1.7l1.3 -1.2q.5 4.3 -2.2 4.5q-2.700 -.2 -2.200 -4.500Z`;
        else { const c = [0, 1, 2, 3, 4].map(i => `M${f1(x + 1.7 * Math.sin(i * 1.257))} ${f1(y - 1.7 * Math.cos(i * 1.257))}h0`).join(''), k = Math.random(); if (k < .4) white += c; else if (k < .7) pink += c; else lilac += c; eyes += `M${f1(x)} ${f1(y)}h0`; }
      }
      const dots = (d, c, s) => `<path d="${d}" stroke="${c}" stroke-width="${s}" stroke-linecap="round"/>`;
      add([-155, 681, 849, -340, 1040].filter(x => Math.abs(x - 340) < reach + 40).map((x, i) => tree(x, i === 1 ? .78 : 1)).join('') + `<path d="${back}" fill="#3f6b50"/><path d="${stems}" fill="none" stroke="#4f8060" stroke-width=".9"/>` + dots(white, '#e6ecf2', 2.1) + dots(pink, '#eda3b7', 2.1) + dots(lilac, '#b9a3e3', 2.1) + dots(eyes, '#f3c869', 1.7) + tulips.map((d, i) => `<path d="${d}" fill="${['#e0697f', '#eebf5a', '#cf8fd0'][i]}"/>`).join(''));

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
      if (spring) {
        petals = Array.from({ length: Math.max(12, Math.min(46, Math.round(w * h / 9000))) }, () => petal(true));
        flies = WING.slice(0, w < 700 ? 2 : 4).map((color, i, all) => ({ color, x: w * (i + .5) / all.length + rand(-30, 30), y: h * rand(.62, .8), w: rand(30, 80), a: rand(.18, .34), b: rand(.7, 1.3), p: rand(0, 6) }));
      } else if (valentine) hearts = Array.from({ length: Math.max(9, Math.min(34, Math.round(w * h / 13000))) }, () => heart(true));
      else if (!newYear) flakes = Array.from({ length: Math.min(150, Math.round(w * h / 3000)) }, () => flake(true));
    }
    function frame(time) {
      const dt = Math.min(.05, (time - prev) / 1000 || 0); prev = time;
      ctx.clearRect(0, 0, w, h);
      (spring ? springAir : valentine ? lovely : newYear ? fireworks : snowfall)(time, dt);
      raf = requestAnimationFrame(frame);
    }

    const event = !season ? 'Patch Tuesday' : easter ? 'Easter' : spring ? 'spring' : valentine ? 'Valentine' : newYear ? 'New Year' : 'winter';
    const rays = !season ? ['<path d="M4.500 19.500L12.500 11.500M10.200 8.200L15.800 13.800M8.800 9.600L13.400 4.400Q15.500 3 17.600 4.300L16.200 6.500L18.900 9.200L14.400 15.200Z"/>'] : easter ? ['<path d="M12 3C8.600 3 5.800 8.800 5.800 13.600A6.200 6.900 0 0 0 18.200 13.600C18.200 8.800 15.400 3 12 3ZM6.200 11.500l2 1.900l1.900 -1.900l1.900 1.900l1.900 -1.900l1.900 1.900l2 -1.900"/>'] : spring ? [0, 72, 144, 216, 288].map(a => `<path d="M12 10C8.800 7.500 9.500 3 12 3C14.500 3 15.200 7.500 12 10Z" transform="rotate(${a} 12 12)"/>`) : valentine ? [`<path d="${LOVE}" transform="translate(12 12) scale(8)" vector-effect="non-scaling-stroke"/>`] : newYear
      ? [0, 45, 90, 135, 180, 225, 270, 315].map((a, i) => `<path d="M12 8.500V${i % 2 ? 5.5 : 4}M12 ${i % 2 ? 3 : 1.6}h.01" transform="rotate(${a} 12 12)"/>`)
      : [0, 60, 120, 180, 240, 300].map(a => `<path d="M12 12V2.500M12 5.800L9.600 3.700M12 5.800L14.400 3.700M12 9L9.900 7.200M12 9L14.100 7.200" transform="rotate(${a} 12 12)"/>`);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'snow-toggle';
    button.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><g class="flake">${rays.join('')}</g><path class="slash" d="M3.500 20.500L20.500 3.500"/></svg>`;
    button.setAttribute('aria-label', `${event[0].toUpperCase()}${event.slice(1)} decorations`);
    document.body.appendChild(button);

    const page = !season ? document.documentElement : spring ? garlands(easter ? 'easter' : 'spring') : valentine ? garlands('love') : snowDrifts();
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
      clearTimeout(stopTimer);
      if (moving) { if (!raf) { prev = performance.now(); raf = requestAnimationFrame(frame); } }
      else stopTimer = setTimeout(() => { cancelAnimationFrame(raf); raf = 0; }, 1000);
    }
    button.addEventListener('click', () => {
      on = !on; saved = on ? 'on' : 'off';
      try { localStorage.setItem('snow', saved); } catch (e) {}
      update();
    });
    resize(); addEventListener('resize', resize); update();
  }
  /* Patch Tuesday: second Tuesday of the month, and the day after. It comes on top of any other event */
  function patchPages(tuesday) {
    const style = document.createElement('style');
    style.textContent = `.plaster,.patch-bar{display:none}.patched .plaster,.patched .patch-bar{display:block}.plaster{position:absolute;right:-13px;top:16px;width:58px;height:22px;transform:rotate(38deg);pointer-events:none}.patch-bar{position:relative;z-index:11;padding:.6rem 1.2rem;text-align:center;font-size:.98rem;line-height:1.5;color:var(--text);background:rgba(125,47,59,.55);border-bottom:1px solid rgba(255,216,77,.35)}.patch-bar strong{color:var(--yellow)}.patch-bar a{color:var(--yellow-soft);font-weight:600;white-space:nowrap}.patch-bar a:hover{color:var(--yellow)}`;
    document.head.appendChild(style);
    const stick = () => document.querySelectorAll('.hero-card,.post-card,.container').forEach(el => { if (!el.querySelector(':scope>.plaster')) el.insertAdjacentHTML('beforeend', '<svg class="plaster" viewBox="0 0 58 22" aria-hidden="true"><rect x=".5" y=".5" width="57" height="21" rx="10" fill="#d8ae86"/><rect x="18" y=".5" width="22" height="21" fill="#e9caa9"/><path d="M8 7h0M13 7h0M8 15h0M13 15h0M45 7h0M50 7h0M45 15h0M50 15h0M25 7h0M33 7h0M29 11h0M25 15h0M33 15h0" stroke="#b98a62" stroke-width="2" stroke-linecap="round"/></svg>'); });
    stick();
    const results = document.getElementById('results');       // search results appear later
    if (results) new MutationObserver(stick).observe(results, { childList: true });
    const nav = document.querySelector('nav'), own = location.pathname.includes('how-to-setup-autopatch');
    if (nav) nav.insertAdjacentHTML('afterend', `<div class="patch-bar">🔨 <strong>${tuesday ? "It's Patch Tuesday!" : 'Patch Tuesday was yesterday!'}</strong> <span>${tuesday ? 'Our village is installing its updates.' : 'Our village is up to date. And your devices?'}</span>${own ? '' : ' <a href="/posts/how-to-setup-autopatch.html">Let Autopatch do yours →</a>'}</div>`);
  }

  startHolidays();
};
