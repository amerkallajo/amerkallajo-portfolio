export const animationLabPaths = {
  ar: '/portfolio/animation-lab/',
  en: '/portfolio/en/animation-lab/',
  de: '/portfolio/de/animation-lab/',
};

export const animationLabTitles = { ar: 'مختبر الحركة', en: 'Animation Lab', de: 'Animationslabor' };

export function isAnimationLabPath(path) {
  return Object.values(animationLabPaths).some(route => route === path || route === path + '/');
}
