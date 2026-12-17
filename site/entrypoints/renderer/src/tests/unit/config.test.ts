import assert                      from 'node:assert/strict'
import { it }                      from 'node:test'

import { resolveServerGatewayUrl } from '../../config.js'
import { publicConfig }            from '../../config.js'

const origins = {
  SERENITY_SITE_URL: 'https://market.example.test',
  SERENITY_ACCOUNTS_URL: 'https://accounts.example.test',
}

it('uses the internal gateway listener for relative public routes during SSR', () => {
  for (const path of ['/graphql', '/api/graphql', '//unrelated.example.test/graphql'])
    assert.throws(() => resolveServerGatewayUrl(path), /INTERNAL_GATEWAY_URL/)
  assert.equal(
    resolveServerGatewayUrl('/graphql', 'http://gateway:3000/graphql'),
    'http://gateway:3000/graphql'
  )
  assert.equal(
    resolveServerGatewayUrl('https://gateway.serenity.example.test/graphql'),
    'https://gateway.serenity.example.test/graphql'
  )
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
