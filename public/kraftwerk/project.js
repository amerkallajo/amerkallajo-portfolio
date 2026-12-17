const posts =
[
  ["Der Lack im Fokus.", "Woran erkennt man feine Kratzer im Lack? Am einfachsten an der Spiegelung einer Lichtquelle. Beim Wechsel des Blickwinkels werden selbst kleine Spuren sichtbar."],
  ["Von Hand.", "Vom Dach bis zum Schweller, Zentimeter für Zentimeter. Unser Tipp für die Handwäsche ist ein zweiter Waschhandschuh für die besonders schmutzigen Stellen unten an den Türen."],
  ["Bis zur letzten Speiche.", "Bremsstaub sitzt gern dort, wo der Blick selten hinfällt. Bei der Felgenpflege lohnt sich ein Blick zwischen die Speichen und ins Felgenbett."],
  ["Licht an. Genau hinsehen.", "Wie fällt das Licht auf die Rundung des Kotflügels? Vor der Politur hilft eine Inspektionsleuchte dabei, feine Waschspuren im Lack zu erkennen."],
  ["Drei Schritte. Ein Paket.", "Was steckt im Winterpaket? Handwäsche, Lackversiegelung und Felgenpflege. Vom 01.11. bis 28.02. für 149 € inkl. MwSt."],
  ["Salz gehört auf die Straße.", "Der erste Streuwagen war schon unterwegs? Zeit fürs Winterpaket. Handwäsche, Lackversiegelung und Felgenpflege für 149 € inkl. MwSt. vom 01.11. bis 28.02. Schreib uns für einen Termin."]
]
const texts = {
 de:{
  label:"Freies Konzept", sector:"Fahrzeugpflege", try:"Lack vergleichen ↓",
  intro:"Für Kraftwerk Automotive habe ich die Farbe des Bremssattels aufgegriffen. Das leuchtende Gelbgrün zieht sich vom Stick auf der Kappe bis zum Preis auf dem Winterplakat.",
  disclosure:"Ein freies Konzept für eine fiktive Marke. Die Fahrzeugbilder und die Arbeitskleidung sind KI-generiert. Der Lackvergleich ist eine Simulation.",
  sim:"01 / KI-Simulation",shine:"Im Streiflicht.",drag:"Bewegen Sie den Regler über den Lichtreflex. Links streuen feine Waschspuren das Licht, rechts zeichnet sich der Ring klar ab.",
  before:"Vorher",after:"Nachher", slider:"Anteil der Vorher-Ansicht",brand:"02 / Markenauftritt",clothes:"Ein K für die Werkstatt.",design:"Auf der Brust des Poloshirts steht der ganze Name. Für die kleinere Fläche der Kappe reicht das geneigte K mit dem Doppelstrich.",
  logo:"Logo als SVG ↓",mark:"Signet als SVG ↓",feed:"03 / Social Media",six:"Sechs Beiträge.",tap:"Vom ganzen Coupé bis zur einzelnen Speiche. Öffnen Sie ein Motiv, um den deutschen Beitragstext zu lesen.",
  winter:"04 / Plakat und Story",title:"Winterpaket.",price:"Auf dem Plakat stehen die drei Leistungen direkt neben dem Preis. In der Story bleibt oben und unten Platz für die Bedienelemente. Preis und Zeitraum sind frei erfunden.",
  pdf:"Plakat A3 · PDF ↓",up:"Nach oben ↑",car:"Dunkelblaues Coupé im Streiflicht",wearAlt:"Schwarzes Poloshirt und Kappe mit gelbgrünem Stick", poster:"Plakat für das fiktive Winterpaket",story:"Winteraktion im Story-Format",prev:"Vorheriger Beitrag",next:"Nächster Beitrag",close:"Schließen",open:"Beitrag öffnen"
 },
 en:{
  label:"Independent concept", sector:"Car detailing",try:"Compare finishes ↓",
  intro:"I borrowed the yellow-green of the brake caliper for Kraftwerk Automotive. It runs from the embroidery on the cap to the price on the winter poster.",
  disclosure:"An independent project for a fictional brand. The car and workwear images are AI-generated. The paint comparison is a simulation.",
  sim:"01 / AI simulation",shine:"Under the light.",drag:"Drag across the reflection. On the left, fine wash marks scatter the light. On the right, the edge of the ring comes into focus.",
  before:"Before",after:"After",slider:"Percentage of the before image",brand:"02 / Brand identity",clothes:"One letter on the cap.",design:"The polo has room for the full name. On the smaller patch of fabric above the brim, I kept just the angled K and its twin strokes.",
  logo:"Logo SVG ↓",mark:"Symbol SVG ↓",feed:"03 / Social media",six:"Six posts.",tap:"From the whole car down to a single spoke. Open a design to read its original German caption.",
  winter:"04 / Poster and story",title:"Winter package.",price:"On the poster, all three services sit beside the price. The story leaves room for app controls at both ends. The price and dates are fictional.",
  pdf:"A3 poster · PDF ↓",up:"Back to top ↑",car:"Dark blue sports coupe under angled workshop lighting",wearAlt:"Black polo shirt and cap with yellow-green embroidery",poster:"Fictional winter package poster",story:"Vertical winter campaign story",prev:"Previous post",next:"Next post",close:"Close",open:"Open post"
 },
 ar:{
  label:"مشروع مستقل", sector:"العناية بالسيارات",try:"قارن الطلاء ↓",
  intro:"اخترت لهوية كرافت فيرك اللون الأخضر المائل للأصفر من مكابح السيارة. يظهر في خيط التطريز على القبعة وفي خلفية السعر على ملصق الشتاء.",
  disclosure:"مشروع مستقل لعلامة افتراضية. صور السيارة والملابس مولّدة بالذكاء الاصطناعي، ومقارنة الطلاء محاكاة توضيحية.",
  sim:"٠١ / محاكاة بالذكاء الاصطناعي",shine:"تحت الضوء",drag:"حرّك الفاصل فوق انعكاس الضوء. على اليسار تظهر آثار الغسيل الدقيقة حول الحلقة، وعلى اليمين تتّضح حوافها.",
  before:"قبل",after:"بعد",slider:"النسبة الظاهرة من الصورة قبل التلميع",brand:"٠٢ / الهوية البصرية",clothes:"حرف واحد للقبعة",design:"يتّسع صدر القميص لاسم المركز كاملًا. على القبعة اختصرت الشعار إلى حرف K المائل بخطّين متوازيين ليبقى واضحًا بالحجم الصغير.",
  logo:"تنزيل الشعار SVG ↓",mark:"تنزيل الرمز SVG ↓",feed:"٠٣ / التواصل الاجتماعي",six:"ستة منشورات",tap:"من السيارة كاملةً إلى تفاصيل العجلة. افتح أي تصميم لتكبيره وقراءة النص الألماني المرافق له.",
  winter:"٠٤ / الملصق والستوري",title:"باقة الشتاء",price:"وضعت الخدمات الثلاث بجانب السعر على الملصق. في الستوري تركت مساحة في الأعلى والأسفل لأزرار التطبيق. السعر والتواريخ افتراضية.",
  pdf:"تنزيل ملصق A3 بصيغة PDF ↓",up:"للأعلى ↑",car:"سيارة كوبيه زرقاء تحت إضاءة جانبية",wearAlt:"قميص وقبعة باللون الأسود مع شعار مطرّز بالأخضر المصفر",poster:"ملصق باقة الشتاء الافتراضية",story:"تصميم عمودي للستوري",prev:"المنشور السابق",next:"المنشور التالي",close:"إغلاق",open:"عرض المنشور"
 }
};
const $=s=>document.querySelector(s);
const selected=new URLSearchParams(location.search).get("lang");
const lang=["de","ar","en"].includes(selected)?selected:"de";
const t=texts[lang];
document.documentElement.lang=lang;
document.documentElement.dir=lang==="ar"?"rtl":"ltr";
$('meta[name=description]').content=t.disclosure;
document.title='Kraftwerk Automotive · '+t.label+' · Amer Kallajo';
document.querySelectorAll('[data-t]').forEach(n=>n.textContent=t[n.dataset.t]);
document.querySelectorAll('[data-alt]').forEach(n=>n.alt=t[n.dataset.alt]);
document.querySelectorAll('.back').forEach(n=>n.href=(lang==="ar"?"/":"/portfolio/"+lang+"/")+"#kraftwerk");
$('nav [lang="'+lang+'"]').setAttribute('aria-current','page');
const amount=$('#amount');
amount.setAttribute('aria-label',t.slider);
function adjust(){
 const value=Number(amount.value);
 $('.viewer').style.setProperty('--pct',value+'%');
 $('.flag').hidden=value<16;
 $('.after').hidden=value>84;
 amount.setAttribute('aria-valuetext',t.before+' '+value+'%, '+t.after+' '+(100-value)+'%');
}
amount.addEventListener('input',adjust);adjust();
const dialog=$('dialog');
let current=0;
function present(i){
 current=(i+posts.length)%posts.length;
 const [title,copy]=posts[current];
 $('#creative').src='0'+(current+1)+'.webp';
 $('#creative').alt=title;
 $('#creative').lang='de';
 $('#postTitle').textContent=title;
 $('#caption').textContent=copy;
 $('#count').textContent='0'+(current+1)+' / 06';
 dialog.scrollTop=0;
}
posts.forEach(([title],i)=>{
 const btn=document.createElement('button');
 btn.setAttribute('aria-label',t.open+' '+(i+1)+' — '+title);
 btn.setAttribute('aria-haspopup','dialog');
 const image=new Image(864,1080);
 image.loading='lazy';image.alt=title;image.lang='de';image.src='0'+(i+1)+'.webp';
 btn.append(image);$('.feed').append(btn);
 btn.onclick=()=>{present(i);dialog.showModal()};
});
for(let id of ['next','prev','close'])$('#'+id).setAttribute('aria-label',t[id]);
$('#prev').onclick=()=>present(current-1);
$('#next').onclick=()=>present(current+1);
$('#close').onclick=()=>dialog.close();
dialog.onkeydown=e=>{
 if(e.key==='ArrowRight')present(current+1);
 if(e.key==='ArrowLeft')present(current-1);
};
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
