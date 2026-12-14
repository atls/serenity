import { captureException }                from '@sentry/node'
import { init }                            from '@sentry/node'
import { isInitialized }                   from '@sentry/node'
import { onUncaughtExceptionIntegration }  from '@sentry/node'
import { onUnhandledRejectionIntegration } from '@sentry/node'

import { readReportingConfig }             from './config.js'
import { reportingEnvironment }            from './config.js'
import { reportingDataCollection }         from './config.js'
import { errorEventFilter }                from './event.js'

export const initializeServerReporting = (component: string): void => {
  if (process.env.NODE_ENV !== 'production' || isInitialized()) return

  const config = readReportingConfig(process.env.SENTRY_DSN, process.env.SENTRY_RELEASE)
  if (!config) return

  init({
    ...config,
    environment: reportingEnvironment,
    defaultIntegrations: false,
    integrations: [
      onUncaughtExceptionIntegration(),
      onUnhandledRejectionIntegration({ mode: 'strict' }),
    ],
    enableRuntimeChannelInjection: false,
    dataCollection: reportingDataCollection,
    sendClientReports: false,
    tracesSampleRate: 0,
    beforeSend: errorEventFilter(component, config.release),
  })
}

export const reportServerError = (error: unknown): void => {
  if (isInitialized()) captureException(error)
}
