import assert              from 'node:assert/strict'
import { it }              from 'node:test'

import { resolveReturnTo } from '../../return-to.js'

const site = 'https://serenity.demo.atls.tech/'
const accounts = 'https://accounts.serenity.demo.atls.tech/'

it('allows only the configured Cabinet origin', () => {
  const cabinet = 'https://cabinet.serenity.demo.atls.tech'
  const settings = `${cabinet}/settings`
  assert.equal(resolveReturnTo(settings, site, accounts, cabinet), settings)
  assert.equal(resolveReturnTo(settings, site, accounts, ''), site)
  assert.equal(resolveReturnTo(`${cabinet}.example.test/`, site, accounts, cabinet), site)
  assert.equal(
    resolveReturnTo('https://user@cabinet.serenity.demo.atls.tech/', site, accounts, cabinet),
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
    'https://serenity.demo.atls.tech.example.test/',
    'https://user@serenity.demo.atls.tech/',
    'http://serenity.demo.atls.tech/',
    'data:text/plain,fixture',
    'blob:https://serenity.demo.atls.tech/fixture',
  ])
    assert.equal(resolveReturnTo(target, site, accounts), site)
})
