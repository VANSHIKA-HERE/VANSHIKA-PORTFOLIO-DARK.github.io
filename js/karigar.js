// Karigar placeholder screens. To swap in a real screenshot, put the file in
// img/ and set it here, for example: SHOTS.services = 'img/karigar-services.webp'
const SHOTS = {};

const KARIGAR = {
  role: ['I am here to', `
    <div class="k-role on"><i data-icon="k-search"></i><b>Find workers</b><span>I need help with services</span></div>
    <div class="k-role"><i data-icon="k-hammer"></i><b>Look for work</b><span>I want to offer my services</span></div>
    <div class="k-btn k-foot">Continue</div>`],
  services: ['Find a service', `
    <div class="k-field"><i data-icon="k-search"></i>Search services</div>
    <div class="k-grid">${[['zap', 'Electrician'], ['wrench', 'Plumber'], ['hammer', 'Carpenter'], ['spark', 'Cleaning'], ['car', 'Mechanic'], ['roller', 'Painter']]
      .map(([i, t]) => `<div${t === 'Plumber' ? ' class="on"' : ''}><i data-icon="k-${i}"></i><b>${t}</b></div>`).join('')}</div>`],
  plumbing: ['What needs fixing?', `
    <div class="k-list">${['Tap repair', 'Leakage repair', 'Bathroom fitting', 'Blockage removal', 'Pipe fitting', 'Water tank cleaning']
      .map((t, n) => `<div${n ? '' : ' class="on"'}>${t}<i data-icon="k-chev"></i></div>`).join('')}</div>`],
  signup: ['Create account', `
    <div class="k-two"><div class="on">Customer</div><div>Worker</div></div>
    <div class="k-field">Name</div><div class="k-field">Email</div><div class="k-field">Password</div>
    <div class="k-btn">Create account</div>`],
  login: ['Welcome back', `
    <div class="k-field">Email</div><div class="k-field">Password</div>
    <div class="k-btn">Log in</div>`]
};

function drawPhone(el, name) {
  const [title, body] = KARIGAR[name];
  el.setAttribute('role', 'img');
  el.setAttribute('aria-label', `Karigar app screen: ${title}`);
  el.innerHTML = SHOTS[name]
    ? `<img src="${SHOTS[name]}" alt="">`
    : `<div class="k-screen" aria-hidden="true"><em>Karigar</em><strong>${title}</strong>${body}</div>`;
  fillIcons(el);
}
document.querySelectorAll('[data-screen]').forEach(el => drawPhone(el, el.dataset.screen));
