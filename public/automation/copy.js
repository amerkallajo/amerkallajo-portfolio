export const flows = ['leads', 'orders', 'invoices'];
export const languages = ['en','de','ar'];
export const content = {
  en: {
    name: 'Amer Kallajo', portfolio: 'Portfolio', discuss: 'Discuss a project', langLabel: 'Language',
    heading: 'Business automation', tabs: ['Leads', 'Orders', 'Invoices'], title: ['Lead routing', 'Order sync', 'Invoice matching'],
    intro: [
      'Route a web enquiry to the right sales queue. See what happens when the same person gets in touch twice.',
      'Reserve stock for a shop order and prepare an ERP update. Replay the order to check that stock stays put.',
      'Compare an invoice with its purchase order. See which bills can move forward and which ones need a second look.'
    ],
    scope: 'Independent demo · Fictional data', input: 'Sample data', trail: 'Decision log', result: 'Result', reset: 'Reset',
    step: 'Processing', replay: 'Replay steps', link: 'Copy link', copied: 'Link copied', manual: 'Copy this link', download: 'Download JSON', inspect: 'View data', close: 'Close', record: 'Sample record',
    explain: [
      'Move the budget across €5,000 to switch queues. An existing email updates one record. A missing email stops the handoff.',
      'Change the quantity to test the stock limit. A repeated event is ignored, even when enough stock remains.',
      'Match the amounts to test the €2,500 approval limit. A duplicate is stopped before any amount is checked.'
    ],
    states: {ok: 'Passed', review: 'Review', skip: 'Skipped', blocked: 'Stopped'},
    local: 'Each run starts with fresh sample data in your browser. External systems are simulated. No messages, orders or payments are sent.',
    pitch: 'Have a similar workflow?', note: 'Tell me what comes in, which tools you use and where work gets stuck.',
    body: 'I tried the demo. Here’s the process I’d like to automate…', copiedError: 'Copy the address below', back: 'All automation demos',
  },
  de: {
    name: 'Amer Kallajo', portfolio: 'Portfolio', discuss: 'Projekt anfragen', langLabel: 'Sprache',
    heading: 'Prozessautomatisierung', tabs: ['Anfragen','Bestellungen','Rechnungen'], title: ['Anfragen zuordnen','Bestellabgleich','Rechnungsprüfung'],
    intro: [
      'Verteilen Sie Webanfragen im Vertrieb. Was passiert, wenn dieselbe Person ein zweites Mal schreibt?',
      'Reservieren Sie Lagerbestand für eine Bestellung und bereiten Sie die Übergabe ans ERP vor. Testen Sie auch eine doppelte Meldung.',
      'Gleichen Sie eine Rechnung mit der Bestellung ab. Sehen Sie, wann eine manuelle Prüfung nötig ist.'
    ],
    scope: 'Eigenständige Demo · Fiktive Daten', input: 'Beispieldaten', trail: 'Prüfschritte', result: 'Ergebnis', reset: 'Zurücksetzen',
    step: 'In Bearbeitung', replay: 'Ablauf abspielen', link: 'Link kopieren', copied: 'Link kopiert', manual: 'Link zum Kopieren', download: 'JSON herunterladen', inspect: 'Daten ansehen', close: 'Schließen', record: 'Beispieldatensatz',
    explain: [
      'Ab 5.000 € wechselt das zuständige Team. Bei bekannter E-Mail wird der Eintrag aktualisiert. Fehlt die Adresse, stoppt die Übergabe.',
      'Ändern Sie die Menge, um die Bestandsgrenze zu testen. Eine doppelte Meldung wird auch bei ausreichendem Bestand ignoriert.',
      'Testen Sie bei gleichen Beträgen die Freigabegrenze von 2.500 €. Duplikate werden vor dem Betragsvergleich gestoppt.'
    ],
    states: {ok: 'Geprüft', review: 'Prüfen', skip: 'Übersprungen', blocked: 'Gestoppt'},
    local: 'Jeder Durchlauf beginnt mit frischen Beispieldaten im Browser. Externe Systeme sind simuliert. Es werden keine Nachrichten, Bestellungen oder Zahlungen ausgelöst.',
    pitch: 'Haben Sie einen ähnlichen Ablauf?', note: 'Mit welchen Daten und Tools arbeiten Sie? Wo hakt es im Alltag?',
    body: 'Ich habe die Demo ausprobiert. Diesen Ablauf möchte ich automatisieren…', copiedError: 'Kopieren Sie die Adresse unten', back: 'Alle Automatisierungsdemos',
  },
  ar: {
    name: 'عامر قلاجو', portfolio: 'أعمالي', discuss: 'ناقش مشروعك', langLabel: 'اللغة',
    heading: 'أتمتة الأعمال', tabs: ['العملاء','الطلبات','الفواتير'], title: ['توجيه استفسارات العملاء','مزامنة الطلبات','مطابقة الفواتير'],
    intro: [
      'وجّه كل استفسار من الموقع إلى فريق المبيعات المناسب. جرّب ما يحدث عندما يتواصل العميل نفسه مرتين.',
      'احجز الكمية المطلوبة من المخزون وجهّز التحديث لنظام إدارة الموارد. جرّب تكرار إشعار الطلب وتحقق من الرصيد.',
      'قارن الفاتورة بأمر الشراء واعرف متى تمرّ تلقائيًا ومتى تحتاج إلى مراجعة شخص مسؤول.'
    ],
    scope: 'نموذج مستقل ببيانات افتراضية', input: 'بيانات التجربة', trail: 'سجلّ القرارات', result: 'النتيجة', reset: 'إعادة الضبط',
    step: 'قيد المعالجة', replay: 'شغّل الخطوات', link: 'انسخ الرابط', copied: 'تم نسخ الرابط', manual: 'رابط للنسخ', download: 'تنزيل ملف JSON', inspect: 'عرض البيانات', close: 'إغلاق', record: 'سجلّ تجريبي',
    explain: [
      'غيّر الميزانية حول حدّ 5,000 يورو لتبديل الفريق. يُحدَّث السجل إذا كان البريد معروفًا، ويتوقف التوجيه عند غيابه.',
      'غيّر الكمية لاختبار حدود المخزون. النظام يتجاهل الإشعار المكرّر حتى لو كانت الكمية متوفّرة.',
      'طابق المبلغين لاختبار حدّ الموافقة البالغ 2,500 يورو. يتوقّف التكرار قبل مقارنة المبالغ.'
    ],
    states: {ok: 'تمّ', review: 'للمراجعة', skip: 'تخطٍّ', blocked: 'توقّف'},
    local: 'تبدأ كل تجربة ببيانات افتراضية جديدة داخل متصفحك. الربط بالأنظمة الخارجية محاكاة، ولا تُرسل رسائل أو طلبات أو دفعات حقيقية.',
    pitch: 'عندك عملية مشابهة؟', note: 'احكِ لي كيف تبدأ، وما الأدوات التي تستخدمها، وأي خطوة تستغرق وقتك.',
    body: 'جرّبت النموذج، وأرغب بأتمتة الخطوات التالية…', copiedError: 'انسخ العنوان أدناه', back: 'كل نماذج الأتمتة',
  }
};
