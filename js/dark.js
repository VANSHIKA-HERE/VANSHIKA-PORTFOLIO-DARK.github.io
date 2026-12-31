const small = matchMedia('(max-width: 900px)');

// About: the five words light up one by one as you scroll
{
  const box = $('.about'), words = $$('b', box);
  const light = () => {
    const r = box.getBoundingClientRect();
    const p = (innerHeight * .62 - r.top) / (r.height * .62);
    words.forEach((w, n) => w.classList.toggle('lit', p > (n + 1) / (words.length + 1)));
  };
  addEventListener('scroll', light, { passive: true });
  light();
}

// Karigar: each step swaps the two phones
{
  const tabs = $$('#flow button'), [big, little] = $$('#panel .phone');
  tabs.forEach(t => t.addEventListener('click', () => {
    if (t.getAttribute('aria-pressed') === 'true') return;
    tabs.forEach(x => x.setAttribute('aria-pressed', x === t));
    if (small.matches) t.parentElement.scrollTo({ left: t.offsetLeft - 20, behavior: still ? 'auto' : 'smooth' });
    [[big, t.dataset.a], [little, t.dataset.b]].forEach(([el, name], n) => {
      drawPhone(el, name);
      if (!still) el.animate([{ opacity: 0, transform: 'translateY(28px)' }, { opacity: 1, transform: 'none' }],
        { duration: 520, delay: n * 70, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' });
    });
  }));
}

// Beyond the code: the spotlight moves to whoever you choose
{
  const stage = $('#stage'), roles = $$('li', stage), total = roles.length;
  let at = 2;
  const show = n => {
    at = (n + total) % total;
    stage.style.setProperty('--at', at);
    roles.forEach((li, k) => {
      const d = ((k - at + total + 2) % total) - 2; // -2..2, wraps around
      li.style.setProperty('--d', d);
      li.classList.toggle('on', d === 0);
      li.classList.toggle('far', Math.abs(d) > 1);
      const b = li.firstElementChild;
      b.setAttribute('aria-pressed', d === 0);
      b.tabIndex = small.matches && d ? -1 : 0;
    });
    $('#count').textContent = `${at + 1} of ${total}`;
  };
  roles.forEach((li, k) => {
    li.addEventListener('click', () => show(k));
    li.addEventListener('focusin', () => { if (!small.matches) show(k); });
    li.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && !small.matches) show(k); });
  });
  $('#prev').onclick = () => show(at - 1);
  $('#next').onclick = () => show(at + 1);
  let x = null, y = 0;
  stage.addEventListener('touchstart', e => { x = e.touches[0].clientX; y = e.touches[0].clientY; }, { passive: true });
  stage.addEventListener('touchend', e => {
    if (x === null || !small.matches) return;
    const dx = e.changedTouches[0].clientX - x, dy = e.changedTouches[0].clientY - y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) show(at + (dx < 0 ? 1 : -1));
    x = null;
  });
  small.addEventListener('change', () => show(at));
  show(at);
}

// Skills: one line per category, set like film credits
$('#wall').innerHTML = Object.entries(SKILLS).map(([name, list]) => `<li><h3>${name}</h3><p>${list
  .map(([i, label], n) => `<span style="--n:${n}"><i data-icon="${i}"></i>${label}</span>`).join(' ')}</p></li>`).join('');
fillIcons($('#wall'));

// Contact: the bulb switches on when you arrive
new IntersectionObserver((es, o) => {
  if (es[0].isIntersecting) { $('.contact').classList.add('lit'); o.disconnect(); }
}, { threshold: .35 }).observe($('.contact'));
