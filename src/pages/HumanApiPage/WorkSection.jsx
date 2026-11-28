import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES, PROJECTS, STATUS_LABELS } from '../../data/projects.js';
import { PAGE_CONTENT } from '../../utils/constants.js';
import './WorkSection.css';

const PHOTO_IDS = [101, 103, 2, 5];
const photos = PAGE_CONTENT.product.items;
const photoStrip = PHOTO_IDS.map((id) => photos.find((item) => item.id === id)).filter(Boolean);

const countFor = (id) => (id === 'all' ? PROJECTS.length : PROJECTS.filter(({ category }) => category === id).length);

function primaryLink(project) {
  if (project.url) return { href: project.url, label: 'Open project' };
  if (project.source) return { href: project.source, label: 'View code' };
  return null;
}

function ProjectCard({ project }) {
  const link = primaryLink(project);
  const media = project.image
    ? <img src={project.image} alt="" loading="lazy" width="960" height="600" />
    : <span className="work-card__plate" aria-hidden="true">{project.title}</span>;

  return (
    <li className="work-card" id={`project-${project.id}`}>
      {link
        ? <a className="work-card__media" href={link.href} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true">{media}</a>
        : <div className="work-card__media">{media}</div>}
      <p className="work-card__meta">
        <span className={`work-status work-status--${project.status}`}>{project.url || project.status !== 'live' ? STATUS_LABELS[project.status] : 'Open source'}</span>
        <span>{project.languages}</span>
        <span>{project.year}</span>
      </p>
      <h3>{project.title}</h3>
      <p className="work-card__summary">{project.summary}</p>
      {project.note && <p className="work-card__note">{project.note}</p>}
      <p className="work-card__stack">{project.stack.join(', ')}</p>
      {(link || project.domain) && (
        <p className="work-card__links">
          {link && <a className="work-card__open" href={link.href} target="_blank" rel="noreferrer">{link.label}<span className="visually-hidden">: {project.title}</span> ↗</a>}
          {project.domain && <a href={project.domain} target="_blank" rel="noreferrer">{project.domainLabel ?? 'Public site'}<span className="visually-hidden"> of {project.title}</span></a>}
          {project.url && project.source && <a href={project.source} target="_blank" rel="noreferrer">Code<span className="visually-hidden"> for {project.title}</span></a>}
        </p>
      )}
    </li>
  );
}

function WorkSection() {
  const [category, setCategory] = useState('all');
  const visible = useMemo(
    () => (category === 'all' ? PROJECTS : PROJECTS.filter((project) => project.category === category)),
    [category],
  );

  return (
    <section className="work-section" id="work" aria-labelledby="work-title">
      <div className="work-section__heading">
        <h2 id="work-title">Everything I’ve built.</h2>
        <p>
          Websites, products, tools and games, including unfinished ones. Live demos run on GitHub Pages
          without a server, so forms are not sent and some signed-in features are off.
        </p>
      </div>

      <div className="work-filters" role="group" aria-label="Filter projects">
        {CATEGORIES.map(({ id, label }) => (
          <button key={id} type="button" aria-pressed={category === id} onClick={() => setCategory(id)}>
            {label} <span>{countFor(id)}</span>
          </button>
        ))}
      </div>
      <p className="visually-hidden" role="status">{visible.length} projects shown</p>

      <ul className="work-grid">
        {visible.map((project) => <ProjectCard key={project.id} project={project} />)}
      </ul>

      <Link className="work-photos" to="/product">
        <span className="work-photos__strip" aria-hidden="true">
          {photoStrip.map((photo) => <img key={photo.id} src={photo.image} alt="" loading="lazy" width="320" height="240" />)}
        </span>
        <span className="work-photos__copy">
          <strong>Product photography and graphic design</strong>
          <span>See {photos.length} images →</span>
        </span>
      </Link>
    </section>
  );
}

export default WorkSection;
