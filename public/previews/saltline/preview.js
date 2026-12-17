const t = {
  de: {
    tag: 'Lokale Vorschau', lobby: 'Mehrspielerlobby', title: 'Hafen bei Nacht',
    intro: 'Amer Kallajo hat Saltline um Räume für zwölf Personen, Einladungslinks und eine gemeinsame Rangliste erweitert.',
    room: 'Raum', host: 'Gastgeber', invite: 'Einladung simulieren', modal: 'Einladungslink', join: 'Beitritt simulieren',
    warning: 'Fiktive Spieler und Ergebnisse. Diese Vorschau stellt keine Verbindung her und verschickt keine Einladungen.',
    info: 'Der Link ist ein Muster. Simuliere einen Beitritt, um die Rangliste zu aktualisieren.',
    score: 'Rangliste', points: 'Punkte', name: 'Spieler', reset: 'Zurücksetzen', close: 'Schließen', full: 'Raum voll',
    joined: 'ist beigetreten.', ready: 'Beispielraum zurückgesetzt.', scoreAction: 'Punkte aktualisieren', updated: 'Beispielpunkte aktualisiert.',
  },
  ar: {
    tag: 'معاينة محلية', lobby: 'غرفة اللعب الجماعي', title: 'الميناء ليلاً',
    intro: 'أضاف عامر قلاجو إلى سالتلاين غرفاً تتّسع لـ 12 لاعباً، وروابط دعوة ولوحة نتائج مشتركة.',
    room: 'الغرفة', host: 'المضيف', invite: 'محاكاة دعوة', modal: 'رابط الدعوة', join: 'محاكاة الانضمام',
    warning: 'الأسماء والنتائج افتراضية. لا تتصل المعاينة بأي خادم للعب ولا ترسل دعوات.',
    info: 'هذا مثال لرابط دعوة. جرّب محاكاة انضمام لاعب لتحديث الترتيب.',
    score: 'لوحة النتائج', points: 'النقاط', name: 'اللاعب', reset: 'إعادة الضبط', close: 'إغلاق', full: 'الغرفة ممتلئة',
    joined: 'انضمّ إلى الغرفة.', ready: 'أُعيد ضبط الغرفة.', scoreAction: 'تحديث النقاط', updated: 'تحدّثت النقاط الافتراضية.',
  }
}[document.documentElement.lang];

document.querySelector('main').innerHTML = `
<header>
  <strong dir="ltr"><i></i>SALTLINE <span>ONLINE</span></strong><small>${t.tag}</small>
</header>
<div class="layout">
  <section class="intro">
    <b>${t.lobby}</b>
    <h1>${t.title}</h1>
    <p>${t.intro}</p>
    <button id="invite" aria-haspopup="dialog"><span aria-hidden="true">＋</span>${t.invite}</button>
    <p class="note">${t.warning}</p>
  </section>
  <section class="board">
    <div class="row"><small>${t.room} <bdi>SL–04</bdi></small><strong id="count" dir="ltr"></strong></div>
    <h2>${t.score}</h2>
    <table aria-label="${t.score}">
      <thead><tr><th>#</th><th>${t.name}</th><th>${t.points}</th></tr></thead>
      <tbody></tbody>
    </table>
    <div class="row actions"><button id="scores">${t.scoreAction}</button><button id="reset">${t.reset}</button></div>
    <div role="status"></div>
  </section>
</div>
<dialog aria-labelledby="modal">
  <div class="row"><h2 id="modal">${t.modal}</h2><button id="close" aria-label="${t.close}">×</button></div>
  <p>${t.info}</p><code dir="ltr">saltline.invalid/room/SL-04</code>
  <button id="join">${t.join}</button>
</dialog>`;

// Only local state. The .invalid address is illustrative and cannot resolve.
const names = ['NOVA','KAI','ORBIT','LUNA','NOUR','ALTO','ARIA','FINN','RYO','SOLA','REED','ZAIN'];
const $ = selector => document.querySelector(selector);
let points;
function draw(status) {
  $('#count').textContent = points.length + ' / 12';
  $('#invite').disabled = points.length === 12;
  $('#invite').lastChild.textContent = $('#invite').disabled ? t.full : t.invite;
  $('tbody').innerHTML = points.map((value, id) => ({ id, value }))
    .sort((a,b) => b.value - a.value)
    .map(({id, value}, rank) => `<tr>
      <td>${String(rank+1).padStart(2,'0')}</td>
      <td><span class="player"><i style="--hue:${(id*77+24)%360}">${names[id][0]}</i>${names[id]}${id===0?`<em>${t.host}</em>`:''}</span></td>
      <td>${value}</td>
    </tr>`).join('');
  $('[role=status]').textContent = status;
}
function reset(status) {
  points = [16,13,9,6];
  draw(status);
}
$('#invite').onclick = () => $('dialog').showModal();
$('#close').onclick = () => $('dialog').close();
$('#join').onclick = () => {
  $('dialog').close();
  if (points.length >= 12) return;
  const name = names[points.length];
  points.push(0);
  draw(name + ' ' + t.joined);
  if ($('#invite').disabled) $('#scores').focus();
};
$('#scores').onclick = () => {
  points = points.map(value => value + Math.floor(Math.random()*5) + 1);
  draw(t.updated);
};
$('#reset').onclick = () => reset(t.ready);
reset('');
