import { discoverRelease } from './release.mjs';
const one=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const header=one('header'), toggle=one('#toggle'), lang=one('#language'), preview=one('#preview'), dialog=one('dialog');
const pick=(en,cn)=>zh?cn:en;
let zh=navigator.language.startsWith('zh'), index=0;
try{const saved=localStorage.getItem('pof-site-language');if(saved)zh=saved==='zh'}catch{}
const explicit=new URLSearchParams(location.search).get('lang');
if(['en','zh'].includes(explicit))zh=explicit==='zh';
const translations=all('[data-z]').map(el=>[el,el.textContent]);
const views=[
 ['tutorial-annotation.webp',null,'Trace the edge of a mesa and save the outline as a training mask. Tutorial image.','沿台地边缘勾画轮廓，保存为训练掩膜。图为教程示例。','annotation'],
 ['training.webp',null,'Compare predictions with reference labels during training. Earlier interface.','训练时对照人工标注与预测边界，检查模型漏掉的位置。图为早期界面。','training'],
 ['orbis-detection-en.png','orbis-detection.png','Review the image queue and examine the detected craters. Example project.','按图幅查看批量推理进度，检查撞击坑的位置。图为演示工程。','inference'],
 ['orbis-review-en.png','orbis-review.png','Check the outline against the source image before accepting a result. Example project.','回到原图核对轮廓，再决定是否保留这条结果。图为演示工程。','inference']
];
const tools=[
 ['crater','Crater','撞击坑分析','Detect craters, assess preservation and measure diameters.','检测圆形撞击坑，评估保存程度，统计坑径分布。','261 MB'],
 ['terrain','Terrain','地形分析','Drape imagery over 3D terrain and inspect elevation profiles.','在三维地形上叠加光学影像，查看高程剖面。','34 MB'],
 ['statistics','Statistics','空间统计','Compare density, orientation and spatial distribution.','比较地貌的空间分布、密度和方位。','1.4 KB'],
 ['figures','Figures','科研制图','Arrange figures and export editable vector graphics.','调整图件版式，导出可编辑的矢量图。','13 KB']
];
const benchmark=[['ECHO','74.60'],['SegFormer-B5','72.68'],['U-Net (R50)','69.06'],['U-Net++ (R50)','68.97'],['HRNet-W48 + OCR','68.31'],['DeepLabV3+ (R101)','67.64'],['MOMO (ViT-S/16)','66.16'],['DINOv3 (ViT-S/16)','64.14']];
one('tbody').innerHTML=benchmark.map(([model,v])=>'<tr><td>'+model+'</td><td>'+v+'%</td></tr>').join('');
function show(i){
 index=i;const [file,cn,enText,cnText]=views[i];
 all('.tabs button').forEach((el,k)=>el.setAttribute('aria-pressed',String(k===i)));
 preview.src='assets/'+(zh&&cn||file);
 if(document.readyState==='complete'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  preview.decode().then(()=>preview.animate([{opacity:.55,transform:'scale(1.012)'},{opacity:1,transform:'none'}],{duration:330,easing:'ease-out'})).catch(()=>{});
 }
 preview.alt=one('#description').textContent=pick(enText,cnText);
 one('[data-lesson]').href='manual/guide-'+pick('en','zh')+'.html#'+['label-home','train','predict','predict'][i];
}
function render(){
 document.documentElement.lang=pick('en','zh-CN');
 document.title=pick('Orbis — Planetary mapping for Windows','Orbis · 行星影像制图与地貌分析');
 lang.textContent=pick('中文','EN');
 for(const [el,en] of translations)el.textContent=pick(en,el.dataset.z);
 all('[data-manual]').forEach(el=>el.href='manual/'+(el.hash?pick('en.html','index.html'):pick('guide-en.html','guide-zh.html'))+el.hash);
 toggle.ariaLabel=pick('Menu','菜单'); one('#screen').ariaLabel=pick('Enlarge preview','放大预览'); one('dialog button').ariaLabel=pick('Close','关闭');
 one('#files').innerHTML=tools.map(([key,en,cn,desc,detail,size])=>'<a class="file" href="https://github.com/Baozi-Pei/Orbis/releases/download/extensions-0.4.10/orbis-'+key+'-0.4.10.zip"><div><strong>'+pick(en,cn)+'</strong><small>'+pick(desc,detail)+'</small></div><span class="bytes">'+size+'</span><svg aria-hidden="true"><use href="#down"/></svg></a>').join('');
 show(index);
}
render();
lang.onclick=()=>{zh=!zh;try{localStorage.setItem('pof-site-language',pick('en','zh'))}catch{}render()};
all('.tabs button').forEach((el,i)=>el.onclick=()=>show(i));
one('#screen').onclick=()=>{one('dialog img').src=preview.src;one('dialog img').alt=preview.alt;dialog.showModal()};
dialog.onclick=()=>dialog.close();
function menu(state){header.classList.toggle('open',state);toggle.setAttribute('aria-expanded',String(state))}
toggle.onclick=()=>menu(!header.classList.contains('open'));
header.querySelectorAll('a').forEach(a=>a.onclick=()=>menu(false));
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
one('#copy').onclick=async()=>{
 const note=one('.prompt span');
 try{await navigator.clipboard.writeText(one('#copy').textContent);note.textContent=pick('Copied','已复制')}
 catch{const range=document.createRange();range.selectNodeContents(one('#copy'));getSelection().removeAllRanges();getSelection().addRange(range);note.textContent=pick('Select Copy','请复制选中文字')}
 setTimeout(()=>note.textContent=pick('Example · click to copy',note.dataset.z),2400);
};
const motion=matchMedia('(prefers-reduced-motion: reduce)'),hero=one('#top'),globe=one('.vista');
const workbench=one('#workbench'),panel=one('#screen'),extensionSection=one('#extensions');
const precise=matchMedia('(hover:hover) and (pointer:fine)');
let frame=0, targetX=0,targetY=0, x=0, y=0;
const px=v=>v.toFixed(2)+'px';
function requestFrame(){if(!frame)frame=requestAnimationFrame(position)}
function position(){
 frame=0;
 if(document.hidden)return;
 const toolsRect=extensionSection.getBoundingClientRect();
 const light=scrollY<hero.offsetHeight*.44||(toolsRect.top<=32&&toolsRect.bottom>32);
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
