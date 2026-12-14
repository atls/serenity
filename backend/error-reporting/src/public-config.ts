import { readReportingConfig } from './config.js'

export const publicReportingConfig = () => {
  if (process.env.NODE_ENV !== 'production') return null

  return readReportingConfig(process.env.SENTRY_BROWSER_DSN, process.env.SENTRY_RELEASE) ?? null
}
