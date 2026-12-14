import type { NextApiRequest }   from 'next'
import type { NextApiResponse }  from 'next'

import { publicReportingConfig } from '@serenity/error-reporting/public-config'

export default function errorReporting(request: NextApiRequest, response: NextApiResponse) {
  response.setHeader('Cache-Control', 'no-store')
  if (request.method !== 'GET') {
    response.setHeader('Allow', 'GET').status(405).end()
    return
  }

  const config = publicReportingConfig()
  if (!config) {
    response.status(204).end()
    return
  }

  response.json(config)
}
