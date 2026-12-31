// Motion both versions share: springy hovers, the sliding nav pill, headline reveals,
// the living name, tilting cards and falling petals. Uses the Motion library (Framer Motion's engine).
// Everything here is extra: with reduced motion or without the library the page still works.
const M = window.Motion;
const lively = !still && !!M;
const mouse = matchMedia('(hover: hover) and (pointer: fine)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a, b, p) => a + (b - a) * p;
const SOFT = { stiffness: 140, damping: 18, mass: .6 };
const SNAP = { stiffness: 320, damping: 20, mass: .6 };
const spring = (v = 0, o = SOFT) => lively ? M.springValue(v, o) : { set() {}, get: () => v, on() {}, jump() {} };
if (lively) document.documentElement.classList.add('lively');

// Runs draw(time) every frame, but only while the element is near the screen
function whileSeen(el, draw, margin = '120px') {
  let on = false;
  const tick = t => { if (on) { draw(t); requestAnimationFrame(tick); } };
  new IntersectionObserver(es => {
    const was = on;
    on = es[es.length - 1].isIntersecting;
    if (on && !was) requestAnimationFrame(tick);
  }, { rootMargin: margin }).observe(el);
}

// Buttons: light spreads from where the cursor comes in, and the button leans towards it
$$('.btn, .ico, .elsewhere a').forEach(b => {
  const from = e => {
    const el = $('.badge', b) ?? b, r = el.getBoundingClientRect();
    b.style.setProperty('--mx', `${e.clientX - r.left}px`);
    b.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  b.addEventListener('pointerenter', from);
  b.addEventListener('pointerleave', from);
});
if (lively) {
  if (mouse) $$('.btn, .ico').forEach(b => {
    const x = spring(0, SNAP), y = spring(0, SNAP);
    const put = () => { b.style.translate = `${x.get()}px ${y.get()}px`; };
    x.on('change', put); y.on('change', put);
    b.addEventListener('pointermove', e => {
      const r = b.getBoundingClientRect();
      x.set((e.clientX - r.left - r.width / 2) * .28);
      y.set((e.clientY - r.top - r.height / 2) * .34);
    });
    b.addEventListener('pointerleave', () => { x.set(0); y.set(0); });
  });
}

// Nav: one pill slides between the links
if (lively) {
  const box = $('.links'), pill = document.createElement('i');
  pill.className = 'pill';
  box.prepend(pill);
  box.classList.add('has-pill');
  const items = $$('a, button', box);
  let on = null, shown = false;
  const go = el => {
    if (el === on) return;
    on = el;
    if (!el) { shown = false; M.animate(pill, { opacity: 0, scale: .8 }, { duration: .2 }); return; }
    const to = { x: el.offsetLeft, width: el.offsetWidth };
    if (!shown) M.animate(pill, to, { duration: 0 });
    M.animate(pill, { ...to, opacity: 1, scale: 1 }, { type: 'spring', stiffness: 380, damping: 30 });
    shown = true;
  };
  const rest = () => go(items.find(a => a.hasAttribute('aria-current')) ?? null);
  items.forEach(a => {
    a.addEventListener('pointerenter', () => go(a));
    a.addEventListener('focus', () => go(a));
    a.addEventListener('blur', rest);
  });
  box.addEventListener('pointerleave', rest);
  addEventListener('scroll', () => { if (!box.matches(':hover')) rest(); }, { passive: true });
  addEventListener('resize', () => { on = null; rest(); });
}

// Section headlines rise word by word from behind a line
if (lively) $$('main h2').forEach(h => {
  h.classList.remove('rv');
  [...h.childNodes].filter(n => n.nodeType === 3).forEach(n => {
    const f = document.createDocumentFragment();
    n.textContent.split(/(\s+)/).forEach(w => {
      if (!w.trim()) return f.append(w ? ' ' : '');
      const o = document.createElement('span'), i = document.createElement('span');
      o.className = 'word'; i.textContent = w; o.append(i); f.append(o);
    });
    n.replaceWith(f);
  });
  const words = $$('.word > span', h);
  words.forEach(w => { w.style.transform = 'translateY(115%) rotate(6deg)'; });
  new IntersectionObserver((es, o) => {
    if (!es[0].isIntersecting) return;
    o.disconnect();
    M.animate(words, { transform: ['translateY(115%) rotate(6deg)', 'translateY(0%) rotate(0deg)'] },
      { duration: .9, delay: M.stagger(.07), ease: [.2, .7, .2, 1] });
  }, { threshold: .3 }).observe(h);
});

// The name in the hero, one letter at a time. Kerning is measured first and put back after the split.
async function livingName({ delay = 0, from, onTap }) {
  const h = $('h1');
  if (!lively) return null;
  h.classList.add('waiting');
  await Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1500))]);
  const text = [...h.childNodes].find(n => n.nodeType === 3 && n.textContent.trim());
  const name = text.textContent.trim(), start = text.textContent.indexOf(name);
  const size = parseFloat(getComputedStyle(h).fontSize);
  const range = document.createRange();
  const want = [...name].map((_, n) => {
    range.setStart(text, start + n); range.setEnd(text, start + n + 1);
    return range.getBoundingClientRect().left;
  });
  h.setAttribute('aria-label', h.textContent.replace(/\s+/g, ' ').trim());
  const box = document.createElement('span');
  box.className = 'name';
  box.setAttribute('aria-hidden', 'true');
  const ls = [...name].map(c => { const s = document.createElement('b'); s.textContent = c; box.append(s); return s; });
  text.replaceWith(box);
  const got = ls.map(l => l.getBoundingClientRect().left);
  ls.forEach((l, n) => { if (n) l.style.marginLeft = `${((want[n] - want[n - 1]) - (got[n] - got[n - 1])) / size}em`; });
  h.classList.remove('waiting');

  const lift = ls.map(() => spring(0, { stiffness: 260, damping: 14, mass: .5 }));
  let ready = false;
  const draw = () => { if (ready) ls.forEach((l, n) => { const v = lift[n].get(); l.style.transform = `translateY(${-v * .15}em) rotate(${v * (n % 2 ? 5 : -5)}deg)`; }); };
  lift.forEach(s => s.on('change', draw));
  M.animate(ls, from, { delay: M.stagger(.055, { startDelay: delay }), duration: .95, ease: [.2, .8, .2, 1] })
    .then(() => { ready = true; });

  const wave = () => ls.forEach((_, n) => { setTimeout(() => { lift[n].set(1.5); setTimeout(() => lift[n].set(0), 130); }, n * 45); });
  if (mouse) {
    h.parentElement.addEventListener('pointermove', e => ls.forEach((l, n) => {
      const r = l.getBoundingClientRect();
      const d = Math.hypot(e.clientX - r.left - r.width / 2, (e.clientY - r.top - r.height / 2) * 1.3);
      lift[n].set(clamp(1 - d / (size * 1.15)));
    }));
    h.parentElement.addEventListener('pointerleave', () => lift.forEach(s => s.set(0)));
  }
  box.addEventListener('click', e => { wave(); onTap?.(e); });
  return { letters: ls, wave };
}

// Cards lean towards the cursor; things inside move by their own depth
function tilt(el, { max = 6, layers = [] } = {}) {
  if (!lively || !mouse) return;
  const x = spring(), y = spring();
  const put = () => {
    if (max) el.style.transform = `perspective(1100px) rotateX(${-y.get() * max}deg) rotateY(${x.get() * max}deg)`;
    layers.forEach(([l, d, base = '0px 0px']) => {
      const [bx, by] = base.split(' ');
      l.style.translate = `calc(${bx} + ${x.get() * d}px) calc(${by} + ${y.get() * d}px)`;
    });
  };
  x.on('change', put); y.on('change', put);
  el.addEventListener('pointerenter', () => { if (max) el.style.transition = 'none'; });
  el.addEventListener('pointermove', e => {
    const r = el.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width * 2 - 1);
    y.set((e.clientY - r.top) / r.height * 2 - 1);
  });
  el.addEventListener('pointerleave', () => { x.set(0); y.set(0); });
}

// A canvas laid over a section
function overlay(host) {
  const c = document.createElement('canvas'), g = c.getContext('2d');
  c.className = 'fx-canvas';
  c.setAttribute('aria-hidden', 'true');
  host.append(c);
  const o = { c, g, w: 0, h: 0 };
  const fit = () => {
    const k = Math.min(devicePixelRatio || 1, 2);
    o.w = host.clientWidth; o.h = host.clientHeight;
    c.width = o.w * k; c.height = o.h * k;
    g.setTransform(k, 0, 0, k, 0, 0);
  };
  new ResizeObserver(fit).observe(host);
  fit();
  return o;
}

// Petals: a few always drifting, plus a burst on demand
function petals(host, always = 0) {
  if (!lively) return () => {};
  const o = overlay(host), list = [], tint = ['#f9dfe0', '#f6cfd6', '#fbeee6', '#e9dcf6'];
  const make = p => ({ s: 5 + Math.random() * 6, a: Math.random() * 6, f: Math.random() * 6, c: tint[Math.random() * 4 | 0], vx: 0, vy: 0, ...p });
  for (let n = 0; n < always; n++) list.push(make({ x: Math.random(), y: Math.random(), rel: true, loop: true }));
  let last = 0;
  whileSeen(host, t => {
    const dt = Math.min(40, t - last) / 16.7;
    last = t;
    o.g.clearRect(0, 0, o.w, o.h);
    for (let n = list.length; n--;) {
      const p = list[n];
      if (p.rel) { p.x *= o.w; p.y *= o.h; p.rel = false; }
      p.vx *= .97 ** dt; p.vy = p.vy * .97 ** dt + (p.loop ? 0 : .07 * dt);
      p.x += (p.vx + Math.sin(t / 1300 + p.f) * .7) * dt;
      p.y += (p.vy + .55) * dt;
      p.a += .018 * dt;
      if (p.y > o.h + 20) { if (!p.loop) { list.splice(n, 1); continue; } p.y = -20; p.x = Math.random() * o.w; }
      o.g.save();
      o.g.translate(p.x, p.y);
      o.g.rotate(p.a + Math.sin(t / 900 + p.f));
      o.g.scale(1, .35 + .65 * Math.abs(Math.sin(t / 700 + p.f)));
      o.g.fillStyle = p.c;
      o.g.beginPath();
      o.g.moveTo(-p.s, 0);
      o.g.quadraticCurveTo(0, -p.s, p.s, 0);
      o.g.quadraticCurveTo(0, p.s * .8, -p.s, 0);
      o.g.fill();
      o.g.restore();
    }
  });
  return e => {
    const r = host.getBoundingClientRect();
    for (let n = 0; n < 34; n++) {
      const a = Math.random() * 6.28, v = 2 + Math.random() * 7;
      list.push(make({ x: e.clientX - r.left, y: e.clientY - r.top, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 3 }));
    }
  };
}
