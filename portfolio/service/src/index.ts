import type { GrpcOptions }          from '@nestjs/microservices'

import { NestFactory }               from '@nestjs/core'

import { PersistenceModule }         from '@portfolio/persistence'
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

const mode = process.env.SERENITY_PROCESS
if (mode !== undefined && mode !== 'serve' && mode !== 'migrate') {
  throw new Error('SERENITY_PROCESS must be serve or migrate')
}

if (mode === 'migrate' || (mode === undefined && process.env.NODE_ENV !== 'production')) {
  await PersistenceModule.migrate()
}

if (mode !== 'migrate') await bootstrap()
