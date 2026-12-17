const products=[
  ['rose','Rosenseife mit Tonerde',1399,'Rosa Tonerde trifft auf den zarten Duft von Rosen.'],
  ['shine','Glanzshampoo',2699,'Ein Shampoo für geschmeidiges, glänzendes Haar.'],
  ['oud','Königliche Oud-Seife',1899,'Eine Seife mit der warmen, holzigen Note von Oud.'],
  ['lemon','Zitronenverbenen-Seife',1299,'Frische Zitrusnoten für die tägliche Handwäsche.'],
  ['musk','Weiße Moschusseife',1699,'Eine milde Seife mit dem Duft von weißem Moschus.'],
  ['scalp','Kopfhautshampoo',2499,'Ein Shampoo zur Reinigung der Kopfhaut.']
];
const find=s=>document.querySelector(s);
const dialog=find('dialog');
const favorites=new Set();
const cart=new Map();
const currency=new Intl.NumberFormat('de-DE',{style:'currency',currency:'USD'});
const price=cents=>currency.format(cents/100);
let current=0;
function slide(direction){
  current=(current+direction+3)%3;
  const [id,title]=products[current];
  find('#photo').src=id+'.webp';
  find('#photo').alt=title;
  find('#details').textContent=title+' ↗';
  find('#position').textContent='0'+(current+1)+'　━━　03';
}
find('#prev').onclick=()=>slide(-1);
find('#next').onclick=()=>slide(1);
find('#details').onclick=()=>show(current);
find('#search').onclick=()=>{
  find('input').focus();
  find('#sortiment').scrollIntoView();
};
find('#likes').onclick=()=>{
  filter(3);
  find('#sortiment').scrollIntoView();
};
const buttons=document.querySelectorAll('.filters button');
let category=0;
function filter(next){
  category=next;
  find('input').value='';
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===category));
  list();
}
buttons.forEach((button,j)=>button.onclick=()=>filter(j));
find('input').oninput=list;
function list(){
  const query=find('input').value.trim().toLowerCase();
  const result=products.map(([id,title,cents],i)=>{
    const liked=favorites.has(i);
    const shampoo=title.endsWith('shampoo');
    if(!title.toLowerCase().includes(query)||![true,!shampoo,shampoo,liked][category]) return '';
    return `<article>
      <button data-product="${i}"><img src="${id}.webp" loading="lazy" alt=""><strong>${title}</strong><br>${price(cents)}</button>
      <button class="save" data-save="${i}" aria-label="Merkliste · ${title}" aria-pressed="${liked}">${liked?'♥':'♡'}</button>
    </article>`;
  }).join('');
  find('#products').innerHTML=result||'<p>'+(category===3&&!query?'Die Merkliste ist leer.':'Keine passenden Produkte.')+'</p>';
}
find('#products').onclick=e=>{
  const button=e.target.closest('button');
  if(!button) return;
  if(button.dataset.product) return show(Number(button.dataset.product));
  const i=Number(button.dataset.save);
  if(favorites.has(i)) favorites.delete(i);
  else favorites.add(i);
  list();
  find('[data-save="'+i+'"]')?.focus();
};
function show(i){
  const [id,title,cents,text]=products[i];
  find('#content').innerHTML=`<img class="detail" src="${id}.webp" alt="">
    <h2 id="modal-heading">${title}</h2><p>${text}</p>
    <button class="dark">In den Warenkorb · ${price(cents)}</button>`;
  find('dialog .dark').onclick=()=>update(i,1);
  dialog.showModal();
}
function update(i,step){
  const quantity=(cart.get(i)||0)+step;
  if(quantity) cart.set(i,quantity);
  else cart.delete(i);
  const count=[...cart.values()].reduce((sum,n)=>sum+n,0);
  find('#count').hidden=!count;
  find('#count').textContent=count;
  find('#openCart').setAttribute('aria-label','Warenkorb ('+count+')');
  basket();
}
function basket(){
  let total=0;
  const items=[...cart].map(([i,n])=>{
    const [id,title,cents]=products[i];
    total+=n*cents;
    return `<div class="line"><img src="${id}.webp" alt=""><div>${title}<small>${price(n*cents)}</small></div>
      <button class="step" data-product="${i}" data-step="-1" aria-label="${title} verringern">−</button>
      ${n}<button class="step" data-product="${i}" data-step="1" aria-label="${title} erhöhen">+</button></div>`;
  }).join('');
  find('#content').innerHTML=`<h2 id="modal-heading">Warenkorb</h2>
    ${items||'<p>Ihr Warenkorb ist leer.</p>'}
    <div class="total" aria-live="polite">Gesamtsumme <strong>${price(total)}</strong></div>
    <small>Vorschau ohne Bestellung oder Zahlung.</small><br>
    <button class="dark">Weiter einkaufen</button>`;
  find('dialog .dark').onclick=()=>dialog.close();
  dialog.querySelectorAll('.step').forEach(button=>button.onclick=()=>{
    const {product,step}=button.dataset;
    update(Number(product),Number(step));
    (find(`dialog [data-product="${product}"][data-step="${step}"]`)||find('dialog .dark')).focus();
  });
  if(!dialog.open) dialog.showModal();
}
find('#openCart').onclick=basket;
find('#close').onclick=()=>dialog.close();
slide(0);
filter(0);
