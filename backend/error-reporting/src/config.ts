import type { ExhaustiveDataCollection } from '@sentry/core'

export interface ReportingConfig {
  dsn: string
  release: string
}

export const reportingEnvironment = 'Production'

export const reportingDataCollection = {
  userInfo: false,
  cookies: false,
  httpHeaders: { request: false, response: false },
  httpBodies: [],
  urlQueryParams: false,
  graphQL: { document: false, variables: false },
  genAI: { inputs: false, outputs: false },
  mcp: { inputs: false, outputs: false },
  databaseQueryData: false,
  queues: false,
  stackFrameVariables: false,
  frameContextLines: 0,
} satisfies ExhaustiveDataCollection

export const readReportingConfig = (
  dsn?: string,
  release?: string
): ReportingConfig | undefined => {
  if (!dsn || !release || !/^[0-9a-f]{40}$/.test(release)) return undefined

  try {
    const url = new URL(dsn)
    const path = url.pathname.slice(1).split('/')
    const project = path.pop()
    if (
      url.protocol === 'https:' &&
      /^[0-9a-f]{32}$/i.test(url.username) &&
      !url.password &&
      !url.search &&
      !url.hash &&
      project &&
      /^[1-9][0-9]*$/.test(project) &&
      path.every((segment) => /^[\w-]+$/.test(segment))
    ) {
      return { dsn: url.href, release }
    }
  } catch {
    return undefined
  }

  return undefined
}
