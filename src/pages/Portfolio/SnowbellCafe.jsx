import './SnowbellCafe.css';

const copy = {
  en: {
    tag: 'Featured game',
    intro: 'Run a woodland café for twelve snowy nights. Seat your guests, master nine recipes and spend your tips on upgrades.',
    play: { en: 'Play in English', ar: 'Play in Arabic' },
    phone: 'Turn your phone sideways to play.',
  },
  de: {
    tag: 'Spiel im Fokus',
    intro: 'Bewirten Sie zwölf Winternächte lang die Tiere des Waldes. Meistern Sie neun Rezepte und bauen Sie mit dem Trinkgeld Ihr Café aus.',
    play: { de: 'Auf Deutsch spielen', en: 'Auf Englisch spielen' },
    phone: 'Drehen Sie Ihr Smartphone zum Spielen ins Querformat.',
  },
  ar: {
    tag: 'لعبة مميّزة',
    intro: 'أدر مقهى صغيرًا لزوّارك من حيوانات الغابة على مدار اثنتي عشرة ليلة ثلجية. أتقن تسع وصفات وطوّر المقهى بما تجمعه من البقشيش.',
    play: { en: 'العب بالإنجليزية', ar: 'العب بالعربية' },
    phone: 'أدر هاتفك بالعرض للعب.',
  },
};

export default function SnowbellCafe({ project, lang }) {
  const ui = copy[lang];
  const alternate = project.locale === 'en' ? 'ar' : 'en';
  const otherUrl = new URL(project.originalUrl);
  otherUrl.searchParams.set('lang', alternate);
  return (
    <article id="snowbell-cafe" className="snowbell" aria-labelledby="snowbell-title" data-scroll>
      <div className="snowbell__scene" aria-hidden="true">
        <img src="/images/work/snowbell-cover.webp" width="1672" height="941" loading="lazy" decoding="async" alt="" />
      </div>
      <div className="snowbell__body" data-reveal="caption">
        <p className="snowbell__label folio-label">
          <img src="/images/work/snowbell-bell.webp" alt="" width="44" height="49" loading="lazy" />
          {ui.tag}
        </p>
        <h3 id="snowbell-title">{project.title}</h3>
        <p className="snowbell__intro">{ui.intro}</p>
        <div className="snowbell__links">
          <a className="snowbell__play" href={project.url} hrefLang={project.locale}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d="M3 2.7a1.2 1.2 0 0 1 1.8-1L14 7a1.2 1.2 0 0 1 0 2l-9.2 5.3a1.2 1.2 0 0 1-1.8-1Z" />
            </svg>
            {ui.play[project.locale]}
          </a>
          <a href={otherUrl.href} hrefLang={alternate}>{ui.play[alternate]}</a>
        </div>
        <small>{ui.phone}</small>
      </div>
    </article>
  );
}
