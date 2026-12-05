(() => {
  const items = [{"n":1,"file":"marketing-frame-01.webp","original":"marketing-proof-01.webp","title":"Campaign Overview","key":"ads"},{"n":2,"file":"marketing-frame-02.webp","original":"marketing-proof-02.webp","title":"Social Reach","key":"content"},{"n":3,"file":"marketing-frame-03.webp","original":"marketing-proof-03.webp","title":"Video Engagement","key":"content"},{"n":4,"file":"marketing-frame-04.webp","original":"marketing-proof-04.webp","title":"Content Analytics","key":"content"},{"n":5,"file":"marketing-frame-05.webp","original":"marketing-proof-05.webp","title":"Video Analytics","key":"content"},{"n":6,"file":"marketing-frame-06.webp","original":"marketing-proof-06.webp","title":"Audience Activity","key":"content"},{"n":7,"file":"marketing-frame-07.webp","original":"marketing-proof-07.webp","title":"Content Metrics","key":"content"},{"n":8,"file":"marketing-frame-08.webp","original":"marketing-proof-08.webp","title":"Video Reach","key":"content"},{"n":9,"file":"marketing-frame-09.webp","original":"marketing-proof-09.webp","title":"Content Interactions","key":"content"},{"n":10,"file":"marketing-frame-10.webp","original":"marketing-proof-10.webp","title":"Content Dashboard","key":"content"},{"n":11,"file":"marketing-frame-11.webp","original":"marketing-proof-11.webp","title":"Audience Overview","key":"audience"},{"n":12,"file":"marketing-frame-12.webp","original":"marketing-proof-12.webp","title":"Account Performance","key":"audience"},{"n":13,"file":"marketing-frame-13.webp","original":"marketing-proof-13.webp","title":"Audience Insights","key":"audience"},{"n":14,"file":"marketing-frame-14.webp","original":"marketing-proof-14.webp","title":"Engagement Trends","key":"audience"},{"n":15,"file":"marketing-frame-15.webp","original":"marketing-proof-15.webp","title":"Page Analytics","key":"audience"},{"n":16,"file":"marketing-frame-16.webp","original":"marketing-proof-16.webp","title":"Audience Metrics","key":"audience"},{"n":17,"file":"marketing-frame-17.webp","original":"marketing-proof-17.webp","title":"Campaign Results","key":"ads"},{"n":18,"file":"marketing-frame-18.webp","original":"marketing-proof-18.webp","title":"Campaign Summary","key":"ads"},{"n":19,"file":"marketing-frame-19.webp","original":"marketing-proof-19.webp","title":"Ads Overview","key":"ads"},{"n":20,"file":"marketing-frame-20.webp","original":"marketing-proof-20.webp","title":"Advertising Performance","key":"ads"}];
  const grid=document.getElementById('marketingGrid');
  const modal=document.getElementById('marketingLightbox');
  const image=document.getElementById('marketingFull');
  const detail=document.getElementById('marketingDetail');
  const number=document.getElementById('marketingNumber');
  const sourceBtn=document.getElementById('marketingSourceToggle');
  if (!grid||!modal||!image||!detail||!number||!sourceBtn) return;
  modal.setAttribute('role','dialog');
  modal.setAttribute('aria-modal','true');
  modal.setAttribute('aria-labelledby','marketingDetail');
  const category={
    content:{en:'CONTENT PERFORMANCE',ar:'أداء المحتوى',descEn:'Posts, Reels & video insights',descAr:'نتائج المنشورات والريلز والفيديو'},
    audience:{en:'AUDIENCE INSIGHTS',ar:'تحليلات الجمهور',descEn:'Account reach & engagement',descAr:'تحليلات الوصول والتفاعل'},
    ads:{en:'CAMPAIGN REPORTS',ar:'تقارير الحملات',descEn:'Paid-media campaign evidence',descAr:'تقارير ونتائج الإعلانات'}
  };
  const reportTitles=[
    {en:'Campaign Overview',ar:'نظرة عامة على الحملة'},
    {en:'Social Reach',ar:'الوصول على منصات التواصل'},
    {en:'Video Engagement',ar:'تفاعل الفيديو'},
    {en:'Content Analytics',ar:'تحليلات المحتوى'},
    {en:'Video Analytics',ar:'تحليلات الفيديو'},
    {en:'Audience Activity',ar:'نشاط الجمهور'},
    {en:'Content Metrics',ar:'مؤشرات المحتوى'},
    {en:'Video Reach',ar:'وصول الفيديو'},
    {en:'Content Interactions',ar:'تفاعلات المحتوى'},
    {en:'Content Dashboard',ar:'لوحة أداء المحتوى'},
    {en:'Audience Overview',ar:'نظرة عامة على الجمهور'},
    {en:'Account Performance',ar:'أداء الحساب'},
    {en:'Audience Insights',ar:'تحليلات الجمهور'},
    {en:'Engagement Trends',ar:'اتجاهات التفاعل'},
    {en:'Page Analytics',ar:'تحليلات الصفحة'},
    {en:'Audience Metrics',ar:'مؤشرات الجمهور'},
    {en:'Campaign Results',ar:'نتائج الحملة'},
    {en:'Campaign Summary',ar:'ملخص الحملة'},
    {en:'Ads Overview',ar:'نظرة عامة على الإعلانات'},
    {en:'Advertising Performance',ar:'أداء الإعلانات'}
  ];
  const lang=()=>document.documentElement.lang==='ar'?'ar':'en';
  let filter='all',index=0,returnFocusId=null;
  const visible=()=>items.filter(x=>filter==='all'||x.key===filter);
  const assetPath=file=>''+file;
  const safe=(s)=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const label=item=>category[item.key][lang()];
  function render(){
    const l=lang(), list=visible();
    grid.innerHTML=list.map(it=>{
      const title=reportTitles[it.n-1][l], cat=category[it.key][l];
      return `<button type="button" class="marketing-card mk-report-card" data-mk-id="${it.n}" aria-label="${String(it.n).padStart(2,'0')} / ${safe(title)}">
        <span class="mk-report-heading"><b>${String(it.n).padStart(2,'0')}</b><i>/</i><strong>${safe(title)}</strong></span>
        <span class="mk-report-period">${l==='ar'?'الفترة: كما وردت في لقطة الشاشة':'Period: as shown in source screenshot'}</span>
        <span class="mk-report-image"><img src="${assetPath(it.original)}" loading="lazy" decoding="async" alt="${safe(title)} — ${l==='ar'?'لقطة شاشة أصلية':'original screenshot'}"></span>
        <span class="mk-report-footer"><span>${safe(cat)}</span><span>${l==='ar'?'اضغط لعرض الصورة الأصلية':'OPEN ORIGINAL ↗'}</span></span>
      </button>`;
    }).join('');
    grid.querySelectorAll('[data-mk-id]').forEach(el=>el.addEventListener('click',()=>{
      index=list.findIndex(i=>i.n===Number(el.dataset.mkId));show();
    }));
    document.getElementById('mkVisibleCount').textContent=String(list.length);
  }
  function show(){
    const it=visible()[index];if(!it)return;
    if(modal.hidden)returnFocusId=String(it.n);
    image.src=assetPath(it.original);
    image.alt=`${reportTitles[it.n-1][lang()]} — ${lang()==='ar'?'لقطة الشاشة الأصلية':'original screenshot'}`;
    image.classList.add('original');
    detail.textContent=`${reportTitles[it.n-1][lang()]} • ${lang()==='ar'?'الفترة والأرقام كما وردت في المصدر':'Dates and metrics as shown in source'}`;
    number.textContent=`${index+1} / ${visible().length}`;
    sourceBtn.hidden=true;
    modal.hidden=false;document.body.classList.add('lock');
    modal.querySelector('.marketing-close').focus();
  }
  function close(){
    if(modal.hidden)return;
    modal.hidden=true;image.removeAttribute('src');document.body.classList.remove('lock');
    const trigger=returnFocusId&&grid.querySelector(`[data-mk-id="${returnFocusId}"]`);
    if(trigger)trigger.focus();
    returnFocusId=null;
  }
  function move(d){const v=visible();index=(index+d+v.length)%v.length;show()}
  document.querySelectorAll('[data-mk-filter]').forEach(btn=>btn.addEventListener('click',()=>{
    filter=btn.dataset.mkFilter;
    document.querySelectorAll('[data-mk-filter]').forEach(b=>{b.classList.toggle('active',b===btn);b.setAttribute('aria-pressed',String(b===btn));});
    render();
  }));
  document.querySelectorAll('[data-mk-close]').forEach(btn=>btn.addEventListener('click',close));
  document.getElementById('marketingPrev').addEventListener('click',()=>move(-1));
  document.getElementById('marketingNext').addEventListener('click',()=>move(1));
  sourceBtn.addEventListener('click',close);
  window.addEventListener('keydown',e=>{
    if(modal.hidden)return;
    if(e.key==='Tab'){
      const focusable=[...modal.querySelectorAll('button:not([disabled]):not([hidden])')].filter(el=>el.getClientRects().length);
      if(!focusable.length)return;
      const first=focusable[0],last=focusable[focusable.length-1];
      if(e.shiftKey&&(document.activeElement===first||!modal.contains(document.activeElement))){e.preventDefault();last.focus();}
      else if(!e.shiftKey&&(document.activeElement===last||!modal.contains(document.activeElement))){e.preventDefault();first.focus();}
      return;
    }
    if(e.key==='Escape')close();else if(e.key==='ArrowRight')move(1);else if(e.key==='ArrowLeft')move(-1);
  });
  document.getElementById('lang').addEventListener('click',()=>{render();if(!modal.hidden)show()});
  render();
})();