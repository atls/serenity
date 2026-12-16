import assert              from 'node:assert/strict'
import { it }              from 'node:test'

import { refreshLocation } from '../../refresh.js'

const origin = 'https://accounts.example.test'
const flow = 'settings-id'
const settings = new URL('/kratos/self-service/settings?flow=settings-id', origin)
const endpoint = new URL('/kratos/self-service/login/browser', origin)

function response(login = endpoint, target = settings, id = 'session_refresh_required') {
  const url = new URL(login)
  url.searchParams.set('refresh', 'true')
  url.searchParams.set('return_to', target.href)
  return { response: { status: 403, data: { error: { id }, redirect_browser_to: url.href } } }
}

it('resumes only the active settings flow after a privileged session refresh', () => {
  const error = response()
  assert.equal(refreshLocation(error, origin, flow), error.response.data.redirect_browser_to)
  assert.equal(
    refreshLocation(response(endpoint, new URL(`${settings.href}&extra=x`)), origin, flow),
    error.response.data.redirect_browser_to
  )
})
it('does not redirect on ordinary errors, cross-origin redirects or stale settings flows', () => {
  const foreign = new URL('https://other.example.test')
  for (const error of [
    undefined,
    {},
    response(endpoint, settings, 'forbidden'),
    response(new URL(endpoint.pathname, foreign)),
    response(endpoint, new URL(`${settings.pathname}${settings.search}`, foreign)),
    response(endpoint, new URL('/auth/login?flow=settings-id', origin)),
    response(endpoint, new URL('/kratos/self-service/settings?flow=other', origin)),
  ]) {
    assert.equal(refreshLocation(error, origin, flow), undefined)
  }
})
