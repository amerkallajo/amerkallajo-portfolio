const services = [
  {name:local('Office cleaning','تنظيف المكاتب'), unit:local('Floor area (m²)','المساحة (م²)'), photo:'office.png', rate:1.10, minimum:120, qty:200, max:1500},
  {name:local('Hotel housekeeping','تنظيف غرف الفنادق'), unit:local('Rooms per visit','عدد الغرف في الزيارة'), photo:'hotel.png', rate:18, minimum:80, qty:15, max:160},
];
const schedules = [
  [local('Monthly','شهرياً'),1,5],
  [local('Once a week','مرة أسبوعياً'),4.33,10],
  [local('Three times a week','ثلاث مرات أسبوعياً'),13,15],
  [local('Five times a week','خمس مرات أسبوعياً'),22,20],
  [local('Daily','يومياً'),30,25],
];
document.body.innerHTML = `
<header class="wrap bar">
  <strong>${local('S.U.Z. Cleaning','سوز للتنظيف')}</strong>
  <a class="action" href="#estimate">${local('Cost calculator','حاسبة التكلفة')} ↓</a>
</header>
<main class="wrap">
  <p class="tag">${local('Cologne & Bonn','كولونيا وبون')}</p>
  <h1>${local('Professional <em>cleaning.</em>','خدمات تنظيف <em>احترافية.</em>')}</h1>
  <p class="lead">${local('Plan a regular cleaning schedule for your office or hotel.','اختر جدول تنظيف دورياً لمكتبك أو فندقك.')}</p>
  <section id="estimate">
    <div class="controls">
      <div class="choices">
        ${services.map(s => `<button>${s.name}</button>`).join('')}
      </div>
      <label class="pair" for="qty"><span id="unit"></span><strong id="amount"></strong></label>
      <input type="range" min="1" id="qty">
      <div class="fields">
        <label>${local('Location','الموقع')}
          <select class="field" id="city">
            <option value="1.08">${local('Central Cologne','وسط كولونيا')}</option>
            <option value="1">${local('Greater Cologne','ضواحي كولونيا')}</option>
            <option value="1.03">${local('Bonn','بون')}</option>
          </select>
        </label>
        <label>${local('Frequency','عدد الزيارات')}
          <select class="field" id="schedule">
          ${schedules.map(([label],i)=>`<option value="${i}">${label}</option>`).join('')}
          </select>
        </label>
      </div>
      <p class="pair"><span>${local('Base cost per visit','التكلفة الأساسية للزيارة')}</span><bdi id="base"></bdi></p>
      <p class="pair"><span>${local('Recurring service discount','خصم الخدمة الدورية')}</span><bdi id="discount"></bdi></p>
    </div>
    <aside>
      <img alt="">
      <p>${local('Estimated monthly cost','التكلفة الشهرية التقديرية')}</p>
      <output></output>
      <small>${local('Before VAT and extras. This estimate includes a location adjustment.','قبل الضريبة والخدمات الإضافية. يشمل التقدير تعديل التكلفة حسب الموقع.')}</small>
    </aside>
  </section>
</main>`;

let service;
const qty = el('#qty');
const schedule = el('#schedule');
schedule.value = '1';
function update() {
  const [, visits, discount] = schedules[schedule.value];
  const base = Math.max(service.minimum, service.rate * qty.valueAsNumber);
  el('#amount').textContent = qty.value;
  el('#base').textContent = euro(base);
  el('#discount').textContent = discount + '%';
  el('output').textContent = euro(base * visits * (1 - discount / 100) * Number(el('#city').value));
}

function switchService(index) {
  service = services[index];
  all('button').forEach((button,i) => button.setAttribute('aria-pressed', i === index));
  qty.max = service.max;
  qty.value = service.qty;
  el('#unit').textContent = service.unit;
  el('img').src = service.photo;
  update();
}
el('#estimate').oninput = update;
all('button').forEach((button,i) => button.onclick = () => switchService(i));
switchService(0);
