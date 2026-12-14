import type { NextPageContext } from 'next'
import type { ErrorProps }      from 'next/error'

import ErrorPage                from 'next/error'
import React                    from 'react'

import { reportBrowserError }   from '@serenity/error-reporting/browser'

const ReportingErrorPage = (props: ErrorProps) => <ErrorPage {...props} />

ReportingErrorPage.getInitialProps = async (context: NextPageContext) => {
  if (
    typeof window !== 'undefined' &&
    context.err &&
    (!context.err.statusCode || context.err.statusCode >= 500)
  ) {
    reportBrowserError(context.err)
  }

  return ErrorPage.getInitialProps(context)
}

export default ReportingErrorPage
