import type { GrpcOptions }          from '@nestjs/microservices'

import { NestFactory }               from '@nestjs/core'
import { ExpressAdapter }            from '@nestjs/platform-express'

import { ErrorReportingInterceptor } from '@serenity/error-reporting/nest'
import { serverOptions }             from '@protos/catalog'
import { initializeServerReporting } from '@serenity/error-reporting/server'

import { ServiceModule }             from './module.js'

const bootstrap = async () => {
  initializeServerReporting('catalog')

  const app = await NestFactory.create(ServiceModule, new ExpressAdapter())
  app.useGlobalInterceptors(new ErrorReportingInterceptor())
  app.connectMicroservice<GrpcOptions>(serverOptions as GrpcOptions, { inheritAppConfig: true })
  await app.init()
  await app.startAllMicroservices()
  await app.listen(Number(process.env.PORT || 3000))
}

await bootstrap()
