const roadmap = local([
  ['Test stories locally', 'Take a baseline of enquiries and audience activity.', 'Film eight short videos with different hosts, openings and stories.', 'Assign a unique keyword or link to each post.', 'Review performance and choose two repeatable formats.'],
  ['Build two recurring series', 'Make follow-ups in the strongest formats.', 'Film a real, low-cost local outing.', 'Promote a post that has already drawn organic interest.', 'Track response times and how many enquiries receive a quote.'],
  ['Decide whether to travel', 'Pick a bookable offer with a known margin.', 'Make the first trip only if the agreed criteria are met.', 'Publish the stories and practical guides filmed on the trip.', 'Use enquiries and bookings to decide whether to expand, adjust or pause.']
],[
  ['Geschichten vor Ort testen', 'Aktuelle Anfragen und Reichweite erfassen.', 'Acht Kurzvideos mit verschiedenen Gesichtern, Einstiegen und Geschichten drehen.', 'Für jeden Beitrag ein eigenes Stichwort oder einen eigenen Link verwenden.', 'Die Ergebnisse auswerten und zwei Formate auswählen.'],
  ['Zwei feste Serien entwickeln', 'Die erfolgreichsten Formate als Serien fortsetzen.', 'Einen günstigen Ausflug in der Region filmen.', 'Einen Beitrag bewerben, der bereits ohne Werbung Interesse geweckt hat.', 'Antwortzeiten und die Zahl der Anfragen mit Angebot erfassen.'],
  ['Über die erste Reise entscheiden', 'Ein buchbares Angebot mit bekannter Marge auswählen.', 'Erst reisen, wenn die vereinbarten Kriterien erfüllt sind.', 'Reiseberichte und praktische Tipps veröffentlichen.', 'Anhand der Anfragen und Buchungen entscheiden, ob wir die Serie ausbauen, anpassen oder pausieren.']
]);
const audit = local(
  [['≈142','Visible posts'],['13','Short videos with public metrics'],['4','Videos reviewed in full']],
  [['≈142','Sichtbare Beiträge'],['13','Kurzvideos mit öffentlichen Kennzahlen'],['4','Vollständig angesehene Videos']]
);
const plan = local('90-day plan','90-Tage-Plan');
const study = local('Content audit','Inhaltsanalyse');
const month = local('Month','Monat');
document.body.innerHTML = `
<header class="wrap bar">
  <strong>Blue Sky Syria<small>${local('A proposal by Amer Kallajo','Ein Konzept von Amer Kallajo')}</small></strong>
  <a href="#audit">${study}</a>
  <a class="action" href="#plan">${plan} ↓</a>
</header>
<main>
  <div class="hero">
    <div class="wrap spread">
      <section>
        <p class="tag">${local('Tourism strategy · 90 days','Tourismusstrategie · 90 Tage')}</p>
        <h1>${local('Turn travel offers into stories worth following.','Aus Reiseangeboten werden Geschichten, die neugierig machen.')}</h1>
        <p class="lead">${local('Start with a traveller’s experience. Let a familiar face show what a trip really costs, where to go and how to get there. Then trace the journey from first view to booking.','Eine vertraute Person zeigt, was eine Reise wirklich kostet, was es zu erleben gibt und wie man dorthin kommt. Wir verfolgen den Weg vom ersten Video bis zur Buchung.')}</p>
        <div class="path">${local('Watch &nbsp; → &nbsp; Ask &nbsp; → &nbsp; Book with','Ansehen &nbsp; → &nbsp; Anfragen &nbsp; → &nbsp; Buchen bei')} <b>Blue Sky</b></div>
        <a class="action" href="#plan">${local('Explore the campaign','Kampagne entdecken')} ↓</a>
      </section>
      <figure>
        <img class="mainphoto" src="travel.jpg" alt="">
        <span class="stamp">${local('Story first','Zuerst die Geschichte')}</span>
        <span class="polaroid"><img src="cover.jpg" alt=""></span>
        <svg viewBox="0 0 170 130" aria-hidden="true" fill="none"><path d="M1 72C36 104 104 50 76 24S47 111 131 103" stroke="white" stroke-dasharray="4 5"/><path d="m122 99 10-1-2-17 5 1 7 15 13-1 4 3-3 3-14 3-6 14-5 1 2-15-10 1-3 4-2-1 1-13 2-1z" fill="#ffcc72"/></svg>
      </figure>
    </div>
  </div>
  <section class="wrap" id="audit">
    <p class="tag">01 · ${study}</p>
    <h2>${local('What the audit covered','Umfang der Analyse')}</h2>
    <div class="stats">
      ${audit.map(([number,label])=>`<div><b>${number}</b>${label}</div>`).join('')}
    </div>
    <p>${local('Blue Sky Syria · August 2026. Public figures alone cannot tell us which videos led to bookings.','Blue Sky Syria · August 2026. Öffentliche Kennzahlen allein zeigen nicht, welche Videos zu Buchungen geführt haben.')}</p>
  </section>
  <section class="wrap" id="plan">
    <p class="tag">02 · ${plan}</p>
    <h2>${local('The pilot campaign','Die Testkampagne')}</h2>
    <div class="months">${roadmap.map((_,i)=>`<button>${month} ${i+1}</button>`).join('')}</div>
    <article aria-live="polite">
      <div>
        <strong id="days"></strong>
        <h3></h3>
      </div>
      <ol></ol>
    </article>
  </section>
</main>`;
function show(index) {
  const [title,...weeks] = roadmap[index];
  all('button').forEach((btn,i)=>btn.setAttribute('aria-pressed',i===index));
  el('#days').textContent = local('Days ','Tage ') + (index*30+1) + '–' + (index+1)*30;
  el('h3').textContent = title;
  el('ol').innerHTML = weeks.map((item,i)=>`<li><b>0${i+1}</b>${item}</li>`).join('');
}
all('button').forEach((btn,i)=>btn.onclick=()=>show(i));
show(0);
