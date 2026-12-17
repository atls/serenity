import type { INestApplication } from '@nestjs/common'

export const configureGatewayCors = (
  app: Pick<INestApplication, 'enableCors'>,
  env: Readonly<Record<string, string | undefined>>
) => {
  const origins = (env.GATEWAY_CORS_ORIGINS ?? '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean)
    .map((origin) => {
      const url = new URL(origin)
      if (
        (url.protocol !== 'https:' &&
          !(env.NODE_ENV !== 'production' && url.protocol === 'http:')) ||
        (origin !== url.origin && origin !== `${url.origin}/`)
      ) {
        throw new Error(
          'GATEWAY_CORS_ORIGINS must contain only exact HTTP origins (HTTPS in production)'
        )
      }
      return url.origin
    })

  if (origins.length > 0) app.enableCors({ origin: origins, credentials: true })
}
