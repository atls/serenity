import assert           from 'node:assert/strict'
import { it }           from 'node:test'

import { destinations } from '../../links.js'
import { accessUrl }    from '../../links.js'

const site = 'https://market.example.test:8447'
const accounts = 'https://login.example.test:8449'
const cabinet = 'https://office.example.test:8451'
const env = { SERENITY_SITE_URL: site, SERENITY_ACCOUNTS_URL: accounts }

it('uses the configured origins without losing the return path, query or hash', () => {
  const links = destinations({ ...env, SERENITY_CABINET_URL: cabinet })
  const current = `${site}/projects/P000012?q=test%20%26%20tools#reply`
  for (const route of ['signin', 'signup'] as const) {
    const target = new URL(accessUrl(links, route, current))
    assert.equal(target.origin, accounts)
    assert.equal(target.pathname, `/${route}`)
    assert.equal(target.searchParams.get('continue'), current)
  }
  assert.equal(links.settings, `${accounts}/profile/settings`)
  assert.equal(links.cabinet, cabinet)
  const logout = new URL(links.logout)
  assert.equal(logout.searchParams.get('continue'), `${site}/`)
  assert.equal(logout.pathname, '/signout')
  assert.equal(logout.origin, accounts)
})

it('does not invent a cabinet or derive a destination from the browser host', () => {
  const links = destinations({ ...env, SERENITY_ACCOUNTS_URL: 'http://auth.example.test:3029/' })
  assert.equal(links.cabinet, null)
  assert.equal(links.settings, 'http://auth.example.test:3029/profile/settings')
  for (const current of [
    'https://outside.example.test/',
    'https://user@market.example.test:8447/',
  ]) {
    assert.equal(
      new URL(accessUrl(links, 'signin', current)).searchParams.get('continue'),
      `${site}/`
    )
  }
})

it('requires public HTTP origins, not route addresses or credentials', () => {
  assert.throws(() => destinations({}), /SERENITY_SITE_URL/)
  assert.throws(() => destinations({ SERENITY_SITE_URL: site }), /SERENITY_ACCOUNTS_URL/)
  for (const url of [
    'https://user@id.example.test/',
    'file:///tmp/not-an-http-destination',
    '//outside.example.test/',
    `${accounts}/signin`,
    `${accounts}?next=other`,
    `${accounts}#route`,
  ]) {
    assert.throws(
      () => destinations({ ...env, SERENITY_ACCOUNTS_URL: url }),
      /SERENITY_ACCOUNTS_URL/
    )
    assert.throws(() => destinations({ ...env, SERENITY_CABINET_URL: url }), /SERENITY_CABINET_URL/)
  }
})

it('loads the tracking script only from a configured public origin', () => {
  assert.equal(destinations(env).hits, null)
  assert.equal(
    destinations({ ...env, SERENITY_HITS_URL: 'https://counter.example.test:8080/' }).hits,
    'https://counter.example.test:8080'
  )
  assert.throws(
    () => destinations({ ...env, SERENITY_HITS_URL: 'data:text/plain,invalid' }),
    /SERENITY_HITS_URL/
  )
})
