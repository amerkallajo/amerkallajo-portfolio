import { useLayoutEffect, useRef, useState } from 'react';
import { useLang } from '../../i18n/useLang.js';
import styles from './Lightbox.module.css';

function Lightbox({ images, selectedIndex, opener, onClose }) {
  const { t: { photos: t }, dir } = useLang();
  const [currentIndex, setCurrentIndex] = useState(selectedIndex);
  const dialog = useRef(null);
  const swipeStart = useRef(null);
  const current = images[currentIndex];

  useLayoutEffect(() => {
    const modal = dialog.current;
    const previousOverflow = document.documentElement.style.overflow;
    modal.showModal();
    document.documentElement.style.overflow = 'hidden';
    return () => {
      modal.close();
      document.documentElement.style.overflow = previousOverflow;
      opener?.focus({ preventScroll: true });
    };
  }, [opener]);

  function step(offset) {
    setCurrentIndex((index) => (index + offset + images.length) % images.length);
  }

  return (
    <dialog
      className={styles.dialog}
      ref={dialog}
      aria-label={t.title}
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === dialog.current) onClose(); }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          step((event.key === 'ArrowRight' ? 1 : -1) * (dir === 'rtl' ? -1 : 1));
        }
      }}
    >
      <div className={styles.lightbox}>
        <button className={styles.close} type="button" onClick={onClose} aria-label={t.close}>×</button>
        <button className={styles.previous} type="button" onClick={() => step(-1)} aria-label={t.previous}>{dir === 'rtl' ? '→' : '←'}</button>
        <figure
          className={styles.figure}
          onTouchStart={(event) => { swipeStart.current = event.touches[0].clientX; }}
          onTouchEnd={(event) => {
            if (swipeStart.current === null) return;
            const distance = swipeStart.current - event.changedTouches[0].clientX;
            if (Math.abs(distance) > 45) step(Math.sign(distance) * (dir === 'rtl' ? -1 : 1));
            swipeStart.current = null;
          }}
          onTouchCancel={() => { swipeStart.current = null; }}
        >
          <img key={current.image} src={current.image} alt={current.alt || current.title || t.image} draggable="false" />
          <figcaption aria-live="polite">{current.title} <bdi dir="ltr">{currentIndex + 1} / {images.length}</bdi></figcaption>
        </figure>
        <button className={styles.next} type="button" onClick={() => step(1)} aria-label={t.next}>{dir === 'rtl' ? '←' : '→'}</button>
      </div>
    </dialog>
  );
}

export default Lightbox;
