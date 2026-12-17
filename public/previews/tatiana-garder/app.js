document.body.innerHTML = `
<header class="wrap bar">
  <strong class="name">${local('Tatiana Garder','تاتيانا غاردر')}</strong>
  <button class="action" aria-pressed="false">${local('Dark mode','الوضع الداكن')} ☾</button>
</header>
<main>
  <section class="intro">
    <div class="wrap">
      <p class="tag">${local('Tax advisory · Cologne','الاستشارات الضريبية · كولونيا')}</p>
      <h1>${local('Tax advice for independent businesses.','استشارات ضريبية لشركات يديرها أصحابها.')}</h1>
      <p>${local('Personal advice and digital bookkeeping for construction firms, skilled trades and technical services.','استشارات شخصية ومحاسبة رقمية لشركات البناء والحرف والخدمات التقنية.')}</p>
      <a class="action" href="#fees">${local('Estimate my fees','تقدير الأتعاب')} ↓</a>
    </div>
  </section>
  <section class="wrap calculator" id="fees">
    <div>
      <p class="tag">${local('Fee calculator','حاسبة الأتعاب')}</p>
      <h2>${local('Monthly bookkeeping','مسك الدفاتر شهرياً')}</h2>
      <label class="pair" for="revenue">${local('Annual turnover','حجم الأعمال السنوي')} <bdi id="value"></bdi></label>
      <input id="revenue" type="range" min="15000" max="500000" value="200000" step="5000">
      <label>${local('Fee factor','معامل الأتعاب')}
        <select class="field"><option value=".3">3/10</option><option value=".7" selected>7/10</option><option value="1.2">12/10</option></select>
      </label>
    </div>
    <aside>
      <p>${local('Estimated net fee per month','تقدير الأتعاب الشهرية قبل الضريبة')}</p>
      <output></output>
      <p id="gross"></p>
      <small>${local('Illustration based on table C of the German tax adviser fee schedule (§ 33). Actual fees depend on the scope of work.','مثال يستند إلى الجدول الثالث من لائحة أتعاب مستشاري الضرائب الألمانية (المادة ٣٣). تعتمد الأتعاب الفعلية على نطاق العمل.')}</small>
    </aside>
  </section>
</main>`;

// Bookkeeping fee schedule, table C, as used in the original calculator.
const brackets = [[15000,72],[17500,80],[20000,88],[22500,93],[25000,101],[30000,108],[35000,117],[40000,122],[45000,129],[50000,138],[62500,145],[75000,158],[87500,174],[100000,188],[125000,209],[150000,230],[200000,275],[250000,317],[300000,359],[350000,404],[400000,441],[450000,475],[500000,512]];
function calculate() {
  const amount = el('input').valueAsNumber;
  const fee = brackets.find(([max]) => max >= amount)[1] * Number(el('select').value);
  el('#value').textContent = euro(amount);
  el('output').textContent = euro(fee);
  el('#gross').textContent = local('Including 19% VAT · ','شاملاً ضريبة القيمة المضافة ١٩٪ · ') + euro(fee * 1.19);
}
el('.calculator').oninput = calculate;
el('button').onclick = event => event.currentTarget.setAttribute('aria-pressed', document.body.classList.toggle('dark'));
calculate();
