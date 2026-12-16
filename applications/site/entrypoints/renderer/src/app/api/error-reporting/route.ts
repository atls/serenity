import { publicReportingConfig } from '@serenity/error-reporting/public-config'

export function GET() {
  const config = publicReportingConfig()
  const headers = { 'Cache-Control': 'no-store' }
  return config ? Response.json(config, { headers }) : new Response(null, { status: 204, headers })
}
