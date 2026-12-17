import assert              from 'node:assert/strict'
import { it }              from 'node:test'

import { resolveReturnTo } from '../../return-to.js'
import { destination }     from '../../return-to.js'

const site = 'https://market.example.test/'
const accounts = 'https://accounts.market.example.test/'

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
    'https://market.example.test.example.test/',
    'https://user@market.example.test/',
    'http://market.example.test/',
    'data:text/plain,fixture',
    'blob:https://market.example.test/fixture',
  ])
    assert.equal(resolveReturnTo(target, site, accounts), site)
})

it('uses configured origins for login and signout, including when a return URL is rejected', () => {
  const env = { SERENITY_SITE_URL: site, SERENITY_ACCOUNTS_URL: accounts }
  assert.equal(destination({ continue: '/profile/settings' }, env), `${accounts}profile/settings`)
  assert.equal(destination({ return_to: ['//other.example.test/', `${site}projects`] }, env), site)
  assert.throws(() => destination({}, {}), /SERENITY_SITE_URL/)
  assert.throws(
    () => destination({}, { ...env, SERENITY_ACCOUNTS_URL: 'data:,example' }),
    /SERENITY_ACCOUNTS_URL/
  )
})
