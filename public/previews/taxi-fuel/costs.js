const byId = id => document.getElementById(id);
const form = document.querySelector('form');
const dialog = document.querySelector('dialog');
const money = new Intl.NumberFormat('de-DE', {style:'currency', currency:'EUR'});
const litres = new Intl.NumberFormat('de-DE', {maximumFractionDigits:2});
const vehicle = byId('vehicle');

function update() {
  if (!form.checkValidity()) {
    byId('total').textContent = '–';
    byId('breakdown').textContent = 'Bitte prüfen Sie die Eingaben.';
    return;
  }
  const km = byId('distance').valueAsNumber;
  const rate = byId('rate').valueAsNumber;
  const full = km * (byId('round').checked ? 2 : 1);
  const fuel = rate * full / 100;
  const extra = byId('tolls').valueAsNumber + byId('parking').valueAsNumber;
  const total = money.format(extra + fuel * byId('price').valueAsNumber);
  byId('slider').value = km;
  byId('km').textContent = km + ' km';
  byId('consumption').textContent = 'Bedarf · ' + litres.format(rate) + ' l/100 km';
  byId('litres').textContent = litres.format(fuel) + ' l';
  byId('trip-cost').textContent = total + ' für ' + full + ' km';
  byId('current-car').textContent = vehicle.selectedOptions[0].text + ' · ' + litres.format(rate) + ' l/100 km';
  byId('extra').textContent = money.format(extra);
  byId('breakdown').textContent = full + ' km · ' + litres.format(fuel) + ' Liter';
  byId('total').textContent = total;
}

byId('slider').oninput = event => {
  byId('distance').value = event.target.value;
  update();
};
form.oninput = event => {
  if (event.target === vehicle && vehicle.value) byId('rate').value = vehicle.value;
  if (event.target.id === 'rate') vehicle.value = '';
  update();
};
document.querySelectorAll('[data-field]').forEach(button => {
  button.onclick = () => {
    dialog.showModal();
    byId(button.dataset.field).focus();
  };
});
document.querySelector('.close').onclick = () => dialog.close();
dialog.onclose = () => {
  // A dismissed incomplete form must not break the distance control.
  for (const field of form.querySelectorAll('input')) {
    if (!field.validity.valid) field.value = field.defaultValue;
  }
  update();
};
byId('reset').onclick = () => {
  form.reset();
  update();
};
update();
