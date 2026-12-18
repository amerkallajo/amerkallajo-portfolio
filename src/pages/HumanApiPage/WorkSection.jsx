import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CATEGORIES, PROJECTS } from '../../data/projects.js';
import { localizeProjects } from '../../i18n/localize.js';
import { copyText } from '../../utils/copyText.js';
import { useLang } from '../../i18n/useLang.js';
import './WorkSection.css';

const INITIAL_LIMIT = 7;

const archive = {
  en: {
    count: (count) => `${count} projects`,
    share: 'Copy project link', copied: 'Link copied',
    search: 'Search projects',
    placeholder: 'Try “React” or “Road Cost”',
    more: (count) => `Show all ${count} projects`,
    fewer: 'Show fewer projects',
    empty: 'No projects match your search.',
    reset: 'Clear search and filters',
  },
  de: {
    share: 'Projektlink kopieren', copied: 'Link kopiert',
    count: count => `${count} Projekte`, search: 'Projekte suchen', placeholder: 'Z. B. React oder Road Cost',
    more: count => `Alle ${count} Projekte anzeigen`, fewer: 'Weniger Projekte anzeigen', empty: 'Keine passenden Projekte gefunden.', reset: 'Suche und Filter zurücksetzen',
  },
  ar: {
    count: (count) => `${count} مشروعًا`,
    share: 'انسخ رابط المشروع', copied: 'تم نسخ الرابط',
    search: 'ابحث عن مشروع',
    placeholder: 'ابحث باسم المشروع أو التقنية',
    more: (count) => `اعرض المشاريع كلها (${count})`,
    fewer: 'اعرض مشاريع أقل',
    empty: 'لا توجد مشاريع تطابق بحثك.',
    reset: 'امسح البحث والتصفية',
  },
};
const asSearchText = (value) => value.normalize('NFKC').toLowerCase().replace(/[\u064b-\u065f]/g, '');

function orderProjects(projects, lang) {
  const local = projects.filter(project => project.codes.includes(lang.toUpperCase()));
  const firstInCategory = CATEGORIES.map(({ id }) =>
    local.find(project => project.category === id)
  ).filter(Boolean);
  const other = projects.filter(project => project.codes.includes('EN'));
  return [...new Set([...firstInCategory, ...local, ...other, ...projects])];
}

function CopyProject({ id }) {
  const { home, lang } = useLang();
  const ui = archive[lang];
  const [state, setState] = useState('');
  const address = new URL(home + '#project-' + id, window.location.origin).href;
  async function copyLink() {
    try {
      await copyText(address);
      setState('copied');
    } catch {
      setState('select');
    }
  }
  return (
    <>
      <button type="button" className="project-copy" onClick={copyLink} aria-live="polite">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M10 14a5 5 0 0 0 7 0l4-4a5 5 0 0 0-7-7l-2 2M14 10a5 5 0 0 0-7 0l-4 4a5 5 0 0 0 7 7l2-2" />
        </svg>
        {state === 'copied' ? ui.copied : ui.share}
      </button>
      {state === 'select' && <input aria-label={ui.share} dir="ltr" readOnly value={address} onFocus={e => e.target.select()} />}
    </>
  );
}

function ProjectLink({ href, children }) {
  return (
    <a href={href}>
      {children}
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 12 12 4M5 4h7v7" />
      </svg>
    </a>
  );
}

function ProjectRow({ project, index, t, open, related }) {
  const primary = project.url || project.source;
  return (
    <li
      className="work-card folio-archive__row"
      id={`project-${project.id}`}
      data-reveal="row"
      style={{ '--row-delay': `${(index % INITIAL_LIMIT) * 42}ms` }}
    >
      <details open={open || undefined}>
        <summary>
          <span className="folio-archive__thumb" aria-hidden="true">
            {project.image
              ? <img src={project.image} alt="" loading="lazy" decoding="async" width="100" height="62" />
              : <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M7 7 2 12l5 5m10-10 5 5-5 5M14 4l-4 16" /></svg>}
          </span>
          <span className="folio-archive__name">{project.title}</span>
          <span className="folio-archive__category">{t.categories[project.category]}</span>
          <bdi className="folio-archive__year" dir="ltr">{project.codes.join(' · ')}</bdi>
          <span className="folio-archive__plus" aria-hidden="true" />
        </summary>
        <div className="folio-archive__detail">
          {project.image && <img src={project.image} alt="" loading="lazy" decoding="async" width="360" height="225" />}
          <div>
            <p className="folio-label">{project.year} · {t.status[project.status]} · {project.preview && t.original} <bdi>{project.languages}</bdi></p>
            <p>{project.summary}</p>
            {project.note && <p className="folio-archive__note">{project.note}</p>}
            <ul className="folio-archive__stack">
              {project.stack.map((item) => <li key={item}><bdi>{item}</bdi></li>)}
            </ul>
            {(primary || project.domain) && (
              <div className="folio-archive__links">
                {primary && <ProjectLink href={primary}>{project.preview ? t.preview : project.url ? t.open : t.viewCode}</ProjectLink>}
                {project.domain && <ProjectLink href={project.domain}>{project.domainLabel ?? t.site}</ProjectLink>}
                {project.url && project.source && <ProjectLink href={project.source}>{t.code}</ProjectLink>}
                {related && <ProjectLink href={related.url}>{related.title}</ProjectLink>}
                <CopyProject id={project.id} />
              </div>
            )}
          </div>
        </div>
      </details>
    </li>
  );
}

function WorkSection() {
  const { t: { work: t }, lang } = useLang();
  const { hash } = useLocation();
  const navigate = useNavigate();
  const copy = archive[lang];
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(false);
  const search = useRef(null);
  const allFilter = useRef(null);
  const list = useRef(null);
  const projects = useMemo(() => orderProjects(localizeProjects(lang), lang), [lang]);
  const normalized = asSearchText(query.trim());
  const filtered = Boolean(normalized) || category !== 'all';
  const all = expanded || hash.startsWith('#project-');
  const ordered = filtered ? projects.filter((project) => {
    const source = PROJECTS.find(entry => entry.id === project.id);
    if (category !== 'all' && project.category !== category) return false;
    if (!normalized) return true;
    const fields = [
      project.id.replaceAll('-', ' '), project.title, source.title, project.summary, source.summary, project.id,
      project.languages, t.categories[project.category], ...project.stack, ...source.stack,
    ];
    return asSearchText(fields.join(' ')).includes(normalized);
  }) : projects;
  const visible = filtered || all ? ordered : ordered.slice(0, INITIAL_LIMIT);

  function toggleAll() {
    setExpanded(!all);
    if (all) {
      if (hash.startsWith('#project-')) navigate('#work', { replace: true });
      allFilter.current.focus();
    } else {
      requestAnimationFrame(() => {
        list.current?.children[INITIAL_LIMIT]?.querySelector('summary')?.focus();
      });
    }
  }

  useEffect(() => {
    if (!hash.startsWith('#project-')) return;
    const project = document.getElementById(hash.slice(1));
    if (project) project.scrollIntoView({ block: 'start', behavior: 'instant' });
  }, [hash, all]);

  return (
    <section className="folio-archive folio-frame" id="work" data-rain="index" aria-labelledby="work-title">
      <div data-reveal="heading" className="folio-archive__head">
        <div>
          <p className="folio-label">{copy.count(PROJECTS.length)}</p>
          <h2 className="folio-display" id="work-title">{t.title}</h2>
          <p>{t.intro}</p>
        </div>
        <label className="folio-archive__search">
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="7.5" /><path d="m16 16 5 5" />
          </svg>
          <span className="visually-hidden">{copy.search}</span>
          <input ref={search} id="project-search" type="search" dir={query ? 'auto' : undefined} value={query} onChange={(event) => setQuery(event.target.value)} placeholder={copy.placeholder} />
        </label>
      </div>
      <div className="folio-filters" role="group" aria-label={t.filter}>
        {CATEGORIES.map(({ id }) => (
          <button type="button" ref={id === 'all' ? allFilter : null} aria-pressed={category === id} key={id} onClick={() => setCategory(id)}>
            {t.categories[id]}
          </button>
        ))}
      </div>
      <p className="visually-hidden" role="status">{t.shown(visible.length)}</p>
      {visible.length ? (
        <ul ref={list} className="folio-archive__list">
          {visible.map((project, index) => (
            <ProjectRow key={project.id} project={project} index={index} t={t} related={projects.find(p => p.related === project.id || p.id === project.related)} open={hash === `#project-${project.id}`} />
          ))}
        </ul>
      ) : (
        <div className="folio-archive__empty">
          <p>{copy.empty}</p>
          <button className="folio-button folio-button--outline" type="button" onClick={() => { setQuery(''); setCategory('all'); search.current.focus(); }}>{copy.reset}</button>
        </div>
      )}
      {!filtered && ordered.length > INITIAL_LIMIT && (
        <button className="folio-button folio-button--outline folio-archive__more" type="button" aria-expanded={all} onClick={toggleAll}>
          {all ? copy.fewer : copy.more(PROJECTS.length)} <span aria-hidden="true">{all ? '−' : '+'}</span>
        </button>
      )}
    </section>
  );
}

export default WorkSection;
