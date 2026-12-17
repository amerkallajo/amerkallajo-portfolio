const de = document.documentElement.lang === 'de';
const photos = [
  ['hall', 'Student hall', 'Aufenthaltshalle'],
  ['classroom-visualization', 'Classroom concept', 'Entwurf eines Klassenraums'],
  ['administration', 'School office', 'Schulverwaltung'],
];
let photo = 0;
document.querySelector('figcaption button').onclick = () => {
  photo = (photo + 1) % photos.length;
  document.querySelector('figure img').src = 'school-' + photos[photo][0] + '-960.webp';
  document.querySelector('figcaption span').textContent = photos[photo][de ? 2 : 1];
};

const dialog = document.querySelector('dialog');
const form = dialog.querySelector('form');
const [back, next] = form.querySelectorAll('button');
const steps = form.querySelectorAll('div');
const headings = de ? ['Angaben zur Schülerin', 'Kontakt', 'Angaben prüfen'] : ['Student details', 'Family contact', 'Review application'];
let step = 0;
function show(n) {
  step = n;
  dialog.querySelector('h2').textContent = headings[n];
  steps.forEach((section, index) => section.hidden = index !== n);
  back.hidden = !n;
  next.textContent = n === 2 ? (de ? 'Fertig' : 'Finish') : (de ? 'Weiter' : 'Next');
  const [name, grade, guardian, contact] = Array.from(form.querySelectorAll('select'), el => el.value);
  const [first, second] = steps[2].querySelectorAll('p');
  first.textContent = name + (de ? ' · Klasse ' : ' · Grade ') + grade;
  second.textContent = guardian + ' · ' + contact;
  if (dialog.open) (steps[n].querySelector('select') || next).focus();
}
document.querySelectorAll('[data-apply]').forEach(button => button.onclick = () => {
  form.reset();
  show(0);
  dialog.showModal();
});
dialog.querySelector('.close').onclick = () => dialog.close();
back.onclick = () => show(step - 1);
form.onsubmit = event => {
  event.preventDefault();
  if (step === 2) dialog.close();
  else show(step + 1);
};
