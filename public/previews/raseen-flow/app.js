const de = document.documentElement.lang === 'de';
const steps = de ? [
  ['Was suchen Sie?', 'Eine Wohnung mit drei Zimmern.', 'Immobilie', '3-Zimmer-Wohnung'],
  ['Wo möchten Sie wohnen?', 'Im Norden von Riad.', 'Lage', 'Nord-Riad'],
  ['Welches Budget haben Sie?', '1,2 bis 1,5 Millionen Riyal.', 'Budget', '1,2–1,5 Mio. SAR'],
  ['Wie möchten Sie den Kauf finanzieren?', 'Über meine Bank. Die vorläufige Zusage liegt vor.', 'Finanzierung', 'Vorläufige Zusage'],
  ['Wann hätten Sie Zeit für eine Besichtigung?', 'Am Donnerstagabend.', 'Terminwunsch', 'Donnerstagabend'],
] : [
  ['What kind of home are you looking for?', 'A three-room flat.', 'Property', 'Three-room flat'],
  ['Where would you like to live?', 'In northern Riyadh.', 'Area', 'Northern Riyadh'],
  ['What is your budget?', 'Between 1.2 and 1.5 million riyals.', 'Budget', 'SAR 1.2–1.5 million'],
  ['How will you finance the purchase?', 'My bank has already pre-approved a loan.', 'Financing', 'Pre-approved loan'],
  ['When would you like to visit?', 'Thursday evening would work.', 'Viewing request', 'Thursday evening'],
];
const conversation = document.querySelector('ol');
const next = document.getElementById('next');
const statusText = document.querySelector('[role=status]');
let position;
function render(index) {
  position = index;
  conversation.innerHTML = steps.slice(0, index + 1).map(([question, answer]) =>
    `<li>${question}</li><li>${answer}</li>`
  ).join('');
  conversation.scrollTop = conversation.scrollHeight;
  document.querySelector('progress').value = index + 1;
  document.querySelector('dl').innerHTML = steps.map(([, , label, value], i) =>
    `<div><dt>${label}</dt><dd>${i > index ? '—' : value}</dd></div>`
  ).join('');
  const done = index === steps.length - 1;
  next.hidden = done;
  statusText.textContent = done
    ? (de ? 'Bereit für die Übergabe an den Vertrieb.' : 'Ready to share with the sales adviser.')
    : (index + 1) + (de ? ' von ' : ' of ') + steps.length;
}
next.onclick = () => render(position + 1);
document.getElementById('restart').onclick = () => render(0);
render(0);
