import { useState } from 'react';
import styles from './ChefLight.module.css';

const dishes = [
  { image: 'protein-bowl', cost: 4, price: 8 },
  { image: 'healthy-shawarma', cost: 3, price: 7 },
  { image: 'athlete-meal', cost: 4.5, price: 10 },
];
const fixedCosts = 9000;
const days = 30;
const defaultOrders = 100;

const copy = {
  en: {
    title: 'How many orders cover the costs?',
    intro: 'Pick a dish and set its price. Try a slower day and see how many orders the kitchen needs to break even.',
    concept: 'Concept imagery', choose: 'Choose a dish',
    options: ['Bowl', 'Shawarma', 'Athlete meal'],
    names: ['Protein bowl', 'Chicken shawarma', 'Athlete meal'],
    model: 'Sample model', reset: 'Reset', orders: 'Orders per day', price: 'Price per order',
    result: 'Monthly operating result', threshold: 'Break-even point', perDay: n => n + ' orders/day',
    note: (cost, fixed) => `Fictional figures for a 30-day month. Each order costs ${cost} to make. Monthly fixed costs total ${fixed}.`,
  },
  de: {
    title: 'Wie viele Bestellungen decken die Kosten?',
    intro: 'Wähle ein Gericht und ändere den Preis. Wie viele Bestellungen braucht die Küche, um auch an ruhigen Tagen die Kosten zu decken?',
    concept: 'Konzeptbilder', choose: 'Gericht auswählen',
    options: ['Bowl', 'Schawarma', 'Sportmenü'],
    names: ['Protein-Bowl', 'Hähnchen-\u200bSchawarma', 'Sportmenü'],
    model: 'Rechenbeispiel', reset: 'Zurücksetzen', orders: 'Bestellungen pro Tag', price: 'Preis pro Bestellung',
    result: 'Monatliches Betriebsergebnis', threshold: 'Gewinnschwelle', perDay: n => n + ' pro Tag',
    note: (cost, fixed) => `Fiktive Zahlen für 30 Tage. Die Herstellung kostet ${cost} pro Bestellung. Die monatlichen Fixkosten betragen ${fixed}.`,
  },
  ar: {
    title: 'كم طلباً يحتاج المطبخ لتغطية التكاليف؟',
    intro: 'اختر وجبة وحدّد سعرها لتعرف عدد الطلبات اللازمة يومياً لتغطية التكاليف. جرّب تخفيض عدد الطلبات لترى أثر شهر هادئ.',
    concept: 'صور تصوّرية', choose: 'اختر وجبة',
    options: ['البروتين', 'شاورما', 'وجبة رياضية'],
    names: ['طبق البروتين', 'شاورما الدجاج', 'وجبة الرياضيين'],
    model: 'نموذج تجريبي', reset: 'إعادة ضبط', orders: 'عدد الطلبات يومياً', price: 'سعر الطلب',
    result: 'النتيجة التشغيلية الشهرية', threshold: 'نقطة التعادل', perDay: n => n + ' طلباً يومياً',
    note: (cost, fixed) => `أرقام افتراضية لشهر من 30 يوماً. تكلفة تحضير الطلب \u2066${cost}\u2069 والتكاليف الشهرية الثابتة \u2066${fixed}\u2069.`,
  },
};

function Slider({ id, label, value, display, min, max, step, onChange }) {
  return (
    <div className={styles.slider}>
      <label htmlFor={id}>
        <span>{label}</span>
        <bdi dir="ltr" aria-hidden="true">{display}</bdi>
      </label>
      <input id={id} type="range" min={min} max={max} step={step} value={value}
        aria-valuetext={display} onChange={event => onChange(event.target.valueAsNumber)}
        style={{ '--fill': (value - min) / (max - min) * 100 + '%' }} />
    </div>
  );
}

export default function ChefLight({ lang }) {
  const t = copy[lang];
  const [selected, setSelected] = useState(0);
  const [orders, setOrders] = useState(defaultOrders);
  const [price, setPrice] = useState(dishes[0].price);
  const cost = dishes[selected].cost;
  const margin = price - cost;
  const result = margin * orders * days - fixedCosts;
  const breakEven = Math.ceil(fixedCosts / (days * margin));
  const dollars = (amount, decimals = Number.isInteger(amount) ? 0 : 2) =>
    amount.toLocaleString(lang === 'de' ? 'de-DE' : 'en-US', {
      currency: 'USD', currencyDisplay: 'narrowSymbol', style: 'currency',
      minimumFractionDigits: decimals, maximumFractionDigits: decimals,
    });

  function selectDish(index) {
    setSelected(index);
    setPrice(dishes[index].price);
  }

  return (
    <section className={styles.chef} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div className={styles.inner}>
        <div className={styles.intro}>
          <h1>{t.title}</h1>
          <p>{t.intro}</p>
        </div>
        <div className={styles.sheet}>
          <div className={styles.kitchen}>
            {dishes.map(({ image }, i) => (
              <img key={image} className={selected === i ? styles.visible : undefined}
                src={'/images/projects/cheflight/product-' + image + '.webp'} width="1200" height="900" alt="" />
            ))}
            <div className={styles.row}>
              <span className={styles.brand} dir="ltr">
                <svg viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="currentColor"
                  strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M16 28V5m-4 0v5q0 6 4 6t4-6V5M13 25Q2 24 3 12q10 3 10 13ZM19 25q11-1 10-13-10 3-10 13Z" />
                </svg>
                Chef Light
              </span>
              <small>{t.concept}</small>
            </div>
            <div>
              <h2 id="dish" key={selected}>{t.names[selected]}</h2>
              <div role="group" aria-label={t.choose} className={styles.picker}>
                {t.options.map((title, i) => (
                  <button type="button" key={i} data-food={i} aria-pressed={i === selected}
                    onClick={() => selectDish(i)}>{title}</button>
                ))}
              </div>
            </div>
          </div>
          <div className={styles.panel}>
            <div className={styles.row}>
              <small>{t.model} · USD</small>
              <button type="button" id="reset" className={styles.reset} onClick={() => {
                selectDish(0);
                setOrders(defaultOrders);
              }}>
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7"
                  strokeLinecap="round" strokeLinejoin="round" width="16" height="16" aria-hidden="true">
                  <path d="M3 8a7 7 0 1 1 1 6M3 3v5h5" />
                </svg>
                {t.reset}
              </button>
            </div>
            <Slider id="orders" label={t.orders} value={orders} display={String(orders)}
              min={10} max={200} step={1} onChange={setOrders} />
            <Slider id="price" label={t.price} value={price} display={dollars(price, 2)}
              min={5} max={15} step={0.25} onChange={setPrice} />
            <div className={styles.figures} aria-live="polite" aria-atomic="true">
              <small>{t.result}</small>
              <div className={styles.total}><bdi id="profit" dir="ltr" data-loss={result < 0}>{dollars(result)}</bdi></div>
              <div className={styles.row}>
                <span>{t.threshold}</span>
                <strong id="breakPoint">{t.perDay(breakEven)}</strong>
              </div>
            </div>
            <p className={styles.note}>{t.note(dollars(cost, 2), dollars(fixedCosts))}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
