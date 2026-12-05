(() => {
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];
  const isArabic = () => document.documentElement.lang === 'ar';

  const copy = {
    '.skip': ['تخطي إلى الأعمال', 'Skip to work'],
    '.hero h1': ['<span class="sr-only">مصطفى عسراوي: مصمم مواقع وهويات بصرية وتسويق في القاهرة، مصر. </span>صمّم.<br><span>ابنِ.</span><br><i>تخيّل.</i>', '<span class="sr-only">Mostafa Asrawy: web, brand and marketing designer in Cairo, Egypt. </span>DESIGN.<br><span>BUILD.</span><br><i>IMAGINE.</i>'],
    '.hero-tags span': [['تصميم مواقع', 'تصميم جرافيك', 'فيديو بالذكاء الاصطناعي', 'تسويق رقمي'], ['WEB DESIGN', 'GRAPHIC DESIGN', 'AI VIDEO', 'DIGITAL MARKETING']],
    '.vertical-label': ['مصطفى عسراوي / إبداع بصري', 'MOSTAFA ASRAWY / CREATIVE PRACTICE'],
    '.hero-stamp small': ['تخصصات<br>أساسية', 'CORE<br>DISCIPLINES'],
    '.hero-footer span': [['متاح للتعاون والمشروعات المختارة', 'انزل لاستكشاف الأعمال ↓'], ['AVAILABLE FOR COLLABORATIONS & SELECT PROJECTS', 'SCROLL TO EXPLORE ↓']],
    '.manifesto-grid>div': ['تفكير / تنفيذ / تطور', 'THINKING / MAKING / MOVING'],
    '.index': [['01 — خدمات إبداعية', '02 — لمحة عن الفيديو', '03 — معرض الفيديو', '04 — التسويق الرقمي / الأداء / منصات التواصل', '05 — الأسعار', '06 — نبذة عني'], ['01 — CREATIVE CAPABILITIES', '02 — MOTION SPOTLIGHT', '03 — VIDEO SHOWCASE', '04 — DIGITAL MARKETING / CAMPAIGN EVIDENCE', '05 — PRICING', '06 — THE PERSON BEHIND THE WORK']],
    '.marketing-section h2': ['نتائج التسويق الرقمي', 'DIGITAL MARKETING RESULTS'],
    '.marketing-section .section-head p': ['لقطات مختارة من نتائج منصات التواصل الاجتماعي.', 'Selected social media performance snapshots.'],
    '.mk-status>span:first-child': ['اختر أي بطاقة لعرض لقطة التقرير الأصلية.', 'Select any card to view its original report screenshot.'],
    '.service-list h3': [['تصميم المواقع وتجربة المستخدم', 'الجرافيك والهوية البصرية', 'فيديو وحركة بالذكاء الاصطناعي', 'التسويق الرقمي'], ['Web & UI/UX', 'Graphic & Brand', 'AI Video & Motion', 'Digital Marketing']],
    '.orange-label': ['كواليس العمل', 'BEHIND THE SCENE'],
    '.motion-story h3': ['هوية.<br>استمرارية.<br>حضور.', 'Identity.<br>Continuity.<br>Presence.'],
    '.about .section-head h2': ['الفضول يصنع<br><em>الحرفة.</em>', 'Curiosity meets<br><em>craft.</em>'],
    '.video-frame>span': ['00:10 / نموذج فيديو تعريفي محدّث', '00:10 / UPDATED PERSONAL INTRODUCTION'],
    '.motion-meta .motion-number': [['01 / 04', '02 / 04', '03 / 04', '04 / 04'], ['01 / 04', '02 / 04', '03 / 04', '04 / 04']],
    '.mini-stats small': [['تقارير مواقع موثقة', 'خبرة تسويق منذ'], ['DOCUMENTED WEB REPORTS', 'MARKETING EXPERIENCE SINCE']],
    '.contact-inner>div>span': ['07 — مشروعك القادم', '07 — NEXT PROJECT'],
    '.footer span:nth-child(2)': ['مواقع / جرافيك / فيديو AI / تسويق', 'WEB / GRAPHIC / AI VIDEO / MARKETING'],
    '.footer a': ['العودة للأعلى ↑', 'BACK TO TOP ↑'],
    '.price-disclaimer p': ['هذه أسعار بداية للمشروعات القياسية محددة النطاق وليست لتنفيذ مخصص بلا حدود. تشمل طلبات الجرافيك البسيطة تعديلًا واحدًا، ويوفر العميل المحتوى والملفات الأصلية. تُسعّر الرسوم المعقدة وكتابة المحتوى والتعديلات الإضافية وأرصدة الذكاء الاصطناعي والطباعة والاستضافة والدومينات والاشتراكات الخارجية بشكل منفصل. إعداد المتجر لا يشمل بوابات دفع مخصصة أو خادمًا خلفيًا. أسعار التطبيقات تقديرية وتتطلب مراجعة المتطلبات والجدوى التقنية.', 'These are introductory prices for standard, clearly scoped projects, not unlimited custom work. Simple graphic orders include one revision; package content and source assets are supplied by the client. Complex illustration, copywriting, extra revisions, paid AI credits, printing, hosting, domains, and third-party subscriptions are quoted separately. Web-store setup covers a standard configuration, not custom payments or backend work. Application prices are starting estimates for scoped prototypes or standard builds and require technical feasibility review.'],
  };

  function setText(selector, value) {
    const elements = $$(selector);
    const values = Array.isArray(value) ? value : elements.map(() => value);
    elements.forEach((element, index) => {
      if (values[index] === undefined) return;
      const text = values[index];
      if (text.includes('<br>') || text.includes('<span') || text.includes('<i>')) {
        element.innerHTML = text;
      } else {
        element.textContent = text;
      }
    });
  }

  function update() {
    const ar = isArabic();
    Object.entries(copy).forEach(([selector, values]) => {
      const languageValues = values[ar ? 0 : 1];
      setText(selector, languageValues);
    });

    $('#primaryNav')?.setAttribute('aria-label', ar ? 'القائمة الرئيسية' : 'Main navigation');
    const menuOpen = $('#menuToggle')?.getAttribute('aria-expanded') === 'true';
    $('#menuToggle')?.setAttribute('aria-label', ar ? (menuOpen ? 'إغلاق القائمة' : 'فتح القائمة') : (menuOpen ? 'Close navigation' : 'Open navigation'));
    $('#lang')?.setAttribute('aria-label', ar ? 'تغيير اللغة' : 'Switch language');
    $('.marketing-highlights')?.setAttribute('aria-label', ar ? 'أمثلة مختارة من الحملات' : 'Selected campaign examples');
    $('.marketing-controls')?.setAttribute('aria-label', ar ? 'تصفية أدلة التسويق' : 'Marketing evidence filters');
    $('.marketing-close')?.setAttribute('aria-label', ar ? 'إغلاق' : 'Close');
    const sourceToggle = $('#marketingSourceToggle');
    if (sourceToggle) {
      const isOpen = $('#marketingLightbox')?.hidden === false;
      sourceToggle.textContent = ar
        ? (isOpen ? 'العودة لمعرض النتائج' : 'عرض لقطة الشاشة الأصلية')
        : (isOpen ? 'Back to results gallery' : 'View original screenshot');
    }
    $('#marketingPrev')?.setAttribute('aria-label', ar ? 'السابق' : 'Previous');
    $('#marketingNext')?.setAttribute('aria-label', ar ? 'التالي' : 'Next');
    $('#closeModal')?.setAttribute('aria-label', ar ? 'إغلاق' : 'Close');
    $('#prevImg')?.setAttribute('aria-label', ar ? 'الصورة السابقة' : 'Previous image');
    $('#nextImg')?.setAttribute('aria-label', ar ? 'الصورة التالية' : 'Next image');
    $('.contact-options a:nth-child(2)')?.replaceChildren(ar ? 'لينكدإن ↗' : 'LinkedIn ↗');
    $('.contact-options a:nth-child(5)')?.replaceChildren(ar ? 'ملف الأعمال PDF ↓' : 'PDF PORTFOLIO ↓');
    $('#marketingFull')?.setAttribute('alt', ar ? 'لقطة شاشة أصلية لنتائج التسويق' : 'Original marketing performance screenshot');

    const videoLabels = ar
      ? ['مشهد متحرك 01', 'مشهد متحرك 02', 'السبورة البيضاء | فيديو توضيحي', 'المحتوى الصحي | فيديو إبداعي']
      : ['Animated Scene 01', 'Animated Scene 02', 'Whiteboard | Animated Explainer', 'Healthcare | Creative Video'];
    $$('.motion-card video').forEach((video, index) => video.setAttribute('aria-label', videoLabels[index]));
    const portrait = $('.hero-frame img');
    if (portrait) portrait.alt = ar ? 'صورة مصطفى الأسري' : 'Mostafa Asrawy, professional portrait';
    const introVideo = $('.video-frame video');
    if (introVideo) introVideo.setAttribute('aria-label', ar ? 'مصطفى عسراوي — فيديو تعريفي محدّث' : 'Mostafa Asrawy — updated personal introduction video');
    $$('.frame-strip img').forEach((image, index) => image.alt = ar ? `إطار فيديو ${index + 1}` : `Video frame ${index + 1}`);

    const title = ar ? 'مصطفى عسراوي | مصمم مواقع وهويات بصرية في القاهرة' : 'Mostafa Asrawy | Web & Brand Designer in Cairo, Egypt';
    document.title = title;
    const description = ar
      ? 'مصطفى عسراوي مصمم مواقع وهويات بصرية ومسوق رقمي في القاهرة. 17 مشروع هوية وويب وحملات، وفيديو بالذكاء الاصطناعي، وباقات بأسعار ثابتة.'
      : 'Mostafa Asrawy is a web, brand and graphic designer and digital marketer in Cairo, Egypt. 17 identity, web and campaign projects, AI video, and fixed-price packages.';
    $('meta[name="description"]')?.setAttribute('content', description);
    $('meta[property="og:title"]')?.setAttribute('content', title);
    $('meta[property="og:description"]')?.setAttribute('content', description);
    $('meta[name="twitter:title"]')?.setAttribute('content', title);
    $('meta[name="twitter:description"]')?.setAttribute('content', description);
    $('meta[property="og:locale"]')?.setAttribute('content', ar ? 'ar_EG' : 'en_US');
  }

  $('#lang')?.addEventListener('click', update);
  update();
})();
