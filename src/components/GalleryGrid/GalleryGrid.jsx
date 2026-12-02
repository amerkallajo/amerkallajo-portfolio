import { useLang } from '../../i18n/useLang.js';
import styles from './GalleryGrid.module.css';

function GalleryGrid({ items, onItemClick }) {
  const { t } = useLang();

  if (!items.length) return <p>{t.photos.empty}</p>;
  return (
    <ul className={styles.grid}>
      {items.map((item, index) => {
        const content = (
          <>
            {item.image && <img src={item.image} alt="" loading="lazy" decoding="async" />}
            <span className={styles.caption}>
              <strong>{item.title}</strong>
              {item.description && <span>{item.description}</span>}
            </span>
          </>
        );
        return (
          <li key={item.id}>
            {item.link
              ? <a className={styles.item} href={item.link} target="_blank" rel="noreferrer">{content}</a>
              : <button className={styles.item} type="button" onClick={(event) => onItemClick(index, event.currentTarget)}>{content}</button>}
          </li>
        );
      })}
    </ul>
  );
}

export default GalleryGrid;
