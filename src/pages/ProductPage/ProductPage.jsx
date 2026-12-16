import { useState } from 'react';
import { Link } from 'react-router-dom';
import GalleryGrid from '../../components/GalleryGrid/GalleryGrid';
import Lightbox from '../../components/Lightbox/Lightbox';
import { useLang } from '../../i18n/useLang.js';
import { collection } from './collection.js';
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
    back: 'Back to portfolio', filter: 'Filter images', count: n => `${n} images`,
    campaigns: ['Al Noor', 'Premium Care · Mug', 'Street food', 'Premium Care · Identity', 'Bridgestone · Motion', 'Bridgestone · Speed', 'Double', 'Chocolate', 'Back to school', 'School break'],
  },
  de: {
    back: 'Zurück zum Portfolio', filter: 'Bilder filtern', count: n => `${n} Bilder`,
    campaigns: ['Al Noor', 'Premium Care · Tasse', 'Streetfood', 'Premium Care · Markenauftritt', 'Bridgestone · Bewegung', 'Bridgestone · Tempo', 'Double', 'Schokolade', 'Schulstart', 'Schulpause'],
  },
  ar: {
    back: 'العودة إلى معرض الأعمال', filter: 'تصفية الصور', count: n => `${n} ${n <= 10 ? 'صور' : 'صورة'}`,
    campaigns: ['النور', 'بريميوم كير · كوب', 'مأكولات الشارع', 'بريميوم كير · الهوية البصرية', 'بريدجستون · الحركة', 'بريدجستون · السرعة', 'دبل', 'شوكولاتة', 'العودة إلى المدرسة', 'الاستراحة المدرسية'],
  },
};

function ProductPage() {
  const { t: { photos: t }, home, lang } = useLang();
  const copy = editorial[lang];
  const ui = labels[lang];
  const [filter, setFilter] = useState('all');
  const [selection, setSelection] = useState(null);
  const items = collection
    .filter(item => filter === 'all' || item.category === filter)
    .map(item => ({
      ...item,
      title: ui.campaigns[item.id - 100] ?? t.item(item).title,
      alt: item.alt[lang],
    }));

  return (
    <div className="folio">
      <Header />
      <main className={styles.productPage} id="top">
        <div className="folio-frame">
          <Link className={`folio-inline ${styles.back}`} to={`${home}#photography-title`}>
            <Arrow direction="inline" /> {ui.back}
          </Link>
          <div className={styles.header}>
            <h1 className="folio-display">{t.title}<i aria-hidden="true">.</i></h1>
            <p>{copy.photosIntro}</p>
          </div>
          <div className={styles.toolbar}>
            <div className={styles.filters} role="group" aria-label={ui.filter}>
              {Object.entries(filters).map(([key, label]) => (
                <button key={key} type="button" aria-pressed={key === filter} onClick={() => setFilter(key)}>
                  {label[lang]}
                </button>
              ))}
            </div>
            <p role="status">{ui.count(items.length)}</p>
          </div>
          <GalleryGrid items={items} onItemClick={(index, opener) => setSelection({ index, opener })} />
        </div>
      </main>
      <Contact />
      {selection && (
        <Lightbox images={items} selectedIndex={selection.index} opener={selection.opener} onClose={() => setSelection(null)} />
      )}
    </div>
  );
}

export default ProductPage;
