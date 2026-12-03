import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLang } from '../../i18n/useLang.js';
import styles from './Layout.module.css';

function Layout({ children }) {
  const { pathname, hash, key } = useLocation();
  const { lang, dir, t } = useLang();

  useLayoutEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return undefined;
    }

    return scrollToHash(hash);
  }, [pathname, hash, key]);

  useLayoutEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    document.title = t.meta.title;
  }, [lang, dir, t, pathname]);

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
