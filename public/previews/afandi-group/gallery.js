const projects = [
  ['heritage-restoration', 'Historischer Innenhof', 'Im Zentrum des traditionellen Hauses steht ein steinerner Brunnen. Holzfenster und Türen in warmen Tönen bilden einen Kontrast zum hellen Mauerwerk.'],
  ['luxury-villa', 'Privatvilla', 'Große Glasflächen öffnen den Wohnraum zur Terrasse. Die auskragende obere Etage spendet Schatten am Pool und rahmt den Blick in den Garten.'],
  ['public-library', 'Öffentliche Bibliothek', 'Das verglaste Satteldach lenkt Tageslicht in die Mitte der Bibliothek. Zwischen den Bücherregalen laden kleine Lesebereiche mit Sesseln zum Verweilen ein.'],
  ['hotel-lobby', 'Hotelhalle', 'Stein, dunkles Holz und indirektes Licht prägen den Empfang. Die beiden Sitzgruppen lassen die Sichtachse vom Eingang bis zur Rezeption frei.'],
];
const modal = document.querySelector('dialog');
let index = 0;
function selectProject(delta) {
  index = (index + delta + projects.length) % projects.length;
  const [photo, title, description] = projects[index];
  document.querySelector('#photo').src = photo + '.jpg';
  document.querySelector('#title').textContent = title;
  document.querySelector('#count').textContent = '0' + (index + 1) + ' / 04';
  document.querySelector('#detail').src = photo + '.jpg';
  document.querySelector('#heading').textContent = title;
  document.querySelector('#description').textContent = description;
}
document.querySelectorAll('[data-open]').forEach(button => button.onclick = () => modal.showModal());
document.querySelectorAll('[data-next]').forEach(button => button.onclick = () => selectProject(1));
document.querySelector('#prev').onclick = () => selectProject(-1);
document.querySelector('.close').onclick = () => modal.close();
document.addEventListener('keydown', event => {
  if (event.key === 'ArrowRight') selectProject(1);
  if (event.key === 'ArrowLeft') selectProject(-1);
});
selectProject(0);
