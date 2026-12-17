// The first six tiles lead to a usable example in the visitor's language.
// The complete index keeps its original project IDs for shared links.
export const features = {
  en: ['damablitz', 'sabone', 'riwaq-medical', 'easy-food', 'freela-admin', 'campaigns'],
  de: ['damablitz', 'tatiana-garder', 'suz-reinigung', 'eyad', 'suz-contracts', 'campaigns'],
  ar: ['damablitz', 'easy-food', 'riwaq-medical', 'sabone', 'juzuri', 'blue-sky'],
};

const queryLanguage = new Set([
  'rillo', 'luma-atelier', 'afandi-group', 'snowbell-cafe', 'easy-food',
  'riwaq-medical', 'sabone', 'freela-admin', 'taxi-fuel',
]);
const arabicPreview = new Set([
  'luma-atelier', 'snowbell-cafe', 'easy-food', 'riwaq-medical', 'sabone',
  'freela-admin', 'damablitz',
]);

// Some demos use a localized directory. Others accept an explicit setting
// which takes precedence over a previous visit or the browser language.
export function previewLinks(project, lang) {
  const { id, url, image } = project;
  const codes = project.languages.split(' / ');
  const preferred = lang.toUpperCase();
  const locale = codes.includes(preferred) ? lang : codes.includes('EN') ? 'en' : codes[0].toLowerCase();
  let destination = url;
  if (queryLanguage.has(id)) destination = url + '?lang=' + locale;
  if (id === 'damablitz' && lang !== 'ar') destination = url + lang + '/';
  if (id === 'eyad') destination = url + (lang === 'ar' ? 'ar/' : 'de/');
  let preview = image;
  if (locale === 'ar' && arabicPreview.has(id)) preview = image.replace('.webp', '-ar.webp');
  if (locale === 'de' && ['damablitz', 'luma-atelier'].includes(id)) preview = image.replace('.webp', '-de.webp');
  if (locale === 'ar' && ['afandi-group', 'taxi-fuel'].includes(id)) preview = '/images/studio/' + id + '-ar.webp';
  if (locale === 'ar' && id === 'eyad') preview = '/images/work/eyad-ar.webp';
  return { url: destination, image: preview, codes, locale };
}
