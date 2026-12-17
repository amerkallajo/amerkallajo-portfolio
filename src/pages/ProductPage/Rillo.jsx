import { useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useLang } from '../../i18n/useLang.js';
import { Arrow } from '../Portfolio/Portfolio.jsx';
import styles from './ProductPage.module.css';

const copy = {
  en: {
    tag: 'Independent concept · Brand identity',
    title: 'Rillo citrus soda',
    description: 'One wordmark, three flavours. Open a design to switch flavours, compare palettes or save a poster.',
    labels: ['Packaging', 'Launch poster', 'Brand kit'],
  },
  de: {
    tag: 'Freies Konzept · Markendesign',
    title: 'Rillo Zitruslimonade',
    description: 'Eine Wortmarke, drei Sorten. Öffnen Sie einen Entwurf, um die Sorte zu wechseln, Farben zu vergleichen oder ein Plakat zu speichern.',
    labels: ['Verpackung', 'Plakat', 'Designvorlagen'],
  },
  ar: {
    tag: 'مشروع تصوّري مستقل · هوية بصرية',
    title: 'ريلّو للحمضيات',
    description: 'شعار واحد لثلاث نكهات. افتح أحد التصاميم لتبديل النكهة أو مقارنة الألوان أو تنزيل الملصق.',
    labels: ['العبوة', 'ملصق الحملة', 'عناصر الهوية'],
  },
};

export default function Rillo() {
  const { lang } = useLang();
  const ui = copy[lang];
  const { hash } = useLocation();
  const panel = useRef(null);
  // This route loads on demand, so the layout can resolve the hash before the panel mounts.
  useLayoutEffect(() => {
    if (hash === '#rillo') panel.current.scrollIntoView({ block: 'start', behavior: 'instant' });
  }, [hash]);
  return (
    <section ref={panel} className={styles.brand} id="rillo" aria-labelledby="rillo-title">
      <div>
        <p className="folio-label">{ui.tag}</p>
        <h2 id="rillo-title">{ui.title}</h2>
        <p>{ui.description}</p>
      </div>
      <div className={styles.boards}>
        {[['orange', 'pack'], ['lime', 'poster'], ['grapefruit', 'kit']].map(([fruit, view], i) => (
          <a key={view} href={`https://amerkallajo.github.io/work/rillo/?lang=${lang}&fruit=${fruit}&view=${view}`}>
            <img src={`/images/work/rillo-${view}${view === 'poster' ? '-' + lang : ''}.webp`} width="660" height="660" alt="" />
            <span>{ui.labels[i]} <Arrow /></span>
          </a>
        ))}
      </div>
    </section>
  );
}
