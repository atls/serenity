import { destinations } from '@site/renderer-entrypoint/navigation'

export function publicConfig(env: Readonly<Record<string, string | undefined>>) {
  return {
    credentials:
      env.PUBLIC_GATEWAY_CREDENTIALS === 'include' || env.NODE_ENV === 'production'
        ? ('include' as const)
        : ('same-origin' as const),
    apolloUrl: env.PUBLIC_GATEWAY_URL || '/graphql',
    links: destinations(env),
  }
}

export const resolveServerGatewayUrl = (publicUrl: string, internalUrl?: string): string => {
  const url = URL.parse(internalUrl || publicUrl)
  if (!url || !['https:', 'http:'].includes(url.protocol) || url.username || url.password)
    throw new Error('Invalid or missing INTERNAL_GATEWAY_URL')
  return url.href
}
