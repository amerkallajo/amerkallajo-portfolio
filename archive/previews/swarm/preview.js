const text = {
  en: {
    badge: 'Sending disabled', title: 'Pilot report', intro: 'Amer Kallajo built a local tool that turns verified website findings into Arabic or English drafts for human review.',
    test: 'Synthetic test', stages: ['Sites reviewed', 'Drafts prepared', 'Emails sent'],
    notes: [
      'The test used three fictional businesses. Each finding needs a source, an observation, a confidence level and a recommendation.',
      'The pilot ranks sites by evidence and prepares up to three drafts. Each draft cites a finding from the site review.',
      'The pilot stores drafts locally. It created no approvals and made no contact attempts.',
    ],
    demo: 'Try the scoring model', subtitle: 'Illustrative inputs', score: 'Total score',
    inputs: ['Finding categories', 'Average confidence'], breakdown: ['Website opportunity', 'Other criteria', 'Response likelihood'],
    note: 'The model assigns zero points to an unknown chance of reply.', reset: 'Reset',
  },
  de: {
    badge: 'Versand deaktiviert', title: 'Pilotbericht', intro: 'Amer Kallajos lokales Programm erstellt aus geprüften Website-Befunden arabische oder englische Entwürfe zur persönlichen Prüfung.',
    test: 'Test mit fiktiven Daten', stages: ['Websites geprüft', 'Entwürfe erstellt', 'E-Mails gesendet'],
    notes: [
      'Der Test umfasste drei fiktive Unternehmen. Jeder Befund braucht eine Quelle, eine Beobachtung, eine Einschätzung der Sicherheit und eine Empfehlung.',
      'Das Programm bewertet Websites anhand der Belege und erstellt bis zu drei Entwürfe. Jeder greift einen Befund der Prüfung auf.',
      'Die Entwürfe bleiben lokal gespeichert. Im Test gab es weder Freigaben noch Kontaktversuche.',
    ],
    demo: 'Punktesystem testen', subtitle: 'Beispielwerte', score: 'Gesamtwertung',
    inputs: ['Befundkategorien', 'Mittlere Sicherheit'], breakdown: ['Verbesserungspotenzial', 'Weitere Kriterien', 'Antwortchance'],
    note: 'Ist die Antwortchance unbekannt, vergibt das Modell dafür null Punkte.', reset: 'Zurücksetzen',
  },
  ar: {
    badge: 'الإرسال معطّل', title: 'تقرير التجربة', intro: 'طوّر عامر قلاجو أداة محلية تحوّل الملاحظات الموثّقة عن المواقع إلى مسوّدات بالعربية أو الإنجليزية، يراجعها شخص قبل أي تواصل.',
    test: 'اختبار ببيانات افتراضية', stages: ['مواقع خضعت للمراجعة', 'مسوّدات جاهزة', 'رسائل مُرسلة'],
    notes: [
      'شمل الاختبار ثلاث شركات افتراضية. تتطلّب كل ملاحظة مصدراً ووصفاً للمشكلة ودرجة ثقة وتوصية.',
      'ترتّب الأداة المواقع بحسب الأدلة وتعدّ ثلاث مسوّدات كحدّ أقصى. تستند كل مسوّدة إلى ملاحظة من مراجعة الموقع.',
      'بقيت المسوّدات محفوظة محلياً. لم تُسجّل أي موافقة ولم تتم أي محاولة تواصل.',
    ],
    demo: 'جرّب نظام التقييم', subtitle: 'قيم توضيحية', score: 'مجموع النقاط',
    inputs: ['فئات الملاحظات', 'متوسط الثقة'], breakdown: ['فرصة تحسين الموقع', 'معايير أخرى', 'احتمال الردّ'],
    note: 'عندما يكون احتمال الردّ مجهولاً، يخصّص له النموذج صفر نقطة.', reset: 'إعادة الضبط',
  },
}[document.documentElement.lang];

// Test counts from the published portfolio. The controls below are a separate simulation.
const counts = [3, 3, 0];
const waves = Array.from({length: 32}, (_, i) =>
  `<path d="M0 ${88 + i * 5} Q140 ${-130 + 15 * i} 280 ${165 - i * 3} T600 ${30 + 6 * i}" />`
).join('');
document.querySelector('main').innerHTML = `
<header>
  <strong dir="ltr"><i></i>SWARM</strong>
  <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3M12 14v3"/></svg>${text.badge}</span>
</header>
<section class="hero">
  <svg class="waves" viewBox="0 0 600 270" fill="none" stroke="currentColor" aria-hidden="true">${waves}</svg>
  <b>${text.test}</b><h1>${text.title}</h1><p>${text.intro}</p>
</section>
<section class="results" aria-label="${text.test}">
  <div class="stages">${text.stages.map((label, i) => `<button aria-pressed="${i===0}" aria-controls="note">
    <strong>${counts[i]}</strong>${label}<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
  </button>`).join('')}</div>
  <p id="note" role="status">${text.notes[0]}</p>
</section>
<form>
  <div class="controls">
    <b>${text.subtitle}</b>
    <div class="row"><h2>${text.demo}</h2><button type="reset">${text.reset}</button></div>
    ${text.inputs.map((label, i) => `<label class="row" for="slider-${i}">${label}<output for="slider-${i}"></output></label>
    <input id="slider-${i}" type="range" min="1" max="${i?100:4}" value="${i?80:2}">`).join('')}
  </div>
  <div class="summary">
    <div class="gauge" aria-label="${text.score}" role="meter" aria-valuemin="0" aria-valuemax="100">
      <strong></strong><small dir="ltr">/ 100</small>
    </div>
    <div>${text.breakdown.map((label,i)=>`<div class="row">${label}<strong>${['',63,0][i]}</strong></div>`).join('')}
    <small>${text.note}</small></div>
  </div>
</form>`;

const stages = document.querySelectorAll('.stages button');
stages.forEach((stage, i) => stage.addEventListener('click', () => {
  stages.forEach(button => button.setAttribute('aria-pressed', button === stage));
  document.querySelector('#note').textContent = text.notes[i];
}));

// SWARM packages/pilot/src/index.ts, scoreAuditedBusinesses (pilot-v1).
const form = document.querySelector('form');
const sliders = form.querySelectorAll('input');
const outputs = form.querySelectorAll('output');
const gauge = form.querySelector('.gauge');
function calculate() {
  const [categories, confidence] = Array.from(sliders, input => input.valueAsNumber);
  const opportunity = Math.min(25, 12 + 3 * categories + Math.floor(confidence / 25));
  const score = 20 + 18 + 15 + 10 + opportunity;
  outputs[0].value = categories;
  outputs[1].value = confidence + '%';
  gauge.setAttribute('aria-valuenow', score);
  gauge.style.setProperty('--score', score + '%');
  gauge.querySelector('strong').textContent = score;
  form.querySelector('.summary .row strong').textContent = opportunity;
}
form.addEventListener('input', calculate);
form.addEventListener('reset', () => requestAnimationFrame(calculate));
calculate();
