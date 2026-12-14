import type { IncomingMessage }         from 'node:http'

import { OathkeeperIdentityMiddleware } from '@atls/nestjs-oathkeeper'
import { NestFactory }                  from '@nestjs/core'

import { ErrorReportingInterceptor }    from '@serenity/error-reporting/nest'
import { initializeServerReporting }    from '@serenity/error-reporting/server'

import { ActivityMiddleware }           from './middleware/index.js'
import { ApplicationModule }            from './module.js'
import { configureGatewayCors }         from './gateway-cors.js'

const getHeader = (req: IncomingMessage, name: string): string | undefined => {
  const value = req.headers[name]

  return Array.isArray(value) ? value[0] : value
}

const resolveUserFromKratos = async (req: IncomingMessage, _res: unknown, next: () => void) => {
  if (process.env.NODE_ENV === 'production') Reflect.deleteProperty(req.headers, 'x-user')
  if (getHeader(req, 'x-user')) {
    next()
    return
  }

  const cookie = getHeader(req, 'cookie')

  if (!cookie) {
    next()
    return
  }

  const url = new URL(
    '/sessions/whoami',
    process.env.KRATOS_PUBLIC_URL || 'http://kratos:4433'
  ).toString()

  try {
    const response = await fetch(url, {
      headers: {
        accept: 'application/json',
        cookie,
      },
      signal: AbortSignal.timeout(5000),
      redirect: 'error',
    })

    if (!response.ok) {
      return
    }

    const payload: unknown = await response.json()
    if (payload && typeof payload === 'object' && 'identity' in payload) {
      const { identity } = payload
      if (
        identity &&
        typeof identity === 'object' &&
        'id' in identity &&
        typeof identity.id === 'string'
      ) {
        req.headers['x-user'] = identity.id
      }
    }
  } catch {
    return
  } finally {
    next()
  }
}

const optionalOathkeeperAuth = (middleware: OathkeeperIdentityMiddleware) =>
  async (req: IncomingMessage, res: unknown, next: () => void) => {
    try {
      await middleware.use(req, res, next)
    } catch {
      next()
    }
  }

const bootstrap = async () => {
  initializeServerReporting('public-gateway')

  const app = await NestFactory.create(ApplicationModule)
  app.useGlobalInterceptors(new ErrorReportingInterceptor())

  configureGatewayCors(app, process.env)

  if (process.env.NODE_ENV !== 'production') {
    app.use(optionalOathkeeperAuth(app.get(OathkeeperIdentityMiddleware)))
  }

  app.use(resolveUserFromKratos)

  app.use(app.get(ActivityMiddleware).use)

  await app.listen(Number(process.env.PORT || 3000))

  if (import.meta.webpackHot) {
    import.meta.webpackHot.accept()
    import.meta.webpackHot.dispose(async () => app.close())
  }
}

bootstrap()
