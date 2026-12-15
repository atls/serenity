import type { GrpcOptions }          from '@nestjs/microservices'

import { NestFactory }               from '@nestjs/core'
import { ExpressAdapter }            from '@nestjs/platform-express'

import { PersistenceModule }         from '@catalog/persistence'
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

const mode = process.env.SERENITY_PROCESS
if (mode !== undefined && mode !== 'serve' && mode !== 'migrate') {
  throw new Error('SERENITY_PROCESS must be serve or migrate')
}

if (mode === 'migrate' || (mode === undefined && process.env.NODE_ENV !== 'production')) {
  await PersistenceModule.migrate()
}

if (mode !== 'migrate') await bootstrap()
