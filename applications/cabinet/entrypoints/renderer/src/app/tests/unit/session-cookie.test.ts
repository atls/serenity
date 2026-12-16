import assert            from 'node:assert/strict'
import { it }            from 'node:test'

import { sessionCookie } from '../../session-cookie.js'

it('forwards only a single unmodified Kratos cookie', () => {
  const value = 'ory_kratos_session=example+/abc=='
  assert.equal(sessionCookie(`preferences=dark; ${value}; other=123`), value)
  assert.equal(sessionCookie('ory_kratos_session=a%2Bb'), 'ory_kratos_session=a%2Bb')
  assert.equal(sessionCookie(`${value}; ${value}`), undefined)
  assert.equal(sessionCookie('ory_kratos_session='), undefined)
  assert.equal(sessionCookie('other_ory_kratos_session=abc'), undefined)
  assert.equal(sessionCookie(null), undefined)
})
