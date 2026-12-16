import { PAGE_CONTENT } from '../../utils/constants';

function photo(category, en, de, ar, format = 'portrait') {
  return { category, format, alt: { en, de, ar } };
}

// These IDs refer to PAGE_CONTENT.product.items. Group similar formats to keep the typography in frame.
const details = {
  1: photo('food', 'A bag of popcorn in pink and blue clouds', 'Eine Popcorntüte in rosa und blauen Wolken', 'كيس فشار بين غيوم وردية وزرقاء'),
  2: photo('care', 'A perfume bottle surrounded by flowers and citrus', 'Ein Parfümflakon zwischen Blüten und Zitrusfrüchten', 'زجاجة عطر تحيط بها الأزهار والحمضيات'),
  3: photo('food', 'Three fruit drinks among tropical leaves', 'Drei Fruchtgetränke zwischen tropischen Blättern', 'ثلاثة مشروبات فواكه بين أوراق استوائية'),
  4: photo('care', 'A dark pouch with a mushroom and green leaves', 'Ein dunkler Beutel mit einem Pilz und grünen Blättern', 'عبوة داكنة مع فطر وأوراق خضراء'),
  5: photo('care', 'A golden dropper bottle among yellow flowers', 'Eine goldene Pipettenflasche zwischen gelben Blüten', 'زجاجة بقطّارة ذهبية بين أزهار صفراء'),
  6: photo('food', 'A bottle of kombucha framed by jasmine', 'Eine Kombuchaflasche mit Jasminblüten', 'زجاجة كومبوتشا تحيط بها أزهار الياسمين'),
  7: photo('care', 'A supplement jar and yellow refill pouch', 'Eine Vitamindose mit gelbem Nachfüllbeutel', 'عبوة مكمّلات مع كيس إعادة تعبئة أصفر'),
  8: photo('objects', 'A black water bottle and phone lit in blue', 'Schwarze Trinkflasche und Smartphone in blauem Licht', 'زجاجة ماء سوداء وهاتف بإضاءة زرقاء'),
  9: photo('care', 'Pink packaging against glowing purple mushrooms', 'Rosa Verpackung vor leuchtend violetten Pilzen', 'عبوة وردية أمام فطر بنفسجي مضيء'),
  10: photo('food', 'A pouch of mushroom coffee against a dark background', 'Ein Beutel Pilzkaffee vor dunklem Hintergrund', 'عبوة قهوة الفطر على خلفية داكنة'),
  11: photo('food', 'A mint drink splashing through icy water', 'Ein Minzgetränk in spritzendem Eiswasser', 'مشروب بالنعناع وسط رذاذ الماء المثلج'),
  12: photo('objects', 'A white air purifier and its accessories', 'Ein weißer Luftreiniger mit Zubehör', 'جهاز تنقية هواء أبيض وملحقاته', 'wide'),
  13: photo('care', 'Blue soap in a splash of lime and water', 'Blaue Seife zwischen Limetten und Wasserspritzern', 'قطعة صابون زرقاء بين الليمون ورذاذ الماء'),
  14: photo('objects', 'Pet food and water dispensers with a phone', 'Futter- und Wasserspender neben einem Smartphone', 'أجهزة توزيع الطعام والماء للحيوانات بجانب هاتف', 'wide'),
  15: photo('food', 'A bottle of barbecue sauce on a tropical beach', 'Eine Flasche Grillsoße am tropischen Strand', 'زجاجة صلصة شواء على شاطئ استوائي'),
  16: photo('care', 'Two bottles on rocks beside a stream', 'Zwei Flaschen auf Steinen an einem Bach', 'زجاجتان على صخور بجوار جدول ماء'),
  17: photo('food', 'A green tea kombucha pouch with floating leaves', 'Ein Beutel Grüntee-Kombucha mit schwebenden Blättern', 'عبوة كومبوتشا الشاي الأخضر وسط أوراق متطايرة'),
  18: photo('food', 'A purple soda can splashing into grapes', 'Eine violette Limonadendose in einem Spritzer Traubensaft', 'علبة صودا بنفسجية وسط حبات العنب ورذاذ العصير'),
  19: photo('food', 'Three chocolate bars surrounded by summer fruit', 'Drei Schokoladentafeln zwischen Sommerfrüchten', 'ثلاثة ألواح شوكولاتة تحيط بها فواكه صيفية'),
  20: photo('care', 'A kraft pouch framed by orange peel and herbs', 'Ein Papierbeutel zwischen Orangenschalen und Kräutern', 'كيس ورقي تحيط به قشور البرتقال والأعشاب'),
  21: photo('objects', 'Coffee dripping into a black flask in warm sunlight', 'Kaffee tropft im Sonnenlicht in eine schwarze Flasche', 'قهوة تتقطّر في قارورة سوداء تحت ضوء الشمس'),
  22: photo('food', 'A hand holding an ice cream cone against peach tones', 'Eine Hand hält eine Eistüte vor pfirsichfarbenem Hintergrund', 'يد تحمل مخروط مثلجات أمام خلفية خوخية'),
  23: photo('objects', 'A drinking bottle and accessories in a forest', 'Trinkflasche mit Zubehör im Wald', 'زجاجة شرب وملحقاتها في غابة'),
  24: photo('food', 'An explosion of peppers around a hot sauce bottle', 'Fliegende Chilis um eine Flasche scharfe Soße', 'حبات فلفل متناثرة حول زجاجة صلصة حارة'),
  25: photo('care', 'A blue electrolyte mix surrounded by berries', 'Eine blaue Elektrolytmischung umgeben von Beeren', 'عبوة مسحوق إلكتروليتات زرقاء تحيط بها حبات التوت'),
  26: photo('food', 'A cold brew can with a swirl of oat milk', 'Eine Cold-Brew-Dose mit einem Schwall Hafermilch', 'علبة قهوة باردة حولها دوامة من حليب الشوفان'),
  27: photo('care', 'A colorful scent bar among flowers and citrus', 'Ein bunter Duftblock zwischen Blüten und Zitrusfrüchten', 'قطعة عطر ملونة بين الأزهار والحمضيات'),
  28: photo('food', 'Pink mocha packaging with mint and cocoa', 'Rosa Mokkaverpackung mit Minze und Kakao', 'عبوة موكا وردية مع النعناع والكاكاو'),
  29: photo('objects', 'A pet feeder on a stone pedestal in warm light', 'Futterautomat auf einem Steinsockel in warmem Licht', 'موزّع طعام للحيوانات على قاعدة حجرية بإضاءة دافئة'),
  30: photo('food', 'A pink plant-based jerky pouch on white', 'Ein rosa Beutel mit veganem Jerky auf Weiß', 'عبوة وجبة خفيفة نباتية وردية على خلفية بيضاء', 'packshot'),
  100: photo('campaigns', 'A red moving truck surrounded by furniture', 'Ein roter Umzugswagen zwischen Möbeln', 'شاحنة نقل حمراء وسط قطع أثاث', 'poster'),
  101: photo('campaigns', 'A clinic logo on a white mug', 'Kliniklogo auf einer weißen Tasse', 'شعار عيادة على كوب أبيض', 'poster'),
  102: photo('campaigns', 'Pizza and a wrap floating on a blue background', 'Pizza und Wrap vor blauem Hintergrund', 'شريحة بيتزا وشطيرة على خلفية زرقاء', 'square'),
  103: photo('campaigns', 'A clinic sign and matching business cards', 'Ein Praxisschild und passende Visitenkarten', 'لافتة عيادة وبطاقات عمل متناسقة', 'square'),
  104: photo('campaigns', 'A red SUV heading toward a glowing tire', 'Ein roter SUV fährt auf einen leuchtenden Reifen zu', 'سيارة دفع رباعي حمراء تتجه نحو إطار مضيء', 'banner'),
  105: photo('campaigns', 'A sports car with neon tire tracks', 'Ein Sportwagen mit leuchtenden Reifenspuren', 'سيارة رياضية تترك خلفها خطوط ضوء', 'banner'),
  106: photo('campaigns', 'A snack inside a glowing treasure chest', 'Ein Snack in einer leuchtenden Schatztruhe', 'وجبة خفيفة داخل صندوق كنز مضيء', 'square'),
  107: photo('campaigns', 'Chocolate pieces floating beside a snack wrapper', 'Schokoladenstücke schweben um eine Snackpackung', 'قطع شوكولاتة تتطاير حول عبوة وجبة خفيفة', 'square'),
  108: photo('campaigns', 'Snacks and stationery in a blue backpack', 'Snacks und Schulsachen in einem blauen Rucksack', 'وجبات خفيفة وقرطاسية في حقيبة ظهر زرقاء', 'square'),
  109: photo('campaigns', 'A smiling child holding a snack in a classroom', 'Ein lächelndes Kind mit einem Snack im Klassenzimmer', 'طفل مبتسم يحمل وجبة خفيفة في الصف', 'square'),
};

const featured = [18, 22, 11, 2, 1, 13];
const formats = ['portrait', 'poster', 'packshot', 'square', 'wide', 'banner'];

export const collection = PAGE_CONTENT.product.items.map(item => {
  const { category, format, alt } = details[item.id] ?? photo('campaigns', '', '', '');
  const lead = featured.indexOf(item.id);
  const rank = lead >= 0 ? lead : featured.length + formats.indexOf(format);
  return { ...item, category, format, alt, rank };
}).sort((a, b) => a.rank - b.rank);
