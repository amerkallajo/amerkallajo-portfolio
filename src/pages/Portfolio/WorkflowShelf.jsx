import { useLang } from '../../i18n/useLang.js';
import './WorkflowShelf.css';

const examples = {
  en: {
    heading: ['Business', 'automation'],
    intro: 'Try three independent demos with fictional records. Change the inputs and follow each decision. No live systems are connected.',
    projects: [
      ['Lead routing', 'Test a new enquiry, a returning contact or a missing email before sending a lead to sales.'],
      ['Order sync', 'Change the quantity or replay a shop event to see how to avoid reserving stock twice.'],
      ['Invoice matching', 'Compare an invoice with a purchase order and flag exceptions for approval.'],
    ],
    try: 'Try the demo',
  },
  de: {
    heading: ['Prozesse', 'automatisieren'],
    intro: 'Drei eigenständige Demos mit fiktiven Daten. Ändern Sie die Eingaben und verfolgen Sie jede Entscheidung. Es sind keine externen Systeme angebunden.',
    projects: [
      ['Anfragen zuordnen', 'Neue Kontakte erkennen, bestehende aktualisieren und Anfragen ohne E-Mail zur Prüfung vorlegen.'],
      ['Bestellabgleich', 'Ändern Sie die Menge oder spielen Sie ein Shop-Ereignis erneut ab, ohne den Bestand zweimal zu reservieren.'],
      ['Rechnungsprüfung', 'Rechnungen mit Bestellungen abgleichen und Abweichungen zur Prüfung weiterleiten.'],
    ],
    try: 'Demo testen',
  },
  ar: {
    heading: ['أتمتة', 'الأعمال'],
    intro: 'جرّب ثلاثة نماذج مستقلة ببيانات افتراضية. غيّر المدخلات وتتبّع سبب كل قرار، من دون اتصال بأنظمة خارجية.',
    projects: [
      ['توجيه استفسارات العملاء', 'جرّب طلبًا جديدًا أو عميلًا مسجّلًا أو استفسارًا بلا بريد، وتابع كيف يصل الطلب إلى الفريق المناسب.'],
      ['مزامنة الطلبات', 'غيّر الكمية أو كرّر إشعار طلب المتجر لترى كيف يتجنّب النظام حجز المخزون مرتين.'],
      ['مطابقة الفواتير', 'قارن قيمة الفاتورة بأمر الشراء، واكتشف التكرار والفروقات التي تتطلب مراجعة.'],
    ],
    try: 'جرّب النموذج',
  },
};

export default function WorkflowShelf() {
  const { lang } = useLang();
  const copy = examples[lang];
  return (
    <section className="folio-frame workflow-shelf" id="automation" aria-labelledby="workflow-title">
      <div className="workflow-intro">
        <h2 className="folio-display" id="workflow-title">{copy.heading[0]} <em>{copy.heading[1]}</em></h2>
        <p>{copy.intro}</p>
      </div>
      <div className="workflow-grid">
        {['leads', 'orders', 'invoices'].map((flow, index) => (
          <a className="workflow-link" href={'/automation/' + lang + '/' + flow + '/'} key={flow}>
            <img width="480" height="210" src={'/automation/' + flow + '.svg'} loading="lazy" alt="" />
            <h3>{copy.projects[index][0]}</h3>
            <p>{copy.projects[index][1]}</p>
            <span>{copy.try} <span aria-hidden="true">↗</span></span>
          </a>
        ))}
      </div>
    </section>
  );
}
