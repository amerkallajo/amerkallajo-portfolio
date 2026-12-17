import { Navigate, useParams } from 'react-router-dom';
import { localizeProjects } from '../../i18n/localize.js';
import { useLang } from '../../i18n/useLang.js';
import './ProjectPreview.css';

const labels = {
  ar: { back: 'الأعمال', preview: 'معاينة تفاعلية', original: 'الأصل' },
  en: { back: 'Portfolio', preview: 'Interactive preview', original: 'Original' },
  de: { back: 'Portfolio', preview: 'Interaktive Vorschau', original: 'Original' },
};

export default function ProjectPreview() {
  const { id } = useParams();
  const { home, lang, t } = useLang();
  const project = localizeProjects(lang).find(p => p.id === id);
  const ui = labels[lang];
  if (!project?.preview) return <Navigate to={home + (project ? '#project-' + id : '#work')} replace />;
  return (
    <main className="folio project-preview">
      <header>
        <a href={home + '#project-' + id}><span aria-hidden="true">{lang === 'ar' ? '→' : '←'}</span> {ui.back}</a>
        <h1>{project.title} <span>· {ui.preview}</span></h1>
        {project.originalUrl
          ? <a href={project.originalUrl} hrefLang={project.originalLocale}>{ui.original} ({project.originalLocale.toUpperCase()}) ↗</a>
          : <a href={project.source}>{t.work.code} ↗</a>}
      </header>
      <iframe title={ui.preview + ' · ' + project.title} src={project.preview} allowFullScreen />
    </main>
  );
}
