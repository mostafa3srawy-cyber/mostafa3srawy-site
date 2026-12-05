// Language: stored in localStorage and shared by every page of the site.
(()=>{
const KEY='lang';
const get=()=>{try{return localStorage.getItem(KEY)==='ar'?'ar':'en'}catch(e){return 'en'}};
const save=l=>{try{localStorage.setItem(KEY,l)}catch(e){}};
let locale=get();
const $$=s=>[...document.querySelectorAll(s)];
function translate(){
 document.documentElement.lang=locale;
 document.documentElement.dir=locale==='ar'?'rtl':'ltr';
 const b=document.getElementById('lang'); if(b) b.textContent=locale==='en'?'عربي':'English';
 $$('[data-en]').forEach(el=>{const v=el.dataset[locale]; if(v===undefined)return; if(/<(br|em|span|i)\b/.test(v))el.innerHTML=v; else el.textContent=v;});
 const R=document.documentElement,D=R.dataset; if(D.titleEn){document.title=D['title'+(locale==='ar'?'Ar':'En')]; const m=document.querySelector('meta[name=description]'); if(m&&D.descEn)m.setAttribute('content',D['desc'+(locale==='ar'?'Ar':'En')]);}
 $$('a[data-packages]').forEach(a=>{const base=a.getAttribute('href').replace(/(en\/)?$/,''); a.setAttribute('href',locale==='en'?base+'en/':base);});
}
window.siteLang={get:()=>locale};
const btn=document.getElementById('lang');
if(btn) btn.addEventListener('click',()=>{locale=locale==='en'?'ar':'en';save(locale);translate();});
translate();
})();

// Accessible mobile navigation. Collapse after selecting a section or when pressing Escape.
(() => {
 const toggle=document.getElementById('menuToggle'),nav=document.getElementById('primaryNav');
 if(!toggle||!nav)return;
 function setOpen(open){const ar=document.documentElement.lang==='ar';nav.classList.toggle('nav-open',open);toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?(ar?'إغلاق القائمة':'Close navigation'):(ar?'فتح القائمة':'Open navigation'));}
 toggle.addEventListener('click',()=>setOpen(toggle.getAttribute('aria-expanded')!=='true'));
 nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setOpen(false)));
 document.addEventListener('keydown',e=>{if(e.key==='Escape')setOpen(false)});
 window.addEventListener('resize',()=>{if(innerWidth>920)setOpen(false)});
})();
