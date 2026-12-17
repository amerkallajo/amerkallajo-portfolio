import { useState, useRef } from 'react';
import css from './Rafah.module.css';

const strings = {
  en: {
    school: 'Al-Rafah School', term: 'School year', seats: 'Available seats', grade: 'Grade',
    demo: 'Demo · Fictional records', title: 'School admissions', reset: 'Reset demo',
    stages: ['All applications', 'In review', 'Interview', 'Admitted'],
    queue: 'Applications', documents: 'Check documents', papers: ['Proof of identity', 'Previous school report'],
    interview: 'Interview', time: 'Interview time', schedule: 'Schedule interview', admit: 'Mark interview passed & admit',
    hint: 'Check both documents to schedule an interview.', done: 'Admission confirmed. Available seats updated.',
    empty: 'No applications in this group.', back: 'All applications',
  },
  de: {
    school: 'Al-Rafah-Schule', term: 'Schuljahr', seats: 'Freie Plätze', grade: 'Klasse',
    demo: 'Demo · Fiktive Daten', title: 'Schulaufnahme', reset: 'Zurücksetzen',
    stages: ['Alle Anträge', 'In Prüfung', 'Gespräch', 'Aufgenommen'],
    queue: 'Anträge', documents: 'Unterlagen prüfen', papers: ['Identitätsnachweis', 'Letztes Schulzeugnis'],
    interview: 'Aufnahmegespräch', time: 'Gesprächstermin', schedule: 'Gespräch planen', admit: 'Gespräch bestanden · Aufnehmen',
    hint: 'Für einen Termin bitte beide Unterlagen prüfen.', done: 'Aufnahme bestätigt. Freie Plätze aktualisiert.',
    empty: 'Keine Anträge in dieser Gruppe.', back: 'Alle Anträge',
  },
  ar: {
    school: 'ثانوية الرفاه', term: 'العام الدراسي', seats: 'المقاعد المتاحة', grade: 'الصف',
    demo: 'نسخة تجريبية · بيانات خيالية', title: 'مركز التسجيل والمتابعة', reset: 'إعادة التجربة',
    stages: ['كل الطلبات', 'قيد المراجعة', 'موعد مقابلة', 'مقبولة'],
    queue: 'طلبات التسجيل', documents: 'تدقيق الوثائق', papers: ['إثبات الهوية', 'آخر شهادة مدرسية'],
    interview: 'مقابلة القبول', time: 'موعد المقابلة', schedule: 'حجز موعد المقابلة', admit: 'تأكيد اجتياز المقابلة وقبول الطالبة',
    hint: 'دقّقي الوثيقتين قبل حجز موعد المقابلة.', done: 'تمّ تأكيد القبول وتحديث عدد المقاعد المتاحة.',
    empty: 'لا توجد طلبات في هذه المجموعة.', back: 'كل الطلبات',
  },
};

const applicants = [
  ['Sarah Amal', 'سارة أمل', 7, 1],
  ['Leen Nour', 'لين نور', 8, 2],
  ['Mira Zain', 'ميرا زين', 7, 1],
  ['Yara Ali', 'يارا علي', 10, 3],
  ['Dima Farah', 'ديما فرح', 8, 1],
  ['Rana Sami', 'رنا سامي', 10, 2],
].map(([name, arabic, grade, stage], id) => ({
  id, name, arabic, grade, stage, docs: [id !== 2, stage > 1], slot: stage > 1 ? id : null,
}));
const slots = Array.from({ length: 8 }, (_, i) => Date.UTC(2027, 2, 16 + Math.floor(i / 4), 9 + i % 4));
const grades = [[7, 8, 48], [8, 6, 45], [10, 4, 36]];

function SchoolMark() {
  return <svg viewBox="0 0 42 48" width="42" height="48" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
    <path d="M21 2 39 9V24Q39 37 21 46 3 37 3 24V9ZM21 18Q16 14 10 15V28Q16 27 21 31 26 27 32 28V15Q26 14 21 18V31"/>
  </svg>;
}

export default function Rafah({ lang }) {
  const t = strings[lang];
  const [rows, setRows] = useState(applicants);
  const [filter, setFilter] = useState(0);
  const [active, setActive] = useState(0);
  const [time, setTime] = useState(0);
  const detail = useRef(null);
  const queue = useRef(null);
  const visible = rows.filter(row => !filter || row.stage === filter);
  const current = rows[active];
  const fullName = row => lang === 'ar' ? row.arabic : row.name;
  const number = value => value.toLocaleString(lang === 'ar' ? 'ar-EG' : lang);
  const ratio = (value, total) => [number(value), number(total)].join(lang === 'ar' ? ' من ' : ' / ');
  const date = new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG' : lang, {
    weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', timeZone: 'UTC',
  });
  const free = slots.map((_, i) => i).filter(i => !rows.some(row => row.slot === i));
  const choice = free.includes(time) ? time : free[0];
  const count = stage => rows.filter(row => !stage || row.stage === stage).length;

  function selectStage(stage) {
    setFilter(stage);
    setActive(rows.findIndex(row => !stage || row.stage === stage));
  }
  function update(patch) {
    setRows(rows.map(row => row.id === active ? { ...row, ...patch } : row));
    if (patch.stage) {
      setFilter(0);
      requestAnimationFrame(() => focusOnMobile(detail));
    }
  }
  function focusOnMobile(target) {
    if (target.current && window.matchMedia('(max-width: 760px)').matches) {
      target.current.focus({ preventScroll: true });
      target.current.scrollIntoView({ block: 'start' });
    }
  }

  return <div dir={lang === 'ar' ? 'rtl' : 'ltr'} className={css.app}>
    <aside className={css.rail}>
      <div className={css.identity}><SchoolMark/><div><strong>{t.school}</strong><span>{t.term} <bdi>2027/28</bdi></span></div></div>
      <section className={css.seats}>
        <h2>{t.seats}</h2>
        {grades.map(([grade, base, total]) => {
          const left = base - rows.filter(row => row.grade === grade && row.stage === 3).length;
          return <div key={grade}>
            <span>{t.grade} {number(grade)}</span><b>{ratio(left, total)}</b>
            <div className={css.bar}><div style={{ width: left / total * 100 + '%' }} /></div>
          </div>;
        })}
      </section>
      <svg className={css.arch} viewBox="0 0 220 180" aria-hidden="true" fill="none" stroke="currentColor">
        {[8, 18, 30, 44, 60, 78].map(x => <path key={x} d={`M${x} 180V110Q${x} ${50+x} 110 ${x}Q${220-x} ${50+x} ${220-x} 110V180`}/>)}
        <circle cx="110" cy="130" r="18"/><path d="M0 148H220M0 155H220M0 162H220"/>
      </svg>
    </aside>
    <div className={css.workspace}>
      <div className={css.top}>
        <div><p>{t.demo}</p><h1>{t.title}</h1></div>
        <button data-rafah="reset" className={css.reset} onClick={() => { setRows(applicants); setActive(0); setFilter(0); setTime(0); }}>
          <span aria-hidden="true">↻</span> {t.reset}
        </button>
      </div>
      <div className={css.metrics}>
        {t.stages.map((label, index) => <button key={index} aria-pressed={filter === index} onClick={() => selectStage(index)}>
          <span className={css.dot} data-stage={index}/>{label}<strong>{number(count(index))}</strong>
        </button>)}
      </div>
      <div className={css.panels}>
        <section className={css.queue} ref={queue} tabIndex={-1} aria-label={t.queue}>
          <h2>{t.queue}<span>{number(visible.length)}</span></h2>
          {visible.map(row => <button data-rafah="applicant" key={row.id} aria-pressed={active === row.id}
            onClick={() => { setActive(row.id); focusOnMobile(detail); }}>
            <span className={css.avatar} aria-hidden="true">{fullName(row).slice(0, 1)}</span>
            <span><strong>{fullName(row)}</strong><small>{t.grade} {number(row.grade)}</small></span>
            <span className={css.badge} data-stage={row.stage}>{t.stages[row.stage]}</span>
          </button>)}
          {!visible.length && <p>{t.empty}</p>}
        </section>
        {current ? <section className={css.detail} ref={detail} tabIndex={-1} aria-label={fullName(current)}>
          <div className={css.person}>
            <div><small><bdi>RF-2027-10{current.id + 1}</bdi> · {t.grade} {number(current.grade)}</small>
              <h2>{fullName(current)}</h2></div>
            <span data-rafah="status" role="status" className={css.badge} data-stage={current.stage}>{t.stages[current.stage]}</span>
          </div>
          <div className={css.step} data-rafah="documents">
            <h3>{t.documents}<span>{ratio(current.docs.filter(Boolean).length, 2)}</span></h3>
            {t.papers.map((label, i) => <label key={i}>
              <input type="checkbox" checked={current.docs[i]} disabled={current.stage !== 1}
                onChange={() => update({ docs: current.docs.map((value, j) => i === j ? !value : value) })} />
              {label}
            </label>)}
          </div>
          <div className={css.step}>
            <h3>{t.interview}</h3>
            {current.stage === 1 ? <>
              <select aria-label={t.time} data-rafah="slot" value={choice} onChange={event => setTime(Number(event.target.value))}>
                {free.map(i => <option key={i} value={i}>{date.format(slots[i])}</option>)}
              </select>
              {!current.docs.every(Boolean) && <p>{t.hint}</p>}
              <button className={css.action} data-rafah="schedule" disabled={!current.docs.every(Boolean)}
                onClick={() => update({ stage: 2, slot: choice })}>{t.schedule}</button>
            </> : <>
              <strong>{date.format(slots[current.slot])}</strong>
              {current.stage === 2 ? <button className={css.action} data-rafah="admit"
                onClick={() => update({ stage: 3 })}>{t.admit}</button>
                : <p className={css.complete}>{t.done}</p>}
            </>}
          </div>
          <button className={css.back} onClick={() => { selectStage(0); focusOnMobile(queue); }}>{t.back}</button>
        </section> : <button className={css.reset} onClick={() => selectStage(0)}>{t.back}</button>}
      </div>
    </div>
  </div>;
}
