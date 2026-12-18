// Each run starts from the same fictional snapshot. No network or persistent state.
const cases = {
  leads: {
    label: ['Project budget', 'Projektbudget', 'ميزانية المشروع'],
    min: 500, max: 20000, step: 500,
    samples: [
      { name: ['New lead', 'Neue Anfrage', 'طلب جديد'], initial: 7500,
        company: 'Vela Studio', email: 'team@vela.example', source: ['Website', 'Website', 'الموقع'] },
      { name: ['Known lead', 'Bestandskontakt', 'عميل مسجّل'], initial: 3000,
        company: 'Nori Atelier', email: 'Sales@Nori.example', source: ['Campaign', 'Kampagne', 'حملة إعلانية'] },
      { name: ['No email', 'Ohne E-Mail', 'بلا بريد'], initial: 9000,
        company: 'Talo Works', email: '', source: ['Website', 'Website', 'الموقع'] },
    ],
  },
  orders: {
    label: ['Order quantity', 'Bestellmenge', 'الكمية المطلوبة'],
    min: 1, max: 30, step: 1,
    samples: [
      { name: ['In stock', 'Auf Lager', 'متوفر'], initial: 6, order: 'SO-2041', event: 'evt_941', sku: 'MUG-02' },
      { name: ['Low stock', 'Knapp', 'مخزون قليل'], initial: 9, order: 'SO-2042', event: 'evt_942', sku: 'BAG-04' },
      { name: ['Replay', 'Wiederholung', 'إشعار مكرر'], initial: 3, order: 'SO-2043', event: 'evt_943', sku: 'PEN-07' },
    ],
  },
  invoices: {
    label: ['Invoice total', 'Rechnungsbetrag', 'قيمة الفاتورة'],
    min: 500, max: 6000, step: 100,
    samples: [
      { name: ['Match', 'Passend', 'مطابقة'], initial: 1800, invoice: 'INV-782', supplier: 'Vela Studio', po: 'PO-301' },
      { name: ['Variance', 'Abweichung', 'فرق بالقيمة'], initial: 3900, invoice: 'INV-783', supplier: 'Talo Works', po: 'PO-302' },
      { name: ['Duplicate', 'Duplikat', 'مكررة'], initial: 1800, invoice: 'INV-781', supplier: 'Vela Studio', po: 'PO-301' },
    ],
  },
}

const contacts = new Map([['sales@nori.example', 'CRM-148']])
const inventory = { 'MUG-02': 18, 'BAG-04': 4, 'PEN-07': 12 }
const eventLog = new Map([['evt_943', { order: 'SO-2043', sku: 'PEN-07', quantity: 3 }]])
const purchases = { 'PO-301': 1800, 'PO-302': 3500 }
const recorded = new Set(['Vela Studio/INV-781'])
const priorityAt = 5000
const approvalAbove = 2500

function context(flow, lang, choice) {
  const language = ['en', 'de', 'ar'].indexOf(lang)
  const spec = Object.hasOwn(cases, flow) && cases[flow]
  if (!spec || language < 0 || !Number.isInteger(choice) || !spec.samples[choice]) {
    throw new RangeError('Unknown workflow, language or sample')
  }
  const t = (...labels) => labels[language]
  const locale = t('en-GB', 'de-DE', 'ar-u-nu-latn')
  const format = new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 })
  return { spec, sample: spec.samples[choice], t, money: value => format.format(value) }
}

export function scenario(flow, lang, choice) {
  const { spec, sample, t } = context(flow, lang, choice)
  return {
    name: t(...sample.name), label: t(...spec.label), min: spec.min, max: spec.max,
    step: spec.step, initial: sample.initial, unit: flow === 'orders' ? t('pcs', 'Stk.', 'قطعة') : '€',
  }
}

function stage(status, title, detail) {
  return { title, detail, status }
}

function leads({ sample, t, money }, budget) {
  const { company, email, source } = sample
  const key = email.trim().toLowerCase()
  const valid = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(key)
  const existing = valid ? contacts.get(key) : undefined
  const high = budget >= priorityAt
  const limit = money(priorityAt)
  const route = high ? t('Priority sales', 'Vertrieb · Priorität', 'مبيعات عاجلة') : t('Sales', 'Vertrieb', 'المبيعات')
  const id = valid ? existing || 'CRM-149' : null
  const action = !valid ? t('On hold', 'Zurückgestellt', 'معلّق')
    : existing ? t('Update', 'Aktualisieren', 'تحديث') : t('Create', 'Anlegen', 'إنشاء')
  const desk = valid ? route : t('Manual review', 'Manuelle Prüfung', 'مراجعة يدوية')
  return {
    fields: [
      [t('Company', 'Firma', 'الشركة'), company],
      [t('Email', 'E-Mail', 'البريد الإلكتروني'), email || t('Missing', 'Fehlt', 'غير متوفر')],
      [t('Source', 'Quelle', 'المصدر'), t(...source)],
    ],
    stages: [
      stage('ok', t('Web form', 'Webformular', 'نموذج الموقع'),
        t(`A request arrives from ${company}.`, `Eine Anfrage von ${company} geht ein.`, `وصل طلب من ${company}.`)),
      stage(valid ? 'ok' : 'review', t('Validation', 'Prüfung', 'التحقق'),
        valid ? t('The email is valid and normalized to lowercase.', 'Die gültige E-Mail wird kleingeschrieben.', 'صيغة البريد صحيحة ووُحّدت حالة الأحرف.')
          : t('An email is needed to identify the contact.', 'Zur Zuordnung fehlt die E-Mail-Adresse.', 'يلزم عنوان بريد لتحديد جهة الاتصال.')),
      stage(!valid ? 'skip' : 'ok', t('CRM lookup', 'CRM-Abgleich', 'مطابقة العميل'),
        !valid ? t('No address to look up.', 'Ohne Adresse kein Abgleich.', 'لا يوجد بريد للمطابقة.')
          : existing ? t(`The address matches ${existing}.`, `Die Adresse gehört zu ${existing}.`, `البريد يطابق السجل ${existing}.`)
            : t('No matching email in the CRM.', 'Kein Treffer im CRM.', 'لا يوجد سجل مطابق في النظام.')),
      stage(valid ? 'ok' : 'skip', t('Routing', 'Verteilung', 'توجيه الطلب'),
        !valid ? t('Sales routing waits for the missing email.', 'Die Verteilung wartet auf die E-Mail.', 'يتوقف توجيه الطلب لحين إضافة البريد.')
          : high ? t(`The budget meets the ${limit} priority threshold.`, `Das Budget erreicht die Schwelle von ${limit}.`, `الميزانية تبلغ حد الأولوية ${limit} أو تتجاوزه.`)
            : t(`The budget is below ${limit}.`, `Das Budget liegt unter ${limit}.`, `الميزانية أقل من ${limit}.`)),
    ],
    outcome: !valid ? t('Email required', 'E-Mail fehlt', 'البريد مطلوب')
      : existing ? t('Contact updated', 'Kontakt aktualisiert', 'تحديث السجل الحالي')
        : high ? t('Priority lead', 'Anfrage mit Priorität', 'طلب ذو أولوية') : t('New sales lead', 'Neue Vertriebsanfrage', 'طلب مبيعات جديد'),
    summary: !valid ? t('Ask for the email before creating a CRM record.', 'Vor dem Anlegen des Kontakts die E-Mail-Adresse erfragen.', 'اطلب البريد الإلكتروني قبل إنشاء سجل في نظام العملاء.')
      : existing ? t('The new budget goes on the existing record. No duplicate is created.', 'Das neue Budget wird im bestehenden Kontakt erfasst. Es entsteht kein Duplikat.', 'تُحدَّث الميزانية في سجل العميل الحالي دون إنشاء نسخة مكررة.')
        : high ? t('Create one contact and place the request first in the sales queue.', 'Einen Kontakt anlegen und die Anfrage im Vertrieb bevorzugt bearbeiten.', 'يُنشأ سجل واحد ويُمنح الطلب أولوية لدى المبيعات.')
          : t('Create one contact for standard sales follow-up.', 'Einen Kontakt für die reguläre Bearbeitung im Vertrieb anlegen.', 'يُنشأ سجل واحد للمتابعة العادية مع فريق المبيعات.'),
    outputs: [
      [t('Queue', 'Ziel', 'الوجهة'), desk], [t('CRM action', 'CRM-Aktion', 'الإجراء'), action],
      [t('Record', 'Datensatz', 'السجل'), id || '—'],
    ],
    payload: {
      input: { company, email: key || null, budget_eur: budget, source: t(...source) },
      priority_at_eur: priorityAt, existing_id: existing || null, queue: desk,
      proposed_contact: valid ? { id, create: !existing, priority: high, budget_eur: budget } : null,
    },
  }
}

function orders({ sample, t }, quantity) {
  const { order, event, sku } = sample
  const available = inventory[sku]
  const previous = eventLog.get(event)
  const conflict = previous && (previous.order !== order || previous.sku !== sku || previous.quantity !== quantity)
  const short = Math.max(quantity - available, 0)
  const reserve = !previous && !short ? quantity : 0
  const noRepeat = t('No second reservation.', 'Keine zweite Reservierung.', 'لا يُحجز المخزون مرة أخرى.')
  const write = reserve > 0
  return {
    fields: [
      [t('Shop order', 'Bestellung', 'طلب المتجر'), order],
      [t('Product code', 'Artikelnummer', 'رمز المنتج'), sku],
      [t('Available', 'Verfügbar', 'المتاح'), String(available)],
    ],
    stages: [
      stage('ok', t('Shop webhook', 'Shop-Webhook', 'إشعار المتجر'),
        t(`Event ${event} requests ${quantity} × ${sku}.`, `Ereignis ${event} meldet ${quantity} × ${sku}.`, `يطلب الإشعار ${event} عدد ${quantity} من ${sku}.`)),
      stage(conflict ? 'blocked' : previous ? 'skip' : 'ok', t('Event check', 'Ereignisprüfung', 'فحص الإشعار'),
        conflict ? t(`The same ID was used for ${previous.quantity} units.`, `Dieselbe ID wurde für ${previous.quantity} Stück verwendet.`, `استُخدم المعرّف نفسه لكمية ${previous.quantity} سابقاً.`)
          : previous ? t('This event was already processed.', 'Dieses Ereignis wurde schon verarbeitet.', 'عولج هذا الإشعار سابقاً.')
            : t('This event ID is new.', 'Diese Ereignis-ID ist neu.', 'معرّف الإشعار جديد.')),
      stage(previous ? 'skip' : short ? 'blocked' : 'ok', t('Reservation', 'Reservierung', 'حجز المخزون'),
        previous ? noRepeat : short ? t(`Short by ${short}. No partial hold.`, `Fehlmenge ${short}. Keine Teilreservierung.`, `العجز ${short}. لا تُحجز كميات جزئية.`)
          : t(`Reserve ${quantity} of ${available} available.`, `${quantity} von ${available} Stück reservieren.`, `تُحجز ${quantity} من أصل ${available} قطعة.`)),
      stage(write ? 'ok' : 'skip', t('ERP sync', 'ERP-Abgleich', 'مزامنة النظام'),
        write ? t('Prepare one ERP order with the event ID.', 'Einen ERP-Auftrag mit Ereignis-ID vorbereiten.', 'يُجهّز طلب واحد في نظام الموارد بمعرّف الإشعار.')
          : t('No new ERP order is prepared.', 'Kein neuer ERP-Auftrag.', 'لم يُجهّز طلب جديد في نظام الموارد.')),
    ],
    outcome: conflict ? t('Event ID conflict', 'ID-Konflikt', 'تعارض في المعرّف')
      : previous ? t('Replay ignored', 'Wiederholung ignoriert', 'تجاهل الإشعار المكرر')
        : short ? t('Insufficient stock', 'Bestand zu niedrig', 'المخزون غير كافٍ') : t('Stock reserved', 'Bestand reserviert', 'تم حجز المخزون'),
    summary: conflict ? t('The quantity changed on a known event. Hold for investigation.', 'Die Menge eines bekannten Ereignisses hat sich geändert. Manuell prüfen.', 'تغيّرت الكمية مع بقاء معرّف الإشعار نفسه. يلزم التحقق يدوياً.')
      : previous ? t('The earlier order stands. The stock balance stays unchanged.', 'Der ursprüngliche Auftrag bleibt bestehen. Der Bestand ändert sich nicht.', 'يبقى الطلب السابق كما هو ولا تتغير كمية المخزون.')
        : short ? t(`Restock ${short} more before sending this order to the ERP.`, `Vor der ERP-Übergabe noch ${short} Stück nachbestellen.`, `يلزم توفير ${short} إضافية قبل تحويل الطلب إلى نظام الموارد.`)
          : t('The full quantity is available. The order is ready for the ERP.', 'Die gesamte Menge ist verfügbar. Der Auftrag ist bereit für das ERP.', 'الكمية كاملة متوفرة والطلب جاهز للتحويل إلى نظام الموارد.'),
    outputs: [
      [t('Newly reserved', 'Neu reserviert', 'الحجز الجديد'), String(reserve)],
      [t('Stock left', 'Restbestand', 'المتبقي'), String(available - reserve)],
      [t('New ERP orders', 'Neue ERP-Aufträge', 'طلبات النظام الجديدة'), write ? '1' : '0'],
    ],
    payload: {
      webhook: { event_id: event, order, sku, quantity }, previous_event: previous ? { ...previous } : null,
      id_conflict: Boolean(conflict), stock_before: available, reserved_now: reserve, stock_after: available - reserve,
      proposed_erp_order: write ? { idempotency_key: event, order, sku, quantity } : null,
    },
  }
}

function invoices({ sample, t, money }, total) {
  const { supplier, invoice, po } = sample
  const duplicate = recorded.has(`${supplier}/${invoice}`)
  const sum = purchases[po]
  const difference = total - sum
  const variance = difference !== 0
  const approval = !duplicate && !variance && total > approvalAbove
  const ready = !duplicate && !variance && !approval
  const limit = money(approvalAbove)
  const diff = (difference > 0 ? '+' : '') + money(difference)
  const desk = duplicate ? t('Blocked', 'Gesperrt', 'محظورة')
    : variance ? t('Purchasing', 'Einkauf', 'المشتريات') : approval ? t('Manager', 'Leitung', 'المدير') : t('Accounting', 'Buchhaltung', 'المحاسبة')
  return {
    fields: [
      [t('Supplier', 'Lieferant', 'المورّد'), supplier],
      [t('Invoice', 'Rechnung', 'الفاتورة'), invoice],
      [t('Purchase order', 'Bestellung', 'أمر الشراء'), `${po} · ${money(sum)}`],
    ],
    stages: [
      stage('ok', t('Intake', 'Erfassung', 'استلام الفاتورة'),
        t(`Read ${money(total)} from the sample invoice.`, `Die Musterrechnung weist ${money(total)} aus.`, `قيمة الفاتورة التجريبية ${money(total)}.`)),
      stage(duplicate ? 'blocked' : 'ok', t('Duplicate check', 'Dublettentest', 'كشف التكرار'),
        duplicate ? t('This supplier and invoice number are already on file.', 'Rechnungsnummer und Lieferant sind bereits erfasst.', 'سُجّل رقم الفاتورة لهذا المورّد سابقاً.')
          : t('No invoice with this number for this supplier.', 'Für diesen Lieferanten ist die Nummer neu.', 'رقم الفاتورة جديد لهذا المورّد.')),
      stage(duplicate ? 'skip' : variance ? 'review' : 'ok', t('PO match', 'Bestellabgleich', 'مطابقة الطلب'),
        duplicate ? t('Duplicate excluded from matching.', 'Duplikat vom Abgleich ausgeschlossen.', 'استُبعدت الفاتورة المكررة من المطابقة.')
          : variance ? t(`The total differs from ${po} by ${diff}.`, `Die Abweichung zu ${po} beträgt ${diff}.`, `الفرق عن أمر الشراء ${po} هو ${diff}.`)
            : t(`The total matches ${po} exactly.`, `Der Betrag stimmt mit ${po} überein.`, `المبلغ مطابق لأمر الشراء ${po}.`)),
      stage(duplicate || variance ? 'skip' : approval ? 'review' : 'ok', t('Approval', 'Freigabe', 'الاعتماد'),
        duplicate || variance ? t('No approval request is created.', 'Keine Freigabe angefordert.', 'لم يُنشأ طلب اعتماد.')
          : approval ? t(`Amounts above ${limit} need manager approval.`, `Über ${limit} ist eine Freigabe der Leitung nötig.`, `المبالغ التي تتجاوز ${limit} تحتاج موافقة المدير.`)
            : t(`No extra approval up to ${limit}.`, `Bis ${limit} ist keine weitere Freigabe nötig.`, `لا يلزم اعتماد إضافي حتى ${limit}.`)),
    ],
    outcome: duplicate ? t('Duplicate blocked', 'Duplikat gesperrt', 'إيقاف فاتورة مكررة')
      : variance ? t('Check the total', 'Betrag prüfen', 'مراجعة المبلغ')
        : approval ? t('Approval needed', 'Freigabe erforderlich', 'بانتظار الاعتماد') : t('Ready for accounting', 'Bereit für Buchhaltung', 'جاهزة للمحاسبة'),
    summary: duplicate ? t('A previous entry exists. Nothing is posted or paid.', 'Der Beleg ist bereits erfasst. Keine Buchung oder Zahlung.', 'الفاتورة مسجلة مسبقاً. لا يتم القيد أو الدفع.')
      : variance ? t('Purchasing must resolve the difference before approval.', 'Der Einkauf muss die Differenz vor der Freigabe klären.', 'على فريق المشتريات توضيح الفرق قبل الاعتماد.')
        : approval ? t('The amount matches but needs a manager’s decision.', 'Der Betrag stimmt, erfordert aber eine Entscheidung der Leitung.', 'المبلغ مطابق ويحتاج إلى قرار المدير.')
          : t('The invoice can go to accounting. No payment is made.', 'Der Beleg kann an die Buchhaltung gehen. Es erfolgt keine Zahlung.', 'يمكن تحويل الفاتورة إلى المحاسبة دون تنفيذ أي دفعة.'),
    outputs: [
      [t('Difference', 'Differenz', 'الفارق'), duplicate ? '—' : diff],
      [t('Destination', 'Ziel', 'الوجهة'), desk],
      [t('Payments made', 'Zahlungen', 'الدفعات المنفّذة'), '0'],
    ],
    payload: {
      input: { supplier, invoice, invoice_eur: total, purchase_order: po, order_eur: sum },
      duplicate, difference_eur: duplicate ? null : difference, approval_above_eur: approvalAbove,
      manager_review: approval, ready_for_accounting: ready, destination: desk, payments: 0,
    },
  }
}

export function compute(flow, lang, choice, value) {
  const ctx = context(flow, lang, choice)
  const { min, max, step } = ctx.spec
  const amount = value ?? ctx.sample.initial
  if (!Number.isInteger(amount) || amount < min || amount > max || (amount - min) % step !== 0) {
    throw new RangeError('Expected an in-range slider value')
  }
  const result = ({ leads, orders, invoices })[flow](ctx, amount)
  result.payload = { simulation: true, external_writes: 0, ...result.payload }
  return result
}
