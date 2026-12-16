import assert     from 'node:assert/strict'
import { it }     from 'node:test'

import { create } from '../../change.js'
import { update } from '../../change.js'

const saved = {
  type: 'customer',
  personalInformation: { firstName: 'Ada', lastName: 'Lovelace' },
} as const

it('does not reassign the role or re-create a completed profile', () => {
  assert.ok(create(saved, { type: 'specialist' }).errors?.type)
  assert.deepEqual(create(saved, { firstName: 'Other' }), { unchanged: true })
  assert.ok(create({ ...saved, type: '' }, { type: 'customer' }).errors?.type)
})
it('only changes the requested fields and keeps omitted contact details distinct from clearing them', () => {
  assert.deepEqual(update(saved, { firstName: '  New ' }), {
    changes: { personalInformation: { firstName: 'New' } },
  })
  assert.deepEqual(update(saved, { phone: '', address: ' ' }), {
    changes: { contactInformation: { phone: null }, address: null },
  })
  assert.ok(update(saved, { lastName: ' ' }).errors?.lastName)
  assert.ok(update(saved, { website: 'ftp://invalid.example' }).errors?.website)
  assert.ok(update(saved, {}).errors?.id)
})
