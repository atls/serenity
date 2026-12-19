import assert           from 'node:assert/strict'
import { it }           from 'node:test'

import { navigation }   from '@site/renderer-entrypoint/navigation'
import { destinations } from '@site/renderer-entrypoint/navigation'
import { accessUrl }    from '@site/renderer-entrypoint/navigation'

const site = 'https://market.example.test:8447'
const accounts = 'https://login.example.test:8449'
const cabinet = 'https://office.example.test:8451'
const env = { SERENITY_SITE_URL: site, SERENITY_ACCOUNTS_URL: accounts }

it('uses the configured origins without losing the return path, query or hash', () => {
  const links = destinations({ ...env, SERENITY_CABINET_URL: cabinet })
  const current = `${site}/projects/P000012?q=test%20%26%20tools#reply`
  for (const route of ['login', 'registration'] as const) {
    const target = new URL(accessUrl(links, route, current))
    assert.equal(target.origin, accounts)
    assert.equal(target.pathname, `/${route}`)
    assert.equal(target.searchParams.get('return_to'), current)
  }
  assert.equal(links.settings, `${accounts}/settings`)
  assert.equal(links.cabinet, cabinet)
  const logout = new URL(links.logout)
  assert.equal(logout.search, '')
  assert.equal(logout.pathname, '/logout')
  assert.equal(logout.origin, accounts)
})

it('does not invent a cabinet or derive a destination from the browser host', () => {
  const links = destinations({ ...env, SERENITY_ACCOUNTS_URL: 'http://auth.example.test:3029/' })
  assert.equal(links.cabinet, null)
  assert.equal(links.settings, 'http://auth.example.test:3029/settings')
  for (const current of [
    '//outside.example.test/',
    'https://outside.example.test/',
    'https://user@market.example.test:8447/',
  ]) {
    assert.equal(
      new URL(accessUrl(links, 'login', current)).searchParams.get('return_to'),
      `${site}/`
    )
  }
})

it('returns from sign-in to the chosen specialist on the configured site', () => {
  const login = accessUrl(destinations(env), 'login', '/specialists/example')
  assert.equal(new URL(login).searchParams.get('return_to'), `${site}/specialists/example`)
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

it('only exposes Cabinet routes when the application has an origin', () => {
  const current = `${site}/projects`
  const enabled = navigation(destinations({ ...env, SERENITY_CABINET_URL: cabinet }), current)
  assert.equal(enabled.repliesUrl, `${cabinet}/replies`)
  assert.equal(enabled.portfolioUrl, `${cabinet}/portfolio`)
  assert.equal(enabled.projectsUrl, `${cabinet}/projects`)
  assert.equal(enabled.newProjectUrl, `${cabinet}/projects/new`)
  const disabled = navigation(destinations(env), current)
  assert.equal(disabled.projectsUrl, undefined)
  assert.equal(disabled.repliesUrl, undefined)
})
