type Environment = Readonly<Record<string, string | undefined>>

export const origins = (env: Environment = process.env) => {
  const origin = (key: string, localPort: number) => {
    const value = env[key]
    if (!value && env.NODE_ENV === 'production') throw new Error(`Missing ${key}`)
    const url = new URL(value || `http://localhost:${localPort}`)
    if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password)
      throw new Error(`Invalid ${key}`)
    return url.origin
  }
  return {
    site: origin('SERENITY_SITE_URL', 3000),
    accounts: origin('SERENITY_ACCOUNTS_URL', 3002),
    cabinet: origin('SERENITY_CABINET_URL', 3003),
  }
}

export const gateway = () => process.env.INTERNAL_GATEWAY_URL || 'http://public-gateway:3000/'
