import assert              from 'node:assert/strict'
import { it }              from 'node:test'

import { destinations }    from '../../return-to.js'
import { flowQuery }       from '../../return-to.js'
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

const sites = { site, accounts, cabinet: 'https://cabinet.serenity.example.test/' }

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

it('keeps the Compose accounts host and its Site when no explicit origins are configured', () => {
  const headers = new Headers({
    host: 'accounts.serenity.local.atls.tech',
    'x-forwarded-proto': 'https',
  })
  const urls = destinations(headers, { BASE_URL: 'http://localhost:3002' })
  assert.equal(urls.site, 'https://serenity.local.atls.tech/')
  assert.equal(urls.accounts, 'https://accounts.serenity.local.atls.tech/')
  const target = 'https://serenity.local.atls.tech/projects?sort=new'
  assert.equal(flowQuery({ continue: target }, urls).get('return_to'), target)
  assert.equal(flowQuery({ return_to: 'https://example.test/' }, urls).get('return_to'), urls.site)
})

it('only derives trusted local destinations and preserves explicit configuration', () => {
  const headers = new Headers({
    host: 'identity:3000',
    'x-forwarded-host': 'accounts.serenity.local.atls.tech',
    'x-forwarded-proto': 'http',
  })
  assert.equal(destinations(headers, {}).site, 'http://serenity.local.atls.tech/')
  assert.deepEqual(
    destinations(headers, {
      SERENITY_ACCOUNTS_URL: accounts,
      SERENITY_SITE_URL: site,
      SERENITY_CABINET_URL: sites.cabinet,
    }),
    sites
  )
  headers.set('x-forwarded-host', 'accounts.example.test')
  assert.equal(destinations(headers, {}).site, 'http://localhost:3000/')
  assert.equal(
    destinations(headers, { BASE_URL: 'https://accounts.serenity.local.atls.tech' }).site,
    'https://serenity.local.atls.tech/'
  )
  const loopback = new Headers({ host: '127.0.0.1:3002' })
  assert.equal(destinations(loopback, {}).site, 'http://127.0.0.1:3000/')
})
