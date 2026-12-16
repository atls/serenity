import assert      from 'node:assert/strict'
import { it }      from 'node:test'

import { origins } from '../../config.js'
import { links }   from '../../navigation.js'

it('targets the configured applications and returns to Cabinet after signing in and out', () => {
  const urls = links(
    origins({
      NODE_ENV: 'production',
      SERENITY_CABINET_URL: 'https://cabinet.example/',
      SERENITY_ACCOUNTS_URL: 'https://accounts.example/',
      SERENITY_SITE_URL: 'https://site.example/',
    })
  )
  assert.equal(urls.site, 'https://site.example')
  assert.equal(urls.security, 'https://accounts.example/profile/settings')
  assert.equal(urls.projects, 'https://site.example/projects')
  assert.equal(urls.specialists, 'https://site.example/specialists')
  const login = new URL(urls.login)
  assert.equal(login.origin + login.pathname, 'https://accounts.example/signin')
  assert.equal(login.searchParams.get('return_to'), 'https://cabinet.example/settings')
  const logout = new URL(urls.logout)
  assert.equal(logout.origin + logout.pathname, 'https://accounts.example/signout')
  assert.equal(logout.searchParams.get('return_to'), 'https://cabinet.example/signed-out')
})

it('uses local addresses only outside production and rejects non-web origins', () => {
  assert.deepEqual(origins({ NODE_ENV: 'development' }), {
    site: 'http://localhost:3000',
    accounts: 'http://localhost:3002',
    cabinet: 'http://localhost:3003',
  })
  assert.throws(() => origins({ NODE_ENV: 'production' }), /Missing SERENITY_/)
  assert.throws(
    () => origins({ NODE_ENV: 'development', SERENITY_SITE_URL: 'file:///site' }),
    /SERENITY_SITE_URL/
  )
})
