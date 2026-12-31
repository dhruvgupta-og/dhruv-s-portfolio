{
/* Contribution calendar: one orthographic camera, looking straight down for the heat map and orbiting for the skyline. */
const $ = s => document.querySelector(s);
const box = $('#gha'), plot = $('#plot'), cv = $('#cal'), g = cv.getContext('2d'), tip = $('#tip'), live = $('#live');
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const N = CAL.length, PAD = new Date(START).getUTCDay(), COLS = Math.ceil((N + PAD) / 7);
const day = i => new Date(START + i * 864e5);
const fmt = (i, o) => day(i).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC', ...o });
const full = i => fmt(i, { year: 'numeric' });
const lvl = v => v === 0 ? 0 : v < 3 ? 1 : v < 7 ? 2 : v < 14 ? 3 : 4;
const total = CAL.reduce((a, b) => a + b, 0), max = Math.max(...CAL), top = CAL.indexOf(max), active = CAL.filter(Boolean).length;
let best = 0, bestEnd = 0;
for (let i = 0, r = 0; i < N; i++) { r = CAL[i] ? r + 1 : 0; if (r > best) { best = r; bestEnd = i; } }

const S = [['1 year total', total, 'commits', `${full(0)} — ${full(N - 1)}`], ['Busiest day', max, 'commits', fmt(top)], ['Longest streak', best, 'days', `${fmt(bestEnd - best + 1)} — ${fmt(bestEnd)}`], ['Active days', active, 'days', `of ${N}`]];
$('#stats').innerHTML = S.map(([h, n, u, d]) => `<div><p>${h}</p><b>${n.toLocaleString('en-US')}</b>${u}<small>${d}</small></div>`).join('');
const big = ([h, n, u, d]) => `<div><p>${h}</p><div><b>${n.toLocaleString('en-US')}</b><span>${u}<small>${d}</small></span></div></div>`;
$('#ov1').innerHTML = S.slice(0, 2).map(big).join(''); $('#ov2').innerHTML = S.slice(2).map(big).join('');
$('#lv').innerHTML = 'Less ' + ['no', 'light', 'moderate', 'heavy', 'heaviest'].map((n, i) => `<button type="button" data-l="${i}" aria-label="Highlight ${n} commit days"><i style="background:var(--l${i})"></i></button>`).join('') + ' More';
cv.setAttribute('aria-label', `${total} commits between ${full(0)} and ${full(N - 1)}, shown as a heat map. Use the arrow keys to read individual days.`);

const YAW = .72, PITCH = .56;
let W = 0, k = 0, goal = 0, yaw = YAW, pitch = PITCH, sel = -1, hl = -1, pal = [], ink = '', drag = null, dirty = true, polys = [];
const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const shade = (c, f) => `rgb(${c.map(v => Math.round(v * f)).join()})`;
const theme = () => { const s = getComputedStyle(document.documentElement); pal = [0, 1, 2, 3, 4].map(i => hex(s.getPropertyValue('--l' + i).trim())); ink = s.getPropertyValue('--muted').trim(); dirty = true; };
const mix = (a, b, t) => a + (b - a) * t;
const LEFT = () => W < 500 ? 0 : 32;
const flatH = () => (W - LEFT()) / COLS * 7 + 24, solidH = () => Math.max(300, Math.min(480, W * .56));

const draw = () => {
  dirty = false;
  const e = k * k * (3 - 2 * k), H = Math.round(mix(flatH(), solidH(), e)), dpr = Math.min(2, devicePixelRatio || 1);
  const cw = Math.round(W * dpr), ch = Math.round(H * dpr);
  if (cv.width !== cw || cv.height !== ch) { cv.width = cw; cv.height = ch; cv.style.height = H + 'px'; }
  g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
  const unit = (W - LEFT()) / COLS;
  const ya = yaw * e, pi = mix(Math.PI / 2, pitch, e), cy = Math.cos(ya), sy = Math.sin(ya), sp = Math.sin(pi), cp = Math.cos(pi);
  const iso = Math.min(W / (COLS * .82 + 5), H / 27), u = mix(unit, iso, e), hs = e * 9 / Math.sqrt(max);
  const ox = mix(LEFT() + W, W, e) / 2, oy = mix(24 + unit * 3.500, H * .55, e);
  const P = (x, y, z) => [ox + (x * cy - z * sy) * u, oy + ((x * sy + z * cy) * sp - y * cp) * u];
  const cell = [];
  for (let i = 0; i < N; i++) {
    const c = i + PAD, x = Math.floor(c / 7) - COLS / 2, z = c % 7 - 3.500;
    cell.push([i, x, z, (x + .5) * sy + (z + .5) * cy]);
  }
  cell.sort((a, b) => a[3] - b[3]);
  polys = [];
  const m = .09, path = p => { g.beginPath(); p.forEach(([a, b], j) => j ? g.lineTo(a, b) : g.moveTo(a, b)); g.closePath(); };
  const face = (p, c) => { path(p); g.fillStyle = c; g.fill(); g.strokeStyle = c; g.lineWidth = .4; g.stroke(); };
  for (const [i, x, z] of cell) {
    const l = lvl(CAL[i]), c = pal[l], y = (CAL[i] ? .25 + Math.sqrt(CAL[i]) : .12) * hs;
    const a = x + m, b = x + 1 - m, s = z + m, t = z + 1 - m;
    const T = [P(a, y, s), P(b, y, s), P(b, y, t), P(a, y, t)];
    g.globalAlpha = hl >= 0 && hl !== l ? .15 : 1;
    if (e > .01) {
      const B = [P(a, 0, s), P(b, 0, s), P(b, 0, t), P(a, 0, t)];
      if (sy > 0) face([T[1], T[2], B[2], B[1]], shade(c, .62)); else face([T[3], T[0], B[0], B[3]], shade(c, .62));
      if (cy > 0) face([T[3], T[2], B[2], B[3]], shade(c, .8)); else face([T[0], T[1], B[1], B[0]], shade(c, .8));
      face(T, shade(c, 1));
    } else { g.beginPath(); g.roundRect(T[0][0], T[0][1], T[2][0] - T[0][0], T[2][1] - T[0][1], Math.min(3, unit * .2)); g.fillStyle = shade(c, 1); g.fill(); }
    if (i === sel) { path(T); g.strokeStyle = ink; g.lineWidth = 1.500; g.stroke(); }
    polys.push([i, T, e > .01 ? P((a + b) / 2, 0, (s + t) / 2)[1] : T[2][1]]);
  }
  g.globalAlpha = 1; g.fillStyle = ink; g.font = '11px Geist,sans-serif';
  let prev = -9;
  for (let i = 0; i < N; i++) {
    const d = day(i); if (d.getUTCDate() !== 1) continue;
    const col = Math.floor((i + PAD) / 7); if (col - prev < (W < 500 ? 7 : 3)) continue; prev = col;
    const [x, y] = P(col - COLS / 2, 0, mix(-4.200, cy > 0 ? 4.800 : -4.800, e));
    g.globalAlpha = Math.abs(2 * e - 1); g.fillText(d.toLocaleDateString('en-US', { month: 'short', timeZone: 'UTC' }), x, y + 4);
  }
  if (LEFT() && e < 1) { g.globalAlpha = 1 - e; [['Mon', 1], ['Wed', 3], ['Fri', 5]].forEach(([n, r]) => g.fillText(n, 2, 24 + unit * (r + .5) + 4)); }
  g.globalAlpha = 1;
  if (sel >= 0) {
    const p = polys.find(q => q[0] === sel)[1], x = (p[0][0] + p[2][0]) / 2, y = Math.min(...p.map(q => q[1]));
    tip.textContent = `${CAL[sel] || 'No'} commit${CAL[sel] === 1 ? '' : 's'} · ${full(sel)}`; tip.style.opacity = 1;
    const w = tip.offsetWidth; tip.style.transform = `translate(${Math.max(0, Math.min(W - w, x - w / 2))}px,${y > 34 ? y - 32 : y + unit + 8}px)`;
  } else tip.style.opacity = 0;
};
const inside = ([, p, b], x, y) => {
  let r = false; for (let i = 0, j = 3; i < 4; j = i++) if ((p[i][1] > y) !== (p[j][1] > y) && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) r = !r;
  if (r) return true; const xs = p.map(q => q[0]), ys = p.map(q => q[1]);
  return k > .5 && x > Math.min(...xs) && x < Math.max(...xs) && y > (Math.min(...ys) + Math.max(...ys)) / 2 && y < b;
};
let raf = 0, last = 0;
const loop = t => {
  const dt = Math.min(50, t - last); last = t;
  if (k !== goal) { k = still ? goal : Math.max(0, Math.min(1, k + Math.sign(goal - k) * dt / 900)); if (Math.abs(k - goal) < .001) k = goal; dirty = true; }
  if (dirty) draw(); raf = requestAnimationFrame(loop);
};
new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting) raf = requestAnimationFrame(loop); }, { rootMargin: '200px' }).observe(plot);
new ResizeObserver(() => { if (plot.clientWidth !== W) { W = plot.clientWidth; draw(); } }).observe(plot);

document.querySelectorAll('.seg button').forEach(b => b.addEventListener('click', () => {
  goal = +b.dataset.v; sel = -1; box.classList.toggle('d3', !!goal);
  document.querySelectorAll('.seg button').forEach(x => x.setAttribute('aria-pressed', x === b));
  $('#hint').textContent = goal ? 'Drag to orbit · double-click to reset' : 'Hover a day for details · arrow keys to explore'; dirty = true;
}));
cv.addEventListener('pointerdown', e => { if (goal) { drag = [e.clientX, e.clientY, yaw, pitch]; cv.setPointerCapture(e.pointerId); sel = -1; dirty = true; } });
cv.addEventListener('pointermove', e => {
  if (drag) { yaw = drag[2] - (e.clientX - drag[0]) * .006; pitch = Math.max(.2, Math.min(1.300, drag[3] + (e.clientY - drag[1]) * .005)); dirty = true; return; }
  const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; let h = -1;
  for (let i = polys.length - 1; i >= 0; i--) if (inside(polys[i], x, y)) { h = polys[i][0]; break; }
  if (h !== sel) { sel = h; dirty = true; }
});
for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, () => drag = null);
cv.addEventListener('pointerleave', () => { if (!drag) { sel = -1; dirty = true; } });
cv.addEventListener('dblclick', () => { yaw = YAW; pitch = PITCH; dirty = true; });
cv.addEventListener('blur', () => { sel = -1; dirty = true; });
cv.addEventListener('keydown', e => {
  const d = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 }[e.key]; if (!d || e.shiftKey) return; e.preventDefault();
  sel = sel < 0 ? N - 1 : Math.max(0, Math.min(N - 1, sel + d)); live.textContent = `${CAL[sel]} commits on ${full(sel)}`; dirty = true;
});
document.querySelectorAll('#lv button').forEach(b => {
  const on = () => { hl = +b.dataset.l; dirty = true; }, off = () => { hl = -1; dirty = true; };
  b.addEventListener('pointerenter', on); b.addEventListener('pointerleave', off); b.addEventListener('focus', on); b.addEventListener('blur', off);
});
addEventListener('themechange', theme); theme();
document.fonts?.ready.then(() => dirty = true);
}
