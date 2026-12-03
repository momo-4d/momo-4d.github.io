// MoMo page: renders window.MOMO (static/data.js).
const D = window.MOMO, $ = s => document.querySelector(s);
const h = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids.flat().filter(k => k != null)); return e; };
const DS = { iphone: 'DyCheck', nvidia: 'NVIDIA', davis: 'DAVIS' };
const cols = (el, names) => el.replaceChildren(...names.map(n => h('span', { textContent: n })));

// Videos load and play only while on screen (no autoplay under prefers-reduced-motion); a click pauses / resumes one.
const still = matchMedia('(prefers-reduced-motion: reduce)').matches, play = v => !still && !v.dataset.paused && v.play().catch(() => {});
const io = new IntersectionObserver(es => es.forEach(({ target: v, isIntersecting: on }) => {
  if (on) { if (!v.getAttribute('src')) v.src = v.dataset.src; play(v); } else v.pause();
}), { rootMargin: '200px' });
const lazy = (v, src) => { Object.assign(v, { muted: true, loop: true, playsInline: true, title: 'Click to pause / play', preload: 'metadata' }); v.dataset.src = src; io.observe(v); return v; };
document.addEventListener('click', e => { const v = e.target.closest('video'); if (!v) return;
  if (v.paused) { delete v.dataset.paused; v.play().catch(() => {}); } else { v.dataset.paused = 1; v.pause(); } });

if (still) $('#teaser').removeAttribute('autoplay');

if (D.teaser) { $('#teaser').src = D.teaser.src; cols($('#teaser-cols'), D.teaser.cols); }  // input | coefficients | novel view

// ---- Baselines (paper Fig. 5 as videos): per dataset a header and one row per scene; trajectories top right, render FPS bottom right ----
if (D.baselines) {
  const grid = r => ({ style: `grid-template-columns: repeat(${r.cols.length}, 1fr)` }), num = x => x.toLocaleString('en-US');
  [...new Set(D.baselines.map(r => r.ds))].forEach(ds => { const rows = D.baselines.filter(r => r.ds === ds); $('#bl-grid').append(
    h('h3', { className: 'bl-ds', textContent: DS[ds] }), h('div', { className: 'bl-head', ...grid(rows[0]) }, rows[0].cols.map(c => h('span', { textContent: c.name }))),
    ...rows.map(r => h('div', { className: 'bl-row' }, h('div', { className: 'bl-scene', textContent: r.scene }),
      h('div', { className: 'bl-media', style: `aspect-ratio: ${r.wh[0]} / ${r.wh[1]}` }, lazy(h('video'), r.src),
        h('div', { className: 'bl-over', ...grid(r) }, r.cols.map(c => h('div', { className: c.name === 'Ours' ? 'ours' : '' },
          c.traj != null ? h('span', { className: 'bl-traj', textContent: `${num(c.traj)} trajectories` }) : null,
          c.fps != null ? h('span', { className: 'bl-fps', textContent: `${Math.round(c.fps)} FPS` }) : null))))))); });
}

// Method animation: lazy looping video + a chapter progress bar under it (click / drag to seek)
if (D.method) {
  const mv = lazy($('#method-video'), D.method.src), bar = $('#method-bar'), ch = D.method.chapters, T = ch[ch.length - 1].end;
  const segs = ch.map(c => h('div', { className: 'vbar-seg', style: `flex: ${c.end - c.start}` }, h('div', { className: 'vbar-track' }, h('i')), h('span', { textContent: c.label })));
  bar.append(...segs);
  const seek = e => { const r = bar.getBoundingClientRect(); mv.currentTime = Math.min(T - 0.05, Math.max(0, (e.clientX - r.left) / r.width * T)); };
  bar.onpointerdown = e => { bar.setPointerCapture(e.pointerId); seek(e); bar.onpointermove = seek; };
  bar.onpointerup = () => (bar.onpointermove = null);
  (function tick() {
    ch.forEach((c, i) => { const f = Math.min(1, Math.max(0, (mv.currentTime - c.start) / (c.end - c.start)));
      segs[i].querySelector('i').style.width = `${f * 100}%`; segs[i].classList.toggle('on', f > 0 && f < 1); });
    requestAnimationFrame(tick);
  })();
}

// ---- Comparison carousels (DAVIS / DyCheck / NVIDIA): reference | per method a slider between its render (left of the handle) and its
// coefficients (DAVIS: MoMo; DyCheck / NVIDIA: MoMo and SoM-10 in matched hues, one shared handle). One video per scene holds the n panels side
// by side (reference | RGB | coefficients | RGB | coefficients); canvases crop the panels, so they stay in sync. ←/→ switch scenes. A click on
// any panel pauses / resumes them all (a drag on a slider panel moves the handle); the bar underneath shows the progress and seeks.
const carousels = [...document.querySelectorAll('.cmp[data-ds]')].map(el => {
  const ds = el.dataset.ds, items = D.scenes.filter(s => s.ds === ds), ms = items[0].cmp.methods, p = 1 + ms.length;
  const v = h('video', { className: 'cmp-video', muted: true, loop: true, playsInline: true, preload: 'auto' });
  const L = h('canvas'), Rs = ms.map(() => h('canvas')), knobs = ms.map(() => h('div', { className: 'cmp-handle' }, h('span', { textContent: '◀▶' })));
  const name = h('span', { className: 'cmp-name' }), idx = h('span', { className: 'cmp-idx' }), meta = h('span', { className: 'cmp-meta' });
  const stage = h('div', { className: 'cmp-stage', style: `grid-template-columns: auto repeat(${p}, 1fr) auto` });
  const C = { el, on: false, i: 0, f: 0.5, sc: null };
  const arrow = (d, t) => h('button', { className: 'cmp-arrow', textContent: t, ariaLabel: d < 0 ? 'Previous scene' : 'Next scene', onclick: () => C.go(C.i + d) });
  const slides = ms.map((m, i) => h('div', { className: 'cmp-panel cmp-slide' }, Rs[i], knobs[i], h('span', { className: 'cmp-tag l', textContent: m }),
    h('span', { className: 'cmp-tag r', textContent: 'Coefficients' })));
  const btn = h('button', { className: 'cmp-play', ariaLabel: 'Pause / play', onclick: () => C.toggle() }), fill = h('i'), bar = h('div', { className: 'cmp-bar', title: 'Click or drag to seek' }, h('div', {}, fill));
  stage.append(arrow(-1, '‹'), h('div', { className: 'cmp-panel', title: 'Click to pause / play', onclick: () => C.toggle() }, L,
    h('span', { className: 'cmp-tag l', textContent: ds === 'davis' ? 'Input video' : 'Ground Truth (Novel View)' })),
    ...slides, arrow(1, '›'), h('div', { className: 'cmp-ctrl', style: `grid-column: 2 / span ${p}` }, btn, bar));
  el.append(h('div', { className: 'cmp-head' }, name, idx, meta), stage, v);
  C.toggle = () => { if (v.paused) { delete v.dataset.paused; v.play().catch(() => {}); } else { v.dataset.paused = 1; v.pause(); } };
  C.tick = () => { fill.style.width = `${v.duration ? (100 * v.currentTime) / v.duration : 0}%`; btn.textContent = v.paused ? '▶' : '❚❚'; };
  C.draw = () => {
    const { n, wh: [W, H] } = C.sc.cmp, pw = W / n, x = Math.round(C.f * pw);
    knobs.forEach(k => (k.style.left = `${C.f * 100}%`));
    if (v.readyState < 2) return;
    L.getContext('2d').drawImage(v, 0, 0, pw, H, 0, 0, pw, H);
    Rs.forEach((R, i) => { const b = R.getContext('2d'), o = (1 + 2 * i) * pw;
      if (x > 0) b.drawImage(v, o, 0, x, H, 0, 0, x, H);
      if (x < pw) b.drawImage(v, o + pw + x, 0, pw - x, H, x, 0, pw - x, H); });
  };
  C.go = j => {
    C.i = (j + items.length) % items.length; const sc = (C.sc = items[C.i]), { n, wh: [W, H] } = sc.cmp;
    [L, ...Rs].forEach(c => { c.width = W / n; c.height = H; }); stage.style.maxWidth = `calc(${(p * W) / n / H} * 62vh + 6rem)`;
    name.textContent = sc.name; idx.textContent = `${C.i + 1} / ${items.length}`; meta.textContent = `· MoMo B = ${sc.B}`;
    delete v.dataset.paused; if (C.on || v.getAttribute('src')) { v.src = sc.cmp.src; play(v); }
    C.draw();
  };
  slides.forEach(sl => {  // drag: move the handle; click (no drag): pause / resume
    let x0 = null, drag = false;
    const seek = e => { const r = sl.getBoundingClientRect(); C.f = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)); C.draw(); };
    sl.addEventListener('pointerdown', e => { sl.setPointerCapture(e.pointerId); x0 = e.clientX; drag = false; });
    sl.addEventListener('pointermove', e => { if (x0 == null) return; drag ||= Math.abs(e.clientX - x0) > 4; if (drag) seek(e); });
    sl.addEventListener('pointerup', () => { if (x0 != null && !drag) C.toggle(); x0 = null; });
  });
  const seekT = e => { const r = bar.getBoundingClientRect(); if (v.duration) v.currentTime = Math.min(v.duration - 0.05, Math.max(0, (e.clientX - r.left) / r.width * v.duration)); };
  bar.onpointerdown = e => { bar.setPointerCapture(e.pointerId); seekT(e); bar.onpointermove = seekT; };
  bar.onpointerup = () => (bar.onpointermove = null);
  ['loadeddata', 'seeked'].forEach(t => v.addEventListener(t, C.draw));
  new IntersectionObserver(([e]) => { C.on = e.isIntersecting;
    if (C.on) { if (!v.getAttribute('src')) v.src = C.sc.cmp.src; play(v); } else v.pause(); }, { rootMargin: '200px' }).observe(el);
  C.go(0); return C;
});
(function loop() { carousels.forEach(c => { if (c.on) { c.tick(); if (!c.el.querySelector('video').paused) c.draw(); } }); requestAnimationFrame(loop); })();
document.addEventListener('keydown', e => {  // ←/→: the carousel that fills most of the screen
  if (!['ArrowLeft', 'ArrowRight'].includes(e.key) || e.target.closest('input, textarea, select') || e.altKey || e.ctrlKey || e.metaKey) return;
  const vis = c => { const r = c.el.getBoundingClientRect(); return Math.max(0, Math.min(r.bottom, innerHeight) - Math.max(r.top, 0)); };
  const c = carousels.reduce((a, b) => (vis(b) > vis(a) ? b : a), carousels[0]);
  if (c && vis(c) > 80) { e.preventDefault(); c.go(c.i + (e.key === 'ArrowRight' ? 1 : -1)); }
});
