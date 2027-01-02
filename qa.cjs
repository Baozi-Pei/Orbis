// Serve only this checkout on loopback. Run with a local Playwright installation.
const {chromium} = require(process.env.POF_PLAYWRIGHT_MODULE || 'playwright');
const http=require('node:http'),path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict');
const server=http.createServer((req,res)=>{
 const file=path.resolve('.'+decodeURI(new URL(req.url,'http://localhost').pathname));
 if(!file.startsWith(process.cwd()+path.sep)||!fs.statSync(file,{throwIfNoEntry:false})?.isFile()){res.writeHead(404);return res.end()}
 const types={'.mp4':'video/mp4','.html':'text/html;charset=utf-8','.css':'text/css','.mjs':'text/javascript','.js':'text/javascript','.svg':'image/svg+xml','.webp':'image/webp','.json':'application/json','.png':'image/png'};
 res.setHeader('Content-Type',types[path.extname(file)]||'application/octet-stream');if(file.endsWith('.mp4')){
  const size=fs.statSync(file).size;
  res.setHeader('Accept-Ranges','bytes');
  if(req.headers.range){
   const start=Number(req.headers.range.split('=')[1].split('-')[0]);
   res.writeHead(206,{'Content-Range':'bytes '+start+'-'+(size-1)+'/'+size,'Content-Length':size-start});
   return fs.createReadStream(file,{start}).pipe(res);
  }
 }
 fs.createReadStream(file).pipe(res);
});
async function run(){
 const browser=await chromium.launch({headless:true,executablePath:process.env.POF_BROWSER_PATH||undefined});
 try{
  const base='http://127.0.0.1:'+server.address().port+'/';
  const setup=JSON.parse(fs.readFileSync('downloads.json')).assets[0].browser_download_url;
  for(const [width,height,lang,reduce] of [[1440,900,'zh',false],[3440,1440,'en',false],[390,844,'zh',false],[320,640,'en',true]]){
   const p=await browser.newPage({viewport:{width,height},reducedMotion:reduce?'reduce':'no-preference'});
   const errors=[];
   p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
   await p.route('https://api.github.com/**',r=>r.abort());
   await p.goto(base+'index.html?lang='+lang);
   assert.deepEqual(errors,[]);await p.waitForSelector('.file',{timeout:4000});
   assert.equal(await p.locator('.file').count(),4);
   assert.equal(await p.locator('#installer-download').getAttribute('href'),setup);
   assert.equal(await p.locator('tbody tr').count(),8);
   assert.equal(await p.locator('h1').textContent(),'Orbis');
   assert.equal(await p.evaluate(()=>document.body.scrollWidth),width);
   const signature=lang==='en'?'SUSTech · Planetary and Artificial Intelligence Lab':'南方科技大学 · 行星与人工智能实验室';
   assert.deepEqual(await p.locator('.institution').allInnerTexts(),[signature,signature]);
   assert.ok(await p.evaluate(()=>document.querySelector('.ridge').naturalWidth>1500));
   assert.deepEqual(await p.evaluate(()=>[...document.links].filter(a=>a.hash && a.pathname===location.pathname && !document.getElementById(a.hash.slice(1))).map(a=>a.hash)),[]);
   const before=await p.locator('.ridge').evaluate(el=>getComputedStyle(el).transform);
   await p.evaluate(()=>window.scrollTo({top:245,behavior:'instant'}));
   if(!reduce)await p.waitForFunction(initial=>getComputedStyle(document.querySelector('.ridge')).transform!==initial,before,{timeout:4000});
   else await p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
   const after=await p.locator('.ridge').evaluate(el=>getComputedStyle(el).transform);
   assert.equal(before===after,reduce);
   if(width<780){await p.locator('#toggle').click();assert.ok(await p.locator('nav').isVisible());await p.keyboard.press('Escape')}
   await p.locator('#language').click();
   if(reduce)assert.ok(await p.locator('#preview').evaluate(v=>v.paused));
   for(const tab of await p.locator('.tabs button').all()){
    const alreadySelected=await tab.getAttribute('aria-pressed')==='true';
    await tab.click();
    const movie=p.locator('#preview');
    assert.ok((await movie.getAttribute('src')).split('?')[0].endsWith(lang==='en'?'-zh.mp4':'-en.mp4'));
    await movie.evaluate(v=>v.scrollIntoView({behavior:'instant',block:'center'}));
    if(reduce && !alreadySelected){assert.ok(await movie.evaluate(v=>v.paused));await p.locator('#play').click()}
    await p.waitForFunction(()=>{const v=document.querySelector('#preview');return v.readyState>=2&&!v.paused&&v.currentTime>0&&v.duration===10},null,{timeout:6000});
    await p.locator('#play').click();
    assert.ok(await movie.evaluate(v=>v.paused));
    await p.locator('#seek').evaluate(s=>{s.value=7.6;s.dispatchEvent(new Event('input'))});
    await p.waitForFunction(()=>Math.abs(document.querySelector('#preview').currentTime-7.6)<.1);
    if(await tab.getAttribute('data-z')==='模型训练'){
     await p.locator('#video-language [data-lang='+lang+']').click();
     await p.waitForFunction(l=>{
      const v=document.querySelector('#preview');
      return v.currentSrc.includes('train-'+l+'.mp4')&&v.readyState>=2&&!v.seeking;
     },lang,{timeout:5000});
     assert.ok(await movie.evaluate(v=>v.paused&&Math.abs(v.currentTime-7.6)<.1));
     assert.equal(new URL(p.url()).searchParams.get('lang'),lang);
     await p.locator('#seek').evaluate(s=>{s.value=.7;s.dispatchEvent(new Event('input'))});
     await p.locator('#start-demo').click();
     await p.waitForFunction(()=>document.querySelector('#preview').currentTime>=2.2,null,{timeout:2000});
     await p.locator('#video-language [data-lang='+(lang==='en'?'zh':'en')+']').click();
     await p.waitForFunction(()=>{const v=document.querySelector('#preview');return v.readyState>=2&&!v.paused&&v.currentTime>=2.2},null,{timeout:4000});
    }else await p.locator('#play').click();
   }
   await p.locator('#screen').evaluate(el=>el.scrollIntoView({behavior:'instant',block:'start'}));
   if(!reduce)await p.waitForFunction(()=>document.querySelector('#screen').style.getPropertyValue('--scale')==='1.0000',null,{timeout:4000});
   await p.locator('#expand').click();
   await p.waitForFunction(()=>document.fullscreenElement?.id==='screen',null,{timeout:2500});
   await p.evaluate(()=>document.exitFullscreen());
   for(const i of [0,1,2]){
    await p.locator('.views button').nth(i).click();
    const active=p.locator('.mesh img[aria-hidden=false]');
    await active.evaluate(el=>el.decode());
    assert.equal(await active.getAttribute('src'),'assets/mesa-'+['base','relief','drape'][i]+'.webp');
    await p.locator('.sections button').nth(i).click();
    assert.ok((await p.locator('#angles').innerText()).includes(['9.2','10.3','9.5'][i]));
   }
   await p.locator('.sections button').nth(1).click();
   const area=p.locator('.cross-section');
   await area.click({position:{x:3,y:20}});
   assert.ok((await p.locator('output').innerText()).includes('-2912 m'));
   await p.keyboard.press('End');
   assert.ok((await p.locator('output').innerText()).includes('-2687 m'));
   await p.locator('.interpret summary').click();
   assert.ok(await p.locator('.interpret p').isVisible());
   assert.equal(await p.evaluate(()=>document.body.scrollWidth),width);
   assert.deepEqual(await p.locator('#packages .file').evaluateAll(links=>links.map(a=>a.href.split('/').pop())),['crater','terrain','statistics','figures'].map(key=>'orbis-'+key+'-0.4.10.zip'));
   const guide=await p.locator('nav a[data-manual]').evaluate(el=>el.href);
   assert.ok(guide.includes('guide-'+(lang==='en'?'zh':'en')));
   await p.goto(guide);
   assert.equal(await p.locator('section').count(),12);
   assert.equal(await p.evaluate(()=>document.body.scrollWidth),width);
   assert.deepEqual(errors,[]);
   console.log('ok',width,height,lang,reduce?'reduced':'parallax');await p.close();
  }
 }finally{await browser.close()}
}
server.listen(0,'127.0.0.1',()=>run().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close()));
