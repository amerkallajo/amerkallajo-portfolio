const lang = document.documentElement.lang;
const local = (english, translated) => lang === 'en' ? english : translated;
const currency = new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en-IE', {style:'currency', currency:'EUR'});
const euro = n => currency.format(n);
const el = selector => document.querySelector(selector);
const all = selector => document.querySelectorAll(selector);
