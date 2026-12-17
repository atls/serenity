import assert           from 'node:assert/strict'
import { it }           from 'node:test'

import { publicConfig } from '../../config.js'

const origins = {
  SERENITY_SITE_URL: 'https://market.example.test',
  SERENITY_ACCOUNTS_URL: 'https://accounts.example.test',
}

it('preserves the default chat interval and accepts runtime overrides including disabled polling', () => {
  assert.equal(publicConfig(origins).chatPollInterval, 10_000)
  for (const interval of [0, 2500, 60000]) {
    const config = publicConfig({ ...origins, CHAT_POLL_INTERVAL_MS: String(interval) })
    assert.equal(config.chatPollInterval, interval)
  }
})

it('rejects invalid timer values rather than creating a tight polling loop', () => {
  for (const interval of ['-1', '1.2', '10s', ' ', '2147483648']) {
    assert.throws(
      () => publicConfig({ ...origins, CHAT_POLL_INTERVAL_MS: interval }),
      /CHAT_POLL_INTERVAL_MS/
    )
  }
})

it('publishes the browser gateway route without exposing the internal listener', () => {
  const config = publicConfig({ ...origins, INTERNAL_GATEWAY_URL: 'http://internal.example.test/' })
  assert.equal(config.apolloUrl, '/graphql')
  assert.equal('INTERNAL_GATEWAY_URL' in config, false)
  assert.equal(
    publicConfig({ ...origins, PUBLIC_GATEWAY_URL: '/api/graphql' }).apolloUrl,
    '/api/graphql'
  )
})

it('allows credentials for a configured cross-origin gateway without relying on the hostname', () => {
  assert.equal(
    publicConfig({
      ...origins,
      NODE_ENV: 'development',
      PUBLIC_GATEWAY_URL: 'http://gateway.example.test:8150/',
    }).credentials,
    'same-origin'
  )
  assert.equal(
    publicConfig({
      ...origins,
      PUBLIC_GATEWAY_CREDENTIALS: 'include',
      PUBLIC_GATEWAY_URL: 'http://gateway.example.test:8150/',
    }).credentials,
    'include'
  )
})
