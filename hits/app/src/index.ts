import { NestFactory }       from '@nestjs/core'
import { ExpressAdapter }    from '@nestjs/platform-express'
import connectRedis          from 'connect-redis'
import cookieParser          from 'cookie-parser'
import session               from 'express-session'

import { ApplicationModule } from './module.js'

const RedisStore = connectRedis(session)

const bootstrap = async () => {
  const app = await NestFactory.create(ApplicationModule, new ExpressAdapter())

  app.enableCors()

  app.use(cookieParser())

  app.use(
    session({
      resave: false,
      secret: process.env.SESSION_SECRET || 'session-secret',
      saveUninitialized: true,
      store: new RedisStore({
        host: process.env.REDIS_HOST || 'redis',
      }),
    })
  )

  await app.listen(process.env.PORT || 3000)
}

bootstrap()
