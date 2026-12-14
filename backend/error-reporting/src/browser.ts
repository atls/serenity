import { captureException }        from '@sentry/browser'
import { init }                    from '@sentry/browser'

import { readReportingConfig }     from './config.js'
import { reportingEnvironment }    from './config.js'
import { reportingDataCollection } from './config.js'
import { errorEventFilter }        from './event.js'

const maxEarlyErrors = 10
const configTimeoutMs = 3000
let report: ((error: unknown) => void) | undefined
const earlyErrors: Array<unknown> = []

export const reportBrowserError = (error: unknown): void => {
  if (report) report(error)
  else if (earlyErrors.length < maxEarlyErrors) earlyErrors.push(error)
}

export const initializeBrowserReporting = async (component: string): Promise<void> => {
  window.addEventListener('error', (event) => {
    if (event.error instanceof Error) reportBrowserError(event.error)
  })
  window.addEventListener('unhandledrejection', (event) => {
    reportBrowserError(event.reason)
  })

  try {
    const response = await fetch('/api/error-reporting', {
      credentials: 'omit',
      signal: AbortSignal.timeout(configTimeoutMs),
    })
    if (!response.ok) return

    const data: unknown = await response.json()
    if (
      !data ||
      typeof data !== 'object' ||
      !('dsn' in data) ||
      !('release' in data) ||
      typeof data.dsn !== 'string' ||
      typeof data.release !== 'string'
    )
      return

    const config = readReportingConfig(data.dsn, data.release)
    if (!config) return

    init({
      ...config,
      environment: reportingEnvironment,
      defaultIntegrations: false,
      dataCollection: reportingDataCollection,
      sendClientReports: false,
      tracesSampleRate: 0,
      transportOptions: { fetchOptions: { credentials: 'omit', referrerPolicy: 'no-referrer' } },
      beforeSend: errorEventFilter(component, config.release),
    })
    report = (error) => {
      captureException(error)
    }
    earlyErrors.forEach(report)
  } catch {
    return
  } finally {
    earlyErrors.length = 0
    report ??= () => undefined
  }
}
