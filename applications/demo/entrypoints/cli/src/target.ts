export const demoTarget = (env: Readonly<Record<string, string | undefined>>) => {
  const address = env.PRIVATE_GATEWAY_URL
  if (env.SERENITY_ENVIRONMENT !== 'demo' || !address || !URL.canParse(address)) {
    throw new Error('Set SERENITY_ENVIRONMENT=demo and PRIVATE_GATEWAY_URL')
  }
  const target = new URL(address)
  if (
    !['http:', 'https:'].includes(target.protocol) ||
    !['private-gateway', 'localhost', '127.0.0.1', '[::1]'].includes(target.hostname) ||
    target.username ||
    target.password ||
    target.search ||
    target.hash ||
    target.pathname !== '/'
  ) {
    throw new Error('Only the internal demo gateway or a loopback tunnel is allowed')
  }
  return target
}
