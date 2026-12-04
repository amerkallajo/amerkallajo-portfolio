import { useState } from 'react';
import { Link } from 'react-router-dom';
import GalleryGrid from '../../components/GalleryGrid/GalleryGrid';
import Lightbox from '../../components/Lightbox/Lightbox';
import { useLang } from '../../i18n/useLang.js';
import { PAGE_CONTENT } from '../../utils/constants';
import { Arrow, Contact, Header } from '../Portfolio/Portfolio.jsx';
import { editorial } from '../Portfolio/editorial.js';
import styles from './ProductPage.module.css';

function ProductPage() {
  const { t: { photos: t }, home, lang } = useLang();
  const copy = editorial[lang];
  const items = PAGE_CONTENT.product.items.map(t.item);
  const [selection, setSelection] = useState(null);

  return (
    <div className="folio">
      <Header />
      <main className={styles.productPage} id="top">
        <div className="folio-frame">
          <Link className="folio-inline" to={`${home}#photography-title`}>
            {lang === 'ar' ? 'العودة إلى معرض الأعمال' : lang === 'de' ? 'Zurück zum Portfolio' : 'Back to portfolio'} <Arrow direction="inline" />
          </Link>
          <div className={styles.header}>
            <div>
              <p className="folio-label">{copy.photosLabel}</p>
              <h1 className="folio-display">{t.title}</h1>
            </div>
            <p>{t.description}</p>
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
