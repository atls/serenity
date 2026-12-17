import 'reflect-metadata'

import assert                   from 'node:assert/strict'
import { it }                   from 'node:test'

import { Module }               from '@nestjs/common'
import { NestFactory }          from '@nestjs/core'
import { ExpressAdapter }       from '@nestjs/platform-express'

import { FixtureController }    from './fixtures/fixture.controller.js'
import { configureGatewayCors } from '../../src/gateway-cors.js'

const site = 'https://serenity.example.test'

@Module({ controllers: [FixtureController] })
class FixtureModule {}

it('permits the local Site to send the session but not unrelated origins', async (t) => {
  const app = await NestFactory.create(FixtureModule, new ExpressAdapter(), { logger: false })
  t.after(async () => app.close())
  const origins = [
    'http://localhost:3000',
    'http://localhost:18880',
    'http://site.localhost:18880',
    'https://serenity.local.atls.tech:18443',
  ]
  configureGatewayCors(app, { NODE_ENV: 'development', GATEWAY_CORS_ORIGINS: origins.join(',') })
  await app.listen(0, '127.0.0.1')
  const endpoint = `${await app.getUrl()}/graphql`
  await Promise.all(
    origins.map(async (origin) => {
      const siteResponse = await fetch(endpoint, { method: 'OPTIONS', headers: { origin } })
      assert.equal(siteResponse.headers.get('access-control-allow-origin'), origin)
      assert.equal(siteResponse.headers.get('access-control-allow-credentials'), 'true')
    })
  )
  const other = await fetch(endpoint, {
    method: 'OPTIONS',
    headers: { origin: 'http://localhost:9999' },
  })
  assert.equal(other.headers.get('access-control-allow-origin'), null)
})

it('permits credentialed requests only from explicitly configured HTTPS origins', async (t) => {
  const app = await NestFactory.create(FixtureModule, new ExpressAdapter(), { logger: false })
  t.after(async () => app.close())
  assert.throws(() => {
    configureGatewayCors(app, { NODE_ENV: 'production', GATEWAY_CORS_ORIGINS: '*' })
  })
  assert.throws(() => {
    configureGatewayCors(app, { NODE_ENV: 'production', GATEWAY_CORS_ORIGINS: `${site}/graphql` })
  })
  configureGatewayCors(app, { NODE_ENV: 'production', GATEWAY_CORS_ORIGINS: site })
  await app.listen(0, '127.0.0.1')
  const url = `${await app.getUrl()}/graphql`
  const preflight = await fetch(url, {
    method: 'OPTIONS',
    headers: {
      origin: site,
      'access-control-request-method': 'POST',
      'access-control-request-headers': 'content-type',
    },
  })
  assert.equal(preflight.status, 204)
  assert.equal(preflight.headers.get('access-control-allow-origin'), site)
  assert.equal(preflight.headers.get('access-control-allow-credentials'), 'true')
  const response = await fetch(url, {
    method: 'POST',
    headers: { origin: site, cookie: 'fixture=session' },
  })
  assert.equal(response.status, 201)
  assert.equal(response.headers.get('access-control-allow-origin'), site)
  assert.equal(response.headers.get('access-control-allow-credentials'), 'true')
  const unrelated = await fetch(url, {
    method: 'POST',
    headers: { origin: `${site}.unrelated.test` },
  })
  assert.equal(unrelated.headers.get('access-control-allow-origin'), null)
})
