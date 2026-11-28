import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLang } from '../../i18n/useLang.js';
import styles from './Layout.module.css';

function Layout({ children }) {
  const { pathname } = useLocation();
  const { lang, dir, t } = useLang();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    document.title = t.meta.title;
  }, [lang, dir, t]);

  return (
    <div className={styles.layout}>
      <a href="#main-content" className={styles.skipLink}>
        {t.skip}
      </a>
      <div id="main-content" className={styles.main}>
        {children}
      </div>
    </div>
  );
}

export default Layout;

