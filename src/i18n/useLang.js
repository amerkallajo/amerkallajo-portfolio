import { useLocation } from 'react-router-dom';
import ar from './ar.js';
import en from './en.js';

// Arabic lives at the root. English lives under /en/.
export function useLang() {
  const { pathname } = useLocation();
  const lang = pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'ar';
  const isProduct = /\/product\/?$/.test(pathname);
  const prefix = lang === 'en' ? '/en/' : '/';
  const otherPrefix = lang === 'en' ? '/' : '/en/';

  return {
    lang,
    dir: lang === 'ar' ? 'rtl' : 'ltr',
    t: lang === 'ar' ? ar : en,
    home: prefix,
    photos: `${prefix}product/`,
    switchHref: `${otherPrefix}${isProduct ? 'product/' : ''}`,
  };
}
