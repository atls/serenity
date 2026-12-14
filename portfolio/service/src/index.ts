import type { GrpcOptions }          from '@nestjs/microservices'

import { NestFactory }               from '@nestjs/core'

import { ErrorReportingInterceptor } from '@serenity/error-reporting/nest'
import { serverOptions }             from '@protos/portfolio'
import { initializeServerReporting } from '@serenity/error-reporting/server'

import { ServiceModule }             from './module.js'

const bootstrap = async () => {
  initializeServerReporting('portfolio')

  const app = await NestFactory.createMicroservice<GrpcOptions>(
    ServiceModule,
    serverOptions as GrpcOptions
  )
  app.useGlobalInterceptors(new ErrorReportingInterceptor())
  await app.listen()
}

await bootstrap()
