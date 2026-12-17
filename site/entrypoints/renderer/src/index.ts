import type { OathkeeperHeaders }       from '@atls/nestjs-oathkeeper'
import type { OathkeeperModuleOptions } from '@atls/nestjs-oathkeeper'
import type { RequestHandler }          from 'express'

import { fileURLToPath }                from 'node:url'

import { OathkeeperDecisionService }    from '@atls/nestjs-oathkeeper'
import express                          from 'express'
import next                             from 'next'

const oathkeeperApiUrl =
  process.env.OATHKEEPER_API_URL ||
  process.env.OATHKEEPER_DECISIONS_URL?.replace(/\/decisions\/?$/, '')

const createOathkeeperDecisionClient = (apiUrl: string) => ({
  async decide(headers: OathkeeperHeaders) {
    const response = await fetch(new URL('/decisions', apiUrl).toString(), {
      headers,
      method: 'GET',
    })

    return {
      headers: response.headers,
      status: response.status,
    }
  },
})

const createOathkeeperAuth = (forwardedHost: string, apiUrl: string) => {
  const options: OathkeeperModuleOptions = {
    decision: {
      forwardedHost,
    },
    middleware: {
      mode: 'enrich',
    },
    urls: {
      api: apiUrl,
    },
  }

  const decisions = new OathkeeperDecisionService(createOathkeeperDecisionClient(apiUrl), options)

  const enrich: RequestHandler = (req, _res, done) => {
    Reflect.deleteProperty(req.headers, 'x-user')
    decisions
      .decide({
        headers: req.headers,
        host: forwardedHost,
        method: req.method || 'GET',
        proto: req.protocol,
        uri: req.url || '/',
      })
      .then((decision) => {
        if (decision.allowed) {
          if (decision.authorization) {
            req.headers.authorization = decision.authorization
          }

          if (decision.user) {
            Object.assign(req, { sessionUserId: decision.user })
          }
        }
      })
      .then(
        () => {
          done()
        },
        () => {
          done()
        }
      )
  }

  return enrich
}

const bootstrap = async () => {
  const app = next({
    dev: process.env.NODE_ENV !== 'production',
    dir: fileURLToPath(new URL('../', import.meta.url)),
  })

  const handle = app.getRequestHandler()

  await app.prepare()

  const server = express()

  const host = process.env.OATHKEEPER_FORWARDED_HOST
  if (process.env.NODE_ENV !== 'production' && host && oathkeeperApiUrl) {
    server.use(createOathkeeperAuth(host, oathkeeperApiUrl))
  }

  server.get('*', (req, res, done) => {
    handle(req, res).catch(done)
  })

  server.listen(process.env.PORT || 3000)
}

bootstrap()
