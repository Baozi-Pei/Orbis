
const zoom=document.querySelector('dialog'),large=zoom.querySelector('img');
document.querySelectorAll('.shot').forEach(b=>b.onclick=()=>{large.src=b.firstElementChild.src;large.alt=b.firstElementChild.alt;zoom.showModal();zoom.scrollTo(0,0)});
zoom.onclick=()=>zoom.close();
const nav=document.querySelector('nav'), links=[...nav.querySelectorAll('a[href^="#"]')], sections=[...document.querySelectorAll('#practice,section')];
let last=null;
function highlight(){let current=sections.filter(s=>s.getBoundingClientRect().top<innerHeight*.32).pop();let next=links.find(a=>a.hash==='#'+(current?current.id:'start'));if(next===last)return;if(last)last.classList.remove('on');next.classList.add('on');last=next;if(innerWidth>950){const r=next.getBoundingClientRect();if(r.top<20||r.bottom>innerHeight-20)nav.scrollTop+=r.top-innerHeight*.4}}
addEventListener('scroll',highlight,{passive:true});addEventListener('load',highlight);

const menu=nav.querySelector('.menu');
function expand(on){
 nav.classList.toggle('open',on);
 menu.setAttribute('aria-expanded',String(on));
}
menu.onclick=()=>expand(!nav.classList.contains('open'));
document.querySelector('.top').onclick=()=>{expand(true);nav.scrollTop=0;nav.scrollIntoView();menu.focus()};
links.forEach(a=>a.onclick=()=>expand(false));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!zoom.open)expand(false)});
const lang=nav.querySelector('.lang'), base=lang.getAttribute('href');
lang.onclick=()=>{lang.href=base+location.hash;try{localStorage.setItem('pof-site-language',document.documentElement.lang==='en'?'zh':'en')}catch{}};

const film=document.querySelector('#practice video');
const chapters=[...document.querySelectorAll('[data-at]')];
function markChapter(){
 const active=chapters.filter(button=>film.currentTime>=Number(button.dataset.at)).pop();
 for(const button of chapters)button.setAttribute('aria-current',String(button===active));
}
for(const button of chapters)button.onclick=()=>{
 film.currentTime=Number(button.dataset.at);
 film.play().catch(()=>film.focus());
};
film.addEventListener('timeupdate',markChapter);
markChapter();
