import type { GrpcOptions }                    from '@nestjs/microservices'

import { NestFactory }                         from '@nestjs/core'
import { useContainer as configureValidation } from 'class-validator'

import { ErrorReportingInterceptor }           from '@serenity/error-reporting/nest'
import { serverOptions }                       from '@protos/identity'
import { initializeServerReporting }           from '@serenity/error-reporting/server'

import { ServiceModule }                       from './module.js'

const bootstrap = async () => {
  initializeServerReporting('identity-service')

  const app = await NestFactory.createMicroservice<GrpcOptions>(ServiceModule, serverOptions)
  app.useGlobalInterceptors(new ErrorReportingInterceptor())

  configureValidation(app.select(ServiceModule), {
    fallback: true,
    fallbackOnErrors: true,
  })

  await app.listen()
}

bootstrap()
