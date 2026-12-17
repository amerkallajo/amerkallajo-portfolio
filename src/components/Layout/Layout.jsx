import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLang } from '../../i18n/useLang.js';
import { localizeProjects } from '../../i18n/localize.js';
import { cases } from '../../pages/Portfolio/cases.js';
import { editorial } from '../../pages/Portfolio/editorial.js';
import { animationLabFor } from '../../pages/AnimationLab/routes.js';
import styles from './Layout.module.css';

function Layout({ children }) {
  const { pathname, hash, key } = useLocation();
  const { lang, dir, t } = useLang();
  const labRoute = animationLabFor(pathname);
  const lab = Boolean(labRoute);
  // In-page controls change query parameters without moving the visitor.
  const scrollKey = lab || /\/product\/?$/.test(pathname) ? pathname : key;

  useLayoutEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return undefined;
    }

    return scrollToHash(hash);
  }, [pathname, hash, scrollKey]);

  useLayoutEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    const copy = editorial[lang];
    const id = pathname.match(/\/case-studies\/([^/]+)/)?.[1];
    const study = cases.find(item => item.id === id)?.[lang];
    const previewId = pathname.match(/\/(?:preview|projects)\/([^/]+)/)?.[1];
    const preview = previewId && localizeProjects(lang).find(p => p.id === previewId);
    const robots = document.querySelector('meta[name=robots]');
    if (robots && lab && robots.dataset.labRobots === undefined) {
      robots.dataset.labRobots = robots.content;
      robots.content = 'noindex,nofollow';
    } else if (robots && !lab && robots.dataset.labRobots !== undefined) {
      robots.content = robots.dataset.labRobots;
      delete robots.dataset.labRobots;
    }
    const pageTitle = lab ? labRoute.titles[lang] : preview?.title ?? study?.title;
    const productTitle = /\/product\/?$/.test(pathname) ? copy.photosTitle : null;
    const title = pageTitle ?? productTitle;
    document.title = title ? `${title} | ${copy.brand}` : t.meta.title;
    const suffix = pathname.replace(/^\/(?:portfolio\/)?(?:en|de)(?=\/|$)/, '').replace(/^\/+|\/+$/g, '');
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.href = new URL(pathname.endsWith('/') ? pathname : pathname + '/', 'https://amerkallajo.github.io').href;
    for (const [code, prefix] of Object.entries({ ar: '/', en: '/portfolio/en/', de: '/portfolio/de/', 'x-default': '/' })) {
      let link = document.querySelector(`link[hreflang="${code}"]`);
      if (!link) { link = document.createElement('link'); link.rel = 'alternate'; link.hreflang = code; document.head.append(link); }
      const project = preview && localizeProjects(code === 'x-default' ? 'ar' : code).find(p => p.id === preview.id);
      const alternate = project?.url ?? (lab ? labRoute.paths[code === 'x-default' ? 'ar' : code] : prefix + (suffix ? suffix + '/' : ''));
      link.href = new URL(alternate, 'https://amerkallajo.github.io').href;
    }
  }, [lang, dir, t, pathname, lab, labRoute]);

  return (
    <div className={styles.layout}>
      <a href="#main-content" className={styles.skipLink}>{t.skip}</a>
      <div id="main-content" className={styles.main} tabIndex={-1}>{children}</div>
    </div>
  );
}

function scrollToHash(hash) {
  let id;
  try {
    id = decodeURIComponent(hash.slice(1));
  } catch {
    return undefined;
  }
  const frame = requestAnimationFrame(() => {
    const target = document.getElementById(id);
    for (let details = target?.closest('details'); details; details = details.parentElement.closest('details')) {
      details.open = true;
    }
    target?.scrollIntoView({ block: 'start', behavior: 'instant' });
  });
  return () => cancelAnimationFrame(frame);
}

export default Layout;
