import { compute, scenario } from './engine.js';
import { content, flows, languages } from './copy.js';

const lang = document.documentElement.lang;
const flow = document.body.dataset.flow;
const t = content[lang];
const idx = flows.indexOf(flow);
const home = lang === 'ar' ? '/' : '/portfolio/' + lang + '/';
const params = new URLSearchParams(location.search);
const locale = {en: 'en-GB', de: 'de-DE', ar: 'ar-u-nu-latn'}[lang];
const money = new Intl.NumberFormat(locale, { style:'currency', currency:'EUR', maximumFractionDigits:0 });
const examples = [0,1,2].map(n => scenario(flow, lang, n));
const byId = id => document.getElementById(id);
const path = (language, id) => '/automation/' + language + '/' + id + '/';
const topic = encodeURIComponent(t.heading + ' · ' + t.title[idx]);
const email = 'mailto:amerkallajo123@gmail.com?subject=' + topic + '&body=' + encodeURIComponent(t.body);
const symbols = {
  leads:'M9 10a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM2 20v-1a7 5 0 0 1 14 0v1M16 8h6m-3-3v6',
  orders:'m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5v4',
  invoices:'M5 2h14v20l-3.5-2-3.5 2-3.5-2L5 22zM9 7h6M9 11h6M9 15h3',
  link:'m9 15 6-6m-4-3 2-2a5 5 0 0 1 7 7l-2 2m-5 5-2 2a5 5 0 0 1-7-7l2-2',
  arrow:'M5 19 19 5M6 5h13v13', reset:'M3 11a9 9 0 1 1 2 7M3 4v7h7',
  ok:'m5 12 4 4L19 6', review:'M12 7v6m0 4v.1M3 19 11 4q1-2 2 0l8 15q1 1-1 1H4q-2 0-1-1Z',
  blocked:'m6 6 12 12M6 18 18 6', skip:'M6 12h12', play:'M7 4v16l13-8z',
  json:'m7 6-5 6 5 6m10-12 5 6-5 6M14 4l-4 16', down:'M12 2v13m-5-5 5 5 5-5M4 16v5h16v-5',
  shield:'m12 2 9 4v6q-1 6-9 10-8-4-9-10V6zM8 12l3 3 5-6',
};
const icon = name => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.8"><path d="${symbols[name]}"/></svg>`;
const logo = '<svg class="logo" width="57" height="32" viewBox="0 0 64 36" fill="currentColor" aria-hidden="true"><path d="M0 33 14 3h8l13 30h-9l-2.7-6.7H12L9 33H0Zm14.5-13H21l-3.1-8.3L14.5 20ZM29 3h8v12L47 3h10L44.3 17.2 56 33H46L39 23l-2 2.2V33h-1L29 17Z"/><circle cx="60" cy="29.5" r="3.7" fill="var(--a)"/></svg>';
byId('app').innerHTML = `
<header class="wrap"><a class="brand" href="${home}#automation">${logo}<span>${t.name}</span></a>
<nav dir="ltr" aria-label="${t.langLabel}" class="languages">${languages.map(code=>`<a lang="${code}" hreflang="${code}" href="${path(code,flow)}" ${code===lang?'aria-current="page"':''}>${code.toUpperCase()}</a>`).join('')}</nav>
<a class="contact" href="${email}">${t.discuss} ${icon('arrow')}</a></header>
<main class="wrap">
 <section class="intro">
   <div><a class="crumb" href="${home}#automation">${t.heading}</a>
   <h1>${t.title[idx]}<span>.</span></h1><p>${t.intro[idx]}</p></div>
   <img src="/automation/${flow}.svg" alt="" width="480" height="210">
 </section>
 <div class="bar">
    <nav aria-label="${t.heading}" class="switcher">${flows.map((id,i)=>`<a href="${path(lang,id)}" ${id===flow?'aria-current="page"':''}>${icon(id)}${t.tabs[i]}</a>`).join('')}</nav>
    <div class="actions"><span>${t.scope}</span><button class="text-btn" id="copy">${icon('link')}<span>${t.link}</span></button></div>
 </div>
 <section class="workbench" aria-label="${t.title[idx]}">
  <div class="setup">
   <div class="sect"><h2>${t.input}</h2><button class="text-btn" id="reset">${icon('reset')}${t.reset}</button></div>
   <div class="choices" role="group" aria-label="${t.input}">${examples.map((s,i)=>`<button data-i="${i}">${s.name}</button>`).join('')}</div>
   <dl id="fields"></dl>
   <div class="adjust">
    <div><label for="amount">${examples[0].label}</label><output id="reading" for="amount"></output></div>
    <input id="amount" type="range">
   </div>
   <button id="run" class="primary">${icon('play')} ${t.replay}</button>
  </div>
  <div class="track">
    <div class="sect"><h2>${t.trail}</h2><span id="counter" dir="ltr"></span></div>
    <ol id="steps"></ol>
  </div>
  <div class="result">
   <div class="sect"><h2>${t.result}</h2><button class="text-btn" id="inspect">${icon('json')}${t.inspect}</button></div>
   <div id="verdict" aria-live="polite" aria-atomic="true"></div>
   <dl id="outputs"></dl>
  </div>
 </section>
 <div class="fine"><p>${icon('shield')}${t.local}</p><p>${t.explain[idx]}</p></div>
</main>
<footer class="wrap"><div><h2>${t.pitch}</h2><p>${t.note}</p></div><a class="contact" href="${email}">${t.discuss} ${icon('arrow')}</a><a class="back" href="${home}#automation">${t.back} ${icon('arrow')}</a></footer>
<dialog id="data"><div class="sect"><h2>${t.record}</h2><button aria-label="${t.close}" id="dismiss">${icon('blocked')}</button></div>
<pre dir="ltr" id="json"></pre><button id="download" class="primary">${icon('down')}${t.download}</button></dialog>
<dialog id="manual"><div class="sect"><label for="share">${t.manual}</label><button aria-label="${t.close}" id="done">${icon('blocked')}</button></div><input id="share" readonly dir="ltr"></dialog>`;
let selected = /^[012]$/.test(params.get('case')) ? Number(params.get('case')) : 0;
const input = byId('amount');
const options = Array.from(document.querySelectorAll('.choices button'));
const card = document.querySelector('.workbench');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
let pending = [], copied;
function rows(items) {
  return items.map(([name, value]) => `<div><dt>${name}</dt><dd><bdi>${value}</bdi></dd></div>`).join('');
}
function updateAddress(amount) {
  const state = new URLSearchParams();
  if (selected) state.set('case',selected);
  if (amount !== examples[selected].initial) state.set('value',amount);
  const suffix = state.size ? '?' + state : '';
  const next = path(lang,flow) + suffix;
  if (location.pathname + location.search !== next) history.replaceState(null,'',next);
  document.querySelectorAll('.languages a').forEach(el => {el.href = path(el.lang,flow) + suffix});
  byId('copy').querySelector('span').textContent = t.link;
}
function render(play = false) {
  pending.forEach(clearTimeout);
  pending = [];
  const s = examples[selected];
  const amount = input.valueAsNumber;
  const r = compute(flow,lang,selected,amount);
  const state = ['blocked','review','skip','ok'].find(code=>r.stages.some(item=>item.status===code));
  const formatted = s.unit === '€' ? money.format(amount) : amount + ' ' + s.unit;
  byId('reading').textContent = formatted;
  input.setAttribute('aria-valuetext',formatted);
  input.style.setProperty('--pos', ((amount-s.min)*100/(s.max-s.min))+'%');
  byId('fields').innerHTML = rows(r.fields);
  byId('steps').innerHTML = r.stages.map(step=>`<li class="${step.status}"><span class="symbol" role="img" aria-label="${t.states[step.status]}">${icon(step.status)}</span><div><h3>${step.title}</h3><p>${step.detail}</p></div></li>`).join('');
  byId('verdict').className = state;
  byId('verdict').innerHTML = `<div class="stamp">${icon(state)}</div><h3>${r.outcome}</h3><p>${r.summary}</p>`;
  byId('outputs').innerHTML = rows(r.outputs);
  byId('json').textContent = JSON.stringify(r.payload,null,2);
  updateAddress(amount);
  const stages = [...byId('steps').children];
  const advance = n => {
    card.classList.toggle('running', n<4);
    byId('counter').textContent = n+' / 4';
    stages.forEach((el,i) => {el.classList.toggle('waiting', i>=n);el.classList.toggle('now', i===n)});
    byId('inspect').disabled = n < 4;
  };
  if (play && !reduce.matches) {
    advance(0);
    for(let i=1;i<=4;i++) pending.push(setTimeout(()=>advance(i),i*380));
  } else advance(4);
}
function pick(n, value) {
  selected = n;
  const s=examples[n];
  options.forEach((el,i)=>el.setAttribute('aria-pressed',String(n===i)));
  Object.assign(input,{min:s.min,max:s.max,step:s.step});
  input.value = Number.isInteger(value) && value>=s.min && value<=s.max && (value-s.min)%s.step===0 ? value : s.initial;
  render();
}
options.forEach((el,i)=>{el.onclick=()=>pick(i)});
input.oninput = () => render();
byId('run').onclick=()=>{
  render(true);
  if(matchMedia('(max-width: 760px)').matches) document.querySelector('.track').scrollIntoView({block:'start',behavior:reduce.matches?'instant':'smooth'});
};
byId('reset').onclick=()=>pick(0);
byId('inspect').onclick=()=>byId('data').showModal();
byId('dismiss').onclick=()=>byId('data').close();
byId('done').onclick=()=>byId('manual').close();
byId('copy').onclick=async()=>{
  try{
    await navigator.clipboard.writeText(location.href);
    const label=byId('copy').querySelector('span');
    label.textContent=t.copied;
    clearTimeout(copied);
    copied=setTimeout(()=>{label.textContent=t.link},2000);
  }catch{
    byId('share').value=location.href;
    byId('manual').showModal();
    byId('share').select();
  }
};
byId('download').onclick=()=>{
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob([byId('json').textContent],{type:'application/json'}));
  link.download=flow+'-sample-'+lang+'.json';
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),1000);
};
pick(selected,Number(params.get('value')));
