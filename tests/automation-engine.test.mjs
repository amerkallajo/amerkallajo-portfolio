import { test } from 'node:test'
import assert from 'node:assert/strict'
import { scenario, compute } from '../public/automation/engine.js'

test('all supported slider positions produce deterministic localized display data and JSON', () => {
  for (const flow of ['leads', 'orders', 'invoices']) {
    for (const lang of ['en', 'de', 'ar']) {
      for (const choice of [0, 1, 2]) {
        const { name, label, min, max, step, initial, unit } = scenario(flow, lang, choice)
        assert.ok(name && label && unit)
        assert.equal((initial - min) % step, 0)
        const original = compute(flow, lang, choice)
        assert.deepEqual(original, compute(flow, lang, choice, initial))
        if (choice === 0) assert.ok(original.stages.every(s => s.status === 'ok'))
        for (let value = min; value <= max; value += step) {
          const result = compute(flow, lang, choice, value)
          const { fields, stages, outcome, summary, outputs, payload } = result
          assert.equal(fields.length, 3)
          assert.equal(outputs.length, 3)
          assert.ok([...fields, ...outputs].every(pair => pair.length === 2 && pair.every(s => typeof s === 'string' && s)))
          assert.ok(outcome && summary)
          assert.equal(stages.length, 4)
          assert.ok(stages.every(s => s.title && s.detail && ['ok', 'review', 'skip', 'blocked'].includes(s.status)))
          if (lang === 'ar') assert.ok([name, label, outcome, summary, ...stages.map(s => s.detail)].every(s => /[\u0621-\u064A]/u.test(s)))
          assert.deepEqual(JSON.parse(JSON.stringify(payload)), payload)
          assert.equal(payload.simulation, true)
          assert.equal(payload.external_writes, 0)
        }
        assert.deepEqual(compute(flow, lang, choice), original)
      }
    }
  }
})

test('sales routing uses an inclusive priority threshold and normalizes contact email', () => {
  const below = compute('leads', 'en', 0, 4500).payload
  const at = compute('leads', 'en', 0, 5000).payload
  assert.ok(below.proposed_contact.create && !below.proposed_contact.priority)
  assert.ok(at.proposed_contact.create && at.proposed_contact.priority)
  assert.notEqual(at.queue, below.queue)
  const known = compute('leads', 'en', 1, 8500).payload
  assert.equal(known.input.email, 'sales@nori.example')
  assert.equal(known.proposed_contact.id, known.existing_id)
  assert.equal(known.proposed_contact.create, false)
  assert.equal(known.proposed_contact.budget_eur, 8500)
  assert.equal(compute('leads', 'en', 2, 20000).payload.proposed_contact, null)
})

test('stock reservations are all-or-nothing and never negative', () => {
  const at = compute('orders', 'en', 1, 4).payload
  assert.equal(at.stock_after, 0)
  assert.equal(at.reserved_now, 4)
  assert.equal(at.proposed_erp_order.idempotency_key, at.webhook.event_id)
  for (const choice of [0, 1]) {
    for (let n = 1; n <= 30; n++) {
      const row = compute('orders', 'en', choice, n).payload
      assert.equal(row.reserved_now, n > row.stock_before ? 0 : n)
      assert.equal(row.stock_after + row.reserved_now, row.stock_before)
      assert.ok(row.stock_after >= 0)
      assert.equal(Boolean(row.proposed_erp_order), n <= row.stock_before)
    }
  }
})

test('known webhook IDs prevent second writes, including conflicts', () => {
  for (const q of [1, 3, 5, 30]) {
    const row = compute('orders', 'en', 2, q).payload
    assert.equal(row.id_conflict, q !== 3)
    assert.equal(row.proposed_erp_order, null)
    assert.equal(row.reserved_now, 0)
    assert.equal(row.stock_after, row.stock_before)
  }
  compute('orders', 'en', 2, 3).payload.previous_event.quantity = 0
  assert.equal(compute('orders', 'en', 2, 3).payload.id_conflict, false)
})

test('duplicates, amount matching and approval gates run in the correct order', () => {
  const match = compute('invoices', 'en', 0, 1800).payload
  assert.ok(match.ready_for_accounting && !match.manager_review)
  const high = compute('invoices', 'en', 1, 3500).payload
  assert.ok(!high.ready_for_accounting && high.manager_review)
  for (const n of [3400, 3600]) {
    const row = compute('invoices', 'en', 1, n).payload
    assert.equal(row.difference_eur, n - 3500)
    assert.ok(!row.manager_review && !row.ready_for_accounting)
  }
  for (const n of [1800, 3500, 6000]) {
    const duplicate = compute('invoices', 'en', 2, n).payload
    assert.ok(duplicate.duplicate && !duplicate.manager_review && !duplicate.ready_for_accounting)
    assert.equal(duplicate.difference_eur, null)
    assert.equal(duplicate.payments, 0)
  }
})

test('invalid inputs never trigger a proposed operation', () => {
  for (const args of [['other', 'en', 0], ['orders', 'fr', 1], ['leads', 'de', 3], ['orders', 'en', 1, -2], ['invoices', 'ar', 2, 1501], ['leads', 'ar', 0, 35000]]) {
    assert.throws(() => compute(...args), RangeError)
  }
})
