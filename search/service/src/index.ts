import type { GrpcOptions }          from '@nestjs/microservices'

import { NestFactory }               from '@nestjs/core'
import { Transport }                 from '@nestjs/microservices'
import { ExpressAdapter }            from '@nestjs/platform-express'

import { ErrorReportingInterceptor } from '@serenity/error-reporting/nest'
import { serverOptions }             from '@protos/search'
import { initializeServerReporting } from '@serenity/error-reporting/server'

import { ServiceModule }             from './module.js'

const bootstrap = async () => {
  initializeServerReporting('search')

  const app = await NestFactory.create(ServiceModule, new ExpressAdapter())
  app.useGlobalInterceptors(new ErrorReportingInterceptor())
  const port = Number(process.env.PORT || 3000)
  const busUrl =
    process.env.BUS_URL || 'amqp://local:password@rabbitmq:5672/?heartbeat=30&frameMax=8192'

  app.connectMicroservice<GrpcOptions>(serverOptions as GrpcOptions, { inheritAppConfig: true })
  app.connectMicroservice(
    {
      transport: Transport.RMQ,
      options: {
        urls: [busUrl],
        queue: process.env.SEARCH_EVENTS_QUEUE || 'search',
      },
    },
    { inheritAppConfig: true }
  )

  await app.init()
  await app.startAllMicroservices()
  await app.listen(port)
}

bootstrap()
