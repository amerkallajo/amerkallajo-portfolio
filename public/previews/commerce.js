const clinic = document.body.dataset.app === 'clinic';
const icon = path => `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" aria-hidden="true"><path d="${path}"/></svg>`;
const paths = [
  'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  'M3 6h18v15H3z M8 3v6m8-6v6M3 12h18 M7 16h3',
  'M6 8a4 4 0 1 1 8 0a4 4 0 1 1-8 0M3 21a7 7 0 0 1 14 0m0-16q6 4 0 7m2 3q3 2 3 6',
  'M5 3h14v18l-3-2-4 2-4-2-3 2zM9 8h6m-6 4h6',
  'M3 21V10m6 11V4m6 17v-6m6 6V7',
  'M3 6h18v12H3z M3 11h18 M7 15h3'
];
const visits = [
  ['Karim Ali','Zahnmedizin','09:30','Bestätigt'],
  ['Lina Hassan','Kardiologie','10:00','Offen'],
  ['Samer Youssef','Dermatologie','10:30','Offen'],
  ['Maya Abbas','Kinderheilkunde','11:30','Bestätigt']
];
const lists = clinic ? [
  ['Termine', ['Patient','Fachbereich','Uhrzeit','Status'], visits],
  ['Patienten', ['Name','Akte','Behandlung'], visits.map(([name,area],i)=>[name,'#'+(724+i),area])],
  ['Rechnungen', ['Referenz','Patient','Betrag','Status'], [
    ['R-401','Karim Ali','395 $','Bezahlt'],['R-402','Maya Abbas','310 $','Bezahlt'],
    ['R-403','Lina Hassan','130 $','Offen'],['R-404','Samer Youssef','135 $','Offen']
  ]]
] : [
  ['Buchungen',['Auftrag','Kunde','Honorar','Status'],[
    ['Markenlogo','Ahmad Saleh','150 $','Bestätigt'],['Übersetzung','Maya Hassan','90 $','Offen'],
    ['Webdesign','Fadi Yassin','480 $','Offen'],['Illustration','Amira Hamid','175 $','Bestätigt']
  ]],
  ['Fachkräfte',['Name','Kategorie','Bewertung'],[
    ['Salma Halil','Grafikdesign','4,9 / 5'],['Yara Adel','Text','4,8 / 5'],['Rami Issa','Programmierung','5,0 / 5']
  ]],
  ['Zahlungen',['Referenz','Auftrag','Betrag','Status'],[
    ['F-860','Markenlogo','150 $','Bezahlt'],['F-859','Illustration','175 $','Offen']
  ]],
  ['Streitfälle',['Referenz','Auftrag','Grund','Status'],[
    ['S-087','Produktfoto','Termin verpasst','Offen'],['S-085','Lebenslauf','Korrekturen','Geklärt']
  ]]
];
const stats = clinic ? [
  ['Tagesumsatz','970 $','2 % unter dem Wochenschnitt',4],
  ['Nettoertrag','437 $','Nach Kosten und Honoraren',3],
  ['Eingegangen','705 $','Aus heutigen Rechnungen',5],
  ['Ausstehend','265 $','Heute fällig',1]
] : [
  ['Nutzer','2.847','+12 % zum Vormonat',2],
  ['Aktive Fachkräfte','1.234','+8 % zum Vormonat',2],
  ['Leistungen','5.678','+15 % zum Vormonat',3],
  ['Monatsumsatz','45.231 $','+23 % zum Vormonat',5]
];
const name = clinic ? 'Riwaq' : 'Freela Syria';
const title = clinic ? 'Praxisübersicht' : 'Marktplatzübersicht';
const pages = ['Übersicht',...lists.map(([heading])=>heading),'Berichte'];
const fmt = n => n.toLocaleString('de-DE');
document.body.innerHTML = `
  <aside>
    <div class="logo">${icon(clinic?'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z':'M4 20V4h16l-3 4H8v3h7l-3 4H8v5Z')}
      <div>${name}${clinic?'<small>Praxisverwaltung</small>':''}</div>
    </div>
    <nav aria-label="Ansichten">${pages.map((p,i)=>`<a href="#seite-${i}">${icon(paths[i])}${p}</a>`).join('')}</nav>
    <div class="avatar">${clinic?'Ahmad Mansour<br>Praxisleitung':'Verwaltung · Freela Syria'}</div>
  </aside>
  <header>
    <strong>${clinic?'Al-Shifa-Klinik':'Verwaltung'}</strong>
    <input type="search" aria-label="Einträge suchen" placeholder="${clinic?'Patienten suchen …':'Aufträge suchen …'}">
    <small>Beispieldaten</small>
  </header>
  <main>
    <div class="intro">
      <div><h1></h1><p id="subtitle"></p></div>
      ${clinic?'<button class="action" id="create">＋ Neuer Termin</button>':''}
    </div>
    <div id="metrics">
      <div class="stats">${stats.map(([label,value,note,id],i)=>`
        <article><span>${label}${icon(paths[id])}</span><b id="value${i}">${value}</b><small>${note}</small></article>`).join('')}
      </div>
      ${clinic?'<section class="extra"><div>Patienten heute<b id="count">28</b></div><div>Auslastung<b>44 %</b></div><div>Arzthonorare<b>418 $</b></div></section>':''}
      <div class="charts">
        <section class="panel">
          <div class="row"><h2>${clinic?'Umsatzverlauf':'Nutzerwachstum'}</h2>
          <select aria-label="Zeitraum" id="period">${clinic?'<option>7 Tage</option><option>30 Tage</option>':'<option>2. Halbjahr</option><option>1. Halbjahr</option>'}</select></div>
          <div id="caption"></div>
          <div id="line"></div>
        </section>
        <section class="panel" id="breakdown"></section>
      </div>
    </div>
    <div id="records" aria-live="polite"></div>
  </main>
  ${clinic?`<dialog aria-labelledby="modal-heading">
    <form>
      <h2 id="modal-heading">Termin für heute</h2>
      <label>Patient<select name="patient">${visits.map(row=>`<option>${row[0]}</option>`).join('')}</select></label>
      <label>Fachbereich<select name="area">${visits.map(row=>`<option>${row[1]}</option>`).join('')}</select></label>
      <label>Uhrzeit<select name="time">${['12:00','12:30','13:00','14:00','14:30','15:00'].map(time=>`<option>${time}</option>`).join('')}</select></label>
      <p>Der Termin bleibt nur in dieser Vorschau sichtbar.</p>
      <div class="row"><button type="button" id="cancel">Abbrechen</button><button class="action">Eintragen</button></div>
    </form>
  </dialog>`:''}
`;
const find = s=>document.querySelector(s);
const cash = n=>fmt(n)+' $';
function chart(labels,sets,max,bars=false) {
  const x = i=>50+i*380/(labels.length-1);
  const y = n=>185-n*166/max;
  const axis = [0,.25,.5,.75,1].map(f=>`<path d="M47 ${y(max*f)}H454" stroke="var(--line)" stroke-dasharray="4 5"/><text x="0" y="${y(max*f)+4}">${fmt(max*f)}</text>`).join('');
  return `<svg viewBox="0 0 460 222" role="img" aria-label="${labels.map((label,i)=>label+' '+sets.map(values=>fmt(values[i])).join(' / ')).join(', ')}">
    ${axis}
    ${labels.map((label,i)=>`<text x="${x(i)}" y="214" text-anchor="middle">${label}</text>`).join('')}
    ${sets.map((values,s)=>{
      const color = s?'var(--mark)':'var(--color)';
      const points=values.map((v,i)=>[x(i),y(v)]);
      const d = points.map(([left,top],i)=>i?`C${(left+points[i-1][0])/2} ${points[i-1][1]} ${(left+points[i-1][0])/2} ${top} ${left} ${top}`:`M${left} ${top}`).join(' ');
      return (bars?'':`<path d="${d}" fill="none" stroke="${color}" stroke-width="3"/>`)+points.map(([left,top],i)=>`
        <g fill="${color}"><title>${labels[i]} · ${fmt(values[i])}</title>
        ${bars?`<rect x="${left-7+s*19}" y="${top}" rx="3" width="17" height="${185-top}"/>`:`<circle cx="${left}" cy="${top}" r="3"/>`}</g>`).join('');
    }).join('')}
  </svg>`;
}
function refreshCharts() {
  const other = find('#period').selectedIndex;
  if(clinic){
    const labels = other?['1–5','6–10','11–15','16–20','21–25','26–30']:['Fr','Sa','So','Mo','Di','Mi','Do'];
    const values = other?[4520,5100,3820,5540,4930,4810]:[1070,1230,1160,680,820,900,970];
    const total = values.reduce((a,b)=>a+b);
    const amounts = other?[7810,5930,10740,4240]:[1855,1450,2520,1005];
    find('#caption').textContent=cash(total)+' im gewählten Zeitraum';
    find('#line').innerHTML=chart(labels,[values],other?6000:1400);
    find('#breakdown').innerHTML='<h2>Umsatz nach Fachgebiet</h2>'+['Kardiologie','Dermatologie','Zahnmedizin','Kinderheilkunde'].map((field,i)=>
      `<div class="track"><div class="row">${field}<b>${cash(amounts[i])}</b></div><meter value="${amounts[i]}" max="${total}" aria-label="${field}"></meter></div>`).join('');
  } else {
    const labels = other?['Jan','Feb','Mär','Apr','Mai','Jun']:['Jul','Aug','Sep','Okt','Nov','Dez'];
    find('#caption').innerHTML='<div class="legend"><span>Nutzer</span><span>Fachkräfte</span></div>';
    find('#line').innerHTML=chart(labels,other?[[350,410,580,403,721,643],[165,185,305,147,325,282]]:[[400,330,210,315,225,370],[230,144,965,384,420,485]],1000);
    find('#breakdown').innerHTML='<h2>Umsatz und Gebühren</h2><div class="legend"><span>Umsatz in USD</span><span>Gebühren</span></div>'+
      chart(labels,other?[[22400,19480,32343,25114,36800,31440],[2500,1900,3800,2900,3900,3650]]:[[42000,32150,22800,30120,36730,45231],[4250,3215,2280,3012,3673,4523]],50000,true);
  }
}
function refresh() {
  const index = Math.max(0,pages.findIndex((_,i)=>location.hash==='#seite-'+i));
  const term = find('input').value.trim().toLowerCase();
  document.querySelectorAll('nav a').forEach((a,i)=>{
    if(index===i && !term) a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  });
  find('h1').textContent=term?'Suchergebnisse':index?pages[index]:title;
  find('#subtitle').textContent=term||index?'Alle Angaben sind Beispieldaten.':clinic?'Willkommen, Ahmad. So läuft es heute in der Praxis.':'Aktivität und Umsatz auf dem Marktplatz Freela Syria.';
  find('#metrics').hidden=!!term || index>0 && index<pages.length-1;
  if(clinic) find('#create').hidden=!!term || index>1;
  let html='';
  lists.forEach(([heading,columns,rows],j)=>{
    if(!term && j!==Math.max(0,index-1)) return;
    const entries = rows.map((row,i)=>{
      if(![heading,...row].join(' ').toLowerCase().includes(term)) return '';
      return `<tr>${row.map(cell=>`<td>${cell}</td>`).join('')}<td>${row.at(-1)==='Offen'?`<button data-list="${j}" data-entry="${i}">${j===0?'Bestätigen':j===2?'Als bezahlt markieren':'Fall klären'}</button>`:''}</td></tr>`;
    }).join('');
    if(entries) html+=`<section class="panel"><h2>${heading}</h2><table><thead><tr>${columns.map(c=>`<th>${c}</th>`).join('')}<th>Aktion</th></tr></thead><tbody>${entries}</tbody></table></section>`;
  });
  find('#records').innerHTML=html||(term?'<p>Keine passenden Einträge gefunden.</p>':'');
}
find('nav').onclick=()=>{find('input').value='';refresh()};
window.onhashchange=refresh;
find('input').oninput=refresh;
find('#period').onchange=refreshCharts;
find('#records').onclick=e=>{
  const button = e.target.closest('button');
  if(!button) return;
  const {list,entry}=button.dataset;
  const row=lists[list][2][entry];
  row[row.length-1]=['Bestätigt','','Bezahlt','Geklärt'][list];
  if(clinic && list==='2') {
    const due = lists[2][2].reduce((sum,r)=>sum+(r[3]==='Offen'?parseInt(r[2],10):0),0);
    find('#value2').textContent=cash(970-due);
    find('#value3').textContent=cash(due);
  }
  refresh();
};
if(clinic){
  find('#create').onclick=()=>find('dialog').showModal();
  find('#cancel').onclick=()=>find('dialog').close();
  find('form').onsubmit=e=>{
    e.preventDefault();
    const form=new FormData(e.target);
    visits.push([form.get('patient'),form.get('area'),form.get('time'),'Offen']);
    find('select[name=time]').selectedOptions[0].remove();
    find('#create').disabled=!find('select[name=time]').options.length;
    find('dialog').close();
    find('#count').textContent=24+visits.length;
    location.hash='seite-1';
    refresh();
    find('#records tr:last-child').scrollIntoView({block:'nearest'});
  };
}
refreshCharts();
refresh();
