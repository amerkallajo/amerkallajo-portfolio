import { useState } from 'react';
import './HotelJourney.css';

const labels = {
  en: {
    title: 'Inside the hotel website',
    choices: ['Suite layouts', 'Walking guide', 'Stay planner'],
    descriptions: [
      'The Ridge Suite floor plan shows where the bed and bath sit in relation to the view.',
      'Choose a walk on the illustrated map to see the climb, terrain and time needed for the round trip.',
      'Three nights in the Summit Loft for four guests come to €1,825 with a private spa hour and a station transfer.',
    ],
    links: ['Explore the Ridge Suite', 'Follow a route', 'Plan a stay in the loft'],
  },
  de: {
    title: 'Einblicke in die Hotelwebsite',
    choices: ['Grundrisse', 'Wanderkarte', 'Reiseplaner'],
    descriptions: [
      'Wo stehen Bett und Badewanne, und in welche Richtung geht der Blick? Der Grundriss der Suite Berggrat zeigt die Raumaufteilung.',
      'Die Karte zeigt für jede Wanderung die Höhenmeter, die Wegbeschaffenheit und die Dauer für Hin- und Rückweg.',
      'Drei Nächte im Gipfelloft für vier Personen kosten mit einer privaten Spa-Stunde und dem Transfer vom Bahnhof 1.825 €.',
    ],
    links: ['Suite Berggrat entdecken', 'Route auswählen', 'Aufenthalt im Gipfelloft planen'],
  },
  ar: {
    title: 'جولة في موقع الفندق',
    choices: ['مخططات الأجنحة', 'دليل المشي', 'خطة الإقامة'],
    descriptions: [
      'يوضّح مخطط جناح القمم موضع السرير وحوض الاستحمام بالنسبة إلى النافذة المطلة على الجبال.',
      'اختر أحد المسارات على الخريطة المرسومة لتعرف طبيعة الطريق ومقدار الصعود ومدة المشي ذهابًا وإيابًا.',
      'تبلغ تكلفة ثلاث ليالٍ لأربعة ضيوف في الجناح العلوي 1,825 يورو، شاملةً ساعة خاصة في السبا وخدمة النقل من المحطة.',
    ],
    links: ['استكشف جناح القمم', 'اختر مسارًا للمشي', 'خطّط لإقامتك في الجناح العلوي'],
  },
};

const scenes = [['room', 'ridge'], ['map', 'valley'], ['plan', 'loft']];

export default function HotelJourney({ item, lang }) {
  const [selected, select] = useState(0);
  const ui = labels[lang];
  const [asset, section] = scenes[selected];
  const base = item.image.replace(/\.webp$/, '-' + asset);
  const href = item.url + '#' + section;

  return (
    <section className="hotel-tour" aria-labelledby="hotel-heading">
      <div className="hotel-tour__copy">
        <h2 id="hotel-heading">{ui.title}</h2>
        <div className="hotel-tour__choices" role="group" aria-labelledby="hotel-heading">
          {ui.choices.map((title, i) => (
            <button key={title} type="button" onClick={() => select(i)} aria-pressed={selected === i}>
              <span aria-hidden="true">0{i + 1}</span>{title}
            </button>
          ))}
        </div>
        <div aria-live="polite" className="hotel-tour__caption">
          <p>{ui.descriptions[selected]}</p>
          <a className="folio-inline" href={href}>{ui.links[selected]} <svg aria-hidden="true" width="17" height="17" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M4 14 14 4M5 4h9v9" /></svg></a>
        </div>
      </div>
      <a className="hotel-tour__image" href={href} aria-label={ui.links[selected]} tabIndex={-1}>
        <picture key={base}>
          <source media="(max-width: 580px)" srcSet={base + '-mobile.webp'} />
          <img src={base + '.webp'} loading="lazy" width="1440" height="900" alt={ui.choices[selected]} />
        </picture>
      </a>
    </section>
  );
}
