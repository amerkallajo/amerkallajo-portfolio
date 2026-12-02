export const cases = [
  {
    id: 'afandi-group',
    theme: 'afandi',
    en: {
      field: 'Architecture & real estate',
      title: 'Afandi Group',
      lead: 'A bilingual home for a Damascus group working across architecture, interiors and real estate.',
      brief: 'The group needed one public website for three related practices. The opening had to establish a clear identity while making it easy to reach the work and services in either language.',
      approach: 'I used an animated observatory as the opening, bringing the brand’s visual language into the interface. Arabic and English layouts give both audiences a clear route to the group’s services, project imagery and contact details.',
      outcome: 'Explore the Arabic and English editions, browse the services and projects, or try the hosted static demonstration.',
    },
    ar: {
      field: 'عمارة وعقارات',
      title: 'مجموعة الأفندي',
      lead: 'موقع ثنائي اللغة لمجموعة دمشقية تعمل في العمارة والتصميم الداخلي والعقارات.',
      brief: 'احتاجت المجموعة إلى موقع واحد يجمع ثلاثة اختصاصات مترابطة، ويعرّف بهويتها منذ الشاشة الأولى ويسهّل الوصول إلى الأعمال والخدمات باللغتين.',
      approach: 'بدأت بواجهة متحركة مستوحاة من المرصد ترجمت لغة الهوية البصرية إلى تجربة على الويب. ويتيح التصميم بالعربية والإنجليزية الوصول إلى الخدمات وصور المشاريع وبيانات التواصل.',
      outcome: 'يمكنك تصفّح النسختين العربية والإنجليزية والاطّلاع على الخدمات والمشاريع أو تجربة العرض المنشور.',
    },
  },
  {
    id: 'uae-tax',
    theme: 'tax',
    en: {
      field: 'Business software',
      title: 'UAE Tax Client Engine',
      lead: 'An intake and readiness tool for UAE accounting and tax firms.',
      brief: 'An accounting firm needs enough information to prepare for a conversation. A business completing the intake needs to understand its next steps without waiting for a callback.',
      approach: 'I built a guided assessment covering corporate tax and e-invoicing, with an immediate readiness result and a prioritised lead view for the firm. The form and result are available in Arabic and English.',
      outcome: 'Open the public sample assessment or explore the static demonstration. The sample shows the information collected and the kind of result a business receives.',
    },
    ar: {
      field: 'برمجيات أعمال',
      title: 'محرك ضريبة الشركات في الإمارات',
      lead: 'أداة لاستقبال العملاء وتقييم جاهزيتهم لدى مكاتب المحاسبة والضرائب في الإمارات.',
      brief: 'يحتاج مكتب المحاسبة إلى معلومات كافية قبل التواصل، ويحتاج صاحب الشركة إلى فهم خطواته التالية فور إكمال الاستبيان.',
      approach: 'بنيت استبيانًا موجّهًا لضريبة الشركات والفوترة الإلكترونية، مع نتيجة فورية للجاهزية وقائمة للمكتب ترتّب الطلبات حسب الأولوية. يتوفر الاستبيان والنتيجة بالعربية والإنجليزية.',
      outcome: 'جرّب التقييم العام أو تصفّح النسخة التجريبية. يوضّح المثال نوع المعلومات المطلوبة والنتيجة التي تحصل عليها الشركة.',
    },
    sample: 'https://uae-tax-client-engine.econic.workers.dev/f/sample',
  },
  {
    id: 'taxi-fuel',
    theme: 'road',
    en: {
      field: 'Mobile web app',
      title: 'Road Cost',
      lead: 'A trip-cost calculator with routing, saved vehicles and offline access.',
      brief: 'Drivers need a quick way to estimate what a trip will cost and reuse vehicle and expense details for the next one.',
      approach: 'I built an installable web app with a route map, fuel inputs, expenses and trip history. The calculator works offline after the first visit, with maps and route lookup available when connected.',
      outcome: 'Try the estimate with your own inputs, save a vehicle, or install the app from a supported mobile browser.',
    },
    ar: {
      field: 'تطبيق ويب للجوال',
      title: 'Road Cost لتكاليف الطريق',
      lead: 'حاسبة لتكاليف الرحلات مع خريطة للمسار ومركبات محفوظة وإمكانية الاستخدام دون إنترنت.',
      brief: 'يحتاج السائق إلى تقدير سريع لتكلفة الرحلة وإعادة استخدام بيانات السيارة والمصاريف في الرحلات التالية.',
      approach: 'بنيت تطبيق ويب قابلًا للتثبيت يعرض المسار ويحسب الوقود والمصاريف ويحفظ سجل الرحلات. تعمل الحاسبة دون إنترنت بعد أول زيارة، وتُتاح الخرائط والبحث عن المسار عند الاتصال.',
      outcome: 'احسب تكلفة رحلة ببياناتك، أو احفظ مركبة، أو ثبّت التطبيق من متصفح جوال يدعم التثبيت.',
    },
  },
];

export const casePath = (home, id) => `${home}case-studies/${id}/`;
