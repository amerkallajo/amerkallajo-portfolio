import { animationLabTitles } from './routes.js';

export const variants = ['a', 'b', 'c'];

export const labCopy = {
  ar: {
    title: animationLabTitles.ar,
    noScript: 'فعّل JavaScript لتجربة مشاهد الحركة.',
    a: ['بئر الضوء', 'كتل ثلاثية الأبعاد تتركّب، ثم يمرّ الضوء من الفتحة ويحطّ على المنصّة.'],
    b: ['مسار الإشارة', 'موجة من الجزيئات تتجمّع لترسم مساراً مضيئاً عبر حقل نقاط.'],
    c: ['طبقات التصميم', 'خطوط البناء والطبقات تنطبق لتكشف واجهة بألوان الموقع.'],
  },
  en: {
    title: animationLabTitles.en,
    noScript: 'Enable JavaScript to see the animation studies.',
    a: ['Lightwell', 'A 3D structure assembles as light passes through its opening onto the plinth.'],
    b: ['Signal Trace', 'A wave of particles comes together to draw a luminous route across a field of dots.'],
    c: ['Layered Reveal', 'Blueprint lines and layers snap into register to reveal an interface in the portfolio palette.'],
  },
  de: {
    title: animationLabTitles.de,
    noScript: 'Aktiviere JavaScript, um die Animationen zu sehen.',
    a: ['Lichtschacht', 'Ein 3D-Bauwerk setzt sich zusammen. Licht fällt durch seine Öffnung auf den Sockel.'],
    b: ['Signalspur', 'Eine Partikelwelle fügt sich zu einer leuchtenden Spur in einem Punktraster.'],
    c: ['Schicht für Schicht', 'Konstruktionslinien und Ebenen fügen sich zu einer Oberfläche in den Farben des Portfolios.'],
  },
};
