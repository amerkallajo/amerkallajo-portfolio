import { useLocation, Link } from 'react-router-dom';
import { useLang } from '../../i18n/useLang.js';
import { Contact, Header, Hero } from '../Portfolio/Portfolio.jsx';
import { LabArtworkV2 } from './LabArtworkV2.jsx';
import { labCopyV2, variants } from './labCopy.js';
import '../AnimationLab/AnimationLab.css';
import './AnimationLabV2.css';

export default function AnimationLabV2() {
  const { home, lang } = useLang();
  const { search, key } = useLocation();
  const requested = new URLSearchParams(search).get('variant');
  const current = variants.includes(requested) ? requested : 'a';
  const copy = labCopyV2[lang];

  return (
    <div className="folio folio-lab folio-lab2">
      <Header />
      <main>
        <nav className="folio-frame lab-picker" aria-label={copy.title}>
          <span className="folio-label">{copy.title}</span>
          <div className="lab-picker__variants" dir="ltr">
            {variants.map(variant => (
              <Link
                key={variant}
                to={{ search: `?variant=${variant}` }}
                aria-label={`${variant.toUpperCase()} · ${copy[variant][0]}`}
                aria-current={variant === current ? 'page' : undefined}
              >
                {variant.toUpperCase()}
              </Link>
            ))}
          </div>
        </nav>
        <Hero workHref={`${home}#selected-work`} artwork={
          <LabArtworkV2 key={`${key}-${current}`} variant={current} copy={copy} />
        } />
      </main>
      <Contact />
    </div>
  );
}
