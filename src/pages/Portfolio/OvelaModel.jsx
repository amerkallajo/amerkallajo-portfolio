import { useEffect, useRef } from 'react';

const labels = {
  en: ['Explore the layers of a tooth in 3D', 'Compare first appointments'],
  de: ['Zahnschichten in 3D erkunden', 'Ersttermine vergleichen'],
  ar: ['استكشف طبقات السنّ بنموذج ثلاثي الأبعاد', 'قارن بين الزيارات الأولى'],
};

export default function OvelaModel({ url, lang }) {
  const frame = useRef(null);
  const [title, compare] = labels[lang];

  useEffect(() => {
    const origin = new URL(url).origin;
    function fit(event) {
      if (event.origin !== origin || event.source !== frame.current?.contentWindow) return;
      if (event.data?.type !== 'ovela:height') return;
      const { height } = event.data;
      if (Number.isFinite(height) && height > 0 && height < 3000) {
        frame.current.style.height = Math.ceil(height) + 'px';
      }
    }
    window.addEventListener('message', fit);
    return () => window.removeEventListener('message', fit);
  }, [url]);

  return (
    <figure className="ovela-model">
      <iframe ref={frame} src={url + '#tooth'} title={title} loading="lazy" />
      <figcaption>
        <a className="folio-inline" href={url + '#care'}>{compare}
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M5 19 19 5M6 5h13v13" />
          </svg>
        </a>
      </figcaption>
    </figure>
  );
}
