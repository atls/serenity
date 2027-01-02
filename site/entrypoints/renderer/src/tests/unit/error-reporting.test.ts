import assert  from 'node:assert/strict'
import { it }  from 'node:test'

import { GET } from '../../app/api/error-reporting/route.js'

it('serves the current runtime revision for each request without caching it', async ({ mock }) => {
  const dsn = 'https://0123456789abcdef0123456789abcdef@example.invalid/1'
  const env: NodeJS.ProcessEnv = {
    NODE_ENV: 'production',
    SENTRY_BROWSER_DSN: dsn,
    SENTRY_RELEASE: '',
  }
  mock.property(process, 'env', env)

  const assertRevision = async (release: string) => {
    env.SENTRY_RELEASE = release
    const response = GET()

    assert.equal(response.status, 200)
    assert.equal(response.headers.get('cache-control'), 'no-store')
    assert.deepEqual(await response.json(), { dsn, release })
  }

  await assertRevision('deadbeef'.repeat(5))
  await assertRevision('cafebabe'.repeat(5))
})
