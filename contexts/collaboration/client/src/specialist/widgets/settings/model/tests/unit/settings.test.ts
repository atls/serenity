import assert                 from 'node:assert/strict'
import { it }                 from 'node:test'

import { specialistSettings } from '../../settings.js'

it('allows an empty new profile, but never silently clears an existing specialisation', () => {
  const form = new FormData()
  form.set('formOfWork', 'person')
  assert.equal(specialistSettings(form, false), undefined)
  assert.equal(specialistSettings(form, true), null)
  form.set('description', 'Repair')
  assert.equal(specialistSettings(form, false), null)
  form.append('mainSpecialisation', 'main')
  form.append('additionalSpecialisation', 'main')
  assert.equal(specialistSettings(form, true), null)
})

it('validates company details, strips stale company fields and never accepts an owner ID', () => {
  const form = new FormData()
  form.set('id', 'another')
  form.set('formOfWork', 'company')
  form.append('mainSpecialisation', 'one')
  form.append('mainSpecialisation', 'two')
  form.append('additionalSpecialisation', 'three')
  form.set('description', '  Укладка  ')
  assert.equal(specialistSettings(form, false), null)
  form.set('companyName', ' Team ')
  form.set('numberOfEmployees', ' 4 ')
  const expected = {
    mainSpecialisation: ['one', 'two'],
    additionalSpecialisation: ['three'],
    description: 'Укладка',
  }
  assert.deepEqual(specialistSettings(form, false), {
    ...expected,
    formOfWork: 'company',
    companyName: 'Team',
    numberOfEmployees: '4',
  })
  form.set('formOfWork', 'person')
  assert.deepEqual(specialistSettings(form, true), { ...expected, formOfWork: 'person' })
})
