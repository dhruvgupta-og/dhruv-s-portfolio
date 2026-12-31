{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
const ic = n => `<svg class="ic"><use href="#i-${n}"/></svg>`;
const logo = n => `<img src="assets/logos/${n}.svg" alt=""${INVERT.includes(n) ? ' class="inv"' : ''} loading="lazy">`;
const ext = 'target="_blank" rel="noopener"';

/* ---------- content ---------- */
$('#soc').innerHTML = SOCIALS.map(s => `<li><a href="${s.url}" ${ext}><span>${logo(s.logo)}<em>${s.n}</em></span><span>${s.at}${ic('ne')}</span></a>${s.card ? `
<div class="card"><div><img src="assets/avatar.jpg" alt=""><span><strong class="n">Dhruv Gupta</strong>${s.card.h}</span></div><p>${s.card.bio}</p>${s.card.loc ? `<p class="loc">${ic('pin')}${s.card.loc}</p>` : ''}<p class="c2">${s.card.s.map(([a, b]) => `<span><strong>${a}</strong> ${b}</span>`).join('')}</p></div>` : ''}</li>`).join('');

$('#exp').innerHTML = EXPERIENCE.map((e, i) => `<div><button type="button" aria-expanded="false" aria-controls="xp${i}"><span class="mono">0${i + 1}</span><span class="t"><span data-w="500" data-text="${e.t}"></span></span><span class="r">${e.r}</span><span class="d mono"><span><s>${e.r} · </s>${e.d}</span>${ic('plus')}</span></button>
<div class="p" id="xp${i}"><div><ul>${e.p.map(x => `<li>${x}</li>`).join('')}</ul></div></div></div>`).join('');
$$('#exp button').forEach(b => b.addEventListener('click', () => {
  const on = b.getAttribute('aria-expanded') !== 'true';
  b.setAttribute('aria-expanded', on); b.nextElementSibling.classList.toggle('on', on);
}));

const MARK = {
  zappit: '<rect width="56" height="56" fill="#ff6a2b"/><path d="M31 11 16 31h10l-2 14 16-21H29z" fill="#fff"/>',
  rgpv: '<rect width="56" height="56" fill="#0b0b0c"/><path d="M18 13h14l7 7v23H18z" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M24 28h9M24 35h9" stroke="#41d3a8" stroke-width="3" stroke-linecap="round"/>',
  codexa: '<rect width="56" height="56" fill="#6d3be8"/><path d="m21 19-9 9 9 9M35 19l9 9-9 9" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
};
/* Preview chips are decorative sample text. */
const PV = {
  zappit: { bg: '#fff3ec', hi: '#ffb48f', chip: '#fffdfb', pill: '#ff5a1f', chips: ['cold coffee', '*2 samosas', 'veg maggi', 'on my way', '*cheese sandwich', 'extra ketchup', 'hostel gate', '*masala chai', 'paid online', 'cafe is ready'] },
  rgpv: { bg: '#f3f3f3', pill: '#0b0b0c', chips: ['#PDF|#ff8fa3|DBMS notes', '#PYQ|#ffc65c|OS 2025', '#PDF|#a894ff|DSA unit 3', '#PYQ|#8fc7ff|Maths III', '#PDF|#5fdcb4|CN notes', '#PYQ|#ff8fa3|OOP 2024', '#PDF|#ffc65c|Physics', '#PYQ|#a894ff|BEEE 2023'] },
  codexa: { bg: '#efedf8', hi: '#8fe3b0', pill: '#0b0b0c', chips: ['Two Sum', '*Binary search', 'Merge intervals', '*Valid parentheses', 'LRU cache', 'Number of islands', '*Climbing stairs', 'Coin change', '*Reverse a list', 'Top K elements'] },
};
const chip = c => c[0] === '*' ? `<span class="hi">${c.slice(1)}</span>` : c[0] === '#' ? (([k, col, t]) => `<span><u style="--k:${col}">${k}</u>${t}</span>`)(c.slice(1).split('|')) : `<span>${c}</span>`;
const preview = k => {
  const p = PV[k];
  return `<div class="pv" data-pv="${k}" aria-hidden="true" style="background:${p.bg};--hi:${p.hi || '#fff'};--chip:${p.chip || '#fff'}">${[-3, 19, 38, 57, 79].map((x, i) => {
    const l = p.chips.map((_, j) => chip(p.chips[(j * 3 + i * 2) % p.chips.length])).join('');
    return `<div class="col${i % 2 ? ' dn' : ''}" style="left:${x}%;--s:${26 + i * 4}s;--o:-${i * 7}s">${l}${l}</div>`;
  }).join('')}<div class="pill" style="background:${p.pill}"><i class="bar"></i><span></span></div></div>`;
};
$('#work').innerHTML = WORK.map((w, i) => `<article>${preview(w.pv)}
<div class="ti"><div class="mk"><svg viewBox="0 0 56 56" aria-hidden="true">${MARK[w.pv]}</svg><span class="mono">0${i + 1}</span></div><div class="skew"><h3><a href="${w.url}" ${ext} data-cursor="Open">${w.t}</a></h3></div></div>
<div class="info"><p class="st mono" style="--c:${w.c}">${w.st}</p><p>${w.d}</p>
<div class="tags">${w.tags.map(t => `<span class="tag">${logo(t).replace('alt=""', `alt="${LOGOS[t]}"`)}<span aria-hidden="true">${LOGOS[t]}</span></span>`).join('')}${w.words.map(t => `<span class="tag w">${t}</span>`).join('')}</div>
<div class="links">${w.links.map(([n, u]) => `<div class="mg"><a href="${u}" ${ext} aria-label="${w.t}: ${n}">${n === 'GitHub' ? logo('github') : ''}${n}${n === 'GitHub' ? '' : ic('ne')}</a></div>`).join('')}</div></div></article>`).join('');

/* preview pills */
const SCENE = {
  zappit: { ms: 1500, f: ['hungry?', 'order placed', 'paid', 'on the RC car', 'delivered'] },
  codexa: { ms: 1400, f: ['Solved today?', '1 solved', '2 solved', '3 solved', 'Goal met'] },
};
const pvOn = new Map();
const run = el => {
  const k = el.dataset.pv, pill = $('.pill', el), txt = $('span', pill), bar = $('.bar', pill);
  if (k === 'rgpv') {
    pill.style.width = '62cqw'; bar.style.background = '#41b892';
    const set = v => { txt.textContent = `${Math.round(v * 2000).toLocaleString('en-US')}${v === 1 ? '+' : ''} students`; bar.style.width = v * 100 + '%'; };
    if (still) return set(1), () => {};
    let t0 = performance.now(), id = requestAnimationFrame(function f(t) { const e = ((t - t0) % 7000) / 4500; set(Math.max(0, 1 - (1 - Math.min(1, e)) ** 3)); id = requestAnimationFrame(f); });
    return () => cancelAnimationFrame(id);
  }
  const s = SCENE[k]; let i = still ? s.f.length - 1 : 0;
  const show = () => { txt.textContent = s.f[i]; pill.style.width = s.f[i].length * 3.050 + 14 + 'cqw'; txt.classList.remove('pop'); void txt.offsetWidth; txt.classList.add('pop'); };
  show(); if (still) return () => {};
  const id = setInterval(() => { i = (i + 1) % s.f.length; show(); }, s.ms);
  return () => clearInterval(id);
};
const pvIO = new IntersectionObserver(es => es.forEach(e => {
  e.target.classList.toggle('play', e.isIntersecting);
  if (e.isIntersecting && !pvOn.has(e.target)) pvOn.set(e.target, run(e.target));
  else if (!e.isIntersecting && pvOn.has(e.target)) { pvOn.get(e.target)(); pvOn.delete(e.target); }
}));
$$('.pv').forEach(p => pvIO.observe(p));

/* stack */
const total = STACK.reduce((n, g) => n + g[2].length, 0), sub = `${total} tools I use to build`;
$('#tool-sub').textContent = sub;
$('#groups').innerHTML = STACK.map(([h, d, l], i) => `<div><div><h3><span>${'abcd'[i]}.</span>${h}</h3><p>${d}</p></div><ul>${l.map(([n, g]) => `<li><button type="button" data-n="${n}" data-g="${g}" aria-label="${n}">${logo(g)}<span>${n}</span></button></li>`).join('')}</ul></div>`).join('');
const tn = $('#tool-name'); let shown = 'The stack';
const swap = b => {
  const n = b ? b.dataset.n : 'The stack'; if (n === shown) return; shown = n;
  tn.innerHTML = (b ? logo(b.dataset.g) : '') + n; $('#tool-sub').textContent = b ? b.closest('ul').previousElementSibling.querySelector('p').textContent : sub;
  tn.classList.remove('pop'); void tn.offsetWidth; tn.classList.add('pop');
  $$('#groups .on').forEach(x => x.classList.remove('on')); b?.classList.add('on');
};
$('#groups').addEventListener('pointerover', e => { if (e.pointerType === 'mouse') { const b = e.target.closest('button'); if (b) swap(b); } });
$('#groups').addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') swap(null); });
$('#groups').addEventListener('focusin', e => swap(e.target.closest('button')));
$('#groups').addEventListener('focusout', e => { if (!e.relatedTarget?.closest?.('#groups')) swap(null); });
$('#groups').addEventListener('click', e => { const b = e.target.closest('button'); if (b) swap(b); });

$('#prs').innerHTML = PRS.map(([r, n, t, d]) => `<li><a href="https://github.com/dhruvgupta-og/${r}/pull/${n}" ${ext}><span class="g">${ic('merge')}</span><div><p class="mono">dhruvgupta-og/${r} #${n}</p><p>${t}</p></div><time class="mono" datetime="${d}">${new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })}</time>${ic('ne')}</a></li>`).join('');

/* ---------- theme ---------- */
const themeBtn = $('#theme');
const label = () => themeBtn.setAttribute('aria-label', root.classList.contains('dark') ? 'Switch to light mode' : 'Switch to dark mode');
label();
themeBtn.addEventListener('click', () => {
  root.classList.toggle('dark'); label();
  try { localStorage.setItem('theme', root.classList.contains('dark') ? 'dark' : 'light'); } catch (e) {}
  dispatchEvent(new Event('themechange'));
});

/* ---------- scrolling ---------- */
let lenis = null;
if (!still && window.Lenis) {
  lenis = new Lenis({ lerp: .1 });
  const skews = $$('.skew'); let v = 0;
  requestAnimationFrame(function f(t) {
    lenis.raf(t);
    v += (Math.max(-60, Math.min(60, lenis.velocity || 0)) - v) * .12;
    const tr = Math.abs(v) < .05 ? '' : `skewY(${(-v * .07).toFixed(3)}deg) scaleY(${(1 + Math.abs(v) * .0015).toFixed(4)})`;
    for (const s of skews) if (s.style.transform !== tr) s.style.transform = tr;
    requestAnimationFrame(f);
  });
}
const go = sel => { const el = $(sel); if (lenis) lenis.scrollTo(el, { offset: sel === '#top' ? 0 : 0 }); else el.scrollIntoView(); };
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a) { e.preventDefault(); go(a.getAttribute('href')); } });

const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in'); io.unobserve(e.target);
}), { rootMargin: '0px 0px -12% 0px' });
$$('.sec').forEach(s => io.observe(s));

/* ---------- variable weight letters ---------- */
let mx = -9999, my = -9999;
addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; }, { passive: true });
const h1 = $('#name'), word = h1.textContent;
h1.innerHTML = [...word].map(c => `<span aria-hidden="true"><i>${c}</i></span>`).join('');
const weigh = (host, els, base, top, reach) => {
  const w = els.map(() => base); let id = 0;
  const tick = t => {
    const boxes = els.map(e => e.getBoundingClientRect());
    els.forEach((e, i) => {
      const b = boxes[i];
      const to = fine ? base + (top - base) * Math.max(0, 1 - Math.hypot(mx - b.left - b.width / 2, my - b.top - b.height / 2) / Math.max(1.400 * b.height, reach)) : base + (top - base) * (1 + Math.sin(t / 700 - .6 * i)) / 2;
      w[i] += (to - w[i]) * .12;
      const s = `"wght" ${w[i].toFixed(0)}`; if (e.dataset.s !== s) { e.dataset.s = s; e.style.fontVariationSettings = s; }
    });
    id = requestAnimationFrame(tick);
  };
  new IntersectionObserver(([e]) => { cancelAnimationFrame(id); if (e.isIntersecting) id = requestAnimationFrame(tick); }).observe(host);
};
if (!still) weigh(h1, $$('i', h1), 200, 900, 180);

/* titles: letters scramble in, then react to the cursor */
const GL = 'abcdefghijklmnopqrstuvwxyz#%&*+=<>/';
$$('[data-text]').forEach(el => {
  const t = el.dataset.text;
  el.innerHTML = `<span class="sr">${t}</span>` + t.split(' ').map(word => `<span aria-hidden="true" style="white-space:nowrap">${[...word].map(c => `<i>${c}</i>`).join('')}</span>`).join(' ');
  if (still) return;
  const ls = $$('i', el), ch = ls.map(l => l.textContent);
  const o = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return; o.disconnect();
    const t0 = performance.now(); let last = 0;
    requestAnimationFrame(function f(n) {
      const p = (n - t0) / 700;
      if (p >= 1) return ls.forEach((l, i) => l.textContent = ch[i]);
      if (n - last > 40) { last = n; const k = Math.floor(p * ls.length); ls.forEach((l, i) => l.textContent = i < k ? ch[i] : GL[Math.random() * GL.length | 0]); }
      requestAnimationFrame(f);
    });
  }, { rootMargin: '0px 0px -12% 0px' });
  o.observe(el);
  if (fine) weigh(el, ls, 500, 800, 120);
});

/* ---------- magnetic buttons ---------- */
if (fine && !still) $$('.mag,.mg').forEach(m => {
  m.style.transition = 'transform .35s cubic-bezier(.22,1,.36,1)';
  m.addEventListener('pointermove', e => { const b = m.getBoundingClientRect(); m.style.transform = `translate(${(e.clientX - b.left - b.width / 2) * .25}px,${(e.clientY - b.top - b.height / 2) * .25}px)`; });
  m.addEventListener('pointerleave', () => m.style.transform = '');
});

/* ---------- cursor and RC car ---------- */
if (fine) {
  const cur = $('#cursor'), tag = $('span', cur); let x = -100, y = -100, s = 14, to = 14, on = false;
  root.classList.add('has-cursor');
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    if (!on) { on = true; x = e.clientX; y = e.clientY; cur.style.opacity = 1; }
    const l = e.target.closest?.('[data-cursor]');
    if (l) { to = 88; tag.textContent = l.dataset.cursor; tag.style.opacity = 1; }
    else { to = e.target.closest?.('a,button,input') ? 44 : 14; tag.style.opacity = 0; }
  }, { passive: true });
  root.addEventListener('pointerleave', () => { on = false; cur.style.opacity = 0; });
  requestAnimationFrame(function f() {
    const k = still ? 1 : .2; x += (mx - x) * k; y += (my - y) * k; s += (to - s) * .18;
    cur.style.width = cur.style.height = s + 'px'; cur.style.transform = `translate(${x - s / 2}px,${y - s / 2}px)`;
    requestAnimationFrame(f);
  });
}
if (fine && !still) {
  const car = $('#car'), g = car.getContext('2d');
  /* 32 x 20 pixel art: an RC car with a delivery box and an aerial */
  const draw = (spin, bob) => {
    const r = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
    g.clearRect(0, 0, 32, 20);
    r('rgba(0,0,0,.15)', 4, 19, 24, 1);
    const y = bob;
    r('#8a8a90', 5, 1 + y, 1, 8); r('#ff5a1f', 4, 0 + y, 3, 2);
    r('#3b2a20', 7, 3 + y, 11, 8); r('#d99b62', 8, 4 + y, 9, 6); r('#f3c48f', 8, 4 + y, 9, 2); r('#a86f3e', 12, 4 + y, 1, 6);
    r('#5a1d08', 3, 9 + y, 26, 7); r('#ff6a2b', 4, 10 + y, 24, 5); r('#ff9a66', 4, 10 + y, 24, 1);
    r('#5a1d08', 18, 5 + y, 8, 5); r('#bfe3ff', 19, 6 + y, 5, 4); r('#ffffff', 20, 6 + y, 1, 2);
    r('#ffe27a', 27, 11 + y, 2, 2); r('#c8330a', 3, 11 + y, 1, 2);
    for (const wx of [6, 20]) {
      r('#141416', wx + 1, 13, 5, 7); r('#141416', wx, 14, 7, 5); r('#8a8a90', wx + 2, 15, 3, 3);
      r('#e8e8ec', wx + 2 + [0, 2, 2, 0][spin], 15 + [0, 0, 2, 2][spin], 1, 1);
    }
  };
  let x = 0, y = 0, dir = 1, on = false, dist = 0, last = 0, f0 = -1;
  requestAnimationFrame(function f(t) {
    const dt = Math.min(50, t - last); last = t;
    if (mx > -999) {
      if (!on) { on = true; x = Math.max(60, mx - 200); y = my; car.style.opacity = 1; }
      const side = mx < 110 ? 1 : mx > innerWidth - 110 ? -1 : x < mx ? -1 : 1;
      const tx = mx + side * 62 - x, ty = Math.min(innerHeight - 30, Math.max(30, my)) - y, d = Math.hypot(tx, ty);
      const st = d < 4 ? 0 : Math.min(d, dt * Math.min(.38, .009 * d + .02));
      if (st) { x += tx / d * st; y += ty / d * st; dist += st; if (Math.abs(tx) > 6) dir = Math.sign(tx); }
      else dir = mx > x ? 1 : -1;
      const spin = Math.floor(dist / 7) % 4, bob = st ? Math.floor(dist / 18) % 2 : 0, k = spin + bob * 4;
      if (k !== f0) { f0 = k; draw(spin, bob); }
      car.style.transform = `translate3d(${(x - 40).toFixed(1)}px,${(y - 25).toFixed(1)}px,0) scaleX(${dir})`;
    }
    requestAnimationFrame(f);
  });
  root.addEventListener('pointerleave', () => car.style.opacity = 0);
  root.addEventListener('pointerenter', () => { if (on) car.style.opacity = 1; });
}

/* ---------- menu ---------- */
const menu = $('#menu'), q = $('#menu-q'), list = $('#menu-list');
const visit = u => { const a = document.createElement('a'); a.href = u; if (!u.startsWith('mailto')) { a.target = '_blank'; a.rel = 'noopener'; } document.body.append(a); a.click(); a.remove(); };
const ACTS = [
  ['Sections', 'About', 'A', ic('grid'), () => go('#about')], ['Sections', 'Experience', 'E', ic('case'), () => go('#experience')],
  ['Sections', 'Projects', 'P', ic('code'), () => go('#projects')], ['Sections', 'Skills', 'S', ic('layers'), () => go('#skills')],
  ['Sections', 'Activity', 'V', ic('pulse'), () => go('#activity')],
  ['General', 'Copy Link', 'C', ic('copy'), () => navigator.clipboard?.writeText(location.href).catch(() => {})], ['General', 'Email', 'M', ic('mail'), () => visit('mailto:' + EMAIL)],
  ...SOCIALS.map(s => ['Socials', s.n, s.key, logo(s.logo), () => visit(s.url)]),
];
let hits = [], sel = 0, back = null;
const mark = () => $$('button', list).forEach((b, i) => { b.classList.toggle('on', i === sel); if (i === sel) b.scrollIntoView({ block: 'nearest' }); });
const fillMenu = () => {
  hits = ACTS.filter(a => a[1].toLowerCase().includes(q.value.trim().toLowerCase())); sel = 0; let g = '';
  list.innerHTML = hits.map((a, i) => (a[0] !== g ? `<h4>${g = a[0]}</h4>` : '') + `<button type="button" data-i="${i}">${a[3]}<span>${a[1]}</span><kbd>shift + ${a[2]}</kbd></button>`).join('') || '<p>No results</p>';
  mark();
};
const openMenu = () => { if (!menu.hidden) return; back = document.activeElement; menu.hidden = false; q.value = ''; fillMenu(); q.focus(); lenis?.stop(); };
const closeMenu = () => { if (menu.hidden) return; menu.hidden = true; lenis?.start(); back?.focus?.({ preventScroll: true }); };
const pick = i => { const a = hits[i]; if (a) { closeMenu(); a[4](); } };
$('#open-menu').addEventListener('click', openMenu); $('#menu-x').addEventListener('click', closeMenu);
menu.addEventListener('pointerdown', e => { if (e.target === menu) closeMenu(); });
list.addEventListener('click', e => { const b = e.target.closest('button'); if (b) pick(+b.dataset.i); });
list.addEventListener('pointermove', e => { const b = e.target.closest('button'); if (b && sel !== +b.dataset.i) { sel = +b.dataset.i; mark(); } });
list.setAttribute('data-lenis-prevent', '');
q.addEventListener('input', fillMenu);
addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); menu.hidden ? openMenu() : closeMenu(); return; }
  if (!menu.hidden) {
    if (e.key === 'Escape') closeMenu();
    else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (hits.length) { sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + hits.length) % hits.length; mark(); } }
    else if (e.key === 'Enter' && document.activeElement === q) { e.preventDefault(); pick(sel); }
    else if (e.key === 'Tab') { const f = [$('#menu-x'), q, ...$$('button', list)], i = f.indexOf(document.activeElement); e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus(); }
    return;
  }
  if (e.shiftKey && !e.ctrlKey && !e.metaKey && !e.altKey && !e.target.closest?.('input,textarea')) { const a = ACTS.find(a => a[2] === e.key.toUpperCase()); if (a) { e.preventDefault(); a[4](); } }
});

/* ---------- intro ---------- */
const intro = $('#intro'), ready = () => root.classList.add('ready');
if (still) ready();
else {
  lenis?.stop();
  const nm = $('#intro-name'); nm.innerHTML = [...word].map(c => `<i>${c}</i>`).join(''); const ls = $$('i', nm);
  const t0 = performance.now();
  requestAnimationFrame(function f(t) {
    const p = Math.min(1, Math.max(0, (t - t0) / 1500)), m = 1 - (1 - p) ** 3;
    $('#intro-count').textContent = String(Math.round(m * 100)).padStart(3, '0'); $('#intro-bar').style.transform = `scaleX(${m})`;
    ls.forEach((l, i) => { const k = Math.min(1, Math.max(0, m * ls.length - i)); l.style.opacity = k; l.style.transform = `translateY(${(1 - k) * 40}%)`; l.style.fontVariationSettings = `"wght" ${Math.round(100 + 800 * k)}`; });
    if (p < 1) return requestAnimationFrame(f);
    setTimeout(() => { intro.classList.add('out'); root.classList.remove('intro-lock'); lenis?.start(); setTimeout(ready, 250); setTimeout(() => intro.remove(), 1000); }, 180);
  });
}
}
