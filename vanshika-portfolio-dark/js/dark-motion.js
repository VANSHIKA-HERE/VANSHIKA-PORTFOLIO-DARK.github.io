// Dark version: you hold the follow spot.
if (lively) {
  // Hero: a spotlight reveals the empty house. It sweeps in, finds Vanshika, then follows the cursor.
  const hero = $('.hero'), lit = $('.scene.lit', hero);
  const X = spring(0, { stiffness: 48, damping: 14, mass: .8 }), Y = spring(0, { stiffness: 48, damping: 14, mass: .8 }), R = spring(0, { stiffness: 60, damping: 16 });
  const o = overlay(hero), g = o.g;
  const small = () => o.w <= 600;
  const home = () => small() ? [o.w * .46, o.w * .5] : [o.w * .8, o.h * .4];
  const size = () => small() ? 120 : clamp(o.w * .17, 170, 290);
  let mode = 'intro', flashes = [];

  X.jump(o.w * .02); Y.jump(o.h * .5);
  setTimeout(() => { R.set(size()); X.set(o.w * .3); Y.set(small() ? o.h * .6 : o.h * .32); }, 350);
  setTimeout(() => { if (mode === 'intro') { mode = 'rest'; X.set(home()[0]); Y.set(home()[1]); } }, 1350);
  livingName({
    delay: .55,
    from: { opacity: [.06, 1], transform: ['translateY(.12em)', 'translateY(0em)'], textShadow: ['0 0 0px #fff0', '0 0 60px #ffffffb0', '0 0 0px #fff0'] },
    onTap: () => clap()
  });

  if (mouse) {
    hero.addEventListener('pointermove', e => {
      const r = hero.getBoundingClientRect();
      mode = 'hand'; X.set(e.clientX - r.left); Y.set(e.clientY - r.top);
    });
    hero.addEventListener('pointerleave', () => { mode = 'rest'; X.set(home()[0]); Y.set(home()[1]); });
  }
  // Click anywhere on the stage and the audience takes photos
  const clap = () => {
    const now = performance.now(), r = $('.scene', hero).getBoundingClientRect(), h = hero.getBoundingClientRect();
    for (let n = 0; n < 46; n++) flashes.push({ x: r.left - h.left + r.width * (.3 + Math.random() * .7), y: r.top - h.top + r.height * (.44 + Math.random() * .2), t: now + Math.random() * 1500, s: .6 + Math.random() });
  };
  hero.addEventListener('click', e => { if (!e.target.closest('a, button, .name')) clap(); });

  const tiny = document.createElement('canvas');
  const dust = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), z: .4 + Math.random() * .9, f: Math.random() * 6 }));
  whileSeen(hero, t => {
    if (mode === 'rest') { // breathes a little when nobody is steering
      const [hx, hy] = home(), w = mouse ? .02 : .13;
      X.set(hx + Math.sin(t / 2600) * o.w * w); Y.set(hy + Math.cos(t / 1900) * o.h * .02);
    }
    const x = X.get(), y = Y.get(), r = R.get();
    lit.style.setProperty('--x', `${x}px`); lit.style.setProperty('--y', `${y}px`); lit.style.setProperty('--r', `${r}px`);
    g.clearRect(0, 0, o.w, o.h);
    // the cone of light, from a lamp high above
    const lx = o.w * .62, ly = -160, a = Math.atan2(y - ly, x - lx), nx = -Math.sin(a), ny = Math.cos(a);
    // drawn very small, then scaled up: that is what makes its edges soft
    const k = 24, q = tiny.getContext('2d');
    tiny.width = Math.ceil(o.w / k); tiny.height = Math.ceil(o.h / k);
    q.scale(1 / k, 1 / k);
    const cone = q.createLinearGradient(lx, ly, x, y);
    cone.addColorStop(0, 'rgba(255,248,232,.2)'); cone.addColorStop(.55, 'rgba(255,248,232,.07)'); cone.addColorStop(1, 'rgba(255,248,232,0)');
    q.fillStyle = cone;
    q.beginPath();
    q.moveTo(lx + nx * 8, ly + ny * 8); q.lineTo(x + nx * r * .8, y + ny * r * .8);
    q.lineTo(x - nx * r * .8, y - ny * r * .8); q.lineTo(lx - nx * 8, ly - ny * 8);
    q.fill();
    g.imageSmoothingQuality = 'high';
    g.drawImage(tiny, 0, 0, tiny.width * k, tiny.height * k);
    for (const d of dust) {
      const dx = (d.x * o.w + Math.sin(t / 3000 + d.f) * 30 + o.w) % o.w, dy = (d.y * o.h - t * .008 * d.z % o.h + o.h * 2) % o.h;
      const near = clamp(1 - Math.hypot(dx - x, dy - y) / (r * 1.25));
      if (!near) continue;
      g.fillStyle = `rgba(255,246,226,${near * .75})`;
      g.beginPath(); g.arc(dx, dy, d.z * 1.3, 0, 6.3); g.fill();
    }
    flashes = flashes.filter(f => t < f.t + 260);
    for (const f of flashes) {
      if (t < f.t) continue;
      const k = 1 - (t - f.t) / 260, s = 26 * f.s * k;
      const glow = g.createRadialGradient(f.x, f.y, 0, f.x, f.y, s + 1);
      glow.addColorStop(0, `rgba(255,255,255,${k})`); glow.addColorStop(.18, `rgba(235,242,255,${k * .7})`); glow.addColorStop(1, 'rgba(220,232,255,0)');
      g.fillStyle = glow; g.fillRect(f.x - s, f.y - s, s * 2, s * 2);
    }
    const p = clamp(scrollY / hero.offsetHeight);
    $$('.scene', hero).forEach(s => { s.style.transform = `translateY(${p * 90}px) scale(${1 + p * .07})`; });
    $('.hero-text').style.transform = `translateY(${p * -50}px)`;
  });

  // The house lights come up: white sections open out of the dark
  $$('.white').forEach(s => M.scroll(p => {
    const e = 1 - p;
    s.style.clipPath = e > .001 ? `inset(${e * 40}px ${e * 7}% 0 round ${e * 56}px)` : '';
  }, { target: s, offset: ['start 1', 'start 0.35'] }));

  // Phones follow the cursor, each at its own depth
  tilt($('#panel'), { max: 0, layers: [[$('#panel .big'), 12], [$('#panel .small'), -20]] });
  $$('.cards .vis').forEach(v => tilt(v, { max: 7, layers: [[$('img', v), 18]] }));

  // The beam swings to each role like a real lamp, and leans into the move
  const stage = $('#stage'), beam = $('.beam');
  const at = spring(2, { stiffness: 90, damping: 14, mass: .8 });
  at.on('change', v => {
    if (innerWidth <= 900) { beam.style.translate = beam.style.transform = ''; return; }
    beam.style.translate = `calc(-50% + ${(v - 2) * 52}%) 0`;
    beam.style.transform = `skewX(${clamp(at.getVelocity() * -2.4, -16, 16)}deg)`;
  });
  new MutationObserver(() => at.set(+stage.style.getPropertyValue('--at'))).observe(stage, { attributes: true, attributeFilter: ['style'] });
}

// Skills: a wall of names. The line you are reading (or pointing at) gets the light.
{
  const wall = $('#wall'), lines = $$('li', wall);
  let held = null;
  const light = el => lines.forEach(l => l.classList.toggle('lit', l === el));
  const read = () => {
    if (held) return light(held);
    const mid = innerHeight * .5;
    let best = null, d = 1e9;
    lines.forEach(l => { const r = l.getBoundingClientRect(), k = Math.abs(r.top + r.height / 2 - mid); if (k < d) { d = k; best = l; } });
    light(best);
  };
  addEventListener('scroll', read, { passive: true });
  if (mouse) {
    lines.forEach(l => l.addEventListener('pointerenter', () => { held = l; read(); }));
    wall.addEventListener('pointerleave', () => { held = null; });
  } else lines.forEach(l => l.addEventListener('click', () => light(l)));
  read();
  if (lively && mouse) {
    const x = spring(), y = spring(), spot = $('.wall-spot');
    const put = () => { spot.style.transform = `translate(${x.get()}px, ${y.get()}px)`; };
    x.on('change', put); y.on('change', put);
    $('.skills').addEventListener('pointermove', e => { const r = $('.skills').getBoundingClientRect(); x.set(e.clientX - r.left); y.set(e.clientY - r.top); });
  }
}

// Contact: the lamp is a real switch
{
  const sec = $('.contact'), img = $('.scene', sec), lamp = $('#lamp');
  const place = () => {
    const W = img.clientWidth, H = img.clientHeight, k = Math.max(W / 1536, H / 1024);
    const [px, py] = getComputedStyle(img).objectPosition.split(' ').map(v => parseFloat(v) / 100);
    lamp.style.left = `${img.offsetLeft + (W - 1536 * k) * px + 1536 * k * .7693}px`;
    lamp.style.top = `${img.offsetTop + (H - 1024 * k) * py + 1024 * k * .384}px`;
  };
  new ResizeObserver(place).observe(sec);
  place();
  lamp.addEventListener('click', () => {
    const on = !sec.classList.contains('lit');
    sec.classList.toggle('lit', on);
    lamp.setAttribute('aria-pressed', on);
  });
}
