import { useRef, useState } from 'react';
import s from './UniGate.module.css';

const copy = {
  en: {
    tag: 'Interactive concept · Fictional programs', title: 'Find your degree', emphasis: 'abroad.',
    intro: 'Explore study options in Türkiye, Cyprus and Georgia. Pick two or three to compare tuition and study time.',
    destination: 'Destination', all: 'All countries', tr: 'Türkiye', cy: 'Cyprus', ge: 'Georgia',
    language: 'Teaching language', any: 'Any language', languages: { en: 'English', tr: 'Turkish', de: 'German' },
    cost: 'Annual tuition limit', reset: 'Reset filters', heading: 'Study programs', none: 'No matches. Try a higher budget or another language.',
    fields: ['Architecture', 'Computer science', 'Visual design', 'Business', 'Civil engineering', 'Psychology'],
    cities: ['Istanbul', 'Tbilisi', 'Nicosia', 'Izmir', 'Batumi', 'Larnaca'],
    chosen: 'Selected', add: 'Add to compare', compare: 'Compare', help: 'Select at least two programs.', full: 'Remove a selection to add another.',
    close: 'Close', year: 'per year', years: 'years', comparison: 'Compare programs', total: 'Total tuition', tuition: 'Annual tuition', duration: 'Duration',
    note: 'Estimated tuition for the full degree, excluding living expenses. All programs and fees are fictional.',
  },
  de: {
    tag: 'Interaktiver Entwurf · Fiktive Studiengänge', title: 'Dein Studium', emphasis: 'im Ausland.',
    intro: 'Entdecke Studiengänge in der Türkei, auf Zypern und in Georgien. Vergleiche Gebühren und Dauer für zwei bis drei Angebote.',
    destination: 'Studienland', all: 'Alle Länder', tr: 'Türkei', cy: 'Zypern', ge: 'Georgien',
    language: 'Unterrichtssprache', any: 'Alle Sprachen', languages: { en: 'Englisch', tr: 'Türkisch', de: 'Deutsch' },
    cost: 'Gebühren pro Jahr bis', reset: 'Filter löschen', heading: 'Studiengänge', none: 'Keine Treffer. Erhöhe das Budget oder ändere die Sprache.',
    fields: ['Architektur', 'Informatik', 'Visuelle Gestaltung', 'Betriebswirtschaft', 'Bauingenieurwesen', 'Psychologie'],
    cities: ['Istanbul', 'Tiflis', 'Nikosia', 'Izmir', 'Batumi', 'Larnaka'],
    chosen: 'Ausgewählt', add: 'Hinzufügen', compare: 'Vergleichen', help: 'Wähle mindestens zwei Studiengänge.', full: 'Entferne zuerst einen Studiengang.',
    close: 'Schließen', year: 'pro Jahr', years: 'Jahre', comparison: 'Studienvergleich', total: 'Gebühren insgesamt', tuition: 'Gebühren pro Jahr', duration: 'Dauer',
    note: 'Geschätzte Studiengebühren ohne Lebenshaltungskosten. Alle Studiengänge und Gebühren sind fiktiv.',
  },
  ar: {
    tag: 'تصوّر تفاعلي · برامج افتراضية', title: 'اختر تخصّصك', emphasis: 'في الخارج.',
    intro: 'استكشف فرص الدراسة في تركيا وقبرص وجورجيا. اختر برنامجين أو ثلاثة لمقارنة الرسوم ومدة الدراسة.',
    destination: 'وجهة الدراسة', all: 'كل الدول', tr: 'تركيا', cy: 'قبرص', ge: 'جورجيا',
    language: 'لغة التدريس', any: 'كل اللغات', languages: { en: 'الإنجليزية', tr: 'التركية', de: 'الألمانية' },
    cost: 'الحدّ السنوي للرسوم', reset: 'إعادة ضبط الفلاتر', heading: 'البرامج الدراسية', none: 'لا توجد نتائج مطابقة. جرّب رفع الميزانية أو تغيير اللغة.',
    fields: ['العمارة', 'علوم الحاسوب', 'التصميم البصري', 'إدارة الأعمال', 'الهندسة المدنية', 'علم النفس'],
    cities: ['إسطنبول', 'تبليسي', 'نيقوسيا', 'إزمير', 'باتومي', 'لارنكا'],
    chosen: 'تم الاختيار', add: 'أضف للمقارنة', compare: 'قارن', help: 'اختر برنامجين على الأقل.', full: 'أزل أحد البرامج لإضافة غيره.',
    close: 'إغلاق', year: 'سنوياً', years: 'سنوات', comparison: 'مقارنة البرامج', total: 'إجمالي الرسوم', tuition: 'الرسوم السنوية', duration: 'مدة الدراسة',
    note: 'رسوم تقديرية لكامل الدراسة، من دون تكاليف المعيشة. كل البرامج والرسوم افتراضية.',
  },
};

const programs = [
  ['tr', 'en', 4500, 4], ['ge', 'en', 3000, 4], ['cy', 'de', 5500, 3],
  ['tr', 'tr', 2500, 4], ['ge', 'de', 3500, 4], ['cy', 'en', 7500, 3],
].map(([country, language, fee, years], id) => ({ id, country, language, fee, years }));

function Campus() {
  const steps = (n, fn) => Array.from({ length: n }, (_, i) => fn(i));
  return (
    <svg className={s.campus} viewBox="0 0 640 395" aria-hidden="true" fill="none" stroke="#90c4a4" strokeWidth="1.2">
      <defs>
        <linearGradient id="uni-moon" x2="0" y2="1"><stop stopColor="#ffde91"/><stop offset="1" stopColor="#ee9756"/></linearGradient>
        <pattern id="uni-etch" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M1 0v4" stroke="#6ca78d" strokeWidth=".8"/></pattern>
        <g id="uni-pine">
          <path fill="#124b40" d="M-1 0Q-31 -8 0 -105Q31 -8 1 0Z"/>
          <path d="M0 -77V8m0 -42 8 -11m-8 20 -9 -12m9 20 9 -10m-9 -24 -5 -8" strokeWidth=".8"/>
        </g>
        <g id="uni-wing">
          <path d="M0 233l20 -29h176v156H0Z" fill="#10443c"/>
          <path d="M0 233l20 -29h176v29Z" fill="url(#uni-etch)"/>
          <path d="M-6 233h208v6H-6Zm6 53h196m-196 5h196m-196 51h196m-196 5h196"/>
          {steps(8, i => <g key={i} transform={'translate('+(i*24+5)+' 0)'}>
            <path d="M0 278v-30h14v30ZM-2 281h18M0 337v-30a7 7 0 0 1 14 0v30Z" fill={i%3?'#09332e':'#d0b673'}/>
            <path d="M0 308h14M7 300v37m-7 -79h14m-7 -10v30" stroke="#548477"/>
          </g>)}
        </g>
      </defs>
      <circle cx="358" cy="205" r="189" strokeDasharray="2 6" opacity=".8"/>
      <circle cx="358" cy="205" r="175" opacity=".55"/>
      <circle cx="358" cy="205" r="157" fill="url(#uni-moon)" stroke="none"/>
      {steps(12, i=><path key={i} d={`M${170-i*6} ${180+i*8}h385`} stroke="#FCE6AB" opacity=".8"/>)}
      <path d="M18 281L176 159l68 42 94 -41 61 46 77 -65 166 119v104H0Z" stroke="none" fill="#478a72"/>
      <path d="M10 294L91 224l49 13 73 -48 60 17 158 -9 83 -18 88 64 48 -22v143H2Z" fill="#235e53" stroke="none"/>
      <g stroke="#ffdda0" opacity=".9"><path d="M10 172Q93 10 238 73" strokeDasharray="4 5"/>
        <path className={s.plane} d="M218 58l37 23 -20 -3 -12 7 -2 -5 5 -6 -15 -3 1 -3 11 1 -8 -9Z" fill="#ffdda0"/>
        <path d="M65 177h99M79 169h54m385 -73h85m-60 -9h33M514 133h134M70 105h31"/>
      </g>
      <path d="M459 120q7 -4 13 6 3 -8 11 -7m-1 -17q4 -3 9 4 3 -6 8 -4M214 135q6 -4 11 5q2 -6 9 -4" stroke="#0c4e3e" strokeWidth="2"/>
      <use href="#uni-wing" x="48"/><use href="#uni-wing" x="438"/>
      <g transform="translate(340)" fill="#0c4038">
        <path d="M-69 202v-57h138v57Z"/>
        <path d="M-70 145q6 -58 70 -72q64 14 70 72Z" fill="#115448"/>
        <path d="M-70 145q6 -58 70 -72q64 14 70 72Z" fill="url(#uni-etch)"/>
        {[-1,1].map(side=><g key={side} transform={`scale(${side} 1)`}><path fill="none" d="M0 74q23 10 23 71M0 74q45 10 48 71M0 74q49 16 62 71"/></g>)}
        <path d="M-12 75V51l12 -12 12 12v24ZM-14 54h28M-4 74V57h8v17M0 39V17l30 7 -30 6Z" fill="#104c40"/>
        <path d="M-75 145H75v7H-75Zm6 12H69"/>
        {steps(8, i=><path key={i} d={`M${-61+i*16} 194v-26a5 5 0 0 1 10 0v26Z`} fill="#c6bb7c"/>)}
        <path d="M-118 343V218L0 169l118 49v125Z"/>
        <path d="M-138 222L0 164l138 58ZM-110 215L0 172l110 43ZM-135 222h270v9h-270Zm9 9h252v9h-252Z"/>
        <circle cy="198" r="12" fill="#eecd83"/><path d="M0 189v9l6 3" stroke="#0c4038" strokeWidth="2"/>
        <path d="M-21 342v-64a21 21 0 0 1 42 0v64Z" fill="#e6bb76"/>
        <path fill="none" d="M0 257v84m-21 -61h42M-14 261l14 19 14 -19" stroke="#0d4439"/>
        {[-106,-79,-52,-27,27,52,79,106].map(x=><path key={x} transform={`translate(${x})`} d="M-10 241h20v7H7v85h3v7h-20v-7h3v-85h-3ZM-7 248H7M-7 333H7M0 248v85M-4 248v85M4 248v85" fill="#32725e"/>)}
        {steps(5, i=><rect key={i} x={-121-i*6} y={340+i*5} width={242+i*12} height="5"/>)}
      </g>
      {[[26,335,1.3],[65,350,.85],[100,360,1.6],[142,352,1.2],[179,361,1.65],[500,359,1.5],[545,355,1],[579,350,1.65],[618,344,1.12]].map(([x,y,k])=><use key={x} href="#uni-pine" transform={`translate(${x} ${y}) scale(${k})`}/>)}
      <path d="M0 364h640M26 371h588m-494 6h383m-326 6h282" opacity=".6"/>
    </svg>
  );
}

export default function UniGate({ lang }) {
  const t = copy[lang];
  const [country, setCountry] = useState('all');
  const [language, setLanguage] = useState('all');
  const [limit, setLimit] = useState(7500);
  const [selected, setSelected] = useState([0, 1]);
  const dialog = useRef(null);
  const money = lang === 'ar' ? new Intl.NumberFormat('ar-EG') : new Intl.NumberFormat(lang, { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
  const price = n => <bdi>{money.format(n)}{lang === 'ar' && ' دولار'}</bdi>;
  const matches = programs.filter(p => p.fee <= limit && (country === 'all' || p.country === country) && (language === 'all' || p.language === language));
  const toggle = id => setSelected(ids => ids.includes(id) ? ids.filter(n => n !== id) : ids.length < 3 ? [...ids, id] : ids);
  const reset = () => { setCountry('all'); setLanguage('all'); setLimit(7500); };
  return (
    <div className={s.uni} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div className={s.hero}>
        <div className={s.wrap}>
          <div className={s.intro}>
            <div className={s.badge}>
              <b dir="ltr"><svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M3 9v17l13 4 13 -4V9M8 5v17l8 3 8 -3V5M16 24V9l-5 -6m5 6 5 -6"/></svg>UniGate</b>
              <span>{t.tag}</span>
            </div>
            <h1>{t.title} <em>{t.emphasis}</em></h1>
            <p>{t.intro}</p>
          </div>
          <Campus/>
        </div>
      </div>
      <div className={s.wrap}>
        <div className={s.filters}>
          <label>{t.destination}
            <select id="uni-country" value={country} onChange={e => setCountry(e.target.value)}>
              {['all','tr','cy','ge'].map(key => <option key={key} value={key}>{t[key]}</option>)}
            </select>
          </label>
          <label>{t.language}
            <select id="uni-language" value={language} onChange={e => setLanguage(e.target.value)}>
              <option value="all">{t.any}</option>
              {Object.entries(t.languages).map(([key,name]) => <option key={key} value={key}>{name}</option>)}
            </select>
          </label>
          <label><span>{t.cost} <strong>{price(limit)}</strong></span>
            <input id="uni-cost" type="range" min="2500" max="7500" step="500" value={limit} onChange={e => setLimit(+e.target.value)}/>
          </label>
          <button type="button" className={s.reset} id="uni-reset" onClick={reset}>{t.reset}</button>
        </div>
        <div className={s.controls}>
          <h2 aria-live="polite">{t.heading} <span>({matches.length})</span></h2>
          <button type="button" id="uni-compare" disabled={selected.length < 2} onClick={() => dialog.current.showModal()}>{t.compare} ({selected.length})</button>
        </div>
        <div className={s.grid}>
          {matches.map(({ id, country, language, fee, years }) => {
            const active = selected.includes(id);
            return (
              <article key={id} data-uni-program={id} className={active ? s.active : ''}>
                <div className={s.location}>
                  <span>{t.cities[id]}, {t[country]}</span>
                  <span dir="ltr">{country.toUpperCase()}</span>
                </div>
                <h3>{t.fields[id]}</h3>
                <p>{t.languages[language]} · {years} {t.years}</p>
                <div className={s.bottom}>
                  <span><strong>{price(fee)}</strong> {t.year}</span>
                  <button type="button" aria-label={(active ? t.chosen : t.add) + ' · ' + t.fields[id]} aria-pressed={active} disabled={!active && selected.length === 3} onClick={() => toggle(id)}>
                    <span aria-hidden="true">{active ? '✓' : '+'}</span> {active ? t.chosen : t.add}
                  </button>
                </div>
              </article>
            );
          })}
          {!matches.length && <p className={s.empty}>{t.none}</p>}
        </div>
        <div className={s.selection} aria-live="polite">
          {selected.map(id => <button key={id} type="button" onClick={() => toggle(id)}>{t.fields[id]} <span>×</span></button>)}
          {selected.length < 2 ? t.help : selected.length === 3 ? t.full : null}
        </div>
        <dialog ref={dialog} id="uni-comparison" aria-labelledby="uni-heading" className={s.dialog}>
          <div className={s.controls}>
            <h2 id="uni-heading">{t.comparison}</h2>
            <button type="button" onClick={() => dialog.current.close()}>{t.close}</button>
          </div>
          <div className={s.columns} style={{'--n': selected.length}}>
            {selected.map(id => {
              const { country, language, fee, years } = programs[id];
              return <article key={id}>
                <h3>{lang === 'de' ? t.fields[id].replace('Bauingenieurwesen', 'Bau\u00adingenieur\u00adwesen').replace('Betriebswirtschaft', 'Betriebs\u00adwirtschaft') : t.fields[id]}</h3>
                <p>{t.cities[id]}, {t[country]}</p>
                <dl>
                  <dt>{lang === 'de' ? 'Sprache' : t.language}</dt><dd>{t.languages[language]}</dd>
                  <dt>{t.duration}</dt><dd>{years} {t.years}</dd>
                  <dt>{t.tuition}</dt><dd>{price(fee)}</dd>
                  <dt>{t.total}</dt><dd>{price(fee * years)}</dd>
                </dl>
              </article>;
            })}
          </div>
          <p>{t.note}</p>
        </dialog>
      </div>
    </div>
  );
}
