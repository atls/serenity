import assert              from 'node:assert/strict'
import { it }              from 'node:test'

import { resolveReturnTo } from '../../return-to.js'

const site = 'https://serenity.example.test/'
const accounts = 'https://accounts.serenity.example.test/'

it('allows only the configured Cabinet origin', () => {
  const cabinet = 'https://cabinet.serenity.example.test'
  const settings = `${cabinet}/settings`
  assert.equal(resolveReturnTo(settings, site, accounts, cabinet), settings)
  assert.equal(resolveReturnTo(settings, site, accounts, ''), site)
  assert.equal(resolveReturnTo(`${cabinet}.example.test/`, site, accounts, cabinet), site)
  assert.equal(
    resolveReturnTo('https://user@cabinet.serenity.example.test/', site, accounts, cabinet),
    site
  )
})

it('preserves return paths on the configured Site and Accounts origins', () => {
  assert.equal(
    resolveReturnTo(`${site}projects?q=repair&sort=name`, site, accounts),
    `${site}projects?q=repair&sort=name`
  )
  assert.equal(resolveReturnTo('/profile/settings', site, accounts), `${accounts}profile/settings`)
})

it('falls back to Site for unrelated origins, protocols and URL credentials', () => {
  for (const target of [
    '//example.test/',
    'https://serenity.example.test.example.test/',
    'https://user@serenity.example.test/',
    'http://serenity.example.test/',
    'data:text/plain,fixture',
    'blob:https://serenity.example.test/fixture',
  ])
    assert.equal(resolveReturnTo(target, site, accounts), site)
})
