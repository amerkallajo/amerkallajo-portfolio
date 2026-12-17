const types = [
  [local('Mini-job','عمل محدود الدخل'),local('A few hours each week','ساعات قليلة كل أسبوع'),8],
  [local('Part-time','دوام جزئي'),local('A reduced weekly schedule','ساعات أسبوعية مخفّضة'),20],
  [local('Full-time','دوام كامل'),local('A standard working week','أسبوع عمل اعتيادي'),40],
];
const employer = local('S.U.Z. Cleaning','سوز للتنظيف');
const title = local('Employment contract builder','إعداد عقد عمل');
const steps = local(['Contract','Employee','Work details','Preview','Export'],['العقد','الموظف','العمل','معاينة','تصدير']);
const headings = local(
  ['Choose a contract type','Employee details','Hours and pay','Preview your draft','Save a copy'],
  ['اختر نوع عقد العمل','بيانات الموظف','ساعات العمل والأجر','معاينة المسوّدة','حفظ نسخة']
);
const labels = local(
  ['Employer','Employee','Job title','Start date','Contract type','Hours per week','Gross hourly pay','Estimated monthly gross pay'],
  ['صاحب العمل','اسم الموظف','المسمى الوظيفي','تاريخ البدء','نوع العقد','ساعات العمل أسبوعياً','أجر الساعة قبل الخصومات','الأجر الشهري التقديري قبل الخصومات']
);
const note = local('Sample terms for review only. This draft is not a complete employment agreement.','شروط نموذجية للمراجعة فقط. هذه المسوّدة ليست عقد عمل كاملاً.');
const next = local('Continue','متابعة');
document.body.innerHTML = `
<header class="noprint">
  <div class="wrap bar">
    <div><strong>${employer}</strong><p>${title}</p></div>
    <button id="restart">${local('Start over','البدء من جديد')}</button>
  </div>
</header>
<main class="wrap">
  <ol class="noprint">${steps.map((s,i)=>`<li><b>${i+1}</b>${s}</li>`).join('')}</ol>
  <form autocomplete="off">
    <h1 class="noprint" tabindex="-1"></h1>
    <section>
      <p>${local('Pick a schedule to set your starting hours. You can edit them later.','اختر جدول العمل لتحديد عدد الساعات المبدئي. يمكنك تعديل الساعات لاحقاً.')}</p>
      <div class="choices">
        ${types.map(([name,desc,hours],i)=>`
          <label>
            <input type="radio" name="type" value="${i}" ${i===1?'checked':''}>
            <strong>${name}</strong>
            <span>${desc}</span>
            <small>${hours} ${local('hours per week',hours===8?'ساعات أسبوعياً':'ساعة أسبوعياً')}</small>
          </label>`).join('')}
      </div>
    </section>
    <section>
      <p>${local('Use sample details. Nothing is sent to a server.','استخدم بيانات تجريبية. لا تُرسل أي معلومات إلى الخادم.')}</p>
      <label>${labels[1]}<input class="field" id="employee" required maxlength="70" value="${local('Alex Meyer','أليكس ماير')}"></label>
      <label>${labels[2]}<input class="field" id="job" required maxlength="70" value="${local('Office cleaner','عامل نظافة مكاتب')}"></label>
      <label>${labels[3]}<input class="field" id="date" type="date" required></label>
    </section>
    <section>
      <label>${labels[5]}<input class="field" id="hours" type="number" step=".5" min=".5" max="48" required value="20"></label>
      <label>${labels[6]} (€)<input class="field" id="rate" type="number" min=".01" max="1000" step=".01" required value="18"></label>
      <label>${labels[7]}<output></output></label>
    </section>
    <section>
      <article><h2>${local('Employment terms','شروط العمل')}</h2><dl></dl><p>${note}</p></article>
      <div class="exports noprint">
        <a class="action" download="SUZ.txt">${local('Download text','تحميل النص')}</a>
        <button type="button" class="action" id="print">${local('Print or save as PDF','طباعة أو حفظ بصيغة بي دي إف')}</button>
      </div>
    </section>
    <div class="actions pair noprint">
      <button type="button" id="back">${local('Back','رجوع')}</button>
      <button class="action" id="next">${next}</button>
    </div>
  </form>
</main>`;

let step = 0;
const form = el('form');
const hours = el('#hours');
const rate = el('#rate');
const date = el('#date');
const progress = all('li');
const sections = all('section');

function preview() {
  const values = [employer,el('#employee').value,el('#job').value,
    new Intl.DateTimeFormat(lang,{dateStyle:'long',timeZone:'UTC'}).format(date.valueAsDate),
    types[form.elements.type.value][0],hours.value,euro(rate.valueAsNumber),el('output').value];
  el('dl').replaceChildren();
  labels.forEach((label, i) => {
    const term = document.createElement('dt');
    const value = document.createElement('dd');
    term.textContent = label;
    value.textContent = values[i];
    el('dl').append(term, value);
  });
  const text = [el('h2').textContent, ...labels.map((label,i)=>label+' — '+values[i]), note].join('\n');
  el('a').href = 'data:text/plain;charset=utf-8,' + encodeURIComponent(text);
}

function show(nextStep) {
  step = nextStep;
  progress.forEach((item,i)=>item.setAttribute('aria-current',i===step?'step':'false'));
  sections.forEach((section,i)=>{
    section.hidden = i !== Math.min(step,3);
    section.querySelectorAll('input').forEach(input=>input.disabled=section.hidden);
  });
  el('h1').textContent = headings[step];
  el('#back').disabled = step === 0;
  el('#next').hidden = step === 4;
  el('#next').textContent = step === 3 ? steps[4] : next;
  el('.exports').hidden = step !== 4;
  if (step >= 3) preview();
}

function go(to) {
  show(to);
  el('h1').focus({preventScroll:true});
  window.scrollTo({top:0});
}

function total() {
  el('output').value = hours.validity.valid && rate.validity.valid
    ? euro(hours.valueAsNumber * rate.valueAsNumber * 52 / 12) : '—';
}

function start() {
  form.reset();
  date.valueAsDate = new Date();
  show(0);
  total();
}

form.oninput = () => {
  if (step === 0) hours.value = types[form.elements.type.value][2];
  total();
};
form.onsubmit = event => {
  event.preventDefault();
  if (step < 4) go(step+1);
};
el('#back').onclick = () => go(step-1);
el('#restart').onclick = start;
el('#print').onclick = () => window.print();
start();
