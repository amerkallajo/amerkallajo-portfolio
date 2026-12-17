const $ = s => document.querySelector(s);
const pref = new URLSearchParams(location.search).get('lang');
const lang = ['de','ar','en'].includes(pref) ? pref : 'de';
const texts = {
 de:{take:'Tüte, Burgerbox und Becher mit schwarzem Zackenband',poster:'Plakat zur Eröffnung, Samstag um 12 Uhr',story:'Das Eröffnungsmotiv im Story-Format', close:'Schließen',prev:'Zurück',next:'Weiter',food:['Zwei Rindfleisch-Patties, doppelter Cheddar, Gewürzgurken, Zwiebeln und Haussauce.','Zwei Rindfleisch-Patties, Cheddar, eingelegte Jalapeños und rauchige Chilimayo.','Panierter Austernpilz, Rotkohlsalat, Gewürzgurken und Zitronenmayo. Vegetarisch.']},
 en:{title:'Brutal Burger · Independent brand concept by Amer Kallajo',label:'Independent concept · Food',intro:'An opening campaign for a fictional burger shop, from the first poster to the last fry.',see:'Explore 9 posts',one:'01 / Visual identity',th1:'The crispy edge.',why:'How do you recognise the shop when the logo is on the bag and all you have is the cup? A sawtooth band echoes the crisp edge of a smash burger. It wraps around the cup, runs across the box and points to the opening time on the poster.',take:'Bag, burger box and paper cup with a black sawtooth band',logo:'Wordmark · SVG',two:'02 / Menu',th2:'Three on the menu.',order:'Each burger keeps its number on the menu, in the feed and at the counter. Pick one and compare the price with and without a meal upgrade. Prices are illustrative.',combo:'With fries & lemonade',sum:'Total',pdf:'Get the German menu',three:'03 / Instagram',th3:'Nine posts to launch.',grid:'A burger on each side frames the wordmark. Bold lettering, illustrations and close-ups set the rhythm. Select a post to read its German caption.',four:'04 / Opening day',th4:'Saturday at noon.',launch:'The opening time goes just below the burger on the poster. In the Story version it moves up to clear the controls. The event is fictional.',post:'Poster',poster:'Opening poster for Saturday at noon',story:'Opening campaign in Story format',credit:'Independent concept for a fictional brand. No client commission. AI-generated product images and packaging mockup. AI-assisted design and implementation.',back:'Back to portfolio',close:'Close',prev:'Previous',next:'Next',food:['Two beef patties, double cheddar, pickles, onions and house sauce.','Two beef patties, cheddar, pickled jalapeños and smoky chilli mayo.','Breaded oyster mushroom, red cabbage slaw, pickles and lemon mayo. Vegetarian.']},
 ar:{title:'بروتال برغر · تصوّر مستقل لعامر قلاجو',label:'مشروع مستقل · مطاعم',intro:'حملة افتتاح لمطعم برغر افتراضي، من أول ملصق لآخر حبّة بطاطا.',see:'استعرض المنشورات التسعة',one:'٠١ / الهوية البصرية',th1:'سرّها بالحافة المقرمشة',why:'كيف تعرف المطعم من الكوب إذا كان الشعار على الكيس؟ حافة البرغر المقرمشة ألهمتني شريطاً مسنّناً يلتف حول الكوب، ويمتد على العلبة ويفصل بين صورة البرغر وموعد الافتتاح على الملصق.',take:'كيس وعلبة برغر وكوب مع شريط أسود مسنّن',logo:'الشعار · SVG',two:'٠٢ / قائمة الطعام',th2:'ثلاثة أنواع برغر',order:'لكل برغر رقم ثابت في القائمة والمنشورات وعند الطلب. اختر نوعاً وقارن سعره بمفرده وسعر الوجبة. الأسعار توضيحية.',combo:'مع بطاطا وليموناضة',sum:'المجموع',pdf:'نزّل القائمة بالألمانية',three:'٠٣ / إنستغرام',th3:'تسعة منشورات للافتتاح',grid:'صورتا البرغر تحيطان بالشعار، وتتناوب اللقطات المقرّبة مع العناوين والرسوم. افتح أي منشور لقراءة نصّه بالألمانية.',four:'٠٤ / حملة الافتتاح',th4:'السبت، الساعة ١٢ ظهراً',launch:'يظهر موعد الافتتاح تحت صورة البرغر على الملصق. في الستوري رفعت الموعد حتى لا تحجبه أزرار التطبيق. الموعد افتراضي وجزء من التصميم.',post:'ملصق',poster:'ملصق الافتتاح يوم السبت ظهراً',story:'تصميم الافتتاح للستوري',credit:'تصوّر مستقل لعلامة افتراضية من دون تكليف من عميل. صور المنتجات ومحاكاة التغليف مولّدة بالذكاء الاصطناعي، والتصميم والتنفيذ بمساعدته.',back:'العودة إلى معرض الأعمال',close:'إغلاق',prev:'السابق',next:'التالي',food:['قطعتا لحم بقري، وشريحتا شيدر، وخيار مخلل، وبصل وصلصة المطعم.','قطعتا لحم بقري مع الشيدر وفلفل الهالبينو المخلل ومايونيز الفلفل المدخّن.','فطر المحار المقرمش مع سلطة الملفوف الأحمر والخيار المخلل ومايونيز الليمون. نباتي.']}
};
const t=texts[lang];
document.documentElement.lang=lang;
document.documentElement.dir=lang==='ar'?'rtl':'ltr';
if(t.title)document.title=t.title;
if(t.intro)$('meta[name=description]').content=t.intro;
document.querySelectorAll('[data-t]').forEach(el=>{if(t[el.dataset.t])el.textContent=t[el.dataset.t]});
document.querySelectorAll('[data-alt]').forEach(el=>el.alt=t[el.dataset.alt]);
document.querySelector('.langs a[lang='+lang+']').setAttribute('aria-current','page');
$('#back').href=$('#home').href=(lang==='ar'?'/':'/portfolio/'+lang+'/')+'#brutal-burger';
const menu=[...document.querySelectorAll('[data-id]')];
let chosen=0;
function total(){
 const cents=[1190,1250,1090][chosen]+($('#extra').checked?590:0);
 $('#total').value=(cents/100).toFixed(2).replace('.',',')+' €';
}
function pick(n){
 chosen=n;
 const img=$('#food img');
 $('#food').className=['photo','photo split left','photo split right'][n];
 img.src=n?'duo.webp':'main.webp';
 img.alt=menu[n].querySelector('span').textContent;
 $('.pill').textContent='0'+(n+1);
 menu.forEach((b,j)=>b.setAttribute('aria-pressed',j===n));
 $('#desc').textContent=t.food[n];total();
}
menu.forEach((b,n)=>b.onclick=()=>pick(n));
$('#extra').onchange=total;pick(0);
const posts=[
 ['Wir machen auf.','Samstag ab zwölf. Wer steht mit dir als Erstes an der Theke?'],
 ['Die Kante macht’s.','Auf der heißen Platte drücken wir die Patties flach. So wird der Rand richtig kross.'],
 ['Doppelt hält heiß.','Zwei Patties, zwei Scheiben Cheddar. Die Gurken knacken dazwischen. Das ist unsere Nummer 01.'],
 ['Mit scharf? Ja.','Eingelegte Jalapeños treffen auf rauchige Chilimayo. Die Limo steht schon kalt.'],
 ['Brutal Burger','Unser erster Samstag. Ab zwölf brutzelt’s. Welchen Burger probierst du zuerst?'],
 ['Pilz mit Kruste.','Unter der Panade steckt ein Austernpilz. Obendrauf kommen Rotkohlsalat und Zitronenmayo.'],
 ['Teilen? Mal sehen.','„Wir teilen uns eine Portion.“ Berühmte letzte Worte, bevor die zweite Portion Fritten bestellt wird.'],
 ['Sauer macht frisch.','Zitrone, Minze und ordentlich Sprudel. Passt besonders gut zur Nummer 02.'],
 ['Alles mitnehmen.','Mach deinen Burger zum Menü. Für 5,90 € extra gibt’s Fritten und eine Zitronenlimo dazu.']
];
let position=0;
const dialog=$('dialog');
function show(n){
 position=(n+posts.length)%posts.length;
 const post=posts[position], num='0'+(position+1);
 $('#full').src=$('#save').href=num+'.webp';
 $('#save').download='Brutal-Burger-'+num+'.webp';
 $('#full').alt=$('#postTitle').textContent=post[0];
 $('#caption').textContent=post[1];
 $('#count').textContent=num+' / 09';
 if(!dialog.open)dialog.showModal();
}
posts.forEach(([title],n)=>{
 const b=document.createElement('button'),img=new Image();
 b.lang='de';img.alt=title;img.loading='lazy';img.src='0'+(n+1)+'.webp';
 b.append(img);b.onclick=()=>show(n);$('.feed').append(b);
});
['close','next','prev'].forEach(id=>$('#'+id).setAttribute('aria-label',t[id]));
$('#close').onclick=()=>dialog.close();
$('#prev').onclick=()=>show(position-1);
$('#next').onclick=()=>show(position+1);
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
dialog.onkeydown=e=>{
 if(e.key==='ArrowRight')show(position+1);
 if(e.key==='ArrowLeft')show(position-1);
};
