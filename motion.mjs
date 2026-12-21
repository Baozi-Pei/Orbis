const unit = value => Number.isFinite(value) ? Math.min(1, Math.max(0, value)) : 0;

export function sceneMotion(scroll, height, narrow = false) {
 const depth = unit(scroll / Math.max(1, height));
 const distance = depth * (narrow ? 60 : 160);
 return { landscape: distance, wordmark: distance * 1.45 };
}

export function satellitePosition(degrees) {
 const angle = degrees * Math.PI / 180;
 return { x: 50 + 50 * Math.cos(angle), y: 50 + 50 * Math.sin(angle) };
}

export function readingProgress(scroll, height, viewport) {
 return height > viewport ? unit(scroll / (height - viewport)) : 0;
}

export function installMotion() {
 const hero = document.querySelector('.hero');
 if (!hero) return;
 const system = hero.querySelector('.hero-system');
 const surface = system.querySelector('img');
 const orbit = system.querySelector('.orbit');
 const satellite = orbit.querySelector('i');
 const title = hero.querySelector('.hero-content');
 const reduced = matchMedia('(prefers-reduced-motion: reduce)');
 const fine = matchMedia('(pointer: fine) and (hover: hover)');
 const narrow = matchMedia('(max-width: 720px)');
 let x = 0, y = 0, targetX = 0, targetY = 0;
 let frame = 0, previous = 0, height = hero.offsetHeight;
 let start = reduced.matches || scrollY > 0 ? null : performance.now();

 function request() {
  if (!frame && !reduced.matches) frame = requestAnimationFrame(paint);
 }

 function paint(now) {
  frame = 0;
  const k = 1 - Math.exp(-Math.min(64, now - previous) / 135);
  previous = now;
  x += (targetX - x) * k;
  y += (targetY - y) * k;
  const depth = unit(scrollY / height);
  const {landscape, wordmark} = sceneMotion(scrollY, height, narrow.matches);
  const entry = start === null ? 0 : (1 - unit((now - start) / 1550)) ** 3;
  if (!entry) start = null;

  // The photo turns inside the stationary lighting mask. The orbit is nearer the viewer.
  system.style.translate = x * 8 + 'px ' + (landscape + y * 6) + 'px';
  surface.style.rotate = (depth * 3 + x * .35 - entry * 1.2) + 'deg';
  title.style.transform = 'translateY(' + wordmark * .14 + 'px)';
  orbit.style.translate = x * 12 + 'px ' + (wordmark - landscape + y * 10) + 'px';
  orbit.style.rotate = (depth * 1.5 + y * .38) + 'deg';
  const point = satellitePosition((narrow.matches ? 251 : 232) + depth * 9 - entry * 7 + x * 1.5);
  satellite.style.left = point.x + '%';
  satellite.style.top = point.y + '%';
  if (depth < 1 && (entry || Math.abs(targetX - x) + Math.abs(targetY - y) > .002)) request();
 }

 function resetPointer() {
  targetX = targetY = 0;
  request();
 }
 hero.addEventListener('pointermove', event => {
  if (reduced.matches || narrow.matches || !fine.matches || event.pointerType !== 'mouse') return;
  targetX = 2 * unit(event.clientX / innerWidth) - 1;
  targetY = 2 * unit(event.clientY / innerHeight) - 1;
  request();
 });
 hero.addEventListener('pointerleave', resetPointer);
 window.addEventListener('blur', resetPointer);
 window.addEventListener('scroll', () => { if (scrollY <= height + innerHeight) request(); }, {passive:true});
 window.addEventListener('resize', () => { height = hero.offsetHeight; resetPointer(); });
 reduced.addEventListener('change', () => {
  cancelAnimationFrame(frame);
  frame = x = y = targetX = targetY = 0;
  start = null;
  system.style.translate = surface.style.rotate = title.style.transform = '';
  orbit.style.translate = orbit.style.rotate = satellite.style.left = satellite.style.top = '';
  request();
 });
 request();
}
