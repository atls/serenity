import { initializeBrowserReporting } from '@serenity/error-reporting/browser'

if (process.env.NODE_ENV === 'production') {
  initializeBrowserReporting('accounts').catch(() => undefined)
}
