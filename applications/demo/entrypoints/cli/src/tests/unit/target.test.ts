import assert         from 'node:assert/strict'
import { it }         from 'node:test'

import { demoTarget } from '../../target.js'

it('only accepts explicit demo runs against the internal private gateway or a loopback tunnel', () => {
  const env = { SERENITY_ENVIRONMENT: 'demo', PRIVATE_GATEWAY_URL: 'http://private-gateway:3000/' }
  assert.equal(demoTarget(env).hostname, 'private-gateway')
  assert.throws(() => demoTarget({ ...env, SERENITY_ENVIRONMENT: 'production' }))
  assert.throws(() => demoTarget({}))
  for (const url of [
    'https://serenity.demo.atls.tech/graphql',
    'http://private-gateway.invalid',
    'http://user@localhost:3001/',
    'http://127.0.0.1:3000/other',
  ]) {
    assert.throws(() => demoTarget({ ...env, PRIVATE_GATEWAY_URL: url }))
  }
})
