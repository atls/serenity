import type { Instrumentation } from 'next'

export async function register() {
  if (process.env.NEXT_RUNTIME !== 'nodejs') return

  const { initializeServerReporting } = await import('@serenity/error-reporting/server')
  initializeServerReporting('accounts')
}

export const onRequestError: Instrumentation.onRequestError = async (error) => {
  if (process.env.NEXT_RUNTIME !== 'nodejs') return

  const { reportServerError } = await import('@serenity/error-reporting/server')
  reportServerError(error)
}
