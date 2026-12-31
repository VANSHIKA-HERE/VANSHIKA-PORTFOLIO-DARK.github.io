// Behaviour both versions share: icons, menu, active nav link, reveals, notices.
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
fillIcons();

// Mobile menu
{
  const btn = $('#menu-btn'), menu = $('#menu'), rest = [$('main')];
  const set = open => {
    menu.classList.toggle('open', open);
    menu.inert = !open;
    rest.forEach(el => { el.inert = open; });
    btn.setAttribute('aria-expanded', open);
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    btn.innerHTML = icon(open ? 'ui-x' : 'ui-menu');
    document.documentElement.classList.toggle('locked', open);
  };
  btn.onclick = () => set(!menu.classList.contains('open'));
  menu.addEventListener('click', e => { if (e.target.closest('a,button')) set(false); });
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.classList.contains('open')) { set(false); btn.focus(); }
  });
  matchMedia('(min-width: 761px)').addEventListener('change', e => { if (e.matches) set(false); });
  set(false);
}

// Highlight the nav link of the section on screen
{
  const links = $$('nav a[href^="#"], #menu a[href^="#"]').filter(a => a.hash !== '#home');
  const secs = $$('main > section[id]');
  const spy = () => {
    let now = '';
    secs.forEach(s => { if (s.getBoundingClientRect().top < innerHeight * .4) now = s.id; });
    links.forEach(a => a.hash === '#' + now ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  };
  addEventListener('scroll', spy, { passive: true });
  spy();
}

// Reveal on scroll. Children of [data-stagger] come in one after another.
{
  $$('[data-stagger]').forEach(p => [...p.children].forEach((c, n) => c.style.setProperty('--n', n)));
  const seen = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); }
  }), { threshold: .2, rootMargin: '0px 0px -6% 0px' });
  $$('.rv, [data-stagger]').forEach(el => seen.observe(el));
}

// Small notice at the bottom of the screen
const note = (() => {
  const el = $('#note');
  let timer;
  return text => {
    el.textContent = text;
    el.classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(() => el.classList.remove('show'), 4200);
  };
})();

// Until the PDF exists. When it does, replace the résumé buttons with
// <a href="resume.pdf">Résumé</a> and delete this block.
$$('[data-resume]').forEach(b => b.addEventListener('click', () => note('Résumé coming soon. Email me and I’ll send it over.')));

// Email links also copy the address, for people without a mail app. The address itself is never shown.
$$('a[href^="mailto:"]').forEach(a => a.addEventListener('click', () => {
  navigator.clipboard?.writeText(a.href.replace('mailto:', '')).then(() => note('Email address copied'), () => {});
}));
