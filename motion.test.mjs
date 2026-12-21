import test from 'node:test';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { visibleArc, sceneMotion, readingProgress, satellitePosition } from './motion.mjs';
test('scene movement is bounded even outside the hero', () => {
 assert.deepEqual(sceneMotion(-100,900),sceneMotion(0,900));
 assert.deepEqual(sceneMotion(2000,900),sceneMotion(900,900));
 assert.equal(sceneMotion(0,900).landscape,0);
 assert.ok(sceneMotion(900,900).wordmark > sceneMotion(900,900).landscape);
});
test('narrow screens use a smaller motion range',()=>{
 assert.ok(sceneMotion(450,900,true).wordmark < sceneMotion(450,900,false).wordmark);
});
test('reading progress handles short pages and invalid geometry',()=>{
 assert.equal(readingProgress(100,500,800),0);
 assert.equal(readingProgress(200,1000,800),1);
 assert.equal(readingProgress(-10,1000,800),0);
 assert.equal(readingProgress(NaN,1000,800),0);
 assert.ok(Number.isFinite(sceneMotion(NaN,0).landscape));
});

test('the marker follows the elliptical track during entry and scroll', () => {
 for (let angle=222; angle<=262; angle++) {
  const {x,y} = satellitePosition(angle);
  assert.ok(Math.abs(Math.hypot(x-50,y-50)-50) < 1e-8);
  assert.ok(y < 17);
 }
});

test('navigation and accessibility references have unique destinations', () => {
 const page = readFileSync(new URL('./index.html', import.meta.url), 'utf8');
 const ids = [...page.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]);
 const destinations = new Set(ids);
 assert.equal(destinations.size, ids.length);
 for (const [,id] of page.matchAll(/(?:href="#|aria-(?:controls|labelledby)=")([^"]+)"/g)) {
  assert.ok(destinations.has(id), id);
 }
});

test('the cropped orbit has room to travel on mobile and desktop',()=>{
 for (const [width,height,diameter,cx,top,tilt] of [[1440,880,1843,1483,79,-12],[390,810,1260,455,437,-6]]) {
  const [start,end]=visibleArc({width,height,cx,cy:top+.44*diameter,rx:.54*diameter,ry:.48*diameter,tilt:tilt*Math.PI/180,nav:74});
  assert.ok(end-start > 20);
  assert.ok(start>180 && end<295);
 }
});
