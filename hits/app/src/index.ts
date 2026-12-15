import type { Server }               from 'node:http'

import { Logger }                    from '@nestjs/common'
import { NestFactory }               from '@nestjs/core'
import { ExpressAdapter }            from '@nestjs/platform-express'
import { RedisStore }                from 'connect-redis'
import { createClient }              from 'redis'
import cookieParser                  from 'cookie-parser'
import session                       from 'express-session'

import { PersistenceModule }         from '@hits/persistence'
import { ErrorReportingInterceptor } from '@serenity/error-reporting/nest'
import { initializeServerReporting } from '@serenity/error-reporting/server'

import { ApplicationModule }         from './module.js'

const bootstrap = async () => {
  initializeServerReporting('hits-web')

  const logger = new Logger('Hits')
  const app = await NestFactory.create(ApplicationModule, new ExpressAdapter())
  app.useGlobalInterceptors(new ErrorReportingInterceptor())
  const redis = createClient({
    socket: { host: process.env.REDIS_HOST || 'redis' },
  })

  redis.on('error', () => {
    logger.error('Redis session store connection failed')
  })
  await redis.connect()
  app.enableShutdownHooks()
  const server: Server = app.getHttpServer()
  server.once('close', () => {
    if (redis.isOpen) redis.destroy()
  })

  app.enableCors()

  app.use(cookieParser())

  app.use(
    session({
      resave: false,
      secret: process.env.SESSION_SECRET || 'session-secret',
      saveUninitialized: true,
      store: new RedisStore({
        client: redis,
      }),
    })
  )

  try {
    await app.listen(Number(process.env.PORT || 3000))
  } catch (error) {
    if (redis.isOpen) redis.destroy()
    await app.close()
    throw error
  }
}

const mode = process.env.SERENITY_PROCESS
if (mode !== undefined && mode !== 'serve') {
  throw new Error('Only hits-service can run Hits migrations')
}

if (mode === undefined && process.env.NODE_ENV !== 'production') await PersistenceModule.migrate()
await bootstrap()
