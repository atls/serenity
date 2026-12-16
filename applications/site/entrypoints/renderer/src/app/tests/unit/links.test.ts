import assert       from 'node:assert/strict'
import { it }       from 'node:test'

import { links }    from '../../links.js'
import { authLink } from '../../links.js'

const accounts = 'https://id.example.test'
const cabinet = 'https://office.example.test'
const site = 'https://market.example.test'
const config = {
  SERENITY_ACCOUNTS_URL: accounts,
  SERENITY_CABINET_URL: cabinet,
  SERENITY_SITE_URL: site,
}

it('opens the configured Cabinet and returns to the original public URL after login or signup', () => {
  const nav = links(config)
  const current = `${site}/projects?q=help%20%26%20tools&catId=wood#result`
  assert.equal(nav.settings, `${cabinet}/settings`)
  for (const action of ['signin', 'signup'] as const) {
    const target = new URL(authLink(nav, action, current))
    assert.equal(target.origin, accounts)
    assert.equal(target.pathname, `/${action}`)
    assert.deepEqual([...target.searchParams], [['return_to', current]])
  }
  assert.equal(new URL(nav.logout).searchParams.get('return_to'), `${site}/`)
})

it('does not advertise a Cabinet that is not configured in production', () => {
  const nav = links({
    NODE_ENV: 'production',
    SERENITY_SITE_URL: site,
    SERENITY_ACCOUNTS_URL: accounts,
  })
  assert.equal(nav.settings, `${accounts}/profile/settings`)
  assert.equal(
    new URL(authLink(nav, 'signin', 'https://outside.invalid/')).searchParams.get('return_to'),
    `${site}/`
  )
})

it('uses the three Compose ports in development', () => {
  const nav = links({ NODE_ENV: 'development' })
  assert.equal(nav.settings, 'http://localhost:3003/settings')
  assert.equal(new URL(nav.logout).origin, 'http://localhost:3002')
  assert.equal(nav.site, 'http://localhost:3000')
})

it('never sends production users to an implicit loopback or a credentialed origin', () => {
  assert.throws(() => links({ NODE_ENV: 'production' }), /Missing public/)
  assert.throws(
    () => links({ ...config, SERENITY_CABINET_URL: 'https://test@office.example.test/' }),
    /Invalid public/
  )
})
