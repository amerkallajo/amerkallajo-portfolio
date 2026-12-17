const themes = [
  ['Find your reason','Write down why you want to train. If your answer is “to get in shape,” ask what you want to be able to do that you can’t do today.'],
  ['Build discipline','Pick a training time you can repeat even on a busy day. Make your first commitment small enough that you can keep it.'],
  ['Train around real life','Put workouts, meals and rest on the same weekly calendar. Look at where they compete for time before you add another session.'],
  ['Break the restart cycle','Think of the last session you missed. What got in the way? Decide on a backup plan while the next session is still ahead of you.'],
  ['Set a standard','Choose a weekly habit you can track. Once a week, look at what you did and decide on one adjustment for the next seven days.'],
];
document.body.innerHTML = `
<header>
  <div class="wrap bar">
    <strong class="name"><span>EA</span>Eyad Alchaer</strong>
    <a href="#inside">Inside the book</a>
    <a href="#coach">About Eyad</a>
    <a href="#faq">FAQ</a>
    <button class="action checkout">Checkout →</button>
  </div>
</header>
<main>
  <div class="wrap intro">
    <section>
      <p class="tag">Digital ebook · €10</p>
      <h1>Build a stronger body. <span>Raise your standard.</span></h1>
      <p class="lead">Before your first rep, decide how you’ll show up for the next one. Eyad’s guide helps you fit training, food and recovery into the life you already have.</p>
      <div class="actions">
        <button class="action checkout">Try checkout · €10 →</button>
        <a class="action" href="#inside">Explore the book ↓</a>
      </div>
      <p class="credentials">Germany-based coach <span>✦</span> BSA-Akademie qualified</p>
    </section>
    <figure>
      <img src="./coach.jpg" alt="Eyad Alchaer in the late afternoon sun">
      <figcaption class="book">
        <small>Mindset first</small>
        <strong>Read this before joining the gym</strong>
        <small>Eyad Alchaer</small>
      </figcaption>
    </figure>
  </div>
  <section class="wrap" id="inside">
    <p class="tag">Inside the ebook</p>
    <h2>Five ideas to take to the gym.</h2>
    <div class="themes">
      <div>
        ${themes.map(([theme],i)=>`<button><small>0${i+1}</small>${theme}</button>`).join('')}
      </div>
      <article aria-live="polite">
        <small></small>
        <h3></h3>
        <p></p>
      </article>
    </div>
  </section>
  <div class="wrap more">
    <section id="coach">
      <h2>About Eyad</h2>
      <p>Eyad Alchaer is a fitness coach based in Germany with qualifications from BSA-Akademie. His work connects the physical demands of training with the everyday decisions that make consistency possible.</p>
    </section>
    <section id="faq">
      <h2>FAQ</h2>
      <details><summary>Is this a workout program?</summary><p>It’s a guide to the mindset and habits behind training. It doesn’t prescribe exercises or meal plans.</p></details>
      <details><summary>Can I buy the ebook here?</summary><p>This portfolio demo lets you explore the checkout flow. No payment is taken and no book is delivered.</p></details>
    </section>
  </div>
</main>
<dialog aria-labelledby="order">
  <button id="close" aria-label="Close">×</button>
  <p class="tag">Checkout demo</p>
  <h2 id="order">Order summary</h2>
  <div class="pair"><strong>Read this before joining the gym</strong><span>€10</span></div>
  <p id="status" role="status">One digital ebook. This simulation collects no payment or personal information.</p>
  <button class="action" id="confirm">Simulate checkout →</button>
</dialog>`;

function selectTheme(index) {
  all('.themes button').forEach((btn, i) => btn.setAttribute('aria-pressed',i===index));
  el('article small').textContent = '0'+ (index+1)+' / 05';
  el('article h3').textContent = themes[index][0];
  el('article p').textContent = themes[index][1];
}
all('.themes button').forEach((btn,i) => btn.onclick = () => selectTheme(i));
selectTheme(0);
const dialog = el('dialog');
const confirmButton = el('#confirm');
const statusLine = el('#status');
const message = statusLine.textContent;
all('.checkout').forEach(btn => btn.onclick = () => {
  statusLine.textContent = message;
  confirmButton.hidden = false;
  dialog.showModal();
});
el('#close').onclick = () => dialog.close();
confirmButton.onclick = () => {
  statusLine.textContent = 'Demo complete. No order was placed, no payment was taken and no file was sent.';
  confirmButton.hidden = true;
  el('#close').focus();
};
