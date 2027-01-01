const $ = s => document.querySelector(s);
const slug = p => p.slug || p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
const repo = p => p.repo.startsWith('http') ? p.repo : window.GITHUB + p.repo;
const pad = n => String(n).padStart(2, '0');
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
// Display order: move a name up to show it earlier in its category
const ORDER = [
  'Slotwise', 'Flexity', 'SEMIS', 'Usage Metering & Billing',                                          // Backend
  'AuditShield', 'Hookline', 'Dependency Compass', 'SOC Home Lab', 'Splunk BOTS v1', 'WAF Homelab',     // Cybersecurity
];
// A different picture for the project card only
const COVER = { 'AuditShield': 'auditshield-login.webp' };
// Project categories: any project not listed here counts as Backend.
// To make a new category, add a line: 'Name': ['Project name'],
const GROUPS = {
  'Cybersecurity': ['Hookline', 'Dependency Compass', 'WAF Homelab', 'SOC Home Lab', 'Splunk BOTS v1', 'AuditShield'],
  'Apps': ['IndoStays'],
};
const rank = p => (ORDER.indexOf(p.name) + 1) || 99;
const P = [...window.PROJECTS].sort((a, b) => rank(a) - rank(b));
const kind = p => p.category || Object.keys(GROUPS).find(g => GROUPS[g].includes(p.name)) || 'Backend';
const text = p => p.tagline || (window.SIMPLE?.[p.name] || [p.desc])[0];
const pic = p => 'assets/img/projects/' + p.img;

const cap = $('#cap'), work = $('#work');
const pcats = ['Backend', ...Object.keys(GROUPS).filter(g => g !== 'Backend')];
P.forEach(p => { if (!pcats.includes(kind(p))) pcats.push(kind(p)); });
let pcat = 'Backend', list = P, slabs = [];
const chips = (items, on, count) => items.map(t => `<button data-c="${t}" aria-pressed="${t === on}">${t}${count ? ` <small>${count(t)}</small>` : ''}</button>`).join('');

function projects() {
  list = P.filter(p => kind(p) === pcat);
  $('#ptabs').innerHTML = chips(pcats, pcat, t => P.filter(p => kind(p) === t).length);
  $('#slabs').innerHTML = list.map(p => `<a class="slab" href="#/work/${slug(p)}" aria-label="${p.name}"><img src="${COVER[p.name] ? 'assets/img/projects/' + COVER[p.name] : pic(p)}" alt=""></a>`).join('');
  slabs = [...document.querySelectorAll('.slab')];
  work.style.height = `${(list.length - 1) * 60 + 100}vh`;
}
projects();

// The spiral: large cards on a gentle curve, driven by scrolling
let pos = 0, shown = -1, timer;
$('#ptabs').onclick = e => {
  const b = e.target.closest('button');
  if (!b) return;
  pcat = b.dataset.c; pos = 0; shown = -1; projects(); lenis?.resize(); go(work.getBoundingClientRect().top + scrollY);
};
function spiral(dt) {
  const w = $('#stage').clientWidth, h = $('#stage').clientHeight, phone = w < 760;
  const target = Math.max(0, Math.min(list.length - 1, -work.getBoundingClientRect().top / (innerHeight * .6)));
  pos = still ? target : pos + (target - pos) * (1 - Math.exp(-dt / .17));
  const cw = phone ? w * .9 : Math.min(w * .56, h * (h < 520 ? .85 : 1.05)), ch = cw * .625;
  const cx = phone ? w / 2 : w * .04 + cw / 2, cy = phone ? h * .36 : h / 2 + (h < 520 ? 44 : 24);
  slabs.forEach((el, i) => {
    const d = i - pos;
    el.style.visibility = Math.abs(d) < 2.2 ? 'visible' : 'hidden';
    el.style.width = cw + 'px'; el.style.height = ch + 'px';
    el.style.opacity = Math.max(.25, 1 - Math.abs(d) * .45);
    el.style.transform = `translate3d(${cx - cw / 2 - Math.min(d * d, 4) * cw * .07}px,${cy - ch / 2 + d * ch * 1.1}px,${-Math.abs(d) * 220}px) rotateY(${-.1 - d * .18}rad) rotate(${d * .04}rad)`;
  });
  cap.style.cssText = phone ? '' : `left:${w * .04 + cw + 48}px;top:${cy - 100}px;bottom:auto`;
  const n = Math.round(pos);
  if (n !== shown) {
    shown = n; cap.classList.add('out'); clearTimeout(timer);
    timer = setTimeout(() => {
      const p = list[n]; $('#cm').textContent = `${pad(n + 1)} / ${kind(p)}`; $('#ct').textContent = p.name; $('#cx').textContent = text(p);
      cap.href = '#/work/' + slug(p); cap.classList.remove('out');
    }, 220);
  }
}

function project(i) {
  const p = P[i], next = P[(i + 1) % P.length], [what, why] = window.SIMPLE?.[p.name] || [p.desc, ''];
  $('#project').innerHTML = `<a class="mono" href="#/">← All projects</a><br><br>
  <div class="case"><div class="glass"><div class="top mono"><span>${pad(i + 1)} / ${kind(p)}</span></div><h2>${p.name}</h2><p>${text(p)}</p>
    <dl><dt>Built with</dt><dd>${(p.tags || []).join(', ')}</dd></dl>
    <p class="links">${p.live ? `<a href="${p.live}" target="_blank" rel="noopener">Try it live</a>` : ''}<a href="${repo(p)}" target="_blank" rel="noopener">Code on GitHub</a></p></div>
  <a class="shot" href="${pic(p)}" target="_blank"><img src="${pic(p)}" alt="${p.name} screenshot"></a></div>
  <div class="over"><h3>${p.decision || what}</h3><div><p>${p.problem || why || p.desc}</p>${(p.built || []).map(b => `<p>${b}</p>`).join('')}</div></div>
  <a class="next" href="#/work/${slug(next)}"><span class="mono">Up next</span><strong>${next.name}</strong></a>`;
}

// Certificates: the list lives in certs-data.js (newest is shown first automatically)
const when = x => Date.parse('1 ' + x.date) || 0;
const ALL = [...window.CERT_LIST].sort((a, b) => when(b) - when(a));
const cats = [...new Set(window.CERT_LIST.map(x => x.category))];
const src = x => 'assets/img/certs/' + x.img;
const certsEl = $('#certs'), dialog = $('#cview');
const STEP = .4; // screen heights of scrolling per certificate
let cat = cats[0], certs = [], books = [], cpos = 0, active = -1;

const months = x => { const d = new Date(x); return d.getFullYear() * 12 + d.getMonth(); };
function ruler() {
  const dated = ALL.filter(when);
  if (!dated.length) return;
  const first = months(when(dated[dated.length - 1])), last = months(when(dated[0]));
  $('#ruler').innerHTML = Array.from({ length: last - first + 1 }, (_, i) => {
    const m = first + i, d = new Date(Math.floor(m / 12), m % 12);
    return `<li data-m="${m}" class="${certs.some(x => when(x) && months(when(x)) === m) ? 'has' : ''}">${d.toLocaleString('en', { month: 'short' })}<br>${String(d.getFullYear()).slice(2)}</li>`;
  }).join('');
}

function buildCerts() {
  certs = ALL.filter(x => x.category === cat);
  $('#tabs').innerHTML = chips(cats, cat, t => ALL.filter(x => x.category === t).length);
  $('#books').innerHTML = certs.map((x, i) => `<button class="book" data-i="${i}" aria-label="${x.name}"><img src="${src(x)}" alt="" loading="lazy"></button>`).join('');
  books = [...document.querySelectorAll('.book')];
  certsEl.style.height = `${(certs.length - 1) * STEP * 100 + 100}vh`;
  active = -1; ruler();
}

const certTop = () => certsEl.getBoundingClientRect().top + scrollY;
const toCert = (i, smooth = true) => go(certTop() + Math.max(0, Math.min(certs.length - 1, i)) * innerHeight * STEP, smooth);

// The diagonal row of certificates, moved by scrolling
function row(dt) {
  const w = $('#cstage').clientWidth, h = $('#cstage').clientHeight, phone = w < 760;
  const target = Math.max(0, Math.min(certs.length - 1, -certsEl.getBoundingClientRect().top / (innerHeight * STEP)));
  cpos = still ? target : cpos + (target - cpos) * (1 - Math.exp(-dt / .14));
  const cw = phone ? w * .72 : Math.min(w * .38, h * (h < 520 ? .54 : .62)), ch = cw * .75;
  const cx = w * (phone ? .48 : .46), cy = h * (phone ? .45 : h < 520 ? .52 : .5);
  books.forEach((el, i) => {
    const o = i - cpos, a = Math.max(0, 1 - Math.abs(o));
    el.style.visibility = o > -1.4 && o < 5 ? 'visible' : 'hidden';
    el.style.width = cw + 'px'; el.style.height = ch + 'px';
    el.style.opacity = o < 0 ? Math.max(0, 1 + o * 1.35) : 1;
    el.style.zIndex = 100 - i;
    el.style.transform = `translate3d(${cx - cw / 2 + o * cw * (o < 0 ? 1 : phone ? .34 : .5)}px,${cy - ch / 2 - o * cw * .13}px,${(-o * .55 + a * .18) * cw}px) rotateY(${-40 + a * 24}deg) rotate(${-9 + a * 6}deg)`;
  });
  const tag = $('#ctag');
  tag.style.left = `${Math.max(16, cx - cw * .52)}px`;
  tag.style.top = `${cy - ch * .64}px`;
  tag.style.opacity = Math.abs(cpos - Math.round(cpos)) < .3 ? 1 : 0;
  const n = Math.round(cpos);
  if (n !== active && certs[n]) {
    active = n; const x = certs[n];
    $('#chand').textContent = x.org;
    $('#cmeta').textContent = `${pad(n + 1)} / ${pad(certs.length)} · ${x.category} · ${x.date}`;
    $('#ctitle').textContent = x.name;
    document.querySelectorAll('#ruler li').forEach(li => li.classList.toggle('on', when(x) && +li.dataset.m === months(when(x))));
  }
}

function openCert(x) {
  $('#vimg').src = src(x); $('#vimg').alt = x.name + ' certificate';
  $('#vname').textContent = x.name;
  $('#vmeta').textContent = `${x.org} · ${x.date} · ${x.category}`;
  $('#vver').hidden = !x.url; if (x.url) $('#vver').href = x.url;
  $('#vfull').href = src(x);
  dialog.showModal(); lenis?.stop();
}
dialog.onclose = () => lenis?.start();
dialog.onclick = e => { if (e.target === dialog) dialog.close(); };
$('#vclose').onclick = () => dialog.close();
$('#books').onclick = e => { const b = e.target.closest('.book'); if (!b) return; const i = +b.dataset.i; Math.abs(i - cpos) < .5 ? openCert(certs[i]) : toCert(i); };
$('#copen').onclick = () => openCert(certs[active]);
$('#prev').onclick = () => toCert(Math.round(cpos) - 1);
$('#next').onclick = () => toCert(Math.round(cpos) + 1);
addEventListener('keydown', e => {
  if (view !== 'certs' || dialog.open) return;
  if (e.key === 'ArrowRight') toCert(Math.round(cpos) + 1);
  if (e.key === 'ArrowLeft') toCert(Math.round(cpos) - 1);
});
const redraw = () => { cpos = 0; buildCerts(); lenis?.resize(); go(certTop()); };
$('#tabs').onclick = e => { const b = e.target.closest('button'); if (b) { cat = b.dataset.c; redraw(); } };
buildCerts();

// Smooth scrolling (falls back to normal scrolling if the library does not load)
const lenis = window.Lenis && !still ? new Lenis({ lerp: .085 }) : null;
const go = (y, smooth) => lenis ? lenis.scrollTo(y, { immediate: !smooth, force: true }) : scrollTo({ top: y, behavior: smooth && !still ? 'smooth' : 'auto' });

// Pages
const nav = $('#pillnav');
let view;
function route() {
  const [, a, b] = location.hash.split('/');
  const i = a === 'work' ? P.findIndex(p => slug(p) === b) : -1;
  view = i >= 0 ? 'project' : a === 'about' ? 'about' : a === 'certificates' ? 'certs' : 'work';
  if (i >= 0) project(i);
  $('#hero').hidden = view !== 'work';
  for (const v of ['work', 'project', 'about', 'certs']) $('#' + v).hidden = v !== view;
  const tab = view === 'about' || view === 'certs' ? view : 'work';
  $('#pill').style.translate = { work: '0', about: '100%', certs: '200%' }[tab];
  nav.querySelectorAll('[data-n]').forEach(x => x.classList.toggle('on', x.dataset.n === tab));
  $('#menu').classList.remove('on'); $('#menu').inert = true;
  if (dialog.open) dialog.close();
  lenis?.resize();
  const top = el => el.getBoundingClientRect().top + scrollY;
  if (b === 'contact') go(top($('#contact')));
  else if (view === 'work' && location.hash) go(top(work), true);
  else go(0);
}
addEventListener('hashchange', route);
$('#burger').onclick = () => { const on = $('#menu').classList.toggle('on'); $('#menu').inert = !on; $('#burger').setAttribute('aria-expanded', on); };

// Drifting snow that moves away from the pointer
const cv = $('#snow'), g = cv.getContext('2d'), flakes = Array.from({ length: 130 }, () => [Math.random(), Math.random(), Math.random() * 1.6 + .4]);
let mx = -999, my = -999;
addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; });
function snow(dt) {
  if (cv.width !== innerWidth || cv.height !== innerHeight) { cv.width = innerWidth; cv.height = innerHeight; }
  g.clearRect(0, 0, cv.width, cv.height); g.fillStyle = '#ffffff80';
  for (const f of flakes) {
    if (!still) f[1] = (f[1] + dt * f[2] * .012) % 1;
    let x = f[0] * cv.width, y = f[1] * cv.height; const dx = x - mx, dy = y - my, d = Math.hypot(dx, dy);
    if (d < 90) { x += dx / d * (90 - d); y += dy / d * (90 - d); }
    g.beginPath(); g.arc(x, y, f[2], 0, 7); g.fill();
  }
}
let last = performance.now();
(function loop(now = last) {
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  lenis?.raf(now);
  if (view === 'work') {
    spiral(dt);
    // the home screen melts into the projects as you scroll
    const k = Math.max(0, 1 - scrollY / (innerHeight * .9));
    document.querySelectorAll('.hero .front, .hero .marq, .hero .calm').forEach(e => e.style.opacity = still ? 1 : k);
  }
  if (view === 'certs') row(dt);
  snow(dt);
  nav.classList.toggle('off', view === 'work' && $('#hero').getBoundingClientRect().bottom > 90);
  requestAnimationFrame(loop);
})();
route();
