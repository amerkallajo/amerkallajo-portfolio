import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { CATEGORIES, PROJECTS } from '../../data/projects.js';
import { localizeProjects } from '../../i18n/localize.js';
import { useLang } from '../../i18n/useLang.js';

const INITIAL_LIMIT = 7;

const archive = {
  en: {
    count: (count) => `${count} projects`,
    search: 'Search projects',
    placeholder: 'Try “React” or “Road Cost”',
    more: (count) => `Show all ${count} projects`,
    fewer: 'Show fewer projects',
    empty: 'No projects match your search.',
    reset: 'Clear search and filters',
  },
  de: {
    count: count => `${count} Projekte`, search: 'Projekte suchen', placeholder: 'Z. B. React oder Road Cost',
    more: count => `Alle ${count} Projekte anzeigen`, fewer: 'Weniger Projekte anzeigen', empty: 'Keine passenden Projekte gefunden.', reset: 'Suche und Filter zurücksetzen',
  },
  ar: {
    count: (count) => `${count} مشروعًا`,
    search: 'ابحث عن مشروع',
    placeholder: 'جرّب البحث عن «React» أو «تكاليف الطريق»',
    more: (count) => `اعرض المشاريع كلها (${count})`,
    fewer: 'اعرض مشاريع أقل',
    empty: 'لا توجد مشاريع تطابق بحثك.',
    reset: 'امسح البحث والتصفية',
  },
};
const asSearchText = (value) => value.normalize('NFKC').toLowerCase().replace(/[\u064b-\u065f]/g, '');

function previewProjects(projects) {
  const categoryExamples = CATEGORIES.map(({ id }) => projects.find((project) => project.category === id)).filter(Boolean);
  return [...new Set([...categoryExamples, ...projects])].slice(0, INITIAL_LIMIT);
}

function ProjectRow({ project, t, open }) {
  const primary = project.url || project.source;
  return (
    <li className="work-card folio-archive__row" id={`project-${project.id}`}>
      <details open={open || undefined}>
        <summary>
          <span className="folio-archive__name">{project.title}</span>
          <span className="folio-archive__category">{t.categories[project.category]}</span>
          <span className="folio-archive__year">{project.year}</span>
          <span className="folio-archive__plus" aria-hidden="true" />
        </summary>
        <div className="folio-archive__detail">
          {project.image && <img src={project.image} alt="" loading="lazy" decoding="async" width="360" height="225" />}
          <div>
            <p className="folio-label">{t.status[project.status]} · <bdi>{project.languages}</bdi></p>
            <p>{project.summary}</p>
            {project.note && <p className="folio-archive__note">{project.note}</p>}
            <p className="folio-archive__stack"><bdi>{project.stack.join(t.separator)}</bdi></p>
            {(primary || project.domain) && (
              <div className="folio-archive__links">
                {primary && <a href={primary}>{project.url ? t.open : t.viewCode}</a>}
                {project.domain && <a href={project.domain}>{project.domainLabel ?? t.site}</a>}
                {project.url && project.source && <a href={project.source}>{t.code}</a>}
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
  const copy = archive[lang];
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const [all, setAll] = useState(hash.startsWith('#project-'));
  const search = useRef(null);
  const projects = useMemo(() => localizeProjects(lang), [lang]);
  const normalized = asSearchText(query.trim());
  const matches = projects.filter((project, index) => {
    const source = PROJECTS[index];
    const fields = [project.title, source.title, project.summary, source.summary, project.id, project.languages, t.categories[project.category], ...project.stack];
    return (category === 'all' || project.category === category) && asSearchText(fields.join(' ')).includes(normalized);
  });
  const limited = !all && !hash.startsWith('#project-') && !normalized && category === 'all';
  const visible = limited ? previewProjects(matches) : matches;

  useEffect(() => {
    if (!hash.startsWith('#project-')) return;
    const project = document.getElementById(hash.slice(1));
    if (project) project.scrollIntoView({ block: 'start', behavior: 'instant' });
  }, [hash, all]);

  return (
    <section className="folio-archive folio-frame" id="work" aria-labelledby="work-title">
      <p className="folio-label">{copy.count(PROJECTS.length)}</p>
      <div className="folio-section-head">
        <h2 className="folio-display" id="work-title">{t.title}</h2>
        <p>{t.intro}</p>
      </div>
      <div className="folio-archive__controls">
        <div className="folio-archive__search">
          <label htmlFor="project-search">{copy.search}</label>
          <input ref={search} id="project-search" type="search" dir="auto" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={copy.placeholder} />
        </div>
        <div className="folio-filters" role="group" aria-label={t.filter}>
          {CATEGORIES.map(({ id }) => (
            <button type="button" aria-pressed={category === id} key={id} onClick={() => setCategory(id)}>
              {t.categories[id]}
            </button>
          ))}
        </div>
      </div>
      <p className="visually-hidden" role="status">{t.shown(matches.length)}</p>
      {visible.length ? (
        <ul className="folio-archive__list">
          {visible.map((project) => <ProjectRow key={project.id} project={project} t={t} open={hash === `#project-${project.id}`} />)}
        </ul>
      ) : (
        <div className="folio-archive__empty">
          <p>{copy.empty}</p>
          <button type="button" onClick={() => { setQuery(''); setCategory('all'); search.current.focus(); }}>{copy.reset}</button>
        </div>
      )}
      {!normalized && category === 'all' && (
        <button className="folio-button folio-button--outline folio-archive__more" type="button" onClick={() => setAll(!all)}>
          {all ? copy.fewer : copy.more(PROJECTS.length)} <span aria-hidden="true">{all ? '−' : '+'}</span>
        </button>
      )}
    </section>
  );
}

export default WorkSection;
