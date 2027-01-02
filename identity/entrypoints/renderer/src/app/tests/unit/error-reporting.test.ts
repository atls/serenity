import assert  from 'node:assert/strict'
import { it }  from 'node:test'

import { GET } from '../../api/error-reporting/route.js'

const release = 'deadbeef'.repeat(5)
const dsn = 'https://0123456789abcdef0123456789abcdef@example.invalid/1'

it('serves the configured release in production without caching it', async ({ mock }) => {
  mock.property(process, 'env', {
    NODE_ENV: 'production',
    SENTRY_BROWSER_DSN: dsn,
    SENTRY_RELEASE: release,
  })

  const response = GET()

  assert.equal(response.status, 200)
  assert.equal(response.headers.get('cache-control'), 'no-store')
  assert.deepEqual(await response.json(), { dsn, release })
})

it('returns no reporting configuration when the release is missing', async ({ mock }) => {
  mock.property(process, 'env', {
    NODE_ENV: 'production',
    SENTRY_BROWSER_DSN: dsn,
  })

  const response = GET()

  assert.equal(response.status, 204)
  assert.equal(response.headers.get('cache-control'), 'no-store')
  assert.equal(await response.text(), '')
})

it('rejects a version tag in place of the reporting revision', async ({ mock }) => {
  mock.property(process, 'env', {
    NODE_ENV: 'production',
    SENTRY_BROWSER_DSN: dsn,
    SENTRY_RELEASE: '2.0.0-beta.11',
  })

  const response = GET()

  assert.equal(response.status, 204)
  assert.equal(response.headers.get('cache-control'), 'no-store')
  assert.equal(await response.text(), '')
})
