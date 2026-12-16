import assert      from 'node:assert/strict'
import { it }      from 'node:test'

import { Profile } from '../../index.js'

const saved = {
  type: 'customer',
  personalInformation: { firstName: 'Ada', lastName: 'Lovelace' },
} as const

it('does not reassign the role or re-create a completed profile', () => {
  assert.ok(Profile.create(saved, { type: 'specialist' }).errors?.type)
  assert.deepEqual(Profile.create(saved, { firstName: 'Other' }), { unchanged: true })
  assert.ok(Profile.create({ ...saved, type: '' }, { type: 'customer' }).errors?.type)
})
it('only changes the requested fields and keeps omitted contact details distinct from clearing them', () => {
  assert.deepEqual(Profile.update(saved, { firstName: '  New ' }), {
    changes: { personalInformation: { firstName: 'New' } },
  })
  assert.deepEqual(Profile.update(saved, { phone: '', address: ' ' }), {
    changes: { contactInformation: { phone: null }, address: null },
  })
  assert.ok(Profile.update(saved, { lastName: ' ' }).errors?.lastName)
  assert.ok(Profile.update(saved, { website: 'ftp://invalid.example' }).errors?.website)
  assert.ok(Profile.update(saved, {}).errors?.id)
})

it('normalizes names before creation and does not change the stored name on a rejected edit', () => {
  const initial = {
    type: 'specialist',
    personalInformation: { firstName: '', lastName: '' },
  } as const
  assert.deepEqual(Profile.create(initial, { firstName: '  Ada ', lastName: ' Lovelace ' }), {
    changes: {
      type: 'specialist',
      personalInformation: { firstName: 'Ada', lastName: 'Lovelace' },
    },
  })
  assert.ok(Profile.update(saved, { firstName: ' Grace ', website: 'file:///bad' }).errors?.website)
  assert.equal(saved.personalInformation.firstName, 'Ada')
})
