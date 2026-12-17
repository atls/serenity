import { destinations } from './navigation/links.js'

export function publicConfig(env: Readonly<Record<string, string | undefined>>) {
  const interval = env.CHAT_POLL_INTERVAL_MS || '10000'
  const chatPollInterval = Number(interval)
  if (!/^\d+$/.test(interval) || chatPollInterval > 2_147_483_647) {
    throw new Error('Invalid CHAT_POLL_INTERVAL_MS')
  }

  return {
    credentials:
      env.PUBLIC_GATEWAY_CREDENTIALS === 'include' || env.NODE_ENV === 'production'
        ? ('include' as const)
        : ('same-origin' as const),
    apolloUrl: env.PUBLIC_GATEWAY_URL || '/graphql',
    links: destinations(env),
    chatPollInterval,
  }
}
