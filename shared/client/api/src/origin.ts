export type Environment = Readonly<Record<string, string | undefined>>

export function origin(env: Environment, key: string) {
  const url = URL.parse(env[key] ?? '')
  if (
    !url ||
    !['https:', 'http:'].includes(url.protocol) ||
    url.username ||
    url.password ||
    url.pathname !== '/' ||
    url.search ||
    url.hash
  ) {
    throw new Error(`Invalid or missing ${key}`)
  }
  return url.origin
}
