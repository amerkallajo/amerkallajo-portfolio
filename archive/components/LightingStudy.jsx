import { useState } from 'react';

const options = [
  { title: 'Vela', model: 'dome', finish: 'brass', room: 'day' },
  { title: 'Orbe', model: 'globe', finish: 'pearl', room: 'night' },
  { title: 'Linea', model: 'disc', finish: 'black', room: 'day' },
];

const copy = {
  en: {
    tag: '3D product configurator · Concept', choose: 'Choose a pendant',
    text: 'Start with a shape. In the studio, rotate the lamp, try different finishes and share a specification with a price.',
    action: 'Open the 3D studio',
    alt: ['Brass dome over ribbed glass', 'Pearl pendant in a dark room', 'Black disc over a glowing globe'],
  },
  de: {
    tag: '3D-Produktkonfigurator · Konzept', choose: 'Pendelleuchte wählen',
    text: 'Wählen Sie eine Form. Im Studio können Sie die Leuchte drehen, Oberflächen vergleichen und ein Datenblatt mit Preis teilen.',
    action: '3D-Studio öffnen',
    alt: ['Messingkuppel mit geriffeltem Glas', 'Perlweiße Leuchte im Abendlicht', 'Schwarze Scheibe über einer leuchtenden Glaskugel'],
  },
  ar: {
    tag: 'تصوّر لمتجر إضاءة ثلاثي الأبعاد', choose: 'اختر شكل المصباح',
    text: 'اختر الشكل، ثم افتح الاستوديو لتدوير المصباح وتجربة الألوان والإضاءة ومشاركة ورقة المواصفات مع السعر.',
    action: 'افتح الاستوديو ثلاثي الأبعاد',
    alt: ['قبّة نحاسية فوق زجاج مضلّع', 'مصباح لؤلؤي في إضاءة مسائية', 'قرص أسود فوق كرة زجاجية مضيئة'],
  },
};

export default function LightingStudy({ lang }) {
  const [selected, setSelected] = useState(0);
  const design = options[selected];
  const ui = copy[lang];
  const query = new URLSearchParams({ lang, model: design.model, finish: design.finish, room: design.room });
  return (
    <article className="lighting-study" id="luma" aria-labelledby="luma-title">
      <div className="lighting-study__preview">
        {options.map((option, i) =>
          <img key={option.model} src={'/images/work/look-' + option.model + '.webp'}
            width="1103" height="815" decoding="async" loading="lazy"
            alt={ui.alt[i]} aria-hidden={i !== selected} />
        )}
      </div>
      <div className="lighting-study__body">
        <p className="folio-label">{ui.tag}</p>
        <h3 id="luma-title" lang="en" dir="ltr">Luma Atelier</h3>
        <p>{ui.text}</p>
        <div role="group" aria-label={ui.choose} className="lighting-study__choices">
          {options.map((option, i) =>
            <button type="button" key={option.model} aria-pressed={i === selected} onClick={() => setSelected(i)}>
              <span data-finish={option.finish} aria-hidden="true" />{option.title}
            </button>
          )}
        </div>
        <a href={'https://amerkallajo.github.io/work/luma-atelier/?' + query} className="lighting-study__action">
          {ui.action}
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M5 19 19 5M6 5h13v13" /></svg>
        </a>
      </div>
    </article>
  );
}
