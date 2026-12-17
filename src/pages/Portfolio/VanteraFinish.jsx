import { useState } from 'react';

// Keep these ids in the order used by the Sola GT build code.
const finishes = ['garnet', 'silver', 'onyx', 'pine', 'azure'];
const labels = {
  en: {
    title: 'Choose a paint finish', open: 'Continue with this colour',
    tones: ['Garnet Red', 'Lunar Silver', 'Onyx Black', 'Alpine Green', 'Atlantic Blue'],
  },
  de: {
    title: 'Lackierung wählen', open: 'Mit dieser Farbe fortfahren',
    tones: ['Granatrot', 'Mondsilber', 'Onyxschwarz', 'Alpengrün', 'Atlantikblau'],
  },
  ar: {
    title: 'اختر لون السيارة', open: 'تابع بهذا اللون',
    tones: ['أحمر عقيقي', 'فضي قمري', 'أسود أونيكس', 'أخضر جبال الألب', 'أزرق الأطلسي'],
  },
};

export default function VanteraFinish({ url, lang }) {
  const [active, setActive] = useState(0);
  const { title, open, tones } = labels[lang];
  const destination = new URL(url);
  destination.searchParams.set('spec', `GT-${active + 1}11-000`);
  destination.hash = 'build';

  return (
    <section className="vantera-finish" aria-labelledby="vantera-tone">
      <div className="vantera-finish__stage" role="img" aria-label={'Sola GT · ' + tones[active]}>
        {finishes.map((id, i) => (
          <img key={id} src={`/images/studio/vantera-tone-${id}.webp`} alt="" width="1280" height="720"
            data-active={i === active} loading="lazy" decoding="async" />
        ))}
      </div>
      <div className="vantera-finish__controls">
        <h2 className="folio-label" id="vantera-tone">{title}</h2>
        <p aria-live="polite">{tones[active]}</p>
        <div role="group" aria-labelledby="vantera-tone">
          {finishes.map((id, i) => (
            <button type="button" key={id} aria-label={tones[i]} title={tones[i]} data-finish={id}
              aria-pressed={i === active} onClick={() => setActive(i)} />
          ))}
        </div>
        <a className="folio-inline" href={destination.href}>
          {open}
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M4 16 16 4M5 4h11v11" /></svg>
        </a>
      </div>
    </section>
  );
}
