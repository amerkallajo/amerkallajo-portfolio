const shots = [
  [
    ['brandboard-1536','Schalen, Tüten und Banderolen in Waldgrün und Limettengelb'],
    ['shopfront-site-1448','Fassade mit zwei Ausgabefenstern unter einer Markise'],
    ['cutaway-1000','Schnittmodell der Küche mit Zubereitung und Ausgabe']
  ],
  [
    ['topdown-1000','Vogelperspektive der geplanten Küche','Kühlung und Spüle liegen links. Rechts wird gekocht und angerichtet. Ein 1,39 Meter breiter Gang führt zu zwei Fenstern für Bestellung und Abholung.'],
    ['interior-door-1000','Blick vom Eingang in die Küche','Der Mittelgang führt zwischen Kühlgeräten und Zubereitungstheke bis zur Trennwand. Weiß geflieste Wände lassen den Raum heller wirken.'],
    ['equipment-1000','Geräte an der Zubereitungstheke','An der Theke liegen die Zutaten für Wraps, Reisschalen und Salate griffbereit. Die Arbeitsflächen aus Edelstahl lassen sich nach der Zubereitung schnell reinigen.']
  ]
];
const dialog = document.querySelector('dialog');
dialog.querySelector('button').onclick = () => dialog.close();
document.querySelectorAll('.gallery').forEach((gallery,index) => {
  const img = gallery.querySelector('img');
  const buttons = gallery.querySelectorAll('.tabs button');
  function choose(n) {
    const [file,alt,caption] = shots[index][n];
    buttons.forEach((b,j) => b.setAttribute('aria-pressed',j===n));
    img.src = file+'.webp';
    img.alt = alt;
    if (caption) document.querySelector('#description').textContent = caption;
  }
  buttons.forEach((button,n)=>button.onclick=()=>choose(n));
  choose(0);
  gallery.querySelector('.enlarge').onclick=()=>{
    const large = dialog.querySelector('img');
    large.src = img.src;
    large.alt = img.alt;
    dialog.showModal();
  };
});
const dishes = [
  ['rice','Reisschale','Gegrilltes Hähnchen, Gemüse und Petersilie auf Reis, Bulgur oder Freekeh.','Rindfleisch mit Schawarma-Gewürzen auf Reis, dazu Sumachzwiebeln und scharfe Tomatensoße.'],
  ['wrap','Saj-Wrap','Dünnes Fladenbrot mit Hähnchen, Salat, Tomaten, Essiggurken und Knoblauchjoghurt.','Rindfleisch, Petersilie und Zwiebeln in dünnem Fladenbrot.'],
  ['salad','Salat','Hähnchenstreifen mit Gurken, Kirschtomaten, Mais, Radieschen und Kräuterdressing.','Gegrilltes Rindfleisch auf Blattsalat mit frischem Gemüse.']
];
const menu = document.querySelectorAll('.switch button');
function serve(n) {
  menu.forEach((b,j) => b.setAttribute('aria-pressed',j===n));
  document.querySelector('#dishes').innerHTML = dishes.map(([file,title,...text])=>
    `<article><img loading="lazy" src="${file}-${n?'beef':'chicken'}-640.webp" alt=""><h3>${title}</h3><p>${text[n]}</p></article>`).join('');
}
menu.forEach((b,j) => b.onclick=()=>serve(j));
serve(0);
