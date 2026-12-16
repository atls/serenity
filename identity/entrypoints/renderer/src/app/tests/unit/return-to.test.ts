import assert              from 'node:assert/strict'
import { it }              from 'node:test'

import { flowQuery }       from '../../return-to.js'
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

const sites = { site, accounts, cabinet: 'https://cabinet.serenity.demo.atls.tech/' }

it('normalizes the sign-in alias and preserves allowed destinations and flow parameters', () => {
  const target = `${sites.cabinet}settings?section=profile&tab=1`
  const params = flowQuery({ continue: target, flow: 'id', refresh: 'true' }, sites)
  assert.equal(
    params.toString(),
    new URLSearchParams({ flow: 'id', refresh: 'true', return_to: target }).toString()
  )
  assert.equal(
    flowQuery({ return_to: '/profile/settings' }, sites).get('return_to'),
    `${accounts}profile/settings`
  )
})

it('removes unsafe or ambiguous callback URLs before the browser reads them', () => {
  for (const requested of [
    '//example.test',
    'https://example.test/',
    'data:text/plain,fixture',
    [site, 'https://example.test/'],
  ]) {
    const params = flowQuery(
      { return_to: requested, continue: 'https://example.test/', flow: 'valid-flow' },
      sites
    )
    assert.deepEqual(params.getAll('return_to'), [site])
    assert.equal(params.get('flow'), 'valid-flow')
    assert.equal(params.has('continue'), false)
  }
  assert.equal(flowQuery({}, sites).has('return_to'), false)
})
