export const animationLabPaths = {
  ar: '/portfolio/animation-lab/',
  en: '/portfolio/en/animation-lab/',
  de: '/portfolio/de/animation-lab/',
};

export const animationLabV2Paths = {
  ar: '/portfolio/animation-lab-v2/',
  en: '/portfolio/en/animation-lab-v2/',
  de: '/portfolio/de/animation-lab-v2/',
};

export const animationLabTitles = { ar: 'مختبر الحركة', en: 'Animation Lab', de: 'Animationslabor' };
export const animationLabV2Titles = { ar: 'مختبر الحركة ٢', en: 'Animation Lab 2', de: 'Animationslabor 2' };

const labs = [
  { paths: animationLabPaths, titles: animationLabTitles },
  { paths: animationLabV2Paths, titles: animationLabV2Titles },
];

export function animationLabFor(path) {
  return labs.find(({ paths }) => Object.values(paths).some(route => route === path || route === path + '/'));
}

export function isAnimationLabPath(path) {
  return Boolean(animationLabFor(path));
}
