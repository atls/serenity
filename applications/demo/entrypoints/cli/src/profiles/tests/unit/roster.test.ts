import assert          from 'node:assert/strict'
import { it }          from 'node:test'

import { categories }  from '../../../catalog/categories.js'
import { customers }   from '../../roster.js'
import { specialists } from '../../roster.js'
import { pilot }       from '../../roster.js'

it('starts with one customer and two specialists who can answer the same order', () => {
  const [customer, first, second] = pilot
  assert.ok(customers.includes(customer))
  assert.ok(specialists.includes(first))
  assert.ok(specialists.includes(second))
  assert.notEqual(first.key, second.key)
  assert.equal(first.service, second.service)
  assert.equal(first.service, 'Сварочные работы')
})

it('has sixty distinct public identities without credentials or contact fields', () => {
  const all = [...customers, ...specialists]
  assert.equal(customers.length, 10)
  assert.equal(specialists.length, 50)
  assert.equal(new Set(all.map(({ key }) => key)).size, 60)
  assert.equal(new Set(all.map(({ firstName, lastName }) => `${firstName} ${lastName}`)).size, 60)
  for (const person of all) {
    assert.match(person.key, /^[a-z][a-z0-9-]+$/u)
    assert.ok(person.firstName.trim() && person.lastName.trim())
    assert.doesNotMatch(JSON.stringify(person), /@|password|token|phone|https?:|email|\d{7}/iu)
  }
})

it('covers every real service with distinct descriptions and examples of work', () => {
  assert.equal(new Set(specialists.map((person) => person.description)).size, 50)
  assert.equal(new Set(specialists.map((person) => person.work)).size, 50)
  for (const category of categories)
    assert.equal(specialists.filter((person) => person.service === category.name).length, 10)
  for (const person of specialists)
    assert.ok(person.description.length > 45 && person.work.trim().length > 8)
})
