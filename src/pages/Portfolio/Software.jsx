import { useState } from 'react';
import './Software.css';

const labels = {
  en: {
    title: 'Software in action',
    cheflight: 'Find the daily break-even point for a kitchen.',
    'personal-download-manager': 'Interrupt a transfer and recover the file.',
    'rafah-school-management': 'Review a school application and book an interview.',
    'freela-landing-page': 'Try both sides of a freelance booking.',
    unigate: 'Compare study programmes in a university search concept.',
  },
  de: {
    title: 'Software in Aktion',
    cheflight: 'Die tägliche Gewinnschwelle einer Küche berechnen.',
    'personal-download-manager': 'Einen Transfer unterbrechen und die Datei wiederherstellen.',
    'rafah-school-management': 'Eine Anmeldung prüfen und ein Schulgespräch planen.',
    'freela-landing-page': 'Eine Buchung aus beiden Perspektiven erleben.',
    unigate: 'Studiengänge in einem Prototyp zur Hochschulsuche vergleichen.',
  },
  ar: {
    title: 'جرّب البرامج والمنصّات',
    cheflight: 'احسب عدد الطلبات اللازمة لتغطية تكاليف المطبخ.',
    'personal-download-manager': 'أوقف نقل ملف ثم استعده وتحقّق من سلامته.',
    'rafah-school-management': 'راجع طلب تسجيل طالبة وحدّد موعد المقابلة.',
    'freela-landing-page': 'جرّب حجز خدمة من جهة العميل والمستقل.',
    unigate: 'قارن البرامج الدراسية في نموذج للبحث عن جامعة.',
  },
};

export default function Software({ projects, lang }) {
  const [active, setActive] = useState(0);
  const items = projects.filter(project => project.interactive);
  const current = items[active];
  const ui = labels[lang];
  return (
    <section className="software" id="software" data-rain="software" aria-labelledby="software-title">
      <h3 id="software-title" data-reveal="heading">{ui.title}</h3>
      <div className="software__body" data-reveal="caption">
        <div className="software__list">
          {items.map(({ id, title, image, url }, index) => (
            <a key={id} href={url} data-project={id} data-selected={active === index}
              onPointerEnter={() => setActive(index)} onFocus={() => setActive(index)}>
              <img src={image} alt="" width="128" height="82" loading="lazy" decoding="async" />
              <span><strong>{title}</strong><span>{ui[id]}</span></span>
              <svg className="folio-arrow" aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                <path d="M5 19 19 5M6 5h13v13" />
              </svg>
            </a>
          ))}
        </div>
        <a className="software__screen" data-art={current.id} href={current.url} aria-label={current.title} tabIndex={-1}>
          <img key={current.image} src={current.image} alt="" width="1344" height="860" loading="lazy" decoding="async" />
        </a>
      </div>
    </section>
  );
}
