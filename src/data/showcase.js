// The tiles lead to full demos in the visitor's language. The project index
// also includes translated interactive previews of single-language projects.
export const features = {
  en: ['damablitz', 'sabone', 'riwaq-medical', 'easy-food', 'freela-admin', 'campaigns'],
  de: ['damablitz', 'tatiana-garder', 'suz-reinigung', 'eyad', 'suz-contracts', 'campaigns'],
  ar: ['damablitz', 'easy-food', 'riwaq-medical', 'sabone', 'juzuri', 'blue-sky'],
};

const queryLanguage = new Set([
  'vantera', 'kern', 'ovela', 'cima-lera', 'fc-adler', 'kraftwerk', 'brutal-burger', 'rillo', 'afandi-group', 'snowbell-cafe', 'easy-food',
  'riwaq-medical', 'sabone', 'freela-admin', 'taxi-fuel', 'uae-tax',
]);
const studio = new Set(['victory-garden', 'vantera', 'kern', 'ovela', 'cima-lera', 'afandi-group', 'uae-tax', 'taxi-fuel']);

function originalDemo({ id, url }, lang) {
  if (queryLanguage.has(id)) return url + '?lang=' + lang;
  if (id === 'victory-garden') return url + lang + '.html?view=night';
  if (id === 'damablitz' && lang !== 'ar') return url + lang + '/';
  if (id === 'eyad') return url + lang + '/';
  return url;
}

function screenshot({ id, image }, lang, translated) {
  if (studio.has(id)) return '/images/studio/' + id + (lang === 'en' ? '' : '-' + lang) + '.webp';
  if (id === 'fc-adler' || id === 'kraftwerk' || id === 'brutal-burger') return image;
  if (id === 'rillo') return '/images/work/rillo-poster-' + lang + '.webp';
  if (translated) return '/images/work/' + id + '-' + lang + '.webp';
  if (id === 'eyad' && lang === 'ar') return '/images/work/eyad-ar.webp';
  if (lang !== 'en' && (queryLanguage.has(id) || id === 'damablitz')) {
    return image.replace('.webp', '-' + lang + '.webp');
  }
  return image;
}

// Resolve the link, image and available original languages together for the
// archive, featured projects, case pages, social previews and static build.
export function previewLinks(project, lang) {
  const { id } = project;
  const codes = project.languages.split(' / ');
  const home = lang === 'ar' ? '/' : '/portfolio/' + lang + '/';
  if (project.interactive) {
    return {
      codes, locale: lang, demo: true, url: home + 'projects/' + id + '/',
      image: '/images/projects/' + id + '-' + lang + '.webp',
    };
  }
  const germanGame = id === 'snowbell-cafe' && lang === 'de';
  const translated = !codes.includes(lang.toUpperCase()) || !project.url;
  const fallback = codes.includes('EN') ? 'en' : codes[0].toLowerCase();
  const originalLocale = translated || germanGame ? fallback : lang;
  const originalUrl = originalDemo(project, originalLocale);
  // External client sites may support fewer languages than the demos.
  const siteLocale = { 'afandi-group': 'ar', 'suz-reinigung': 'de' }[id] ?? originalLocale;
  const site = id === 'uae-tax' ? project.domain + '?lang=' + lang : project.domain;
  const preview = translated ? '/previews/' + id + '/' + lang + '.html' : null;
  let url = originalUrl;
  if (preview) url = home + 'preview/' + id + '/';
  if (germanGame) url = '/previews/snowbell-cafe/de.html';
  return {
    domain: siteLocale === lang ? site : undefined,
    demo: Boolean(project.domain || preview || project.status === 'demo'),
    codes, locale: lang, originalLocale, originalUrl, url, preview,
    image: screenshot(project, lang, translated),
  };
}
