import type { GrpcOptions }          from '@nestjs/microservices'

import { NestFactory }               from '@nestjs/core'

import { PersistenceModule }         from '@identity/persistence'
import { ErrorReportingInterceptor } from '@serenity/error-reporting/nest'
import { legacyProfiles }            from '@identity/kratos'
import { importProfiles }            from '@identity/persistence'
import { serverOptions }             from '@protos/identity'
import { initializeServerReporting } from '@serenity/error-reporting/server'

import { ServiceModule }             from './module.js'

const bootstrap = async () => {
  initializeServerReporting('identity-service')

  const app = await NestFactory.createMicroservice<GrpcOptions>(ServiceModule, serverOptions)
  app.useGlobalInterceptors(new ErrorReportingInterceptor())
  await app.listen()
}

const mode = process.env.SERENITY_PROCESS
if (mode !== undefined && mode !== 'serve' && mode !== 'migrate' && mode !== 'import') {
  throw new Error('SERENITY_PROCESS must be serve, migrate or import')
}

if (mode === 'migrate' || (mode === undefined && process.env.NODE_ENV !== 'production')) {
  await PersistenceModule.migrate()
}

if (mode === 'import') await importProfiles(legacyProfiles())
if (mode === undefined || mode === 'serve') await bootstrap()
