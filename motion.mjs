const unit = x => Number.isFinite(x) ? Math.min(1, Math.max(0, x)) : 0;

export function sceneMotion(scroll, height, narrow = false) {
 const depth = unit(scroll / Math.max(1, height));
 const travel = depth * Math.min(height || 0, 1050);
 return {landscape: travel * (narrow ? .19 : .36), wordmark: travel * (narrow ? .25 : .44)};
}

export function satellitePosition(degrees) {
 const angle = degrees * Math.PI / 180;
 return { x: 50 + 50 * Math.cos(angle), y: 50 + 50 * Math.sin(angle) };
}

export function readingProgress(scroll, height, viewport) {
 return height > viewport ? unit(scroll / (height - viewport)) : 0;
}

// Find the visible arc in the cropped, tilted ellipse. All measurements are
// taken at layout time so a flight needs only a small composited transform.
export function visibleArc({width, height, cx, cy, rx, ry, tilt, nav}) {
 const cos = Math.cos(tilt), sin = Math.sin(tilt);
 let start, end;
 for (let a = 180; a <= 297; a += .25) {
  const t = a * Math.PI / 180;
  const x = cx + rx * Math.cos(t) * cos - ry * Math.sin(t) * sin;
  const y = cy + rx * Math.cos(t) * sin + ry * Math.sin(t) * cos;
  if (x >= -12 && x <= width + 12 && y >= nav - 12 && y < height * .87) {
   start ??= a;
   end = a;
  }
 }
 return end > start ? [start, end] : [223, 248];
}

export function installMotion() {
 const hero = document.querySelector('.hero');
 if (!hero) return;
 const system = hero.querySelector('.hero-system');
 const stars = hero.querySelector('.sky');
 const surface = system.querySelector('img');
 const orbit = system.querySelector('.orbit');
 const satellite = orbit.querySelector('i');
 const title = hero.querySelector('.hero-content');
 const toggle = hero.querySelector('.motion-control');
 const reduced = matchMedia('(prefers-reduced-motion: reduce)');
 const narrow = matchMedia('(max-width: 720px)');
 toggle.hidden = false;
 let paused = reduced.matches;
 let active = true, frame = 0, previous = 0, elapsed = 0;
 let x = 0, y = 0, targetX = 0, targetY = 0;
 let height, rx, ry, arc, duration, lastScene = '';
 const label = () => {
  const zh = document.documentElement.lang.startsWith('zh');
  const text = paused ? (zh ? '播放动效' : 'Play motion') : (zh ? '暂停动效' : 'Pause motion');
  toggle.title = text;
  toggle.setAttribute('aria-label', text);
  toggle.dataset.paused = String(paused);
 };
 function measure() {
  height = hero.clientHeight;
  rx = orbit.clientWidth / 2;
  ry = orbit.clientHeight / 2;
  const tilt = new DOMMatrix(getComputedStyle(orbit).transform);
  arc = visibleArc({
   width:hero.clientWidth, height, rx, ry,
   cx: system.offsetLeft - system.offsetWidth / 2 + orbit.offsetLeft + orbit.offsetWidth / 2,
   cy: system.offsetTop + orbit.offsetTop + orbit.offsetHeight / 2,
   nav:document.querySelector('.site-header').offsetHeight,
   tilt:Math.atan2(tilt.b, tilt.a)
  });
  duration = Math.max(9500, Math.min(18000, (arc[1]-arc[0]) * rx * Math.PI / 3.4));
  lastScene = '';
 }
 function request() {
  if (!frame && !paused && active && !document.hidden) frame = requestAnimationFrame(paint);
 }
 function paint(now) {
  frame = 0;
  const dt = previous ? Math.min(80, now - previous) : 0;
  previous = now;
  elapsed += dt;
  const smooth = 1 - Math.exp(-dt / 165);
  x += (targetX - x) * smooth;
  y += (targetY - y) * smooth;
  const depth = unit(scrollY / height);
  const {landscape, wordmark} = sceneMotion(scrollY, height, narrow.matches);
  const intro = (1 - unit(elapsed / 1900)) ** 3;
  const scene = [scrollY,x.toFixed(3),y.toFixed(3),intro.toFixed(4)].join('/');
  if (lastScene !== scene) {
   // Keep the copy anchored while the near orbit, terrain and sky separate.
   stars.style.translate = (-x * 11) + 'px ' + (landscape * .38 - y * 8) + 'px';
   system.style.translate = (x * 24 + intro * 30) + 'px ' + (landscape + y * 17 + intro * 22) + 'px';
   surface.style.rotate = (depth * 7 + x * .85 - intro * 2.5) + 'deg';
   title.style.transform = 'translateY(' + wordmark * .09 + 'px)';
   orbit.style.translate = x * 17 + 'px ' + (y * 12 - depth * 30) + 'px';
   lastScene = scene;
  }
  placeSatellite((.32 + elapsed / duration) % 1);
  request();
 }
 function placeSatellite(phase) {
  const angle = arc[0] + (arc[1]-arc[0]) * phase;
  const {x:u,y:v} = satellitePosition(angle);
  const tangent = Math.atan2(ry * (u-50), -rx * (v-50));
  satellite.style.transform = 'translate3d(' + ((u-50)*rx/50) + 'px,' + ((v-50)*ry/50) + 'px,0) rotate(' + tangent + 'rad)';
  satellite.style.opacity = unit(Math.min(phase, 1-phase) * 12);

 }
 function sync() {
  cancelAnimationFrame(frame);
  previous = frame = 0;
  label();
  request();
 }
 function setPaused(value) {
  paused = value;
  if (paused && reduced.matches) {
   x = y = targetX = targetY = 0;
   system.style.translate = stars.style.translate = surface.style.rotate = '';
   title.style.transform = orbit.style.translate = '';
   placeSatellite(.5);
   lastScene = '';
  }
  sync();
 }
 hero.addEventListener('pointermove', event => {
  if (!paused && !narrow.matches && event.pointerType === 'mouse') {
   targetX = 2 * unit(event.clientX / innerWidth) - 1;
   targetY = 2 * unit(event.clientY / innerHeight) - 1;
  }
 });
 hero.addEventListener('pointerleave', () => { targetX = targetY = 0; });
 toggle.addEventListener('click', () => setPaused(!paused));
 reduced.addEventListener('change', () => setPaused(reduced.matches));
 document.addEventListener('visibilitychange', sync);
 new MutationObserver(label).observe(document.documentElement, {attributes:true, attributeFilter:['lang']});
 new IntersectionObserver(([entry]) => {
  active = entry.isIntersecting;
  sync();
 }).observe(hero);
 new ResizeObserver(() => {
  measure();
  if (narrow.matches) targetX = targetY = 0;
  if (paused) placeSatellite(.5);
  request();
 }).observe(hero);
 measure();
 label();
 request();
}
