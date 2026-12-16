import type { INestApplication } from '@nestjs/common'

export const configureGatewayCors = (
  app: Pick<INestApplication, 'enableCors'>,
  env: Readonly<Record<string, string | undefined>>
) => {
  if (env.NODE_ENV !== 'production') {
    const hosts = [
      'localhost',
      'site.localhost',
      'serenity.localhost',
      'admin.localhost',
      'cabinet.localhost',
      'serenity.local.atls.tech',
      'admin.serenity.local.atls.tech',
      'cabinet.serenity.local.atls.tech',
    ]
    const origins = hosts.flatMap((host) => [
      `http://${host}:${env.TRAEFIK_HTTP_PORT || '18880'}`,
      `https://${host}:${env.TRAEFIK_HTTPS_PORT || '18443'}`,
    ])
    app.enableCors({
      origin: ['http://localhost:3000', 'http://127.0.0.1:3000', ...origins],
      credentials: true,
    })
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
