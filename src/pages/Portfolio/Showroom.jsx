import { useState } from 'react';
import { localizeProjects } from '../../i18n/localize.js';
import { useLang } from '../../i18n/useLang.js';
import { features } from '../../data/showcase.js';
import SnowbellCafe from './SnowbellCafe.jsx';
import LightingStudy from './LightingStudy.jsx';
import { PROFILE } from '../../data/humanApi.js';
import './Showroom.css';

const examples = {
  damablitz: {
    en: 'Explore a factory floor and watch the industrial film in English.',
    de: 'Eine Fertigungslinie erkunden und den Industriefilm auf Deutsch ansehen.',
    ar: 'تجوّل في مشاهد المصنع وشاهد الفيلم الصناعي بالتعليق العربي.',
  },
  'tatiana-garder': { de: 'Den Honorarcheck ausprobieren und den Weg zur Terminbuchung erkunden.' },
  'suz-reinigung': { de: 'Den Reinigungsbedarf eines Hotels kalkulieren und den Buchungsablauf testen.' },
  'suz-contracts': { de: 'Mit Beispieldaten einen Vertrag entwerfen und die Druckvorschau prüfen.' },
  eyad: { de: 'Eine Verkaufsseite für ein Fitnessbuch mit einer Bestellvorschau erkunden.' },
  campaigns: { en: 'Explore packaging, brand identities and campaign artwork.', de: 'Verpackungen, Markenauftritte und Motive für Werbekampagnen durchblättern.' },
  sabone: {
    en: 'Search for a soap, save a favourite and build a basket.',
    de: 'Eine Seife suchen, als Favorit speichern und in den Warenkorb legen.',
    ar: 'ابحث عن صابونة واحفظها في المفضّلة وأضفها إلى السلّة.',
  },
  'riwaq-medical': {
    en: 'Explore a clinic’s daily appointments and patient accounts with sample data.',
    de: 'Mit Beispieldaten den Terminplan und die Abrechnung einer Praxis erkunden.',
    ar: 'تصفّح مواعيد العيادة وحسابات المرضى باستخدام بيانات تجريبية.',
  },
  'easy-food': {
    en: 'Follow a restaurant concept from packaging to a 3D kitchen.',
    de: 'Vom Verpackungsdesign zum interaktiven 3D-Modell einer Restaurantküche.',
    ar: 'تتبّع فكرة المطعم من تصميم العبوات إلى نموذج المطبخ ثلاثي الأبعاد.',
  },
  'freela-admin': {
    en: 'Check bookings, payments and disputes in a sample marketplace.',
    de: 'Buchungen, Zahlungen und Streitfälle auf einem Beispielmarktplatz prüfen.',
    ar: 'راجع الحجوزات والمدفوعات والنزاعات في نموذج لمنصّة عمل حرّ.',
  },
  juzuri: {
    en: 'Choose a lesson and play a short quiz in Arabic.',
    de: 'Eine Lektion auswählen und ein kurzes Quiz auf Arabisch spielen.',
    ar: 'اختر درسًا واختبر معلوماتك بلعبة قصيرة.',
  },
  'blue-sky': {
    en: 'Read an Arabic content audit and explore the 90-day plan.',
    de: 'Eine arabische Inhaltsanalyse und den zugehörigen 90-Tage-Plan ansehen.',
    ar: 'اطّلع على تحليل المحتوى واستكشف خطة التسعين يومًا.',
  },
};

const labels = {
  en: {
    title: 'Interactive demos', nav: 'Demos', art: 'Design', preview: 'Preview',
    desktop: 'Desktop', mobile: 'Mobile', similar: 'Discuss a similar project',
    hint: 'Use the sample data in the demos. Store orders and bookings are simulated.',
  },
  de: {
    title: 'Projekte ausprobieren', nav: 'Demos', art: 'Design', preview: 'Vorschau',
    desktop: 'Desktop', mobile: 'Mobil', similar: 'Ähnliches Projekt anfragen',
    hint: 'Die Demos enthalten Beispieldaten. Bestellungen und Buchungen sind simuliert.',
  },
  ar: {
    title: 'جرّب المشاريع', nav: 'تجارب', art: 'التصميم', preview: 'معاينة',
    desktop: 'حاسوب', mobile: 'هاتف', similar: 'ناقش مشروعًا مشابهًا',
    hint: 'استخدم البيانات التجريبية في النماذج. الطلبات والحجوزات محاكاة فقط.',
  },
};

export function DemoShelf() {
  const { lang, photos } = useLang();
  const projects = localizeProjects(lang);
  const ui = labels[lang];
  return (
    <section className="demo-shelf folio-frame" id="demos" aria-labelledby="demos-title">
      <div className="folio-section-head" data-reveal="heading">
        <h2 className="folio-display" id="demos-title">{ui.title}<i aria-hidden="true">.</i></h2>
        <p>{ui.hint}</p>
      </div>
      <SnowbellCafe lang={lang} project={projects.find(p => p.id === 'snowbell-cafe')} />
      <LightingStudy lang={lang} />
      <div className="demo-shelf__grid">
        {features[lang].map(id => {
          const note = examples[id];
          const item = id === 'campaigns' ? {
            title: lang === 'de' ? 'Markendesign' : 'Brand design', url: photos + '?collection=campaigns',
            image: '/images/portfolio/593424124_753195324470347_6404104474347063359_n.webp',
          } : projects.find(project => project.id === id);
          return (
            <a key={id} href={item.url} data-project={id} className="demo-shelf__entry" data-reveal="caption">
              <div><img src={item.image} alt="" width="800" height="500" loading="lazy" decoding="async" /></div>
              <h3>{item.title}<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M5 19 19 5M6 5h13v13" /></svg></h3>
              <p>{note[lang]}</p>
            </a>
          );
        })}
      </div>
    </section>
  );
}

export function SampleNav({ section, closeMenu }) {
  const { lang, photos } = useLang();
  return <>
    <a href={section('demos')} onClick={closeMenu}>{labels[lang].nav}</a>
    <a href={photos} onClick={closeMenu}>{labels[lang].art}</a>
  </>;
}

export function CasePreview({ item, copy }) {
  const { lang } = useLang();
  const ui = labels[lang];
  const [device, setDevice] = useState('desktop');
  const [language, setLanguage] = useState(lang === 'ar' ? 'ar' : 'en');
  const bilingual = item.theme !== 'tax';
  const base = '/images/studio/' + item.id + (bilingual && language === 'ar' ? '-ar' : '');
  const mobile = device === 'mobile';
  const url = bilingual ? item.url + '?lang=' + language : item.url;
  const action = item.projectDomain ? copy.demo : copy.live;
  const imageLabel = [copy.screenshot(item.title), ui[device], bilingual ? language.toUpperCase() : ''].join(' ');
  return (
    <div className="preview-intro">
      <header className="folio-case__header">
        <p className="folio-label">{item.field}</p>
        <h1 className="folio-display">{item.title}</h1>
        <p>{item.lead}</p>
        <div className="folio-case__links">
          <a className="folio-button folio-button--accent" href={url}>{action}<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M4 14 14 4M5 4h9v9" /></svg></a>
          {item.projectDomain && <a className="folio-inline" href={item.projectDomain}>{copy.live}</a>}
          {item.source && <a className="folio-inline" href={item.source}>{copy.source}</a>}
        </div>
      </header>
      <div className="preview">
        <a href={url} className={`preview__art preview__art--${item.theme}`} data-device={device} aria-label={action + ' · ' + imageLabel}>
          <img key={base + device} src={base + (mobile ? '-mobile' : '') + '.webp'} alt={imageLabel} decoding="async" />
        </a>
        <div className="preview__controls" role="group" aria-label={ui.preview}>
          <div>
            {['desktop', 'mobile'].map(id =>
              <button key={id} type="button" aria-pressed={device === id} onClick={() => setDevice(id)}>{ui[id]}</button>
            )}
          </div>
          {bilingual && <div dir="ltr">
            {['en', 'ar'].map(id =>
              <button key={id} type="button" lang={id} aria-pressed={language === id} onClick={() => setLanguage(id)}>{id === 'ar' ? 'العربية' : 'English'}</button>
            )}
          </div>}
        </div>
      </div>
    </div>
  );
}

export function SimilarInquiry({ title }) {
  const { lang } = useLang();
  const label = labels[lang].similar;
  return <a className="folio-button folio-button--dark case-inquiry" href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(label + ' — ' + title)}`}>{label}<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M4 14 14 4M5 4h9v9" /></svg></a>;
}
