// Project filter tabs
document.querySelectorAll('.tabs button').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('.tabs button').forEach(x => x.classList.toggle('on', x === b));
  const f = b.dataset.f;
  document.querySelectorAll('.proj').forEach(p => p.classList.toggle('hide', f !== 'all' && !p.dataset.cat.split(' ').includes(f)));
}));

// Hairline under the nav once you scroll
const nav = document.querySelector('.nav');
const onScroll = () => nav && nav.classList.toggle('scrolled', scrollY > 8);
addEventListener('scroll', onScroll, { passive: true }); onScroll();

// Gentle fade-in as sections enter the screen
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
} else document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
// Safety net: never leave a section invisible, whatever happens above
setTimeout(() => document.querySelectorAll('.reveal').forEach(el => el.classList.add('in')), 4000);

// Warm the browser cache for the 3D page: once the home page has loaded, quietly fetch the CAD models
addEventListener('load', () => setTimeout(() => {
  if (navigator.connection && navigator.connection.saveData) return;
  const files = ['viewer.js?v=7', 'models/fpv-drone.glb',
  'models/l1-body-lower.glb',
  'models/l1-body-upper.glb',
  'models/l1-bulkhead.glb',
  'models/l1-coupler.glb',
  'models/l1-fin.glb',
  'models/l1-motor-mount.glb',
  'models/l1-nose-cone.glb',
  'models/l1-ring-lower.glb',
  'models/l1-ring-middle.glb',
  'models/l1-ring-upper.glb'];
  files.forEach(href => { const l = document.createElement('link'); l.rel = 'prefetch'; l.href = href; document.head.appendChild(l); });
}, 1500));

// Hero reel: some phones (low power mode, in-app browsers) block autoplay, so nudge it and retry on the first tap
(function () {
  var v = document.querySelector('.reel video');
  if (!v) return;
  v.muted = true; v.setAttribute('muted', '');
  var go = function () { var p = v.play(); if (p && p.catch) p.catch(function () {}); };
  go();
  ['touchstart', 'pointerdown', 'scroll'].forEach(function (ev) { addEventListener(ev, function once() { if (v.paused) go(); removeEventListener(ev, once); }, { passive: true }); });
})();
