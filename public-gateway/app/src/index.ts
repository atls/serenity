import { NestFactory }               from '@nestjs/core'

import { ErrorReportingInterceptor } from '@serenity/error-reporting/nest'
import { initializeServerReporting } from '@serenity/error-reporting/server'

import { ApplicationModule }         from './module.js'
import { configureGatewayCors }      from './gateway-cors.js'

const bootstrap = async () => {
  initializeServerReporting('public-gateway')

  const app = await NestFactory.create(ApplicationModule)
  app.useGlobalInterceptors(new ErrorReportingInterceptor())

  configureGatewayCors(app, process.env)

  await app.listen(Number(process.env.PORT || 3000))

  if (import.meta.webpackHot) {
    import.meta.webpackHot.accept()
    import.meta.webpackHot.dispose(async () => app.close())
  }
}

bootstrap()
