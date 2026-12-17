const form = document.querySelector('#assessment');
const dialog = document.querySelector('dialog');
function review() {
  let score = 10;
  for (const select of form.querySelectorAll('select')) {
    document.getElementById(select.name).textContent = select.selectedOptions[0].text;
    score += Number(select.value);
  }
  document.querySelector('#score').textContent = Math.min(score, 100);
  document.querySelector('#priority').textContent = score >= 65 ? 'Hoch' : score >= 40 ? 'Mittel' : 'Gering';
  document.querySelector('#action').textContent = score >= 65
    ? 'Termin binnen 48 Stunden'
    : score >= 40 ? 'Unterlagen prüfen' : 'Erstgespräch planen';
}
document.querySelectorAll('[data-start]').forEach(button => button.onclick = () => dialog.showModal());
document.querySelector('.close').onclick = () => dialog.close();
form.onsubmit = event => {
  event.preventDefault();
  review();
  dialog.close();
  document.querySelector('#akte').focus();
};
document.querySelector('#reset').onclick = () => {
  form.reset();
  review();
};
review();
