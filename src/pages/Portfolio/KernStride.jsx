import { useState } from 'react';

const labels = {
  en: {
    title: 'One stride in four frames', lab: 'Open the movement lab',
    phases: [
      ['Contact', 'The foot meets the ground and the knee begins to bend.'],
      ['Midstance', 'The hips travel over the planted foot.'],
      ['Toe-off', 'The heel rises and the foot pushes away from the ground.'],
      ['Swing', 'The knee moves forward as the foot travels toward the next landing.'],
    ],
  },
  de: {
    title: 'Ein Laufzyklus in vier Bildern', lab: 'Lauflabor öffnen',
    phases: [
      ['Aufsetzen', 'Der Fuß berührt den Boden und das Knie beginnt sich zu beugen.'],
      ['Mittlere Stützphase', 'Das Becken bewegt sich über den Standfuß.'],
      ['Abdruck', 'Die Ferse hebt sich und der Fuß drückt sich vom Boden ab.'],
      ['Schwungphase', 'Das Knie führt den Fuß nach vorn zum nächsten Bodenkontakt.'],
    ],
  },
  ar: {
    title: 'دورة جري واحدة في أربع لقطات', lab: 'افتح مختبر الحركة',
    phases: [
      ['ملامسة الأرض', 'تلامس القدم الأرض وتبدأ الركبة بالانثناء.'],
      ['منتصف الارتكاز', 'يتحرّك الحوض فوق القدم المرتكزة على الأرض.'],
      ['الدفع', 'يرتفع الكعب وتدفع القدم الجسم بعيدًا عن الأرض.'],
      ['التأرجح', 'تتقدّم الركبة فتقود القدم نحو موضع هبوطها التالي.'],
    ],
  },
};

export default function KernStride({ url, lang }) {
  const [active, setActive] = useState(0);
  const { title, lab, phases } = labels[lang];

  return (
    <section className="kern-stride" aria-labelledby="stride-title">
      <h2 className="folio-label" id="stride-title">{title}</h2>
      <div className="kern-stride__rail">
        {phases.map(([name], index) => (
          <button type="button" key={index} aria-pressed={active === index} aria-controls="stride-note" onClick={() => setActive(index)}>
            <img src={`/images/studio/kern-stride-${index}.webp`} alt="" loading="lazy" decoding="async" />
            <span><bdi>0{index + 1}</bdi> {name}</span>
          </button>
        ))}
      </div>
      <div className="kern-stride__foot">
        <p id="stride-note" aria-live="polite">{phases[active][1]}</p>
        <a className="folio-inline" href={url + '#lab'}>{lab}
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M5 19 19 5M6 5h13v13" />
          </svg>
        </a>
      </div>
    </section>
  );
}
