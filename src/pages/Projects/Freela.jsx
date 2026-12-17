import { useRef, useState } from 'react';
import s from './Freela.module.css';

const people = [
  ['design', 'Lina', 'لينا', 'Figma', 28, '#ffdccf', '#ff7752', '#bd7044'],
  ['web', 'Omar', 'عمر', 'React', 35, '#d4e5ff', '#475af4', '#edac75'],
  ['words', 'Nour', 'نور', 'SEO', 24, '#acf0e5', '#169381', '#ffc694'],
  ['web', 'Yazan', 'يزن', 'Node.js', 38, '#fee4a3', '#ea7713', '#c1764e'],
  ['design', 'Maya', 'مايا', 'SVG', 30, '#e6d9fc', '#9865cf', '#ef996e'],
  ['words', 'Zaid', 'زيد', 'AR · EN', 22, '#ccecf5', '#13799a', '#f3bb84'],
];
const specialties = ['all', 'design', 'web', 'words'];
const times = ['10:00', '13:00', '16:00'];
const copy = {
  en: {
    brand: 'Freela Syria', demo: 'Demo · Fictional profiles', headline: 'Meet your next collaborator.',
    lead: 'Browse Syrian talent, request a session and switch sides to accept it.',
    search: 'Search by name, skill or city', filters: ['Everyone', 'Design', 'Development', 'Writing'],
    services: ['Interface design', 'Front-end development', 'Content strategy', 'Back-end development', 'Brand identity', 'Translation'],
    cities: ['Damascus', 'Aleppo', 'Homs', 'Latakia', 'Tartus', 'Damascus'],
    rate: '/ hour', view: 'View profile', clear: 'Show everyone', empty: 'No matching profiles.',
    close: 'Close', choose: 'Choose a time for a one-hour consultation', time: 'Monday · Damascus time',
    request: 'Send sample request', sent: 'Request sent', switch: 'Open freelancer inbox', inbox: 'Freelancer inbox',
    task: 'A client requested a consultation. Accept it to reserve this time.', accept: 'Accept booking',
    done: 'Session booked', reset: 'Start over', note: 'This demo sends no messages and takes no payments.',
    pending: 'View request', confirmed: 'Booked', cancel: 'Cancel request',
  },
  de: {
    brand: 'Freela Syrien', demo: 'Demo · Fiktive Profile', headline: 'Wer passt zu deinem Projekt?',
    lead: 'Finde Fachleute aus Syrien, frage einen Termin an und nimm ihn aus ihrer Sicht an.',
    search: 'Name, Fähigkeit oder Stadt', filters: ['Alle', 'Design', 'Entwicklung', 'Text'],
    services: ['UI-Design', 'Frontend-Entwicklung', 'Content-Strategie', 'Backend-Entwicklung', 'Markenidentität', 'Übersetzung'],
    cities: ['Damaskus', 'Aleppo', 'Homs', 'Latakia', 'Tartus', 'Damaskus'],
    rate: '/ Std.', view: 'Profil öffnen', clear: 'Alle anzeigen', empty: 'Keine passenden Profile.',
    close: 'Schließen', choose: 'Uhrzeit für eine Stunde Beratung wählen', time: 'Montag · Ortszeit Damaskus',
    request: 'Testanfrage senden', sent: 'Anfrage gesendet', switch: 'Zum Postfach der Fachkraft', inbox: 'Postfach der Fachkraft',
    task: 'Ein Kunde hat eine Beratung angefragt. Nimm die Anfrage an, um den Termin zu reservieren.', accept: 'Buchung annehmen',
    done: 'Termin gebucht', reset: 'Neu starten', note: 'In der Demo werden weder Nachrichten verschickt noch Zahlungen ausgelöst.',
    pending: 'Zur Anfrage', confirmed: 'Gebucht', cancel: 'Anfrage zurückziehen',
  },
  ar: {
    brand: 'فريلا سوريا', demo: 'تجربة بملفات افتراضية', headline: 'من يشاركك مشروعك القادم؟',
    lead: 'استكشف خبرات سورية، واطلب جلسة ثم انتقل إلى حساب المستقل لقبول الطلب.',
    search: 'ابحث بالاسم أو المهارة أو المدينة', filters: ['الكل', 'التصميم', 'البرمجة', 'الكتابة'],
    services: ['تصميم الواجهات', 'برمجة الواجهات', 'استراتيجية المحتوى', 'برمجة الخوادم', 'الهوية البصرية', 'الترجمة'],
    cities: ['دمشق', 'حلب', 'حمص', 'اللاذقية', 'طرطوس', 'دمشق'],
    rate: '/ ساعة', view: 'عرض الملف', clear: 'عرض الجميع', empty: 'لا توجد نتائج مطابقة.',
    close: 'إغلاق', choose: 'اختر موعداً لجلسة استشارية مدتها ساعة', time: 'الإثنين · بتوقيت دمشق',
    request: 'أرسل طلباً تجريبياً', sent: 'تم إرسال الطلب', switch: 'افتح بريد المستقل', inbox: 'بريد المستقل',
    task: 'طلب عميل جلسة استشارية. اقبل الطلب لتثبيت الموعد.', accept: 'قبول الحجز',
    done: 'تم تأكيد الجلسة', reset: 'ابدأ من جديد', note: 'هذه تجربة فقط، لا تُرسل أي رسائل ولا تُحصّل أي مدفوعات.',
    pending: 'عرض الطلب', confirmed: 'حجز مؤكّد', cancel: 'إلغاء الطلب',
  },
};

function Skyline() {
  return (
    <svg className={s.city} viewBox="0 0 540 290" aria-hidden="true">
      <circle cx="298" cy="180" r="127" fill="#ffda91" />
      <path d="M0 249 75 182l28 3 35-31 31 16 70-56 38 23 25-8 43 27 68-56 22 12 70-45 35 14v209H0Z" fill="#9188fc"/>
      <path d="M18 275 120 211l50 6 65-48 59 20 90-52 46 14 63-24 47 15v148H18Z" fill="#675ee7"/>
      <g fill="#3433ae">
        <path d="M5 290v-31h71v-27h39v-13h16v13h13v-49h40v16h55v-17h134v-27h56v57h56v-38h55v116Z"/>
        <path d="M195 212V104h-4V94h4V76l9-35 9 35v18h4v10h-4v108zm158 0V82h-5V72h6V51l10-39 10 39v21h6v10h-5v130Z"/>
        <path d="M239 183q0-30 47-49l6-24 5 24q47 19 47 49Z"/>
      </g>
      <path d="M69 290v-18h55v-12h70v-20h29v-51h138v36h39v8h51v-24h42v-11h47v92Z" fill="#24268f"/>
      <g fill="#ffc996">{Array.from({ length: 7 }, (_, i) =>
        <path key={i} transform={'translate(' + (232 + i * 18) + ' 204)'} d="M0 22V7Q0 3 6 0q6 3 6 7v15Z"/>
      )}</g>
      <g fill="#111962"><path d="M120 290v-8h77v-14h26v-27h138v18h69v-11h110v42Z"/>
        {[122, 160, 393, 417, 510].map((x,i) => <path key={x} transform={'translate(' + x + ' ' + (i % 2 ? 152 : 188) + ')'} d="M0 154V87Q-21 99 0 0q21 99 2 87v67Z"/>)}
      </g>
      <g fill="none" stroke="#1b2159" strokeWidth="2.6" strokeLinecap="round"><path d="M248 70q12-2 17 7 3-10 14-13m30 30q6-2 10 4 2-7 9-9m-196 33q7-2 10 3 1-7 9-9"/></g>
    </svg>
  );
}

function Avatar({ index }) {
  const [, , , , , bg, shirt, skin] = people[index];
  const hair = '#242042';
  return (
    <svg className={s.face} viewBox="0 0 88 88" aria-hidden="true">
      <circle cx="44" cy="44" r="44" fill={bg}/>
      {index === 0 && <path d="M13 68Q22 10 42 13q25-6 33 55l-31 8Z" fill={hair}/>}
      {index === 2 && <path d="M14 69Q17 5 44 11q27-6 30 58l-30 8Z" fill="#105657"/>}
      {index === 4 && <g fill="#6d3231"><circle cx="44" cy="14" r="13"/><circle cx="44" cy="40" r="25"/></g>}
      <path d="M9 90q3-23 27-26h16q24 3 27 26Z" fill={shirt}/>
      <path d="M35 54h18v13q-9 10-18 0Z" fill={skin}/>
      <path d="M35 57h18l-18 9Z" fill="#583431" opacity=".3"/>
      <circle cx="24" cy="43" r="5" fill={skin}/><circle cx="64" cy="43" r="5" fill={skin}/>
      <rect x="24" y="18" width="40" height="44" rx="19" fill={skin}/>
      <path fill={index === 4 ? '#6d3231' : hair} d={[
        'M22 42Q21 13 43 13q26-4 23 31L53 24Q41 35 22 42Z',
        'M24 42Q8 30 24 22q1-12 13-9 9-11 20-1 16-2 8 29l-7-13q-18 8-29 1Z',
        'M23 40q0-26 20-25 21 0 22 25L47 24Z',
        'M23 39Q13 24 29 17q14-7 31-4 12 6 5 27l-4-10-29-4Z',
        'M22 40q0-24 22-24 22 0 22 24L45 23Z',
        'M23 40Q14 8 42 13q29-1 23 27l-6-12-29 1Z',
      ][index]}/>
      {index === 3 && <path fill={hair} d="M24 42q19 24 40 0-3 23-19 23T24 42Z"/>}
      <g fill={hair}><ellipse cx="36" cy="42" rx="1.8" ry="2.5"/><ellipse cx="52" cy="42" rx="1.8" ry="2.5"/></g>
      <path d="M39 52q5 5 10 0" fill="none" stroke={index === 3 ? '#fff' : hair} strokeWidth="2" strokeLinecap="round"/>
      {(index === 1 || index === 4) && <g fill="none" stroke={hair} strokeWidth="1.6"><circle cx="35" cy="42" r="7"/><circle cx="53" cy="42" r="7"/><path d="M42 42h4"/></g>}
    </svg>
  );
}

function Profile({ index, t, lang }) {
  const [, name, arabic, skill] = people[index];
  return <div className={s.profile}>
    <Avatar index={index}/>
    <div><h2>{lang === 'ar' ? arabic : name}</h2><p>{t.services[index]}</p><small>{t.cities[index]} · <bdi>{skill}</bdi></small></div>
  </div>;
}

export default function Freela({ lang }) {
  const t = copy[lang];
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(0);
  const [bookings, setBookings] = useState({});
  const modal = useRef(null);
  const current = bookings[selected] ?? { time: times[0], step: 'profile' };
  const update = changes => setBookings({ ...bookings, [selected]: { ...current, ...changes } });
  const normalize = value => value.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().trim();
  const matches = people.map((_, i) => i).filter(i => {
    const [category, name, arabic, skill] = people[i];
    return (filter === 'all' || filter === category) &&
      normalize([name, arabic, skill, t.cities[i], t.services[i], t.filters[specialties.indexOf(category)]].join(' ')).includes(normalize(query));
  });
  const price = i => <span className={s.price}><bdi>${people[i][4]}</bdi> {t.rate}</span>;
  const reset = () => {
    update({ time: times[0], step: 'profile' });
    modal.current.close();
  };
  return <div className={s.app}>
    <div className={s.hero}>
      <div className={s.frame}>
        <Skyline />
        <div className={s.copy}>
          <div className={s.brand}><strong>{t.brand}</strong><span>{t.demo}</span></div>
          <h1>{t.headline}</h1>
          <p>{t.lead}</p>
        </div>
      </div>
    </div>
    <div className={s.frame}>
      <div className={s.bar}>
        <label className={s.search}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
          <input id="freela-search" type="search" aria-label={t.search} placeholder={t.search} value={query} onChange={e => setQuery(e.target.value)}/>
        </label>
        <div className={s.filters}>{specialties.map((id,i) =>
          <button key={id} data-specialty={id} aria-pressed={filter === id} onClick={() => setFilter(id)}>{t.filters[i]}</button>
        )}</div>
      </div>
      <div className={s.grid}>
        {matches.map(i => <article key={i}>
          <Profile index={i} lang={lang} t={t}/>
          <div className={s.bottom}>
            {price(i)}
            <button data-profile={i} onClick={() => {setSelected(i);modal.current.showModal();}}>
              {bookings[i]?.step === 'done' ? t.confirmed : ['sent','inbox'].includes(bookings[i]?.step) ? t.pending : t.view}
              <span aria-hidden="true">{lang === 'ar' ? '←' : '→'}</span>
            </button>
          </div>
        </article>)}
      </div>
      {!matches.length && <div className={s.empty} role="status">{t.empty}
        <button onClick={() => { setQuery(''); setFilter('all'); }}>{t.clear}</button>
      </div>}
    </div>
    <dialog ref={modal} className={s.modal} aria-label={t.brand}>
      <button className={s.close} aria-label={t.close} onClick={() => modal.current.close()}>×</button>
      <Profile index={selected} lang={lang} t={t}/>
      <section aria-live="polite">
        <h3 id={current.step === 'done' ? 'freela-confirmed' : undefined}>
          {current.step === 'profile' ? t.choose : t[current.step]}
        </h3>
        <p>{t.time} · {price(selected)}</p>
        {current.step === 'profile' ? <div className={s.times}>
          {times.map(time => <button key={time} aria-pressed={current.time === time} onClick={() => update({time})}>{time}</button>)}
        </div> : <strong className={s.slot}>{current.time}</strong>}
        {current.step === 'inbox' && <p>{t.task}</p>}
      </section>
      {current.step === 'profile' && <button className={s.action} id="freela-request" onClick={() => update({step:'sent'})}>{t.request}</button>}
      {current.step === 'sent' && <button className={s.action} id="freela-inbox" onClick={() => update({step:'inbox'})}>{t.switch}</button>}
      {current.step === 'inbox' && <button className={s.action} id="freela-accept" onClick={() => update({step:'done'})}>{t.accept}</button>}
      {current.step === 'done' && <button className={s.action} id="freela-reset" onClick={reset}>{t.reset}</button>}
      {['inbox','sent'].includes(current.step) && <button className={s.cancel} onClick={reset}>{t.cancel}</button>}
      <small>{t.note}</small>
    </dialog>
  </div>;
}
