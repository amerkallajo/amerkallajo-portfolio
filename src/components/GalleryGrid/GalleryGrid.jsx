import { useLang } from '../../i18n/useLang.js';
import styles from './GalleryGrid.module.css';

function GalleryGrid({ items, compact, onItemClick }) {
  const { t } = useLang();

  if (!items.length) return <p>{t.photos.empty}</p>;
  return (
    <ul className={styles.grid} data-compact={compact}>
      {items.map((item, index) => {
        const content = (
          <>
            <span className={styles.frame}>
              <img src={item.image} alt={item.alt ?? ''} loading={index < 3 ? 'eager' : 'lazy'} decoding="async" />
            </span>
            <span className={styles.caption}>
              <bdi>{item.title}</bdi>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M10 3v14M3 10h14" />
              </svg>
            </span>
          </>
        );
        return (
          <li
            key={item.id}
            data-format={item.format}
            data-reveal="photo"
            style={{ '--trio-delay': `${(index % 3) * 90}ms`, '--pair-delay': `${(index % 2) * 90}ms` }}
          >
            {item.link
              ? <a className={styles.item} href={item.link} target="_blank" rel="noreferrer">{content}</a>
              : <button className={styles.item} type="button" aria-haspopup="dialog" onClick={(event) => onItemClick(index, event.currentTarget)}>{content}</button>}
          </li>
        );
      })}
    </ul>
  );
}

export default GalleryGrid;
