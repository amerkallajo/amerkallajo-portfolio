import { useLayoutEffect, useRef, useState } from 'react';
import { PROFILE } from '../../data/humanApi.js';
import { copyText } from '../../utils/copyText.js';
import { useLang } from '../../i18n/useLang.js';
import styles from './Lightbox.module.css';

const actions = {
  en: ['Copy image link', 'Link copied', 'Discuss this style'],
  de: ['Bildlink kopieren', 'Link kopiert', 'Diesen Stil anfragen'],
  ar: ['انسخ رابط الصورة', 'تم نسخ الرابط', 'ناقش هذا الأسلوب'],
};

function Lightbox({ images, selectedIndex, opener, onClose, onStep }) {
  const { t: { photos: t }, dir, lang } = useLang();
  const currentIndex = selectedIndex;
  const dialog = useRef(null);
  const swipeStart = useRef(null);
  const current = images[currentIndex];
  const [copyState, setCopyState] = useState(null);
  const [copyLabel, copied, enquire] = actions[lang];
  const url = new URL(window.location.pathname, window.location.origin);
  const group = new URLSearchParams(window.location.search).get('collection');
  if (group === current.category) url.searchParams.set('collection', group);
  url.searchParams.set('image', current.id);
  const address = url.href;
  async function share() {
    try {
      await copyText(address);
      setCopyState({ url: address, success: true });
    } catch {
      setCopyState({ url: address, success: false });
    }
  }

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
    const index = (currentIndex + offset + images.length) % images.length;
    onStep(images[index].id);
    setCopyState(null);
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
        <div className={styles.actions}>
          <div>
            <button type="button" onClick={share} aria-live="polite">{copyState?.url === address && copyState.success ? copied : copyLabel}</button>
            <a href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(enquire + ' — ' + current.title)}&body=${encodeURIComponent(address)}`}>{enquire}</a>
          </div>
          {copyState?.url === address && !copyState.success && <input readOnly aria-label={copyLabel} dir="ltr" value={address} onFocus={event => event.target.select()} />}
        </div>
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
