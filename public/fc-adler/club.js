const posts =
[
  ["Heimspiel am Deich", "Am Samstag, 19. September, kommt der SV Ufer 04 zu uns ins Stadion am Deich. Die Tore öffnen um 17 Uhr, um 18:30 Uhr ist Anpfiff. Wen bringt ihr zum sechsten Spieltag mit?"],
  ["Unser neues Heimtrikot", "Die drei goldenen Streifen an den Seiten greifen die Flügel aus unserem Wappen auf. So laufen wir 2026/27 zu Hause auf. Welche Rückennummer würdet ihr tragen?"],
  ["Alle auf die Ränge!", "Am schönsten klingt der Deich kurz vor dem Anpfiff, wenn die erste Reihe anstimmt und die ganze Kurve mitsingt. Schals hoch, Adler!"],
  ["Unsere Startelf", "Wir starten im 4-2-3-1 gegen den SV Ufer 04. Die 6 und die 8 bilden die Doppelsechs. Vor ihnen spielt die 10 hinter unserer einzigen Spitze, der 9."],
  ["Die Neun zum 3:1", "82. Minute. Unsere Nummer 9 trifft zum 3:1! Der Jubel auf den Rängen ist bis hinter den Deich zu hören."],
  ["Drei Punkte am Deich", "Abpfiff im Stadion am Deich. Wir gewinnen 3:1 gegen den SV Ufer 04. Danke an alle, die heute bis zur letzten Minute mitgesungen haben!"]
]
const copy={
de:{
 spec:'Freies Konzept',opening:'Vom Wappen bis zum Heimspiel. Eine visuelle Identität für einen fiktiven Fußballverein.',try:'Trikot gestalten',player:'Die Nummer 9 des FC Adler im Spielertunnel',
 identity:'01 / Vereinswappen',feathers:'Drei Streifen pro Flügel.',story:'Für den FC Adler habe ich jeden Flügel aus drei goldenen Streifen gezeichnet. Auf dem Schal sind sie schon von der Gegentribüne aus zu erkennen. Auf dem Trikot laufen sie schräg zur Taille.',
 scarf:'Schal in Weinrot und Gold auf einem Stadionsitz',crest:'Wappen · SVG',wing:'Adler · SVG',
 trikot:'02 / Heimtrikot',yours:'Dein Name. Deine Nummer.',personal:'Schreib deinen Namen auf das Trikot, wähle eine Nummer von 0 bis 99 und probiere beide Druckfarben aus.',front:'Vorderseite',back:'Rückseite',frontAlt:'Heimtrikot mit dem Adler auf der Brust',name:'Name',number:'Nummer',ivory:'Elfenbein',gold:'Gold',save:'Trikot als PNG',reset:'Zurücksetzen',private:'Die Vorschau entsteht nur in deinem Browser. Das PNG zeigt die Rückseite.',fail:'Das Bild konnte nicht geladen werden. Bitte lade die Seite neu.',saved:'Dein Trikot ist als PNG bereit.',
 flag:'Vereinsfahne im Abendlicht über der Fankurve',campaign:'03 / Spieltag 06',match:'Heimspiel am Deich.',details:'Auf dem Plakat und in der Story weht die Fahne über der Kurve. Auf der Karte reichen das Wappen und drei Linien, damit mehr Platz für Spielort und Anstoßzeit bleibt.',poster:'A3-Plakat zum Spiel gegen den SV Ufer 04',ticket:'Musterticket ohne Gültigkeit',vertical:'Spielankündigung als Story',example:'Fiktives Spiel',filePoster:'Plakat A3 · PDF',fileTicket:'Musterticket · PDF',
 social:'04 / Social Media',narrative:'Bis zum Abpfiff.',open:'Sechs Beiträge erzählen den Spieltag von der Ankündigung bis zum 3:1. Öffne ein Motiv, um den Beitragstext zu lesen.',view:'Beitrag öffnen',prev:'Zurück',next:'Weiter',dismiss:'Schließen',top:'Nach oben ↑',
 note:'Ein freies Konzept von Amer Kallajo. Verein, Spieler, Begegnung und Ergebnis sind erfunden. Die Fotoszenen und Produktbilder sind KI-generiert. Das Musterticket ist ungültig.'
},
en:{
 spec:'Independent concept',opening:'A fictional football club, from the first sketch of its crest to a home match at the Deich.',try:'Design your shirt',player:'FC Adler number nine waiting in the tunnel',
 identity:'01 / Club crest',feathers:'Three stripes per wing.',story:'I drew each wing of the eagle with three gold stripes. On the scarf they stand out across the terraces. On the shirt they angle in towards the waist.',
 scarf:'Burgundy and gold scarf on a stadium seat',crest:'Club crest · SVG',wing:'Eagle · SVG',
 trikot:'02 / Home shirt',yours:'Your name. Your number.',personal:'Add your name, pick a number from 0 to 99 and try both print colours.',front:'Front',back:'Back',frontAlt:'Home shirt with the crest on the chest',name:'Name',number:'Number',ivory:'Ivory',gold:'Gold',save:'Save shirt as PNG',reset:'Reset',private:'The preview stays in your browser. The PNG shows the back of your shirt.',fail:'The image could not load. Please reload this page.',saved:'Your shirt is ready as a PNG.',
 flag:'FC Adler flag above the home crowd in the evening light',campaign:'03 / Matchday 06',match:'At home by the Deich.',details:'The stadium flag fills the poster and the story. On the ticket, the crest and three stripes leave enough space for the venue and kick-off time.',poster:'A3 home match poster for the game against SV Ufer 04',ticket:'Sample ticket, invalid for entry',vertical:'Matchday announcement in story format',example:'Fictional match',filePoster:'A3 poster · PDF',fileTicket:'Sample ticket · PDF',
 social:'04 / Social media',narrative:'To the final whistle.',open:'Six posts follow the match from the first announcement to a 3–1 win. Open a design to read the German caption.',view:'Open post',prev:'Previous post',next:'Next post',dismiss:'Close',top:'Back to top ↑',
 note:'An independent design project by Amer Kallajo. The club, player, match and result are fictional. The stadium scenes and product images are AI-generated. The sample ticket is invalid for entry.'
},
ar:{
 spec:'مشروع مستقل',opening:'هوية نادٍ افتراضي لكرة القدم، من رسم الشعار حتى يوم المباراة على أرضه.',try:'صمّم قميصك',player:'اللاعب رقم ٩ من نادي آدلر في ممر الملعب',
 identity:'٠١ / شعار النادي',feathers:'ثلاثة خطوط لكل جناح',story:'رسمت كل جناح للنسر بثلاثة خطوط ذهبية. على الوشاح، تظهر الخطوط بوضوح حتى من المدرّج المقابل. وعلى القميص، تميل من الجانبين باتجاه الخصر.',
 scarf:'وشاح عنابي وذهبي على مقعد في المدرّجات',crest:'شعار النادي · SVG',wing:'رمز النسر · SVG',
 trikot:'٠٢ / القميص الأساسي',yours:'اسمك ورقمك على القميص',personal:'اكتب اسمك، واختر رقماً من ٠ إلى ٩٩ وجرّب لونَي الطباعة.',front:'الأمام',back:'الخلف',frontAlt:'قميص الفريق وشعار النسر على الصدر',name:'الاسم',number:'الرقم',ivory:'عاجي',gold:'ذهبي',save:'تنزيل القميص PNG',reset:'إعادة ضبط',private:'تجري المعاينة على جهازك فقط. الصورة المحفوظة تُظهر القميص من الخلف.',fail:'تعذّر تحميل الصورة. أعد فتح الصفحة للمحاولة مجدداً.',saved:'صورة قميصك جاهزة بصيغة PNG.',
 flag:'علم آدلر يرفرف فوق المشجّعين عند الغروب',campaign:'٠٣ / الجولة السادسة',match:'على أرض آدلر',details:'يتصدّر علم الفريق الملصق والستوري. على التذكرة، اكتفيت بالشعار وثلاثة خطوط لتبقى تفاصيل الملعب وموعد انطلاق المباراة واضحة.',poster:'ملصق مباراة آدلر ضد أوفر ٠٤',ticket:'تذكرة تجريبية غير صالحة للدخول',vertical:'الإعلان عن المباراة بمقاس الستوري',example:'مباراة افتراضية',filePoster:'ملصق A3 · PDF',fileTicket:'نموذج التذكرة · PDF',
 social:'٠٤ / التواصل الاجتماعي',narrative:'حتى صافرة النهاية',open:'ستة منشورات تروي حكاية المباراة من الإعلان عنها إلى الفوز بثلاثة أهداف مقابل هدف. افتح أي تصميم لقراءة النص الألماني المرافق له.',view:'عرض المنشور',prev:'السابق',next:'التالي',dismiss:'إغلاق',top:'للأعلى ↑',
 note:'مشروع مستقل من تصميم عامر قلاجو. النادي واللاعب والمباراة والنتيجة من وحي الخيال. مشاهد الملعب وصور المنتجات مولّدة بالذكاء الاصطناعي. نموذج التذكرة غير صالح للدخول.'
}};
const $=q=>document.querySelector(q),all=q=>document.querySelectorAll(q);
const locale=new URLSearchParams(location.search).get('lang');
const lang=['ar','de','en'].includes(locale)?locale:'de', t=copy[lang];
document.documentElement.lang=lang;
document.documentElement.dir=$('.local').dir=lang==='ar'?'rtl':'ltr';
document.title='FC Adler · '+t.spec+' · Amer Kallajo';
$('meta[name=description]').content=t.opening+' '+t.yours;
all('[data-key]').forEach(n=>n.textContent=t[n.dataset.key]);
all('[data-alt]').forEach(n=>n.alt=t[n.dataset.alt]);
all('.portfolio').forEach(n=>n.href=(lang==='ar'?'/':'/portfolio/'+lang+'/')+'#fc-adler');
$('nav a[lang='+lang+']').setAttribute('aria-current','page');
const canvas=$('#jersey'),ctx=canvas.getContext('2d'),nameInput=$('#print'),numInput=$('#digit');
const backPic=new Image(),save=$('#save'),front=$('#front'),notice=$('#alert');
const status=text=>notice.textContent=text;
let ink='ivory',ready=false;
const press=(s,on)=>$(s).setAttribute('aria-pressed',String(on));
function side(back){
 front.hidden=back;canvas.hidden=!back;
 press('#showFront',!back);press('#showBack',back);
}
function pick(newInk){
 ink=newInk;press('#ivory',ink==='ivory');press('#gold',ink==='gold');
 side(true);redraw();
}
$('#showFront').onclick=()=>side(false);
$('#showBack').onclick=()=>side(true);
$('#gold').onclick=()=>pick('gold');
$('#ivory').onclick=()=>pick('ivory');
$('#reset').onclick=()=>{nameInput.value='FC ADLER';numInput.value='9';pick('ivory')};
const digits=s=>s.replace(/[٠-٩۰-۹]/g,c=>String(c.charCodeAt(0)%16)).replace(/[^0-9]/g,'').slice(0,2);
nameInput.oninput=()=>{side(true);redraw()};
numInput.oninput=()=>{numInput.value=digits(numInput.value);side(true);redraw()};
// Numerals use the clipped corners of a football shirt heat transfer.
const numbers=[
'M20 0H80L100 20V180L80 200H20L0 180V20ZM34 31V169H66V31Z',
'M2 22L37 0H68V169H94V200H7V169H34V42L2 57Z',
'M0 20L20 0H80L100 20V80L34 151V169H100V200H0V136L66 66V31H34V59H0Z',
'M0 0H100V28L61 80H80L100 100V180L80 200H20L0 180V141H34V169H66V110H28V80L65 31H0Z',
'M47 0H88V121H100V151H88V200H56V151H0V112ZM56 51L29 121H56Z',
'M0 0H100V31H33V76H80L100 96V180L80 200H20L0 180V143H34V169H66V107H0Z',
'M0 20L20 0H80L100 20V55H66V31H34V79H80L100 99V180L80 200H20L0 180ZM34 108V169H66V108Z',
'M0 0H100V31L46 200H11L66 31H0Z',
'M20 0H80L100 20V82L84 98L100 114V180L80 200H20L0 180V114L16 98L0 82V20ZM34 30V82H66V30ZM34 112V170H66V112Z',
'M0 20L20 0H80L100 20V180L80 200H20L0 180V145H34V169H66V121H20L0 101ZM34 31V92H66V31Z'
].map(d=>new Path2D(d));
function redraw(){
 if(!ready)return;
 status('');
 const name=nameInput.value.trim().toUpperCase().replace(/\s+/gu,' '),n=digits(numInput.value);
 canvas.setAttribute('aria-label',[t.back,name,n,t[ink]].join(' '));
 ctx.drawImage(backPic,0,0,1254,1254);
 ctx.save();
 ctx.globalAlpha=.94;
 ctx.fillStyle=ink==='ivory'?'#ffebc5':'#ffb92b';
 const arabic=/[\u0600-\u06ff]/u.test(name);
 ctx.direction=arabic?'rtl':'ltr';ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.font=arabic?'bold 81px Tahoma,Arial,sans-serif':'700 104px Bleachers,Arial,sans-serif';
 if('letterSpacing' in ctx)ctx.letterSpacing=arabic?'0px':'3px';
 ctx.fillText(name,619,264,458);
 const scale=n.length===2?1.86:2.08;
 ctx.translate(619-(n.length===2?108:50)*scale,352);
 ctx.scale(scale,scale);
 for(const d of n){ctx.fill(numbers[Number(d)],'evenodd');ctx.translate(116,0)}
 ctx.restore();
}
backPic.src='back.webp';
Promise.all([backPic.decode(),document.fonts.load('700 104px Bleachers')]).then(()=>{
 ready=true;redraw();save.disabled=false;
}).catch(()=>status(t.fail));
save.onclick=()=>{
 side(true);redraw();
 try{
  const a=document.createElement('a');
  a.download='FC-Adler-'+(digits(numInput.value)||'Trikot')+'.png';
  a.href=canvas.toDataURL('image/png');document.body.append(a);a.click();a.remove();status(t.saved);
 }catch(e){status(t.fail)}
};
const dialog=$('dialog');
let selected=0;
function show(idx){
 selected=(idx+posts.length)%posts.length;
 const [title,caption]=posts[selected];
 $('#shot').src='0'+(selected+1)+'.webp';$('#shot').alt=title;
 $('#shotTitle').textContent=title;$('#caption').textContent=caption;
 $('#counter').textContent='0'+(selected+1)+' / 06';dialog.scrollTop=0;
}
posts.forEach(([title],i)=>{
 const btn=document.createElement('button'),img=new Image(864,1080);
 img.alt=title;img.lang='de';img.loading='lazy';img.src='0'+(i+1)+'.webp';
 btn.type='button';btn.setAttribute('aria-label',t.view+' '+(i+1)+' — '+title);
 btn.setAttribute('aria-haspopup','dialog');btn.append(img);$('#gallery').append(btn);
 btn.onclick=()=>{show(i);dialog.showModal()};
});
for(const k of ['prev','next','dismiss'])$('#'+k).setAttribute('aria-label',t[k]);
$('#prev').onclick=()=>show(selected-1);
$('#next').onclick=()=>show(selected+1);
$('#dismiss').onclick=()=>dialog.close();
dialog.onkeydown=e=>{
 if(e.key==='ArrowRight')show(selected+1);
 if(e.key==='ArrowLeft')show(selected-1);
};
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
