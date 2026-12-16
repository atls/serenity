import type { GrpcOptions }          from '@nestjs/microservices'

import { TypesenseModule }           from '@atls/nestjs-typesense'
import { TypesenseCollections }      from '@atls/nestjs-typesense'
import { NestFactory }               from '@nestjs/core'
import { Transport }                 from '@nestjs/microservices'
import { ExpressAdapter }            from '@nestjs/platform-express'

import { ErrorReportingInterceptor } from '@serenity/error-reporting/nest'
import { serverOptions }             from '@protos/search'
import { initializeServerReporting } from '@serenity/error-reporting/server'

import { ServiceModule }             from './module.js'
import { ProjectDataService }        from './services/index.js'
import { SpecialistDataService }     from './services/index.js'
import { options }                   from './config.js'

const bootstrap = async () => {
  if (process.env.SERENITY_PROCESS === 'prepare') {
    const context = await NestFactory.createApplicationContext(
      TypesenseModule.register({ ...options(process.env), mode: 'off' }),
      { abortOnError: false, logger: false }
    )
    try {
      await context.get(TypesenseCollections).ensure()
    } finally {
      await context.close()
    }
    return
  }
  if (process.env.SERENITY_PROCESS === 'reindex') {
    const context = await NestFactory.createApplicationContext(ServiceModule, {
      abortOnError: false,
      logger: false,
    })
    try {
      await context.get(ProjectDataService).rebuild()
      await context.get(SpecialistDataService).rebuild()
    } finally {
      await context.close()
    }
    return
  }
  initializeServerReporting('search')

  const app = await NestFactory.create(ServiceModule, new ExpressAdapter())
  app.useGlobalInterceptors(new ErrorReportingInterceptor())
  const port = Number(process.env.PORT || 3000)
  const busUrl =
    process.env.BUS_URL || 'amqp://local:password@rabbitmq:5672/?heartbeat=30&frameMax=8192'

  app.connectMicroservice<GrpcOptions>(serverOptions, { inheritAppConfig: true })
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
