import { fileURLToPath } from 'node:url'

import connectRedis      from 'connect-redis'
import express           from 'express'
import session           from 'express-session'
import next              from 'next'

const RedisStore = connectRedis(session)

const bootstrap = async () => {
  const app = next({
    dev: process.env.NODE_ENV !== 'production',
    dir: fileURLToPath(new URL('../', import.meta.url)),
  })

  const handle = app.getRequestHandler()

  await app.prepare()

  const server = express()

  server.use(
    session({
      resave: false,
      secret: process.env.SESSION_SECRET || 'session-secret',
      saveUninitialized: true,
      cookie: {
        domain: process.env.SESSION_COOKIE_DOMAIN || '.serenity.local.atls.tech',
      },
      store: new RedisStore({
        host: process.env.REDIS_HOST || 'redis',
      }),
    })
  )

  server.get('*', (req, res, done) => {
    handle(req, res).catch(done)
  })

  server.listen(process.env.PORT || 3000)
}

bootstrap()
