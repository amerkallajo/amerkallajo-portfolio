const de = document.documentElement.lang === 'de';
const t = (en, german) => de ? german : en;
// Each lesson pairs a story with a new situation the child can try.
const lessons = [
  {
    title: t('Helping at home', 'Zu Hause helfen'),
    story: t('Samer saw his father setting the table for dinner. “How can I help?” he asked. He brought napkins and spoons. When they finished, they sat down to eat together.',
      'Samer sah, wie sein Vater den Tisch fürs Abendessen deckte. „Wie kann ich helfen?“, fragte er. Er holte Servietten und Löffel. Dann setzten sie sich gemeinsam zum Essen hin.'),
    question: t('Everyone has finished dinner. What could you do?', 'Alle sind mit dem Essen fertig. Was könntest du tun?'),
    choices: t(['Offer to clear the table', 'Leave my plate on the floor'], ['Beim Abräumen helfen', 'Den Teller auf den Boden stellen']),
    correct: 0,
    tip: t('Small jobs are easier when we work together.', 'Gemeinsam gehen kleine Aufgaben leichter.')
  },
  {
    title: t('Telling the truth', 'Die Wahrheit sagen'),
    story: t('Noor dropped her paints on the carpet. She felt a little afraid but told her father what had happened. He thanked her for being honest and helped her clean the carpet.',
      'Noor ließ ihre Farben auf den Teppich fallen. Sie hatte ein bisschen Angst, aber sie erzählte ihrem Vater, was passiert war. Er dankte ihr für ihre Ehrlichkeit und half ihr beim Saubermachen.'),
    question: t('You spill a glass of water. What do you say?', 'Du verschüttest ein Glas Wasser. Was sagst du?'),
    choices: t(['“I didn’t do it!”', '“It was an accident. I’ll help clean it up.”'], ['„Ich war das nicht!“', '„Das war ein Versehen. Ich helfe beim Aufwischen.“']),
    correct: 1,
    tip: t('Telling the truth takes courage.', 'Es braucht Mut, die Wahrheit zu sagen.')
  },
  {
    title: t('A kind word', 'Ein freundliches Wort'),
    story: t('Yazan needed a blue pencil. “May I borrow yours, please?” he asked his friend. When he finished drawing, he gave it back and said “Thank you!” His friend smiled.',
      'Yazan brauchte einen blauen Stift. „Darf ich bitte deinen ausleihen?“, fragte er seinen Freund. Nach dem Malen gab er den Stift zurück und sagte „Danke!“ Sein Freund lächelte.'),
    question: t('Your brother hands you a book. What do you say?', 'Dein Bruder gibt dir ein Buch. Was sagst du?'),
    choices: t(['“Leave me alone.”', '“Thank you!”'], ['„Lass mich in Ruhe.“', '„Danke!“']),
    correct: 1,
    tip: t('A kind word can make someone smile.', 'Ein freundliches Wort kann jemanden zum Lächeln bringen.')
  },
  {
    title: t('Getting ready for prayer', 'Vor dem Gebet'),
    story: t('It was time for prayer. Karim began his ablution by washing his hands. When he was done, he turned off the tap and stood beside his father to pray.',
      'Es war Zeit für das Gebet. Karim begann die Gebetswaschung mit den Händen. Als er fertig war, drehte er den Wasserhahn zu und stellte sich zum Beten neben seinen Vater.'),
    question: t('When do you perform ablution?', 'Wann machst du die Gebetswaschung?'),
    choices: t(['Before prayer', 'After prayer'], ['Vor dem Gebet', 'Nach dem Gebet']),
    correct: 0,
    tip: t('Ablution helps us get ready for prayer.', 'Mit der Gebetswaschung bereiten wir uns auf das Gebet vor.')
  },
  {
    title: t('Clean hands', 'Saubere Hände'),
    story: t('Omar came home hungry after playing outside. Before eating, he washed his hands with soap and water. He scrubbed between his fingers, rinsed and dried his hands.',
      'Omar kam hungrig vom Spielen nach Hause. Vor dem Essen wusch er sich die Hände mit Wasser und Seife. Er rieb auch zwischen den Fingern, spülte die Hände ab und trocknete sie.'),
    question: t('What do you use to wash your hands?', 'Womit wäschst du deine Hände?'),
    choices: t(['Dust', 'Soap and water'], ['Mit Staub', 'Mit Wasser und Seife']),
    correct: 1,
    tip: t('Remember to wash between your fingers too.', 'Denk auch an die Stellen zwischen den Fingern.')
  }
];
const stage = document.querySelector('#stage');
const welcome = stage.innerHTML;
const stars = new Set();

function show(content) {
  stage.innerHTML = `<section class="panel">
    <div class="stats">
      <a href="#home">← ${t('Home', 'Startseite')}</a>
      <span>★ ${stars.size} / ${lessons.length}</span>
    </div>
    ${content}
  </section>`;
  stage.focus({preventScroll: true});
  window.scrollTo(0, 0);
}

function catalog() {
  const links = lessons.map((item, index) =>
    `<a class="card" href="#story-${index}"><i>${stars.has(index) ? '★' : index + 1}</i>${item.title}</a>`
  ).join('');
  show(`<h1>${t('Pick a story', 'Wähle eine Geschichte')}</h1>${links}`);
}

function story(index) {
  const lesson = lessons[index];
  show(`<h1>${lesson.title}</h1>
    <p>${lesson.story}</p>
    <button class="cta">${t('Try the quiz', 'Zum Quiz')} →</button>`);
  stage.querySelector('button').onclick = () => quiz(index, false);
}

function quiz(index, game) {
  const lesson = lessons[index];
  const options = lesson.choices.map(answer => `<button class="card">${answer}</button>`).join('');
  show(`<h1>${lesson.question}</h1>${options}
    <p class="feedback" aria-live="polite"></p>
    <button class="cta" hidden></button>`);
  const buttons = stage.querySelectorAll('.card');
  const next = stage.querySelector('.cta');
  const feedback = stage.querySelector('.feedback');
  buttons.forEach((button, choice) => button.onclick = () => {
    if (choice !== lesson.correct) {
      feedback.textContent = t('Try again. ', 'Versuch es noch einmal. ') + lesson.tip;
      button.classList.add('wrong');
      return;
    }
    stars.add(index);
    stage.querySelector('.stats span').textContent = '★ ' + stars.size + ' / ' + lessons.length;
    buttons.forEach(b => {
      b.disabled = true;
      b.classList.remove('wrong');
    });
    button.classList.add('right');
    feedback.textContent = t('Well done! ', 'Gut gemacht! ') + lesson.tip;
    next.hidden = false;
    next.textContent = game ? t('Next', 'Weiter') : t('More stories', 'Mehr Geschichten');
    next.onclick = () => {
      if (!game) location.hash = 'stories';
      else if (index + 1 < lessons.length) quiz(index + 1, true);
      else show(`<h1>${t('You earned all five stars!', 'Du hast alle fünf Sterne gesammelt!')}</h1>
        <a class="cta" href="#stories">${t('Read a story', 'Geschichte lesen')}</a>`);
    };
    next.focus();
  });
}

function render() {
  const hash = location.hash;
  const match = hash.match(/^#story-(\d+)$/);
  if (match && lessons[Number(match[1])]) return story(Number(match[1]));
  if (hash === '#stories') return catalog();
  if (hash === '#game') return quiz(0, true);
  if (hash === '#parents') {
    const learned = [...stars].map(i => `<li>${lessons[i].title}</li>`).join('');
    return show(`<h1>${t('For parents','Für Eltern')}</h1>
      <p>${t('Children earn a star for each different question they answer correctly. Stars reset when you reload this page.', 'Für jede richtig beantwortete Frage erhält Ihr Kind einmalig einen Stern. Beim Neuladen der Seite werden alle Sterne zurückgesetzt.')}</p>
      <h2>${t('Topics completed','Abgeschlossene Themen')}</h2>
      ${learned ? '<ul>' + learned + '</ul>' : t('No stars yet.', 'Noch keine Sterne.')}
      <div><a class="cta" href="#stories">${t('Browse stories', 'Geschichten ansehen')}</a></div>`);
  }
  stage.innerHTML = welcome;
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', render);
render();
