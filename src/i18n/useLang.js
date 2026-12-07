import { useLocation } from 'react-router-dom';
import ar from './ar.js';
import en from './en.js';
import de from './de.js';
import { animationLabFor } from '../pages/AnimationLab/routes.js';

export const homes = { ar: '/', en: '/portfolio/en/', de: '/portfolio/de/' };
const dictionaries = { ar, en, de };

export function useLang() {
  const { pathname, search } = useLocation();
  const lab = animationLabFor(pathname);
  const match = pathname.match(/^\/(?:portfolio\/)?(en|de)(?:\/|$)/);
  const lang = match?.[1] ?? 'ar';
  const relative = pathname.replace(/^\/(?:portfolio\/)?(?:en|de)(?=\/|$)/, '').replace(/^\/+|\/+$/g, '');
  const suffix = relative ? relative + '/' : '';
  return {
    lang, dir: lang === 'ar' ? 'rtl' : 'ltr', t: dictionaries[lang],
    home: homes[lang], photos: homes[lang] + 'product/',
    languageHref: target => lab ? lab.paths[target] + search : homes[target] + suffix,
  };
}
