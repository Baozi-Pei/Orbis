import { discoverRelease } from './release.mjs';
const one=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const header=one('header'), toggle=one('#toggle'), lang=one('#language'), preview=one('#preview');
const pick=(en,cn)=>zh?cn:en;
let zh=navigator.language.startsWith('zh'), index=0;
try{const saved=localStorage.getItem('pof-site-language');if(saved)zh=saved==='zh'}catch{}
const explicit=new URLSearchParams(location.search).get('lang');
if(['en','zh'].includes(explicit))zh=explicit==='zh';
const translations=all('[data-z]').map(el=>[el,el.textContent]);
const views=[
 ['annotate','label-home','Trace the rim of a Martian mesa, adjust a vertex and save the mask.','沿火星台地边缘勾画，调整顶点后保存掩膜。',
  [[0,'Trace the rim','沿边缘勾画'],[5.3,'Adjust a vertex','微调顶点'],[7.45,'Save the mask','保存掩膜']]],
 ['train','train','ECHO training replay. Green shows the reference outline and red shows the prediction.','ECHO 训练记录回放。绿色为人工标注，红色为模型预测。',
  [[0,'Start training','点击开始训练'],[2.2,'Track training loss','观察损失变化'],[4.5,'Compare the outlines','对照预测与标注'],[7.35,'Check peak validation Dice','回看验证集最高 Dice']]],
 ['predict','predict','Batch inference example with three CTX scenes. Red outlines show candidate mesas.','批量推理示例。依次处理三幅 CTX 影像，红线标出候选台地。',
  [[0,'Start the batch','开始批量推理'],[1.25,'Inspect the outlines','检查台地轮廓'],[4.1,'Track the queue','查看队列进度'],[8.2,'Open the results','查看结果']]],
 ['review','predict','Review example. Check the candidate against the original image before accepting it.','成果复核示例。对照原图核实台地边界，确认后查看下一个目标。',
  [[0,'Inspect the candidate','查看候选目标'],[1.9,'Check the source image','隐藏轮廓看原图'],[4.25,'Check the outline','核对轮廓'],[6.1,'Accept the candidate','确认目标'],[7.1,'Inspect the next one','检查下一个目标']]]
];
const tools=[
 ['crater','Crater','撞击坑分析','Detect craters, assess preservation and measure diameters.','检测圆形撞击坑，评估保存程度，统计坑径分布。','261 MB'],
 ['terrain','Terrain','地形分析','Enhance a DEM with CTX or HiRISE and inspect 3D relief.','超分重建 DEM，叠加光学影像，查看三维地形和高程剖面。','34 MB'],
 ['statistics','Statistics','空间统计','Compare density, orientation and spatial distribution.','比较地貌的空间分布、密度和方位。','1.4 KB'],
 ['figures','Figures','科研制图','Arrange figures and export editable vector graphics.','调整图件版式，导出可编辑的矢量图。','13 KB']
];
const benchmark=[['ECHO','74.60'],['SegFormer-B5','72.68'],['U-Net (R50)','69.06'],['U-Net++ (R50)','68.97'],['HRNet-W48 + OCR','68.31'],['DeepLabV3+ (R101)','67.64'],['MOMO (ViT-S/16)','66.16'],['DINOv3 (ViT-S/16)','64.14']];
one('tbody').innerHTML=benchmark.map(([model,v])=>'<tr><td>'+model+'</td><td>'+v+'%</td></tr>').join('');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const screenBox=one('#screen'),play=one('#play'),seek=one('#seek'),expand=one('#expand'),fallback=one('#fallback');
let inView=!('IntersectionObserver' in window),paused=reduced.matches,selected='';
const languages=one('#video-language'),startDemo=one('#start-demo');
const compactPlayer=matchMedia('(max-width:740px)');
function placeLanguages(){
 if(compactPlayer.matches||document.fullscreenElement===screenBox)expand.before(languages);
 else one('.workbench-tools').append(languages);
}
placeLanguages();
compactPlayer.addEventListener('change',placeLanguages);
document.addEventListener('fullscreenchange',placeLanguages);
function positionStart(){
 // Align the interactive button with the 1440 × 810 frame, including letterboxing.
 const w=preview.clientWidth,h=preview.clientHeight,k=Math.min(w/1440,h/810);
 Object.assign(startDemo.style,{
  left:(w/2+561*k)+'px',top:(h/2-362.5*k)+'px',transform:'translate(-50%,-50%)',
  width:242*k+'px',height:63*k+'px'
 });
}
new ResizeObserver(positionStart).observe(preview);
startDemo.onclick=()=>{
 if(index!==1)return;
 preview.currentTime=1.83;
 paused=false;
 inView=true;
 playback();
};
function updateControls(){
 const t=preview.currentTime||0;
 startDemo.hidden=index!==1||t>=2.2;
 const cue=views[index][4].filter(([at])=>at<=t).pop();
 one('#cue').textContent=pick(cue[1],cue[2]);
 seek.value=t;
 seek.style.setProperty('--played',Math.min(100,t*10)+'%');
 one('#stamp').textContent='0:'+String(Math.floor(t)).padStart(2,'0')+' / 0:10';
 const stopped=preview.paused;
 play.ariaLabel=stopped?pick('Play','播放'):pick('Pause','暂停');
 play.querySelector('path').setAttribute('d',stopped?'M6 4 20 12 6 20Z':'M6 5H9V19H6Z M15 5H18V19H15Z');
 expand.ariaLabel=document.fullscreenElement?pick('Exit fullscreen','退出全屏'):pick('Fullscreen','全屏');
}
function playback(){
 if(!paused && !document.hidden && (inView||document.fullscreenElement===screenBox)){
  preview.play().catch(()=>updateControls());
 }else preview.pause();
}
function show(i){
 const resume=i===index?preview.currentTime:0;
 index=i;
 const [name,chapter,enText,cnText]=views[i];
 const base='assets/workbench/'+name+'-'+pick('en','zh');
 all('.tabs button').forEach((el,k)=>el.setAttribute('aria-pressed',String(k===i)));
 preview.ariaLabel=one('#description').textContent=pick(enText,cnText);
 one('[data-lesson]').href='manual/guide-'+pick('en','zh')+'.html#'+chapter;
 seek.ariaLabel=pick('Video position in seconds','视频进度（秒）');
 fallback.textContent=pick('Open the MP4 file','打开 MP4 视频');
 if(selected!==base){
  selected=base;
  preview.pause();
  const version=name==='train'?'?v=start2':'';
  preview.poster=base+'.jpg'+version;
  fallback.hidden=true;
  preview.preload=resume?'auto':'none';
  fallback.href=preview.src=base+'.mp4'+version;
  preview.load();
  if(resume)preview.currentTime=resume;
 }
 updateControls();playback();
}
preview.muted=true;
play.onclick=preview.onclick=()=>{paused=!preview.paused;if(!paused)inView=true;playback()};
for(const event of ['play','pause','timeupdate','loadedmetadata','seeked'])preview.addEventListener(event,updateControls);
preview.onerror=()=>{fallback.hidden=false};
seek.oninput=()=>{preview.currentTime=Number(seek.value);updateControls()};
expand.onclick=async()=>{
 try{
  if(document.fullscreenElement)await document.exitFullscreen();
  else if(screenBox.requestFullscreen)await screenBox.requestFullscreen();
  else if(preview.webkitEnterFullscreen)preview.webkitEnterFullscreen();
  else window.open(preview.src,'_blank','noopener');
 }catch{fallback.hidden=false}
};
document.addEventListener('fullscreenchange',updateControls);
document.addEventListener('visibilitychange',playback);
reduced.addEventListener('change',()=>{paused=reduced.matches;playback()});
if('IntersectionObserver' in window){
 const watch=new IntersectionObserver(entries=>{
  inView=entries[entries.length-1].intersectionRatio>=.25;
  playback();
 },{threshold:[0,.25]});
 watch.observe(screenBox);
}
const surfaces=[
 ['HRSC/MOLA · 200 m grid · 3× vertical exaggeration','HRSC/MOLA · 200 米格网 · 垂直夸张 3 倍'],
 ['Orbis DEM SR · Model estimate · 3× vertical exaggeration','超分 DEM · 模型估算 · 垂直夸张 3 倍'],
 ['CTX on enhanced DEM · Estimated relief · 3× vertical exaggeration','CTX 叠加超分 DEM · 模型估算 · 垂直夸张 3 倍']
];
let surfaceIndex=2;
function surface(i){
 surfaceIndex=i;
 all('.views button').forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)));
 all('.mesh img').forEach((el,j)=>el.setAttribute('aria-hidden',String(i!==j)));
 one('#surface-note').textContent=pick(...surfaces[i]);
}
all('.views button').forEach((el,i)=>el.onclick=()=>surface(i));
// Interpolated HRSC/MOLA elevations in metres, west to east. The profile is independent of the SR preview.
const profiles=[{"y":580,"west":9.2,"east":5.5,"z":[-2892,-2890,-2889,-2887,-2885,-2881,-2877,-2873,-2869,-2865,-2860,-2855,-2850,-2844,-2839,-2833,-2827,-2821,-2814,-2806,-2798,-2789,-2780,-2771,-2762,-2753,-2745,-2736,-2726,-2716,-2706,-2696,-2686,-2674,-2664,-2653,-2643,-2632,-2620,-2613,-2607,-2600,-2593,-2586,-2581,-2576,-2571,-2566,-2560,-2558,-2556,-2554,-2552,-2551,-2554,-2557,-2560,-2563,-2567,-2570,-2573,-2576,-2580,-2584,-2589,-2594,-2600,-2605,-2611,-2616,-2621,-2626,-2631,-2636,-2641,-2645,-2650,-2655,-2660,-2664,-2668,-2672,-2677,-2681,-2685,-2689,-2693,-2696,-2700,-2703,-2706,-2709,-2712,-2715,-2718,-2720,-2723,-2726,-2728,-2731,-2733]},{"y":640,"west":10.3,"east":4.8,"z":[-2912,-2911,-2909,-2907,-2905,-2901,-2896,-2892,-2887,-2882,-2877,-2871,-2866,-2859,-2853,-2846,-2839,-2832,-2824,-2816,-2806,-2796,-2786,-2774,-2764,-2754,-2744,-2734,-2722,-2711,-2700,-2688,-2677,-2664,-2652,-2641,-2629,-2617,-2604,-2596,-2589,-2582,-2574,-2566,-2561,-2555,-2549,-2544,-2538,-2536,-2534,-2532,-2530,-2529,-2532,-2535,-2538,-2541,-2545,-2548,-2552,-2555,-2558,-2563,-2568,-2573,-2578,-2583,-2589,-2594,-2599,-2604,-2609,-2614,-2618,-2622,-2627,-2631,-2635,-2639,-2643,-2647,-2651,-2654,-2657,-2660,-2663,-2665,-2668,-2670,-2672,-2674,-2676,-2678,-2680,-2682,-2683,-2685,-2686,-2686,-2687]},{"y":720,"west":9.5,"east":2.3,"z":[-2927,-2926,-2924,-2923,-2921,-2918,-2914,-2910,-2906,-2902,-2896,-2891,-2886,-2880,-2875,-2868,-2862,-2855,-2848,-2841,-2831,-2822,-2813,-2803,-2794,-2785,-2776,-2766,-2756,-2746,-2737,-2727,-2717,-2706,-2697,-2687,-2677,-2668,-2657,-2650,-2643,-2636,-2629,-2621,-2615,-2609,-2603,-2597,-2591,-2588,-2585,-2581,-2578,-2575,-2576,-2576,-2577,-2578,-2579,-2580,-2581,-2581,-2582,-2585,-2588,-2591,-2594,-2598,-2601,-2605,-2608,-2612,-2615,-2619,-2621,-2624,-2627,-2629,-2632,-2634,-2636,-2639,-2641,-2643,-2645,-2646,-2648,-2649,-2650,-2651,-2651,-2652,-2653,-2653,-2654,-2654,-2655,-2655,-2654,-2653,-2652]}];
let sectionIndex=1;
const station=one('#station');
const pxY=h=>12+(-2500-h)*.30;
function transect(n){
 sectionIndex=n;
 const {y,z:profile,west,east}=profiles[n];
 all('.sections button').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===n)));
 one('#angles').textContent=pick('West '+west+'° · East '+east+'°','西侧 '+west+'° · 东侧 '+east+'°');
 one('.slice').setAttribute('transform','translate(0 '+(y-640)+')');
 one('#ground').setAttribute('d',profile.map((h,i)=>(i?'L':'M')+(150+8.2*i)+' '+pxY(h)).join(''));
 measure();
}
all('.sections button').forEach((button,i)=>button.onclick=()=>transect(i));
function measure(){
 const profile=profiles[sectionIndex].z;
 const i=Number(station.value), x=150+8.2*i, height=profile[i], y=pxY(height);
 all('.sample').forEach(el=>el.setAttribute('cx',x));
 one('.plot .sample').setAttribute('cy',y);
 one('#cursor').setAttribute('d','M'+x+' 147V'+y);
 const value=(i*.04).toFixed(2)+' km  ·  '+height+' m';
 one('.readout output').value=value;
 station.setAttribute('aria-valuetext',value);
}
station.oninput=measure;
const sampleArea=one('.cross-section');
function locate(e){
 const rect=sampleArea.getBoundingClientRect();
 station.value=Math.round(((e.clientX-rect.left)/rect.width*960-90)/8.2);
 measure();
}
sampleArea.addEventListener('pointerdown',e=>{if(e.button===0){e.preventDefault();sampleArea.setPointerCapture(e.pointerId);locate(e);station.focus({preventScroll:true})}});
sampleArea.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'||sampleArea.hasPointerCapture(e.pointerId))locate(e)});
function render(){
 document.documentElement.lang=pick('en','zh-CN');
 document.title=pick('Orbis — Planetary mapping for Windows','Orbis · 行星影像制图与地貌分析');
 lang.textContent=pick('中文','EN');
 languages.ariaLabel=pick('Language','语言');
 for(const el of languages.querySelectorAll('button'))el.setAttribute('aria-pressed',String(el.dataset.lang===pick('en','zh')));
 startDemo.ariaLabel=pick('Start the training demo','开始训练演示');
 for(const [el,en] of translations)el.textContent=pick(en,el.dataset.z);
 one('.skill-links .guide').href=pick('https://github.com/Baozi-Pei/Orbis/blob/main/skills/README.en.md','https://github.com/Baozi-Pei/Orbis/tree/main/skills');
 all('[data-manual]').forEach(el=>el.href='manual/'+(el.hash?pick('en.html','index.html'):pick('guide-en.html','guide-zh.html'))+el.hash);
 toggle.ariaLabel=pick('Menu','菜单'); one('.tabs').ariaLabel=pick('Workbench videos','工作台视频');
 one('#files').innerHTML=tools.map(([key,en,cn,desc,detail,size])=>'<a class="file" href="https://github.com/Baozi-Pei/Orbis/releases/download/extensions-0.4.10/orbis-'+key+'-0.4.10.zip"><div><strong>'+pick(en,cn)+'</strong><small>'+pick(desc,detail)+'</small></div><span class="bytes">'+size+'</span><svg aria-hidden="true"><use href="#down"/></svg></a>').join('');
 one('.views').ariaLabel=pick('Terrain layers','地形图层');
 station.ariaLabel=pick('Profile position','剖面位置');
 one('.sections').ariaLabel=pick('East–west profiles','东西向剖面');
 surface(surfaceIndex);transect(sectionIndex);
 show(index);
}
render();
function switchLanguage(chinese){
 if(zh===chinese)return;
 const before=screenBox.getBoundingClientRect().top;
 zh=chinese;
 const code=pick('en','zh');
 try{localStorage.setItem('pof-site-language',code)}catch{}
 const url=new URL(location.href);
 url.searchParams.set('lang',code);
 history.replaceState(history.state,'',url);
 render();
 if(inView&&!document.fullscreenElement)window.scrollBy({top:screenBox.getBoundingClientRect().top-before,behavior:'instant'});
}
lang.onclick=()=>switchLanguage(!zh);
for(const el of languages.querySelectorAll('button'))el.onclick=()=>switchLanguage(el.dataset.lang==='zh');
all('.tabs button').forEach((el,i)=>el.onclick=()=>{
 if(i===index){preview.currentTime=0;paused=false;playback();return}
 paused=reduced.matches;
 show(i);
});
function menu(state){header.classList.toggle('open',state);toggle.setAttribute('aria-expanded',String(state))}
toggle.onclick=()=>menu(!header.classList.contains('open'));
header.querySelectorAll('a').forEach(a=>a.onclick=()=>menu(false));
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
one('.prompt').onclick=async()=>{
 const note=one('.prompt span');
 try{await navigator.clipboard.writeText(one('#copy').textContent);note.textContent=pick('Copied','已复制')}
 catch{const range=document.createRange();range.selectNodeContents(one('#copy'));getSelection().removeAllRanges();getSelection().addRange(range);note.textContent=pick('Select Copy','请复制选中文字')}
 setTimeout(()=>note.textContent=pick('Copy research prompt',note.dataset.z),2400);
};
const motion=reduced,hero=one('#top'),globe=one('.vista');
const workbench=one('#workbench'),panel=one('#screen');
const precise=matchMedia('(hover:hover) and (pointer:fine)');
let frame=0, targetX=0,targetY=0, x=0, y=0;
const px=v=>v.toFixed(2)+'px';
function requestFrame(){if(!frame)frame=requestAnimationFrame(position)}
function position(){
 frame=0;
 if(document.hidden)return;
 const light=scrollY<hero.offsetHeight*.44;
 header.classList.toggle('light',light);
 header.classList.toggle('glass',scrollY>8);
 if(motion.matches)return;
 const distance=workbench.getBoundingClientRect().top+panel.offsetTop;
 const progress=Math.min(1,Math.max(0,(innerHeight-distance)/(innerHeight*.78)));
 const remaining=(1-progress)**2;
 panel.style.setProperty('--tilt',(remaining*7).toFixed(2)+'deg');
 panel.style.setProperty('--scale',(1-remaining*.066).toFixed(4));
 if(scrollY>hero.offsetHeight+20)return;
 const travel=Math.max(0,Math.min(scrollY,hero.offsetHeight));
 x+=(targetX-x)*.085;y+=(targetY-y)*.085;
 // Keep the nearer crest above the matching pixels in the distant panorama.
 globe.style.setProperty('--dx',px(x*2.8));
 globe.style.setProperty('--dy',px(travel*.19+y*1.8));
 globe.style.setProperty('--nx',px(x*7.2));
 globe.style.setProperty('--ny',px(travel*.19-Math.min(48,travel*.115)+y*1.8-Math.abs(x)*4));
 hero.style.setProperty('--title-y',px(travel*.052));
 if(Math.abs(targetX-x)+Math.abs(targetY-y)>.006)requestFrame();
}
hero.addEventListener('pointermove',e=>{
 if(motion.matches||!precise.matches||e.pointerType!=='mouse')return;
 targetX=1-2*e.clientX/innerWidth;targetY=1-2*e.clientY/innerHeight;requestFrame();
},{passive:true});
hero.addEventListener('pointerleave',()=>{targetX=targetY=0;requestFrame()});
addEventListener('scroll',requestFrame,{passive:true});
addEventListener('resize',requestFrame,{passive:true});
document.addEventListener('visibilitychange',requestFrame);
motion.addEventListener('change',requestFrame);position();
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>{if(entries[0].isIntersecting){one('.example').classList.add('visible');observer.disconnect()}},{threshold:.4});
 observer.observe(one('.example'));
}
function anchor(){
 const key=location.hash.slice(1);
 if(key==='comparison'||key==='about')one('#about').open=true;
 const route={workflow:1,tutorial:0,train:1,annotate:0,predict:2,project:3};
 if(Object.hasOwn(route,key)){show(route[key]);one('#workbench').scrollIntoView()}
 if(key==='comparison')one('#about').scrollIntoView();
}
addEventListener('hashchange',anchor);anchor();
function update(release){
 if(!release?.installer)return;
 const m=/^v?(\d+)\.(\d+)\.(\d+)$/.exec(release.version);
 if(!m||(+m[1]===0&&(+m[2]<4||(+m[2]===4&&+m[3]<10))))return;
 all('[data-version]').forEach(el=>el.textContent=release.version.replace(/^v/,''));
 one('#size').textContent=Math.round(release.installer.size/1e6)+' MB';
 all('[data-setup]').forEach(el=>el.href=release.installer.browser_download_url);
}
discoverRelease({onSnapshot:update}).then(update).catch(()=>{});
