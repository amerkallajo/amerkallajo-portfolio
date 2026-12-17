import { lazy, Suspense } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { localizeProjects } from '../../i18n/localize.js';
import { useLang } from '../../i18n/useLang.js';
import styles from './ProjectPage.module.css';

const demos = {
  cheflight: lazy(() => import('./ChefLight.jsx')),
  'personal-download-manager': lazy(() => import('./DownloadManager.jsx')),
  'rafah-school-management': lazy(() => import('./Rafah.jsx')),
  'freela-landing-page': lazy(() => import('./Freela.jsx')),
  unigate: lazy(() => import('./UniGate.jsx')),
};

const copy = {
  ar: { back: 'الأعمال', lang: 'اللغة', related: 'مشروع مرتبط', next: 'المشروع التالي' },
  en: { back: 'Portfolio', lang: 'Language', related: 'Related project', next: 'Next project' },
  de: { back: 'Portfolio', lang: 'Sprache', related: 'Passendes Projekt', next: 'Nächstes Projekt' },
};

export default function ProjectPage() {
  const { id } = useParams();
  const { lang, home, languageHref } = useLang();
  const all = localizeProjects(lang);
  const projects = all.filter(item => item.interactive);
  const index = projects.findIndex(item => item.id === id);
  if (index < 0) return <Navigate to={home + '#work'} replace />;
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const related = all.find(item => item.id === project.related);
  const Demo = demos[id];
  const ui = copy[lang];
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <a href={home + '#project-' + id} className={styles.back}><span aria-hidden="true">{lang === 'ar' ? '→' : '←'}</span> {ui.back}</a>
        <bdi>{project.title}</bdi>
        <nav aria-label={ui.lang} dir="ltr">
          {['ar','en','de'].map(code => (
            <Link key={code} to={languageHref(code)} lang={code} hrefLang={code} aria-current={lang === code ? 'page' : undefined}
              aria-label={{ ar: 'العربية', en: 'English', de: 'Deutsch' }[code]}>{code.toUpperCase()}</Link>
          ))}
        </nav>
      </header>
      <main>
        <Suspense fallback={<div className={styles.loading} role="status">{project.title}…</div>}>
          <Demo lang={lang} />
        </Suspense>
      </main>
      <footer className={styles.footer}>
        {related && <a href={related.url}><small>{ui.related}</small>{related.title}</a>}
        <Link to={next.url}><small>{ui.next}</small>{next.title} <span aria-hidden="true">{lang === 'ar' ? '←' : '→'}</span></Link>
      </footer>
    </div>
  );
}
