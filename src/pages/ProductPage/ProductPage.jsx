import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Rillo from './Rillo.jsx';
import GalleryGrid from '../../components/GalleryGrid/GalleryGrid';
import Lightbox from '../../components/Lightbox/Lightbox';
import { useLang } from '../../i18n/useLang.js';
import { PROFILE } from '../../data/humanApi.js';
import { collection } from './collection.js';
import { RainFrame } from '../Portfolio/CreativeRain.jsx';
import { Arrow, Contact, Header } from '../Portfolio/Portfolio.jsx';
import { editorial } from '../Portfolio/editorial.js';
import styles from './ProductPage.module.css';

const filters = {
  all: { en: 'All', de: 'Alle', ar: 'الكل' },
  food: { en: 'Food & drink', de: 'Essen & Trinken', ar: 'مأكولات ومشروبات' },
  care: { en: 'Beauty & wellness', de: 'Beauty & Wellness', ar: 'جمال وعناية' },
  objects: { en: 'Objects', de: 'Gegenstände', ar: 'أغراض يومية' },
  campaigns: { en: 'Campaigns', de: 'Kampagnen', ar: 'حملات إعلانية' },
};

const labels = {
  en: {
    layout: 'Gallery layout', grid: 'Gallery', sheet: 'Contact sheet', action: 'Discuss a campaign',
    back: 'Back to portfolio', filter: 'Filter images', count: n => `${n} images`,
    campaigns: ['Al Noor', 'Premium Care · Mug', 'Street food', 'Premium Care · Identity', 'Bridgestone · Motion', 'Bridgestone · Speed', 'Double', 'Chocolate', 'Back to school', 'School break'],
  },
  de: {
    layout: 'Galerieansicht', grid: 'Galerie', sheet: 'Übersicht', action: 'Kampagne anfragen',
    back: 'Zurück zum Portfolio', filter: 'Bilder filtern', count: n => `${n} Bilder`,
    campaigns: ['Al Noor', 'Premium Care · Tasse', 'Streetfood', 'Premium Care · Markenauftritt', 'Bridgestone · Bewegung', 'Bridgestone · Tempo', 'Double', 'Schokolade', 'Schulstart', 'Schulpause'],
  },
  ar: {
    layout: 'طريقة العرض', grid: 'المعرض', sheet: 'مصغّرات', action: 'ناقش حملة إعلانية',
    back: 'العودة إلى معرض الأعمال', filter: 'تصفية الصور', count: n => `${n} ${n <= 10 ? 'صور' : 'صورة'}`,
    campaigns: ['النور', 'بريميوم كير · كوب', 'مأكولات الشارع', 'بريميوم كير · الهوية البصرية', 'بريدجستون · الحركة', 'بريدجستون · السرعة', 'دبل', 'شوكولاتة', 'العودة إلى المدرسة', 'الاستراحة المدرسية'],
  },
};

function ProductPage() {
  const { t: { photos: t }, home, lang } = useLang();
  const copy = editorial[lang];
  const ui = labels[lang];
  const [params, setParams] = useSearchParams();
  const requested = params.get('collection');
  const filter = Object.hasOwn(filters, requested) ? requested : 'all';
  const [compact, setCompact] = useState(false);
  const items = collection
    .filter(item => filter === 'all' || item.category === filter)
    .map(item => ({
      ...item,
      title: ui.campaigns[item.id - 100] ?? t.item(item).title,
      alt: item.alt[lang],
    }));

  const [opener, setOpener] = useState(null);
  const selectedIndex = items.findIndex(item => String(item.id) === params.get('image'));

  // Preserve a shareable image address without creating a history entry
  // or scrolling the gallery on every key press.
  function syncAddress(nextFilter, id) {
    const next = new URLSearchParams(params);
    if (nextFilter === 'all') next.delete('collection');
    else next.set('collection', nextFilter);
    if (id) next.set('image', id);
    else next.delete('image');
    setParams(next, { replace: true, preventScrollReset: true });
  }

  return (
    <RainFrame>
      <Header />
      <main className={styles.productPage} data-rain="design" id="top">
        <div className="folio-frame">
          <Link className={`folio-inline ${styles.back}`} to={`${home}#photography-title`}>
            <Arrow direction="inline" /> {ui.back}
          </Link>
          <div className={styles.header}>
            <h1 className="folio-display">{t.title}<i aria-hidden="true">.</i></h1>
            <div>
              <p>{copy.photosIntro}</p>
              <a className="folio-inline" href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(ui.action)}`}>{ui.action}<Arrow /></a>
            </div>
          </div>
          <div className={styles.toolbar}>
            <div className={styles.filters} role="group" aria-label={ui.filter}>
              {Object.entries(filters).map(([key, label]) => (
                <button key={key} type="button" aria-pressed={key === filter} onClick={() => syncAddress(key)}>
                  {label[lang]}
                </button>
              ))}
            </div>
            <div className={styles.view}>
              <p role="status">{ui.count(items.length)}</p>
              <div role="group" aria-label={ui.layout}>
                {[false, true].map((dense) => (
                  <button type="button" key={String(dense)} aria-label={dense ? ui.sheet : ui.grid} title={dense ? ui.sheet : ui.grid} aria-pressed={compact === dense} onClick={() => setCompact(dense)}>
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
                      {Array.from({ length: dense ? 9 : 4 }, (_, n) => {
                        const columns = dense ? 3 : 2;
                        const step = 18 / columns;
                        return <rect key={n} x={n % columns * step + 1} y={Math.floor(n / columns) * step + 1} width={step - 2} height={step - 2} rx="1" />;
                      })}
                    </svg>
                  </button>
                ))}
              </div>
            </div>
          </div>
          {!compact && ['all', 'food', 'campaigns'].includes(filter) && <Rillo />}
          <GalleryGrid items={items} compact={compact} onItemClick={(index, opener) => {
            setOpener(opener);
            syncAddress(filter, items[index].id);
          }} />
        </div>
      </main>
      <Contact />
      {selectedIndex >= 0 && (
        <Lightbox images={items} selectedIndex={selectedIndex} opener={opener} onStep={id => syncAddress(filter, id)} onClose={() => { syncAddress(filter); setOpener(null); }} />
      )}
    </RainFrame>
  );
}

export default ProductPage;
