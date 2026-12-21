const {chromium} = require(process.env.POF_PLAYWRIGHT_MODULE || 'playwright');
const http=require('node:http'),path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict');
const server=http.createServer((req,res)=>{
 const p=path.resolve('.'+decodeURI(new URL(req.url,'http://localhost').pathname));
 if(!p.startsWith(process.cwd()+path.sep)||!fs.statSync(p,{throwIfNoEntry:false})?.isFile()){res.writeHead(404);res.end();return;}
 const types={'.html':'text/html; charset=utf-8','.mjs':'text/javascript','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp','.json':'application/json'};
 res.setHeader('Content-Type',types[path.extname(p)]||'application/octet-stream');
 fs.createReadStream(p).pipe(res);
});
server.listen(0,'127.0.0.1',async()=>{
 const root='http://127.0.0.1:'+server.address().port+'/';
 const browser=await chromium.launch({headless:true, executablePath:process.env.POF_BROWSER_PATH || undefined});
 try{
 const page=await browser.newPage({reducedMotion:'reduce',colorScheme:'light',viewport:{width:1440,height:900}});
 const errors=[];
 await page.route('**/*',r=>r.request().url().startsWith(root)?r.continue():r.abort());
 page.on('pageerror',e=>errors.push(e.message));
page.setDefaultTimeout(8000);
await page.goto(root+'index.html',{waitUntil:'networkidle'});
const sel=s=>page.locator(s);
const click=s=>sel(s).click();
const open=s=>sel(s).evaluate(el=>el.open);
assert.equal(await sel('#release-version').innerText(),JSON.parse(fs.readFileSync('downloads.json')).tag_name);
const selURL=await sel('#installer-download').getAttribute('href');
assert.ok(JSON.parse(fs.readFileSync('downloads.json')).assets.some(a=>a.browser_download_url===selURL));
for (const lang of ['zh','en']){
 if(!(await sel('html').getAttribute('lang')).startsWith(lang))await click('#language');
 assert.equal(await sel('#hero-title').textContent(),'Orbis');
 assert.equal(await sel('.optical-ranking tbody tr').count(),8);
 assert.equal(await sel('.guide').count(),5);
 assert.deepEqual(await sel('[data-field-guide]').evaluateAll(nodes=>nodes.map(a=>a.getAttribute('href'))),Array(3).fill('manual/guide-'+lang+'.html'));
 assert.deepEqual(await page.evaluate(()=>[...document.querySelectorAll('a[href^="#"]')].filter(a=>!document.getElementById(a.hash.slice(1))).map(a=>a.hash)),[]);
 for(const a of await sel('a[href^="manual/"]').all())assert.ok(fs.existsSync((await a.getAttribute('href')).split('#')[0]));
 for(const tab of await sel('.view-tabs button').all()){
  await tab.click();assert.equal(await tab.getAttribute('aria-selected'),'true');
  await sel('#product-image').evaluate(i=>i.decode());
 }
 await page.keyboard.press('Home');assert.equal(await sel('#tab-annotate').getAttribute('aria-selected'),'true');
 await click('#product-enlarge');assert.ok(await open('#image-dialog'));await click('#close-dialog');
 await click('.shortcuts a[href="#workflow"]');await sel('#workflow[open]').waitFor();await click('[data-preview]');await page.keyboard.press('Escape');
 await click('.desktop-nav a[href="#tutorial"]');await sel('#tutorial[open]').waitFor();
 for(const lesson of ['annotation','training','inference']){
  await click('[data-lesson="'+lesson+'"]');await click('#tutorial-play');
  await sel('#tutorial-dialog iframe').waitFor();assert.ok(await open('#tutorial-dialog'));
  assert.match(await sel('#tutorial-dialog iframe').getAttribute('src'),new RegExp('chapter='+lesson+'&lang='+lang));
  await page.frameLocator('#tutorial-dialog iframe').locator('body').waitFor({state:'attached'});
  await click('#tutorial-dismiss');await sel('#tutorial-dialog iframe').waitFor({state:'detached'});
 }
 await page.evaluate(()=>document.querySelectorAll('.guide').forEach(d=>d.open=true));
 for (let width of [320,375,390,600,768,1024,1280,1440,1920]){
  await page.setViewportSize({width,height:800});
  const wide=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
  if(wide)console.log({lang,width,wide});
  assert.equal(wide,0);
 }
 await page.evaluate(()=>document.querySelectorAll('.guide').forEach(d=>d.open=false));
 await page.setViewportSize({width:390,height:844});await click('.menu-button');await click('#mobile-nav a[href="#about"]');await sel('#about[open]').waitFor();assert.ok(await sel('#mobile-nav').isHidden());
 await page.setViewportSize({width:1440,height:900});
 console.log(lang,'navigation, screenshots, downloads, lessons, breakpoints OK')
}
await page.goto(root+'index.html#comparison');await sel('#comparison[open]').waitFor();
await page.goto(root+'index.html',{waitUntil:'networkidle'});
await page.evaluate(()=>scrollTo(0,0));
await page.emulateMedia({reducedMotion:'no-preference'});
const marker=()=>sel('.orbit i').evaluate(i=>i.getBoundingClientRect().x);
await page.waitForTimeout(2100);
const first=await marker();await page.waitForTimeout(650);
assert.ok((await marker())-first>6,'continuous orbital motion');
await click('.motion-control'); const still=await marker(); await page.waitForTimeout(200);assert.equal(still,await marker());
await click('.motion-control');await page.mouse.move(680,340);await page.mouse.move(1070,345,{steps:3});await page.waitForTimeout(370);
const pos=()=>sel('.hero-system').evaluate(n=>n.style.translate);
console.log('mouse',await pos());assert.ok(parseFloat(await pos())>6);const before=await pos();await page.mouse.wheel(0,350);await page.waitForTimeout(420);console.log('scroll',await pos());assert.notEqual(before,await pos());
await page.emulateMedia({reducedMotion:'reduce'});await page.waitForTimeout(100);assert.equal(await pos(),'');assert.deepEqual(errors,[]);for (const path of ['manual/index.html','manual/en.html']) {
 const response=await page.goto(root+path,{waitUntil:'networkidle'});
 assert.ok(response.ok());
}
assert.deepEqual(errors,[]);
for (const lang of ['zh','en']) {
 await page.goto(root+'manual/guide-'+lang+'.html');
 assert.equal(await sel('section').count(),18);
 assert.deepEqual(await page.evaluate(()=>[...document.links].filter(a=>a.hash&&!document.getElementById(a.hash.slice(1))).map(a=>a.href)),[]);
 await sel('.shot img').evaluateAll(imgs=>Promise.all(imgs.map(img=>{img.loading='eager';return img.decode()})));
 for (const width of [320,390,768,1024,1440]){
  await page.setViewportSize({width,height:850});
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),lang+' guide overflow '+width);
  if(width<951)await click('.menu');
  await click('nav [href="#profile"]');
  assert.ok(page.url().endsWith('#profile'));
  await click('#profile .shot');
  await sel('dialog[open] img').evaluate(img=>img.decode());
  await page.keyboard.press('Escape');
  await sel('dialog[open]').waitFor({state:'detached'});
  if(width<951)await page.evaluate(()=>window.scrollTo(0,0));
 }
 await click('.lang');
 assert.ok(page.url().endsWith('guide-'+(lang==='zh'?'en':'zh')+'.html#profile'));
}
assert.deepEqual(errors,[]);
// Reproduce the 4K desktop at 150% Windows scaling with an empty image cache.
const hidpi=await browser.newPage({viewport:{width:2536,height:1290},deviceScaleFactor:1.5,locale:'en'});
const requests=[];
await hidpi.route('**/*',route=>{
 const url=route.request().url();
 if (url.includes('/assets/mars-viking')) requests.push(url);
 return url.startsWith(root) ? route.continue() : route.abort();
});
await hidpi.goto(root+'index.html',{waitUntil:'domcontentloaded'});
const source=await hidpi.locator('.hero-image img').evaluate(async img=>{
 await img.decode();
 return img.currentSrc;
});
assert.ok(source.endsWith('/mars-viking-6787.jpg'),source);
assert.deepEqual(requests,[source], 'preload and img should fetch one matching resolution');
await hidpi.close();
console.log('PASS');
 } catch (e) {console.error(e); process.exitCode=1;} finally { await browser.close();server.close(); }
});
