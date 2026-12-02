import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES, PROJECTS } from '../../data/projects.js';
import { localizeProjects } from '../../i18n/localize.js';
import { useLang } from '../../i18n/useLang.js';
import { PAGE_CONTENT } from '../../utils/constants.js';
import './WorkSection.css';

const FEATURED_IDS = ['afandi-group', 'uae-tax', 'econic-media', 'riwaq-medical'];
const PHOTO_IDS = [101, 103, 2, 5];
const photoItems = PAGE_CONTENT.product.items;
const photoStrip = PHOTO_IDS.map((id) => photoItems.find((item) => item.id === id)).filter(Boolean);

const countFor = (id) => (id === 'all' ? PROJECTS.length : PROJECTS.filter(({ category }) => category === id).length);

function primaryLink(project, t) {
  if (project.url) return { href: project.url, label: t.open };
  if (project.source) return { href: project.source, label: t.viewCode };
  return null;
}

function ProjectCard({ project, t }) {
  const link = primaryLink(project, t);
  const media = project.image
    ? <img src={project.image} alt="" loading="lazy" width="960" height="600" />
    : <span className="work-card__plate" aria-hidden="true">{project.title}</span>;

  return (
    <li className="work-card" id={`project-${project.id}`}>
      {link
        ? <a className="work-card__media" href={link.href} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true">{media}</a>
        : <div className="work-card__media">{media}</div>}
      <p className="work-card__meta">
        <span className={`work-status work-status--${project.status}`}>{project.url || project.status !== 'live' ? t.status[project.status] : t.status.source}</span>
        <span>{project.languages}</span>
        <span>{project.year}</span>
      </p>
      <h3>{project.title}</h3>
      <p className="work-card__summary">{project.summary}</p>
      {project.note && <p className="work-card__note">{project.note}</p>}
      <p className="work-card__stack"><bdi>{project.stack.join(t.separator)}</bdi></p>
      {(link || project.domain) && (
        <p className="work-card__links">
          {link && <a className="work-card__open" href={link.href} target="_blank" rel="noreferrer">{link.label}<span className="visually-hidden">: {project.title}</span> {t.arrow}</a>}
          {project.domain && <a href={project.domain} target="_blank" rel="noreferrer">{project.domainLabel ?? t.site}<span className="visually-hidden">: {project.title}</span></a>}
          {project.url && project.source && <a href={project.source} target="_blank" rel="noreferrer">{t.code}<span className="visually-hidden">: {project.title}</span></a>}
        </p>
      )}
    </li>
  );
}

function WorkSection() {
  const { t: { work: t }, lang, photos } = useLang();
  const [category, setCategory] = useState('all');
  const projects = useMemo(() => localizeProjects(lang), [lang]);
  const visible = category === 'all' ? projects : projects.filter((project) => project.category === category);

  const featured = FEATURED_IDS.map((id) => projects.find((project) => project.id === id)).filter(Boolean);
  const ar = lang === 'ar';

  return (
    <section className="work-section" id="work" aria-labelledby="work-title">
      <div className="studio-featured-heading">
        <div>
          <p className="eyebrow">{ar ? 'مختارات من أعمالي' : 'SELECTED WORK / 2025—2026'}</p>
          <h2>{ar ? 'أعمال تتحدث.' : 'Work that speaks.'}</h2>
        </div>
        <a className="studio-round-link" href="#work-archive">{ar ? 'كل المشاريع' : 'All projects'} <span aria-hidden="true">↘</span></a>
      </div>
      <div className="studio-featured-grid">
        {featured.map((project, index) => {
          const link = primaryLink(project, t);
          return (
            <article key={project.id} className="studio-featured-card">
              <a href={link?.href || '#project-' + project.id} target={link ? '_blank' : undefined} rel={link ? 'noreferrer' : undefined} className="studio-featured-media" aria-label={project.title}>
                <img src={project.image} alt="" loading="lazy" width="960" height="600" />
                <span className="studio-featured-index" aria-hidden="true">0{index + 1}</span>
                <span className="studio-featured-arrow" aria-hidden="true">↗</span>
              </a>
              <div className="studio-featured-meta">
                <div><p>{t.categories[project.category]} / {project.year}</p><h3>{project.title}</h3></div>
                <span className="studio-featured-tag">{t.status[project.status]}</span>
              </div>
              <p className="studio-featured-description">{project.summary}</p>
            </article>
          );
        })}
      </div>
      <div id="work-archive" className="work-section__heading studio-archive-heading">
        <h2 id="work-title">{t.title}</h2>
        <p>{t.intro}</p>
      </div>

      <div className="work-filters" role="group" aria-label={t.filter}>
        {CATEGORIES.map(({ id }) => (
          <button key={id} type="button" aria-pressed={category === id} onClick={() => setCategory(id)}>
            {t.categories[id]} <span>{countFor(id)}</span>
          </button>
        ))}
      </div>
      <p className="visually-hidden" role="status">{t.shown(visible.length)}</p>

      <ul className="work-grid">
        {visible.map((project) => <ProjectCard key={project.id} project={project} t={t} />)}
      </ul>

      <Link className="work-photos" to={photos}>
        <span className="work-photos__strip" aria-hidden="true">
          {photoStrip.map((photo) => <img key={photo.id} src={photo.image} alt="" loading="lazy" width="320" height="240" />)}
        </span>
        <span className="work-photos__copy">
          <strong>{t.photos}</strong>
          <span>{t.photosLink(photoItems.length)}</span>
        </span>
      </Link>
    </section>
  );
}

export default WorkSection;
