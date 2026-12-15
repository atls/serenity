import { NestFactory }               from '@nestjs/core'
import { Transport }                 from '@nestjs/microservices'
import { ExpressAdapter }            from '@nestjs/platform-express'

import { DbModule }                  from '@mailer/db'
import { ErrorReportingInterceptor } from '@serenity/error-reporting/nest'
import { serverOptions }             from '@protos/mailer'
import { initializeServerReporting } from '@serenity/error-reporting/server'

import { AppModule }                 from './module.js'

const bootstrap = async () => {
  initializeServerReporting('mailer')

  const busUrl =
    process.env.BUS_URL || 'amqp://local:password@rabbitmq:5672/?heartbeat=30&frameMax=8192'

  const app = await NestFactory.create(AppModule, new ExpressAdapter())
  app.useGlobalInterceptors(new ErrorReportingInterceptor())

  app.connectMicroservice(serverOptions, { inheritAppConfig: true })
  app.connectMicroservice(
    {
      transport: Transport.RMQ,
      options: {
        urls: [busUrl],
        queue: process.env.MAILER_EVENTS_QUEUE || 'mailer',
      },
    },
    { inheritAppConfig: true }
  )

  await app.init()
  await app.startAllMicroservices()
}

const mode = process.env.SERENITY_PROCESS
if (mode !== undefined && mode !== 'serve' && mode !== 'migrate') {
  throw new Error('SERENITY_PROCESS must be serve or migrate')
}

if (mode === 'migrate' || (mode === undefined && process.env.NODE_ENV !== 'production')) {
  await DbModule.migrate()
}

if (mode !== 'migrate') await bootstrap()
