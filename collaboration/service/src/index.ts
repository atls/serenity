import type { GrpcOptions }          from '@nestjs/microservices'

import { NestFactory }               from '@nestjs/core'

import { ErrorReportingInterceptor } from '@serenity/error-reporting/nest'
import { serverOptions }             from '@protos/collaboration'
import { initializeServerReporting } from '@serenity/error-reporting/server'

import { ServiceModule }             from './module.js'

const bootstrap = async () => {
  initializeServerReporting('collaboration')

  const app = await NestFactory.createMicroservice<GrpcOptions>(ServiceModule, serverOptions)
  app.useGlobalInterceptors(new ErrorReportingInterceptor())
  await app.listen()
}

await bootstrap()
