import type { INestApplication } from '@nestjs/common'

export const configureGatewayCors = (
  app: Pick<INestApplication, 'enableCors'>,
  env: Readonly<Record<string, string | undefined>>
) => {
  if (env.NODE_ENV !== 'production') {
    app.enableCors({ origin: ['http://localhost:3000'], credentials: true })
    return
  }

  const origins = (env.GATEWAY_CORS_ORIGINS ?? '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean)
    .map((origin) => {
      const url = new URL(origin)
      if (url.protocol !== 'https:' || (origin !== url.origin && origin !== `${url.origin}/`)) {
        throw new Error('GATEWAY_CORS_ORIGINS must contain only exact HTTPS origins')
      }
      return url.origin
    })

  if (origins.length > 0) app.enableCors({ origin: origins, credentials: true })
}
